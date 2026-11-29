// Browser-side calls to the Netlify Functions. No API key ever lives here.
import type { ChatTurn, RouteResult } from "./types";

const CODE_KEY = "experts21.accessCode";

export function getAccessCode(): string {
  try {
    return sessionStorage.getItem(CODE_KEY) ?? "";
  } catch {
    return "";
  }
}
export function setAccessCode(code: string) {
  try {
    sessionStorage.setItem(CODE_KEY, code);
  } catch {
    /* storage unavailable: the code is kept for this request only */
  }
}

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

function headers(): HeadersInit {
  const h: Record<string, string> = { "content-type": "application/json" };
  const code = getAccessCode();
  if (code) h["x-access-code"] = code;
  return h;
}

async function failure(res: Response): Promise<ApiError> {
  let msg = `Request failed (${res.status}).`;
  try {
    const data = await res.json();
    if (data?.error) msg = data.error;
  } catch {
    if (res.status === 404) msg = "The API isn't available. Run the app with `netlify dev` locally, or deploy it to Netlify.";
  }
  return new ApiError(res.status, msg);
}

/** POST and stream a text/plain response; onText receives the full text so far. */
export async function streamPost(url: string, body: unknown, onText: (text: string) => void, signal?: AbortSignal): Promise<string> {
  const res = await fetch(url, { method: "POST", headers: headers(), body: JSON.stringify(body), signal });
  if (!res.ok || !res.body) throw await failure(res);
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    text += decoder.decode(value, { stream: true });
    onText(text);
  }
  text += decoder.decode();
  onText(text);
  return text;
}

export async function postJson<T>(url: string, body: unknown, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { method: "POST", headers: headers(), body: JSON.stringify(body), signal });
  if (!res.ok) throw await failure(res);
  return (await res.json()) as T;
}

export const chat = (agent: string, messages: ChatTurn[], onText: (t: string) => void, signal?: AbortSignal, mode: "chat" | "brief" = "chat") =>
  streamPost("/api/chat", { agent, messages, mode }, onText, signal);

export const route = (question: string, history: ChatTurn[], signal?: AbortSignal) =>
  postJson<RouteResult>("/api/route", { question, history }, signal);

export const synthesize = (
  question: string,
  reasoning: string,
  results: { agent: string; role: string; answer: string }[],
  onText: (t: string) => void,
  signal?: AbortSignal
) => streamPost("/api/synthesize", { question, reasoning, results }, onText, signal);
