// POST /api/route — the orchestrator picks the expert panel and writes a brief for each.
// Body: { question: string, history?: {role, content}[] }  → { reasoning, panel: [{agent, role, brief}] }
import type { Config } from "@netlify/functions";
import { EXPERT_NAMES, PROMPTS, HttpError, callJson, errorResponse, json, readRequest, requireString } from "../lib/claude.ts";

interface Plan {
  reasoning: string;
  panel: { agent: string; role: "lead" | "support"; brief: string }[];
}

const SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["reasoning", "panel"],
  properties: {
    reasoning: { type: "string", description: "One or two sentences on why this panel." },
    panel: {
      type: "array",
      description: "1 lead first, then 1–5 supporting experts. Max 6 total.",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["agent", "role", "brief"],
        properties: {
          agent: { type: "string", enum: EXPERT_NAMES.filter((n) => n !== "team-architect") },
          role: { type: "string", enum: ["lead", "support"] },
          brief: { type: "string", description: "Self-contained brief: context, the specific question, constraints, what to deliver." },
        },
      },
    },
  },
};

function formatHistory(history: unknown): string {
  if (!Array.isArray(history) || !history.length) return "";
  const lines = history
    .slice(-6)
    .filter((t) => t && typeof t.content === "string")
    .map((t) => `${t.role === "assistant" ? "Team answer" : "Consultant"}: ${String(t.content).slice(0, 4000)}`);
  return lines.length ? `Earlier in this conversation:\n${lines.join("\n\n")}\n\n` : "";
}

export default async (req: Request) => {
  try {
    const body = await readRequest(req);
    const question = requireString(body.question, "question");
    const team = PROMPTS.__team__;
    const plan = await callJson<Plan>(
      {
        system: team.system,
        model: team.model,
        effort: "low",
        maxTokens: 6000,
        schema: SCHEMA,
        messages: [
          {
            role: "user",
            content:
              `${formatHistory(body.history)}STEP 1 — ROUTE. The consultant asks:\n\n"""${question}"""\n\n` +
              "Choose the smallest panel that can answer well (1 lead + 1–5 supporters) and write each expert a self-contained brief. " +
              "Each brief should ask for a concise Standard Expert Response (under 350 words).",
          },
        ],
      },
      req.signal
    );
    const seen = new Set<string>();
    const panel = (plan.panel ?? [])
      .filter((m) => EXPERT_NAMES.includes(m.agent) && !seen.has(m.agent) && seen.add(m.agent))
      .slice(0, 6);
    if (!panel.length) throw new HttpError(502, "The orchestrator didn't choose any experts. Try rephrasing the question.");
    if (!panel.some((m) => m.role === "lead")) panel[0].role = "lead";
    return json(200, { reasoning: plan.reasoning ?? "", panel });
  } catch (err) {
    return errorResponse(err);
  }
};

export const config: Config = { path: "/api/route" };
