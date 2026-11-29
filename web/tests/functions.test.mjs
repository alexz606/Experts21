// End-to-end tests for the Netlify Functions against a local mock of the Anthropic API.
// Run with: npm test   (no API key or network needed)
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs";

const requests = [];
let routeReply = null;

function sse(res, model, text) {
  res.writeHead(200, { "content-type": "text/event-stream" });
  const send = (event, data) => res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  send("message_start", {
    type: "message_start",
    message: { id: "msg_test", type: "message", role: "assistant", model, content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: 10, output_tokens: 1 } },
  });
  send("content_block_start", { type: "content_block_start", index: 0, content_block: { type: "text", text: "" } });
  for (const piece of text.match(/.{1,12}/gs)) send("content_block_delta", { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: piece } });
  send("content_block_stop", { type: "content_block_stop", index: 0 });
  send("message_delta", { type: "message_delta", delta: { stop_reason: "end_turn", stop_sequence: null }, usage: { output_tokens: 20 } });
  send("message_stop", { type: "message_stop" });
  res.end();
}

const server = http.createServer((req, res) => {
  let raw = "";
  req.on("data", (c) => (raw += c));
  req.on("end", () => {
    const body = JSON.parse(raw);
    requests.push({ url: req.url, headers: req.headers, body });
    const isRoute = Boolean(body.output_config?.format);
    sse(res, body.model, isRoute ? JSON.stringify(routeReply) : `Mock answer from ${body.model}.`);
  });
});

let chat, routeFn, synth;
before(async () => {
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  process.env.ANTHROPIC_BASE_URL = `http://127.0.0.1:${server.address().port}`;
  chat = (await import("../netlify/functions/chat.mts")).default;
  routeFn = (await import("../netlify/functions/route.mts")).default;
  synth = (await import("../netlify/functions/synthesize.mts")).default;
});
after(() => server.close());

const post = (body, headers = {}) =>
  new Request("http://localhost/api", { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body) });

test("build data: all agents are generated, knowledge stays server-side", () => {
  const client = fs.readFileSync(new URL("../src/generated/agents.ts", import.meta.url), "utf8");
  const server = fs.readFileSync(new URL("../netlify/lib/generated/prompts.ts", import.meta.url), "utf8");
  const agentFiles = fs.readdirSync(new URL("../../.claude/agents/", import.meta.url)).filter((f) => f.endsWith(".md"));
  assert.equal((client.match(/"firstName"/g) ?? []).length, agentFiles.length);
  for (const f of agentFiles) assert.ok(server.includes(`"${f.replace(/\.md$/, "")}":`), `prompt for ${f}`);
  assert.ok(!client.includes("Preloaded skills"), "client bundle must not contain system prompts");
  const knowledgeDocs = fs.readdirSync(new URL("../../knowledge/band-orchestra-rental-manager/", import.meta.url)).filter((f) => f !== "README.md");
  for (const doc of knowledgeDocs) assert.ok(server.includes(`knowledge/band-orchestra-rental-manager/${doc}`), `knowledge doc ${doc} in prompt`);
});

test("missing ANTHROPIC_API_KEY returns a clear 500", async () => {
  delete process.env.ANTHROPIC_API_KEY;
  const res = await chat(post({ agent: "engagement-lead", messages: [{ role: "user", content: "hi" }] }));
  assert.equal(res.status, 500);
  assert.match((await res.json()).error, /ANTHROPIC_API_KEY/);
});

test("rejects unknown agents and bad messages", async () => {
  process.env.ANTHROPIC_API_KEY = "test-key";
  let res = await chat(post({ agent: "nobody", messages: [{ role: "user", content: "hi" }] }));
  assert.equal(res.status, 400);
  res = await chat(post({ agent: "__team__", messages: [{ role: "user", content: "hi" }] }));
  assert.equal(res.status, 400);
  res = await chat(post({ agent: "engagement-lead", messages: [] }));
  assert.equal(res.status, 400);
  res = await chat(new Request("http://localhost/api", { method: "GET" }));
  assert.equal(res.status, 405);
});

test("optional access code is enforced", async () => {
  process.env.APP_ACCESS_CODE = "secret";
  const res = await chat(post({ agent: "engagement-lead", messages: [{ role: "user", content: "hi" }] }));
  assert.equal(res.status, 401);
  const ok = await chat(post({ agent: "engagement-lead", messages: [{ role: "user", content: "hi" }] }, { "x-access-code": "secret" }));
  assert.equal(ok.status, 200);
  await ok.text();
  delete process.env.APP_ACCESS_CODE;
});

test("chat streams text and uses each agent's model, fallback and knowledge", async () => {
  requests.length = 0;
  const res = await chat(post({ agent: "band-orchestra-rental-manager", messages: [{ role: "user", content: "Who is the FLHS director?" }] }));
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "Mock answer from claude-sonnet-5-5.");
  const r = requests[0].body;
  assert.equal(r.model, "claude-sonnet-5-5");
  assert.equal(r.fallbacks, "default");
  assert.match(requests[0].headers["anthropic-beta"], /server-side-fallback-2026-07-01/);
  assert.equal(r.output_config.effort, "medium");
  assert.match(r.system[0].text, /knowledge\/band-orchestra-rental-manager\//);
  assert.equal(r.system[0].cache_control.type, "ephemeral");

  requests.length = 0;
  const haiku = await chat(post({ agent: "business-licensing-specialist", messages: [{ role: "user", content: "first filing?" }], mode: "brief" }));
  assert.equal(await haiku.text(), "Mock answer from claude-haiku-5-5.");
  assert.equal(requests[0].body.model, "claude-haiku-5-5");
  assert.equal(requests[0].body.fallbacks, undefined, "no server-side fallback on Haiku");
  assert.equal(requests[0].body.output_config.effort, "low");
});

test("route returns a validated panel", async () => {
  routeReply = {
    reasoning: "Money and lease question.",
    panel: [
      { agent: "site-selection-advisor", role: "support", brief: "Score the site." },
      { agent: "not-a-real-agent", role: "support", brief: "x" },
      { agent: "financial-modeling-analyst", role: "support", brief: "Model it." },
      { agent: "financial-modeling-analyst", role: "support", brief: "duplicate" },
    ],
  };
  requests.length = 0;
  const res = await routeFn(post({ question: "Should we sign this lease?" }));
  assert.equal(res.status, 200);
  const plan = await res.json();
  assert.deepEqual(plan.panel.map((p) => p.agent), ["site-selection-advisor", "financial-modeling-analyst"]);
  assert.equal(plan.panel[0].role, "lead", "first expert promoted to lead when none is marked");
  assert.equal(requests[0].body.model, "claude-opus-5-5");
  assert.equal(requests[0].body.output_config.format.type, "json_schema");
});

test("synthesize streams one combined answer from the orchestrator", async () => {
  requests.length = 0;
  const res = await synth(post({ question: "Q?", results: [{ agent: "financial-modeling-analyst", role: "lead", answer: "Break-even is $112k." }] }));
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "Mock answer from claude-opus-5-5.");
  assert.match(requests[0].body.messages[0].content, /Break-even is \$112k/);
  const bad = await synth(post({ question: "Q?", results: [{ agent: "nobody", answer: "x" }] }));
  assert.equal(bad.status, 400);
});
