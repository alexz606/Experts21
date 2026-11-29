// Shared server-side helpers for the Netlify Functions.
// The Anthropic API key is read from the ANTHROPIC_API_KEY environment variable
// on Netlify and is never sent to the browser.
import Anthropic from "@anthropic-ai/sdk";
import { PROMPTS, EXPERT_NAMES } from "./generated/prompts.ts";

export { PROMPTS, EXPERT_NAMES };

export type Effort = "low" | "medium" | "high";
export interface Turn {
  role: "user" | "assistant";
  content: string;
}

const MAX_TURNS = 40;
const MAX_CHARS = 20_000;

let client: Anthropic | null = null;
function getClient(): Anthropic {
  // Created lazily so a missing key produces a clear JSON error instead of a crash,
  // and so ANTHROPIC_BASE_URL (used by the tests) is picked up.
  client ??= new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY, maxRetries: 1 });
  return client;
}

export function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

/** Common request checks: method, server key, optional access code, JSON body. */
export async function readRequest(req: Request): Promise<Record<string, unknown>> {
  if (req.method !== "POST") throw new HttpError(405, "Use POST.");
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new HttpError(500, "ANTHROPIC_API_KEY is not set. Add it in Netlify: Site configuration → Environment variables, then redeploy.");
  }
  const code = process.env.APP_ACCESS_CODE;
  if (code && req.headers.get("x-access-code") !== code) {
    throw new HttpError(401, "Access code required.");
  }
  try {
    const body = await req.json();
    if (!body || typeof body !== "object") throw new Error();
    return body as Record<string, unknown>;
  } catch {
    throw new HttpError(400, "Request body must be JSON.");
  }
}

export function parseTurns(value: unknown): Turn[] {
  if (!Array.isArray(value) || value.length === 0) throw new HttpError(400, "messages must be a non-empty array.");
  const turns = value.slice(-MAX_TURNS).map((t) => {
    const role = (t as Turn)?.role;
    const content = (t as Turn)?.content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string" || !content.trim()) {
      throw new HttpError(400, "Each message needs role 'user' or 'assistant' and non-empty text content.");
    }
    return { role, content: content.slice(0, MAX_CHARS) };
  });
  while (turns.length && turns[0].role !== "user") turns.shift();
  if (!turns.length || turns[turns.length - 1].role !== "user") throw new HttpError(400, "The last message must be from the user.");
  return turns;
}

export function requireString(value: unknown, field: string, max = MAX_CHARS): string {
  if (typeof value !== "string" || !value.trim()) throw new HttpError(400, `${field} is required.`);
  return value.slice(0, max);
}

export function errorResponse(err: unknown): Response {
  if (err instanceof HttpError) return json(err.status, { error: err.message });
  return json(502, { error: describeApiError(err) });
}

export function describeApiError(err: unknown): string {
  if (err instanceof Anthropic.AuthenticationError) return "The Anthropic API rejected the API key. Check ANTHROPIC_API_KEY in Netlify.";
  if (err instanceof Anthropic.PermissionDeniedError) return "This API key doesn't have access to the requested model.";
  if (err instanceof Anthropic.RateLimitError) return "Rate limited by the Anthropic API. Wait a moment and try again.";
  if (err instanceof Anthropic.OverloadedError) return "The Anthropic API is overloaded right now. Try again in a minute.";
  if (err instanceof Anthropic.BadRequestError) return `The Anthropic API rejected the request: ${err.message}`;
  // APIConnectionError is a subclass of APIError, so check it first.
  if (err instanceof Anthropic.APIConnectionError) return "Couldn't reach the Anthropic API. Try again.";
  if (err instanceof Anthropic.APIError) return `Anthropic API error (${err.status ?? "unknown"}). Try again.`;
  return err instanceof Error ? err.message : "Unexpected error.";
}

/** Server-side refusal fallback is available on the Opus/Sonnet 5.5 models, not Haiku. */
function fallbackParams(model: string) {
  return model.startsWith("claude-haiku")
    ? {}
    : { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const };
}

interface CallOptions {
  system: string;
  model: string;
  messages: Turn[];
  effort: Effort;
  maxTokens: number;
}

function messageParams(o: CallOptions) {
  return {
    model: o.model,
    max_tokens: o.maxTokens,
    // The system prompt is large and identical for every call to the same agent,
    // so cache it.
    system: [{ type: "text" as const, text: o.system, cache_control: { type: "ephemeral" as const } }],
    messages: o.messages,
    output_config: { effort: o.effort },
    ...fallbackParams(o.model),
  };
}

/**
 * Streams Claude's text to the browser as text/plain. Streaming keeps bytes flowing
 * so long answers aren't cut off by an idle timeout, and the user sees progress immediately.
 */
export function streamText(o: CallOptions, signal?: AbortSignal): Response {
  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (s: string) => controller.enqueue(encoder.encode(s));
      try {
        const stream = getClient().beta.messages.stream(messageParams(o), { signal });
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") send(event.delta.text);
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") send("\n\n_The model declined to answer this request._");
        else if (final.stop_reason === "max_tokens") send("\n\n_[Answer stopped at the length limit. Ask a follow-up to continue.]_");
      } catch (err) {
        if (!signal?.aborted) send(`\n\n**Error:** ${describeApiError(err)}`);
      } finally {
        controller.close();
      }
    },
  });
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-model": o.model },
  });
}

/** Non-streaming JSON call with a JSON-schema output format (used for routing). */
export async function callJson<T>(o: CallOptions & { schema: Record<string, unknown> }, signal?: AbortSignal): Promise<T> {
  const params = { ...messageParams(o), output_config: { effort: o.effort, format: { type: "json_schema" as const, schema: o.schema } } };
  // Stream and collect the final message to avoid HTTP timeouts on long thinking.
  const final = await getClient().beta.messages.stream(params, { signal }).finalMessage();
  if (final.stop_reason === "refusal") throw new HttpError(422, "The orchestrator declined to route this question.");
  const text = final.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new HttpError(502, "The orchestrator returned an unreadable routing plan. Try again.");
  }
}
