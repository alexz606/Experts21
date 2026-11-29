import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { AGENTS } from "./generated/agents";
import { ApiError, chat, getAccessCode, route, setAccessCode, synthesize } from "./api";
import type { AgentInfo, ChatTurn } from "./types";

const ORCH = "orchestrator";
const STORE_KEY = "experts21.conversations.v1";

type ExpertStatus = "waiting" | "working" | "done" | "error";
interface TeamExpert {
  agent: string;
  role: "lead" | "support";
  brief: string;
  answer: string;
  status: ExpertStatus;
}
interface TeamRun {
  stage: "routing" | "experts" | "synthesizing" | "done" | "error";
  reasoning: string;
  experts: TeamExpert[];
}
interface Message {
  role: "user" | "assistant";
  content: string;
  team?: TeamRun;
  error?: boolean;
}
type Conversations = Record<string, Message[]>;

const byName = new Map(AGENTS.map((a) => [a.name, a]));
const MODEL_LABEL: Record<string, string> = { opus: "Opus", sonnet: "Sonnet", haiku: "Haiku" };

function loadConversations(): Conversations {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? (JSON.parse(raw) as Conversations) : {};
  } catch {
    return {};
  }
}
function saveConversations(c: Conversations) {
  try {
    // Keep the last 50 messages per agent so storage stays small.
    const trimmed = Object.fromEntries(Object.entries(c).map(([k, v]) => [k, v.slice(-50)]));
    localStorage.setItem(STORE_KEY, JSON.stringify(trimmed));
  } catch {
    /* storage unavailable or full: conversations just won't persist */
  }
}

function Avatar({ agent, size = 36 }: { agent: AgentInfo; size?: number }) {
  return (
    <span className={`avatar c-${agent.color}`} style={{ width: size, height: size, fontSize: size * 0.42 }} aria-hidden>
      {agent.name === ORCH ? "★" : agent.firstName[0]}
    </span>
  );
}

function ModelBadge({ model }: { model: string }) {
  return <span className={`badge m-${model}`} title={`Runs on Claude ${MODEL_LABEL[model] ?? model}`}>{MODEL_LABEL[model] ?? model}</span>;
}

function Markdown({ text }: { text: string }) {
  return (
    <div className="md">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown>
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState<string>(ORCH);
  const [conversations, setConversations] = useState<Conversations>(loadConversations);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [needCode, setNeedCode] = useState(false);
  const [codeInput, setCodeInput] = useState(getAccessCode());
  const abortRef = useRef<AbortController | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  const agent = byName.get(selected)!;
  const messages = conversations[selected] ?? [];
  const isTeam = selected === ORCH;

  useEffect(() => {
    saveConversations(conversations);
  }, [conversations]);
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages]);

  const groups = useMemo(() => {
    const q = filter.trim().toLowerCase();
    const list = AGENTS.filter((a) => a.name !== ORCH).filter(
      (a) => !q || [a.firstName, a.role, a.name, a.domain, a.voice].some((s) => s.toLowerCase().includes(q))
    );
    const map = new Map<string, AgentInfo[]>();
    for (const a of list) map.set(a.domain, [...(map.get(a.domain) ?? []), a]);
    return [...map.entries()];
  }, [filter]);

  // Update the last message of a conversation in place.
  function patchLast(name: string, fn: (m: Message) => Message) {
    setConversations((c) => {
      const list = [...(c[name] ?? [])];
      list[list.length - 1] = fn(list[list.length - 1]);
      return { ...c, [name]: list };
    });
  }

  function handleError(name: string, err: unknown) {
    if (err instanceof DOMException && err.name === "AbortError") {
      patchLast(name, (m) => ({ ...m, content: m.content + "\n\n_Stopped._", team: m.team && { ...m.team, stage: "done" } }));
      return;
    }
    if (err instanceof ApiError && err.status === 401) setNeedCode(true);
    const msg = err instanceof Error ? err.message : "Something went wrong.";
    patchLast(name, (m) => ({ ...m, error: true, content: (m.content ? m.content + "\n\n" : "") + `**Error:** ${msg}`, team: m.team && { ...m.team, stage: "error" } }));
  }

  async function askExpert(name: string, history: ChatTurn[]) {
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    try {
      await chat(name, history, (text) => patchLast(name, (m) => ({ ...m, content: text })), ctrl.signal);
    } catch (err) {
      handleError(name, err);
    }
  }

  async function askTeam(question: string, history: ChatTurn[]) {
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    const setTeam = (fn: (t: TeamRun) => TeamRun) => patchLast(ORCH, (m) => ({ ...m, team: fn(m.team!) }));
    try {
      // 1. Marisol (orchestrator) picks the panel and writes the briefs.
      const plan = await route(question, history, ctrl.signal);
      setTeam(() => ({
        stage: "experts",
        reasoning: plan.reasoning,
        experts: plan.panel.map((p) => ({ ...p, answer: "", status: "waiting" })),
      }));
      // 2. Experts answer their briefs in parallel.
      const answers = await Promise.all(
        plan.panel.map(async (p, i) => {
          const update = (patch: Partial<TeamExpert>) =>
            setTeam((t) => ({ ...t, experts: t.experts.map((e, j) => (j === i ? { ...e, ...patch } : e)) }));
          update({ status: "working" });
          try {
            const text = await chat(p.agent, [{ role: "user", content: p.brief }], (answer) => update({ answer }), ctrl.signal, "brief");
            update({ status: "done", answer: text });
            return { agent: p.agent, role: p.role, answer: text };
          } catch (err) {
            if (ctrl.signal.aborted) throw err;
            const msg = err instanceof Error ? err.message : "failed";
            update({ status: "error", answer: `**Error:** ${msg}` });
            return { agent: p.agent, role: p.role, answer: `(This expert failed to answer: ${msg})` };
          }
        })
      );
      // 3. Marisol cross-reviews and writes ONE combined answer.
      setTeam((t) => ({ ...t, stage: "synthesizing" }));
      await synthesize(question, plan.reasoning, answers, (text) => patchLast(ORCH, (m) => ({ ...m, content: text })), ctrl.signal);
      setTeam((t) => ({ ...t, stage: "done" }));
    } catch (err) {
      handleError(ORCH, err);
    }
  }

  async function send() {
    const text = input.trim();
    if (!text || busy) return;
    const name = selected;
    const prior = conversations[name] ?? [];
    const history: ChatTurn[] = [...prior.filter((m) => !m.error && m.content), { role: "user" as const, content: text }].map(
      ({ role, content }) => ({ role, content })
    );
    setInput("");
    setBusy(true);
    setConversations((c) => ({
      ...c,
      [name]: [
        ...(c[name] ?? []),
        { role: "user", content: text },
        name === ORCH ? { role: "assistant", content: "", team: { stage: "routing", reasoning: "", experts: [] } } : { role: "assistant", content: "" },
      ],
    }));
    try {
      if (name === ORCH) await askTeam(text, history.slice(0, -1));
      else await askExpert(name, history);
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  }

  function selectAgent(name: string) {
    if (busy) return;
    setSelected(name);
    setSidebarOpen(false);
  }

  function clearChat() {
    if (busy) return;
    setConversations((c) => ({ ...c, [selected]: [] }));
  }

  const orch = byName.get(ORCH)!;

  return (
    <div className={`app ${sidebarOpen ? "sidebar-open" : ""}`}>
      <aside className="sidebar" aria-label="Experts">
        <div className="brand">
          <span className="brand-mark">E21</span>
          <div>
            <div className="brand-name">Experts21</div>
            <div className="brand-sub">Fort Lauderdale music store advisors</div>
          </div>
        </div>

        <button className={`team-card ${isTeam ? "active" : ""}`} onClick={() => selectAgent(ORCH)} disabled={busy && !isTeam}>
          <Avatar agent={orch} size={40} />
          <div className="team-text">
            <div className="team-title">Ask the whole team</div>
            <div className="team-sub">
              {orch.firstName} routes your question to the right experts and merges their answers
            </div>
          </div>
          <ModelBadge model={orch.model} />
        </button>

        <input className="search" placeholder="Search experts…" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Search experts" />

        <nav className="agent-list">
          {groups.map(([domain, list]) => (
            <section key={domain}>
              <h3>{domain}</h3>
              {list.map((a) => (
                <button key={a.name} className={`agent-item ${selected === a.name ? "active" : ""}`} onClick={() => selectAgent(a.name)} disabled={busy && selected !== a.name}>
                  <Avatar agent={a} />
                  <div className="agent-text">
                    <div className="agent-line">
                      <span className="agent-first">{a.firstName}</span>
                      <ModelBadge model={a.model} />
                    </div>
                    <div className="agent-role">{a.role}</div>
                    <div className="agent-voice">{a.voice}</div>
                  </div>
                </button>
              ))}
            </section>
          ))}
          {!groups.length && <p className="empty-filter">No experts match “{filter}”.</p>}
        </nav>
      </aside>
      <div className="scrim" onClick={() => setSidebarOpen(false)} />

      <main className="chat">
        <header className="chat-header">
          <button className="menu" onClick={() => setSidebarOpen(true)} aria-label="Show experts">☰</button>
          <Avatar agent={agent} size={44} />
          <div className="chat-title">
            <div className="chat-name">
              {isTeam ? "The whole team" : `${agent.firstName}`}
              <span className="chat-role">{isTeam ? `via ${agent.firstName}, Orchestrator` : agent.role}</span>
              <ModelBadge model={agent.model} />
            </div>
            <div className="chat-meta">
              <span title="Voice">🎙 {agent.voice}</span>
            </div>
          </div>
          <button className="ghost" onClick={clearChat} disabled={busy || !messages.length}>Clear</button>
        </header>

        <div className="messages">
          {!messages.length && (
            <div className="intro">
              <Avatar agent={agent} size={64} />
              <h2>{isTeam ? `Ask the whole team` : `Hi, I'm ${agent.firstName}.`}</h2>
              <p>{agent.mission}</p>
              <dl>
                <dt>Working style</dt>
                <dd>{agent.style}</dd>
                <dt>Brain</dt>
                <dd>
                  Claude {MODEL_LABEL[agent.model]} (<code>{agent.modelId}</code>)
                </dd>
                <dt>Knowledge folder</dt>
                <dd>
                  <code>knowledge/{agent.name}/</code>:{" "}
                  {agent.knowledgeFiles.length ? agent.knowledgeFiles.join(", ") : "no documents yet"}
                </dd>
              </dl>
              {isTeam && (
                <p className="hint">
                  Try: “Should we open the lean shop or the full-line store with about $300k? Give me 3-year cash flow for each and a recommendation.”
                </p>
              )}
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`msg ${m.role} ${m.error ? "error" : ""}`}>
              {m.role === "assistant" && <Avatar agent={agent} size={30} />}
              <div className="bubble">
                {m.team && <TeamProgress run={m.team} />}
                {m.content ? <Markdown text={m.content} /> : !m.team && busy && i === messages.length - 1 ? <Typing name={agent.firstName} /> : null}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <form
          className="composer"
          onSubmit={(e) => {
            e.preventDefault();
            void send();
          }}
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void send();
              }
            }}
            placeholder={isTeam ? "Ask the whole team a question…" : `Message ${agent.firstName}…`}
            rows={2}
            aria-label="Message"
          />
          {busy ? (
            <button type="button" className="stop" onClick={() => abortRef.current?.abort()}>Stop</button>
          ) : (
            <button type="submit" disabled={!input.trim()}>Send</button>
          )}
        </form>
      </main>

      {needCode && (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="code-title">
          <form
            className="modal-card"
            onSubmit={(e) => {
              e.preventDefault();
              setAccessCode(codeInput.trim());
              setNeedCode(false);
            }}
          >
            <h2 id="code-title">Access code</h2>
            <p>This site is protected. Enter the access code the site owner set in Netlify (APP_ACCESS_CODE), then send your message again.</p>
            <input type="password" value={codeInput} onChange={(e) => setCodeInput(e.target.value)} autoFocus aria-label="Access code" />
            <div className="modal-actions">
              <button type="button" className="ghost" onClick={() => setNeedCode(false)}>Cancel</button>
              <button type="submit" disabled={!codeInput.trim()}>Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function Typing({ name }: { name: string }) {
  return <div className="typing">{name} is thinking<span>.</span><span>.</span><span>.</span></div>;
}

const STAGE_LABEL: Record<TeamRun["stage"], string> = {
  routing: "Choosing the experts…",
  experts: "Experts are working…",
  synthesizing: "Combining the answers…",
  done: "Panel",
  error: "Panel",
};

function TeamProgress({ run }: { run: TeamRun }) {
  return (
    <div className="team-run">
      <div className="team-stage">
        {run.stage !== "done" && run.stage !== "error" && <span className="spinner" aria-hidden />}
        <strong>{STAGE_LABEL[run.stage]}</strong>
        {run.reasoning && <span className="team-reason">{run.reasoning}</span>}
      </div>
      {run.experts.length > 0 && (
        <ul className="panel">
          {run.experts.map((e) => {
            const a = byName.get(e.agent);
            if (!a) return null;
            return (
              <li key={e.agent}>
                <details>
                  <summary>
                    <Avatar agent={a} size={24} />
                    <span className="p-name">{a.firstName}</span>
                    <span className="p-role">{a.role}</span>
                    {e.role === "lead" && <span className="lead">lead</span>}
                    <span className={`status s-${e.status}`}>{e.status === "working" ? "working…" : e.status}</span>
                  </summary>
                  <div className="p-body">
                    <div className="p-brief">
                      <strong>Brief:</strong> {e.brief}
                    </div>
                    {e.answer ? <Markdown text={e.answer} /> : <em>Waiting for {a.firstName}…</em>}
                  </div>
                </details>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
