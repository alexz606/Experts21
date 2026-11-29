// Build-time data generator.
// Reads the agent team from the repository (.claude/agents, .claude/skills,
// knowledge/, docs/) and writes two generated modules:
//   - src/generated/agents.ts          public roster for the browser (no prompts, no knowledge contents)
//   - netlify/lib/generated/prompts.ts server-only system prompts for the Netlify Functions
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";

const here = path.dirname(fileURLToPath(import.meta.url));
const WEB = path.resolve(here, "..");
const REPO = path.resolve(WEB, "..");
const AGENTS_DIR = path.join(REPO, ".claude", "agents");
const SKILLS_DIR = path.join(REPO, ".claude", "skills");
const KNOWLEDGE_DIR = path.join(REPO, "knowledge");
const DOCS_DIR = path.join(REPO, "docs");

const TEXT_EXT = new Set([".md", ".markdown", ".txt", ".csv", ".tsv", ".json", ".yaml", ".yml"]);
const MAX_FILE_CHARS = 60_000; // per knowledge file
const MAX_KNOWLEDGE_CHARS = 200_000; // per agent

const DOMAINS = {
  ORCH: "Coordination", META: "Coordination", STR: "Strategy & Leadership", MKT: "Market & Customer",
  FIN: "Finance", LEG: "Legal & Compliance", FAC: "Real Estate & Facilities", MER: "Merchandising & Supply",
  OPS: "Operations", SVC: "Service Lines", GTM: "Marketing",
};
const MODEL_IDS = { opus: "claude-opus-5-5", sonnet: "claude-sonnet-5-5", haiku: "claude-haiku-5-5" };

function splitFrontmatter(text, file) {
  if (!text.startsWith("---\n")) throw new Error(`${file}: missing frontmatter`);
  const end = text.indexOf("\n---", 4);
  if (end === -1) throw new Error(`${file}: unterminated frontmatter`);
  return { data: YAML.parse(text.slice(4, end)) ?? {}, body: text.slice(end + 4).replace(/^\s*\n/, "") };
}

const read = (p) => fs.readFileSync(p, "utf8");
const rel = (p) => path.relative(REPO, p).split(path.sep).join("/");

function listFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith(".")) continue;
    if (entry.isDirectory()) out.push(...listFiles(full));
    else out.push(full);
  }
  return out.sort();
}

// ---- skills ----
const skills = {};
for (const name of fs.readdirSync(SKILLS_DIR).sort()) {
  const p = path.join(SKILLS_DIR, name, "SKILL.md");
  if (!fs.existsSync(p)) continue;
  const { data, body } = splitFrontmatter(read(p), p);
  skills[name] = { name, description: String(data.description ?? ""), body: body.trim() };
}

// ---- research docs ----
function docText(file) {
  const p = path.join(DOCS_DIR, file);
  return fs.existsSync(p) ? read(p).trim() : null;
}

// ---- knowledge ----
function knowledgeFor(agentName) {
  const dir = path.join(KNOWLEDGE_DIR, agentName);
  const files = listFiles(dir);
  const docs = [];
  const listed = [];
  let total = 0;
  for (const f of files) {
    const relPath = path.relative(dir, f).split(path.sep).join("/");
    if (relPath === "README.md") continue;
    const ext = path.extname(f).toLowerCase();
    listed.push(relPath);
    if (!TEXT_EXT.has(ext)) {
      docs.push({ file: relPath, content: `[Not included: ${ext || "unknown"} files are not read by the web app. Convert to .md, .txt or .csv to include it.]` });
      continue;
    }
    let content = read(f);
    let note = "";
    if (content.length > MAX_FILE_CHARS) {
      note = `\n[Truncated by the web app at ${MAX_FILE_CHARS} characters of ${content.length}.]`;
      content = content.slice(0, MAX_FILE_CHARS);
    }
    if (total + content.length > MAX_KNOWLEDGE_CHARS) {
      docs.push({ file: relPath, content: "[Not included: this agent's knowledge folder exceeds the web app's size limit.]" });
      continue;
    }
    total += content.length;
    docs.push({ file: relPath, content: content.trim() + note });
  }
  const readme = fs.existsSync(path.join(dir, "README.md")) ? read(path.join(dir, "README.md")).trim() : "";
  return { readme, docs, listed };
}

// ---- agents ----
const WEB_CONTEXT = `# Web app context (read first)
You are running inside the **Experts21 web app**, not Claude Code. In this app you have **no tools**: you cannot read or write files, search the web, call other agents or save deliverables.
- Everything your instructions tell you to read is **already included below**: your knowledge folder, the research docs and your preloaded skills. Use those copies whenever your instructions say to read a file.
- Where your instructions say to verify facts on the web, don't claim you did. List what should be verified, and where, under Risks.
- Don't claim to have saved files or written to the decision log. Offer the content in your reply instead.
- Where your instructions mention handoffs, still list them. The user can ask that expert in the sidebar or use "Ask the whole team".
- Format replies in GitHub-flavored Markdown.`;

const agents = [];
const prompts = {};
const ROSTER_ORDER = ["ORCH"];
for (const file of fs.readdirSync(AGENTS_DIR).filter((f) => f.endsWith(".md")).sort()) {
  const p = path.join(AGENTS_DIR, file);
  const { data, body } = splitFrontmatter(read(p), p);
  const name = String(data.name);
  const description = String(data.description ?? "");
  const idMatch = description.match(/^\[([A-Z]+-\d+|META)\]/);
  const id = name === "orchestrator" ? "ORCH" : idMatch ? idMatch[1] : name.toUpperCase();
  const prefix = id.split("-")[0];
  const role = (body.match(/^# (.+?)(?: \([A-Z]+-\d+\))?\s*$/m) ?? [])[1] ?? name;
  const firstName = (body.match(/you go by \*\*([^*]+)\*\*/) ?? [])[1] ?? name;
  const voice = (body.match(/^- \*\*Voice:\*\* (.+)$/m) ?? [])[1] ?? "";
  const style = (body.match(/^- \*\*Working style:\*\* (.+)$/m) ?? [])[1] ?? "";
  const mission = (body.match(/## Mission\n(.+)/) ?? [])[1] ?? description;
  const model = String(data.model ?? "sonnet");
  if (!MODEL_IDS[model]) throw new Error(`${file}: unsupported model '${model}' (expected opus, sonnet or haiku)`);
  const skillNames = Array.isArray(data.skills) ? data.skills.map(String) : [];
  for (const s of skillNames) if (!skills[s]) throw new Error(`${file}: unknown skill '${s}'`);
  const keyDocs = [...(body.match(/your key docs: ([^\n]+)/)?.[1] ?? "").matchAll(/`docs\/([^`]+)`/g)].map((m) => m[1]);
  const docFiles = ["README.md", ...keyDocs.filter((d) => d !== "README.md")];
  const knowledge = knowledgeFor(name);

  const parts = [WEB_CONTEXT, body.trim()];
  parts.push("# Preloaded skills\n" + skillNames.map((s) => `## Skill: ${s}\n${skills[s].body}`).join("\n\n"));
  parts.push(
    `# Your knowledge folder: knowledge/${name}/\n` +
      (knowledge.docs.length
        ? knowledge.docs.map((d) => `## File: knowledge/${name}/${d.file}\n${d.content}`).join("\n\n")
        : "Knowledge folder: no documents yet (only the README).") +
      (knowledge.readme ? `\n\n## Folder README\n${knowledge.readme}` : "")
  );
  parts.push(
    "# Research docs\n" +
      docFiles
        .map((d) => [d, docText(d)])
        .filter(([, t]) => t)
        .map(([d, t]) => `## File: docs/${d}\n${t}`)
        .join("\n\n")
  );
  prompts[name] = { model: MODEL_IDS[model], system: parts.join("\n\n---\n\n") };

  agents.push({
    name, id, firstName, role, model, modelId: MODEL_IDS[model], domain: DOMAINS[prefix] ?? "Other",
    color: String(data.color ?? "blue"), voice, style, mission,
    knowledgeFiles: knowledge.listed,
  });
}

const order = (a) => (a.name === "orchestrator" ? 0 : a.name === "team-architect" ? 2 : 1);
const domainOrder = Object.values(DOMAINS);
agents.sort((a, b) => order(a) - order(b) || domainOrder.indexOf(a.domain) - domainOrder.indexOf(b.domain) || a.id.localeCompare(b.id));
if (!agents.some((a) => a.name === "orchestrator")) throw new Error("orchestrator agent not found");

// Orchestrator team-mode prompts (route + synthesize) share the orchestrator system prompt.
const roster = agents
  .filter((a) => a.name !== "orchestrator")
  .map((a) => `- \`${a.name}\` (${a.id}, ${a.firstName}, ${a.model}): ${a.mission}`)
  .join("\n");
const routing = skills["expert-routing"]?.body ?? "";
prompts.__team__ = {
  model: prompts.orchestrator.model,
  system: [
    prompts.orchestrator.system,
    `# Web app team mode
In this app, the web app runs your workflow in three steps:
1. **Route.** You choose the panel (1 lead + 1–5 supporting experts) and write a self-contained brief for each one.
2. **Experts.** The app runs each expert in parallel with your brief. They can't see each other's answers, so you do the cross-review.
3. **Synthesize.** You receive every expert's answer and write ONE combined answer, including where they disagreed and how you resolved it.

## Available experts
${roster}

## Routing guidance
${routing}`,
  ].join("\n\n---\n\n"),
};

// ---- write outputs ----
const banner = "// AUTO-GENERATED by scripts/build-data.mjs from the repository. Do not edit.\n";
fs.mkdirSync(path.join(WEB, "src", "generated"), { recursive: true });
fs.writeFileSync(
  path.join(WEB, "src", "generated", "agents.ts"),
  banner +
    `import type { AgentInfo } from "../types";\n` +
    `export const AGENTS: AgentInfo[] = ${JSON.stringify(agents, null, 2)};\n` +
    `export const GENERATED_AT = ${JSON.stringify(new Date().toISOString())};\n`
);
fs.mkdirSync(path.join(WEB, "netlify", "lib", "generated"), { recursive: true });
fs.writeFileSync(
  path.join(WEB, "netlify", "lib", "generated", "prompts.ts"),
  banner +
    `export const PROMPTS: Record<string, { model: string; system: string }> = ${JSON.stringify(prompts)};\n` +
    `export const EXPERT_NAMES: string[] = ${JSON.stringify(agents.filter((a) => a.name !== "orchestrator").map((a) => a.name))};\n`
);
const sizes = Object.entries(prompts).map(([k, v]) => v.system.length);
console.log(
  `build-data: ${agents.length} agents, ${Object.keys(skills).length} skills, ` +
    `${agents.reduce((n, a) => n + a.knowledgeFiles.length, 0)} knowledge documents; ` +
    `largest system prompt ${Math.max(...sizes).toLocaleString()} chars`
);
