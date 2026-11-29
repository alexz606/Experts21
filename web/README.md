# Experts21 Web App

A chat app for the Experts21 advisory team.
- **Sidebar:** every agent, with its first name, personality (voice and working style) and brain (Opus, Sonnet or Haiku).
- **Chat window:** talk to any single expert.
- **Ask the whole team:** routes your question through **Marisol, the orchestrator**. She picks the panel, the experts answer in parallel, and she merges their work into one combined answer.

The app reads the team from this repository **at build time**:

| Source in the repo | Used for |
|---|---|
| `.claude/agents/*.md` | Names, personalities, models and system prompts |
| `.claude/skills/*/SKILL.md` | Each agent's preloaded skills (added to its system prompt) |
| `knowledge/<agent-name>/` | Each agent's knowledge documents (added to its system prompt) |
| `docs/` | The research each agent reads (`docs/README.md` plus its key docs) |

Change any of these, push to `main`, and Netlify rebuilds the app with the new content.

## How it keeps your API key safe

```text
Browser (React)  ──POST /api/chat, /api/route, /api/synthesize──▶  Netlify Functions  ──▶  Claude API
                 ◀──────────────── streamed text / JSON ─────────────                     (ANTHROPIC_API_KEY)
```

- The Claude API is called only from **Netlify Functions** (`web/netlify/functions/`). The key comes from the `ANTHROPIC_API_KEY` environment variable on Netlify and is **never sent to the browser**.
- System prompts and knowledge-folder contents are compiled into the functions only. The browser bundle contains just the roster: names, roles, personalities, models and knowledge *file names*.
- **Optional:** set `APP_ACCESS_CODE` to require a shared code before anyone can use your key. Without it, anyone who finds your site URL can run up your Anthropic bill.

---

## Deploy to Netlify (step by step)

You need a GitHub account with access to this repository, a free [Netlify](https://www.netlify.com) account, and an Anthropic API key from the [Claude Console](https://platform.claude.com/) (**API keys** → **Create key**).

1. **Sign in to Netlify** at app.netlify.com. Signing in with GitHub is easiest.
2. **Create the site.** Click **Add new project** (or **Add new site**) → **Import an existing project** → **GitHub**.
3. **Authorize Netlify for GitHub** if it asks, and give it access to the **`Experts21`** repository.
4. **Pick the repository** `alexz606/Experts21`.
5. **Check the build settings.** Netlify reads them from `netlify.toml` at the root of the repo, so leave the fields as they are:
   - Branch to deploy: `main`
   - Base directory: `web`
   - Build command: `npm run build`
   - Publish directory: `web/dist`
   - Functions directory: `web/netlify/functions`
6. **Add your API key before the first deploy.** On the same screen, click **Add environment variables** → **New variable**:
   - Key: `ANTHROPIC_API_KEY`
   - Value: your key (starts with `sk-ant-`)
   - If Netlify offers it, tick **Contains secret values** so the key is hidden in the UI and logs.

   (Optional) Add `APP_ACCESS_CODE` with a passphrase to password-protect the app.
7. **Click Deploy.** The first build takes about 1–2 minutes. When it finishes, open the site URL (something like `https://<name>.netlify.app`).
8. **Test it.** Pick an expert in the sidebar and say hello, then try **Ask the whole team**.

**Added the key after the first deploy?** Go to **Site configuration** → **Environment variables**, add `ANTHROPIC_API_KEY`, then **Deploys** → **Trigger deploy** → **Deploy site**. Functions only see variables that existed when they were deployed.

### Updating the app
- **New knowledge documents:** add files to `knowledge/<agent-name>/` (`.md`, `.txt`, `.csv` or `.json`; PDFs aren't read by the web app, so convert them to text) and push to `main`. Netlify rebuilds automatically.
- **Changed agents or skills:** same. Edit the files (or ask `team-architect`), run the validator, and push.

---

## Run it on your computer

```bash
cd web
npm install
```
```bash
npm test
```
`npm test` runs the functions against a local mock of the Claude API, so it needs no key and no network.

To run the full app locally with the real API, use the Netlify CLI, which serves the functions too:
```bash
npm install -g netlify-cli
```
```bash
export ANTHROPIC_API_KEY=sk-ant-...
```
```bash
cd web && netlify dev
```
`npm run dev` alone starts only the front end. Chats will fail because `/api/*` isn't running.

---

## How "Ask the whole team" works

1. **Route** (`/api/route`): Marisol (Opus) reads your question and returns a panel of 1 lead + up to 5 supporting experts, with a self-contained brief for each. The panel is shown live in the chat.
2. **Experts** (`/api/chat`, run in parallel from your browser): each expert answers its brief on its own brain. Click an expert in the panel to see the brief and the answer.
3. **Synthesize** (`/api/synthesize`): Marisol cross-reviews the answers and streams one combined answer with a Panel table and a "Where experts disagreed" section.

Each step is a separate, short function call, and answers stream back as they're written. This keeps each call within Netlify's function time limits.

## Models and settings

| Agent brain | Model ID | Refusal fallback |
|---|---|---|
| opus | `claude-opus-5-5` | Server-side fallback on (`fallbacks: "default"`) |
| sonnet | `claude-sonnet-5-5` | Server-side fallback on (`fallbacks: "default"`) |
| haiku | `claude-haiku-5-5` | Not available for Haiku |

- **Effort:** single-expert chats run at `medium`. In team mode, routing and expert briefs run at `low` for speed, and the final synthesis at `medium`.
- **Prompt caching:** each agent's large system prompt is cached, so follow-up messages to the same agent cost less.
- **Refusal fallback:** if a model declines a request for safety reasons, the API automatically retries it on a fallback model. To turn this off, remove `fallbackParams` in `netlify/lib/claude.ts`.
- **Conversations:** saved only in your browser (`localStorage`). They aren't stored on a server, and the web agents can't write files or use tools.

## Limits to know about

- **Function time limit:** Netlify stops synchronous functions after a set time (10 seconds on many plans by default). Answers stream, so you see text as it arrives. A very long answer can still be cut off at the limit: it ends mid-sentence, and you can ask a follow-up to continue. If this happens often, ask Netlify support to raise your function timeout (paid plans), or ask narrower questions.
- **Usage costs:** every message uses your Anthropic API credits. A team question makes up to 8 model calls: route, up to 6 experts, and the synthesis.
- **No live web research:** the web agents answer from the repo's research and knowledge folders. They list what should be checked rather than browsing.

## Project layout

```text
web/
  scripts/build-data.mjs       reads the repo and generates the roster + system prompts
  src/                         React app (App.tsx, api.ts, styles.css)
  netlify/functions/           chat.mts, route.mts, synthesize.mts  →  /api/*
  netlify/lib/claude.ts        shared Claude API client, streaming, validation
  tests/functions.test.mjs     function tests against a mock Claude API
../netlify.toml                build settings (base = web)
```
