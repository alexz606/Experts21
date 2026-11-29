// POST /api/synthesize — the orchestrator merges the experts' answers into ONE answer (streams text).
// Body: { question: string, results: [{agent, role, answer}], reasoning?: string }
import type { Config } from "@netlify/functions";
import { EXPERT_NAMES, PROMPTS, HttpError, errorResponse, readRequest, requireString, streamText } from "../lib/claude.ts";

export default async (req: Request) => {
  try {
    const body = await readRequest(req);
    const question = requireString(body.question, "question");
    if (!Array.isArray(body.results) || !body.results.length) throw new HttpError(400, "results must be a non-empty array.");
    const results = body.results.slice(0, 6).map((r) => {
      const agent = String(r?.agent ?? "");
      if (!EXPERT_NAMES.includes(agent)) throw new HttpError(400, `Unknown agent '${agent}'.`);
      return { agent, role: r?.role === "lead" ? "lead" : "support", answer: String(r?.answer ?? "").slice(0, 16000) || "(no answer)" };
    });
    const team = PROMPTS.__team__;
    const expertBlock = results.map((r) => `### ${r.agent} (${r.role})\n${r.answer}`).join("\n\n");
    return streamText(
      {
        system: team.system,
        model: team.model,
        effort: "medium",
        maxTokens: 12000,
        messages: [
          {
            role: "user",
            content:
              `STEP 3 — SYNTHESIZE. The consultant asked:\n\n"""${question}"""\n\n` +
              (typeof body.reasoning === "string" && body.reasoning ? `You routed it this way: ${body.reasoning.slice(0, 2000)}\n\n` : "") +
              `The experts answered:\n\n${expertBlock}\n\n` +
              "Cross-review their answers (check that the numbers agree and resolve conflicts with your rules), then write ONE combined answer " +
              "in your executive-synthesis format. End with a **Panel** table (Expert, using their first name and agent name | Contribution) and a " +
              "**Where experts disagreed** section. Sign as yourself.",
          },
        ],
      },
      req.signal
    );
  } catch (err) {
    return errorResponse(err);
  }
};

export const config: Config = { path: "/api/synthesize" };
