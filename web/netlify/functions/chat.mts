// POST /api/chat — talk to one expert agent (streams plain text).
// Body: { agent: string, messages: {role, content}[], mode?: "chat" | "brief" }
// "brief" is used by team mode: shorter, lower-effort answers so a panel runs quickly.
import type { Config } from "@netlify/functions";
import { PROMPTS, HttpError, errorResponse, parseTurns, readRequest, streamText } from "../lib/claude.ts";

export default async (req: Request) => {
  try {
    const body = await readRequest(req);
    const agent = typeof body.agent === "string" ? body.agent : "";
    const prompt = PROMPTS[agent];
    if (!prompt || agent.startsWith("__")) throw new HttpError(400, `Unknown agent '${agent}'.`);
    const messages = parseTurns(body.messages);
    const brief = body.mode === "brief";
    return streamText(
      {
        system: prompt.system,
        model: prompt.model,
        messages,
        effort: brief ? "low" : "medium",
        maxTokens: brief ? 4000 : 12000,
      },
      req.signal
    );
  } catch (err) {
    return errorResponse(err);
  }
};

export const config: Config = { path: "/api/chat" };
