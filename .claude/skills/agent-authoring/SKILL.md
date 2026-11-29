---
name: agent-authoring
description: "Create a new Experts21 subagent or improve an existing one in .claude/agents/, following Claude Code subagent conventions and this team's standard body template, then register it with the team. Use when adding, splitting, merging or improving an agent."
---

# Agent Authoring (SK-37)

> Used by: `team-architect`

## Purpose
Keep every agent consistent, discoverable and correctly wired to its skills.

## Claude Code subagent conventions (code.claude.com/docs/en/sub-agents)
- File: `.claude/agents/<name>.md`. The Markdown body becomes the agent's system prompt.
- Frontmatter: `name` and `description` are required. Optional fields used here: `model`, `tools`, `skills`, `color`.
- `model`: `opus`, `sonnet`, `haiku` or a full model ID. This team uses **opus** for deep strategy, legal and finance judgment, **sonnet** for most specialist work and **haiku** for fast, simple lookups.
- `name` uses lowercase letters and hyphens. It must not contain `:` or start with `-`, and must be unique.
- `description` tells Claude when to delegate. Keep it short (1–2 sentences) and put detail in the body.
- `skills` is a YAML list of skill directory names. Each listed skill's **full content is preloaded** (first 32 only). Skills with `disable-model-invocation: true` cannot be preloaded.
- `tools` is an allowlist. Expert agents do **not** get `Agent`. Only the orchestrator delegates, which keeps nesting shallow (the default depth limit is 3).
- `color`: red, blue, green, yellow, purple, orange, pink or cyan.

## Team conventions
- Every expert preloads `research-docs` and `web-research-verification`, plus its specialist skills.
- Standard expert tools: `Read, Grep, Glob, Write, Edit, WebSearch, WebFetch, Skill`. Add `Bash` only for quantitative roles.
- The description starts with the roster ID, e.g. `[FIN-01]`.
- Body sections, in order: Role intro → Personality (first name, voice, working style) → Mission → Start every task by (**step 1 is always "read your knowledge folder"**) → Responsibilities → Questions you own → Your skills → Collaborators & handoffs → Output format (Standard Expert Response) → Guardrails.
- Every agent has a **unique first name** and a folder `knowledge/<agent-name>/` with a `README.md` describing which documents belong there.

## Procedure: new agent
1. Confirm there is a real gap. Check `docs/expert-roster.md` and the `expert-routing` table so you don't overlap with an existing agent.
2. Assign an ID in the right domain (e.g. `OPS-04`), a kebab-case name and a one-line job description.
3. Pick its skills. Reuse existing skills first; create a new one only if needed (see `skill-authoring`).
4. Choose its model, first name, voice and working style.
5. Write the file using the template from an existing agent of the same domain.
6. Create `knowledge/<agent-name>/README.md` (copy the structure of an existing one) and add the folder to `knowledge/README.md`.
7. Register it (see `team-sync`): update `docs/expert-roster.md`, `docs/agent-brains.md`, the routing table in `expert-routing/SKILL.md`, the orchestrator's roster table, the `CLAUDE.md` team table and `.claude/team-changelog.md`.
8. Run the validator: `python3 .claude/skills/team-sync/scripts/validate_team.py`.

## Procedure: improve an agent
Read the agent and its recent outputs in `deliverables/`. Find where it failed (wrong scope, missing skill, vague output). Make the smallest edit that fixes it, then validate and log the change.
