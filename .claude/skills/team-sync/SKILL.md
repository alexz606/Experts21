---
name: team-sync
description: "Validate the Experts21 team configuration and keep the agents, skills, docs/expert-roster.md, the expert-routing table and CLAUDE.md in sync; run improvement reviews and log changes. Use after any change to agents or skills, or for a periodic team health check."
---

# Team Sync & Validation (SK-39)

> Used by: `team-architect`

## Purpose
Keep the team's single source of truth consistent.

## Files that must stay in sync
| File | What it holds |
|---|---|
| `.claude/agents/*.md` | Agent definitions, including `skills:` lists. **This is the source of truth for wiring.** |
| `.claude/skills/*/SKILL.md` | Skill definitions, including their "Used by" lines |
| `.claude/skills/expert-routing/SKILL.md` | Routing table listing every agent |
| `docs/expert-roster.md` | Human-readable roster and skill map |
| `docs/agent-brains.md` | Model, first name, voice and working style per agent |
| `knowledge/<agent-name>/README.md` | Per-agent knowledge folder (read before every answer) |
| `CLAUDE.md` | Team overview table |
| `.claude/team-changelog.md` | Change log |

## Validator
Run:
```bash
python3 .claude/skills/team-sync/scripts/validate_team.py
```
It checks:
- frontmatter parses and has `name` and `description`
- names match file or directory names
- every skill an agent lists exists
- each agent lists 32 skills or fewer
- every skill's "Used by" line matches the agents that actually list it
- every skill is used by at least one agent
- the total agent count is between 10 and 50
- every agent appears in the routing table, `CLAUDE.md`, `docs/expert-roster.md` and `docs/agent-brains.md`
- every agent has a valid `model:`, a knowledge folder with a README, and an instruction to read that folder
- no two agents share a first name

Fix every ERROR. Review the WARNINGs.

## Improvement review (periodic)
1. Read recent outputs in `deliverables/` and `deliverables/decision-log.md`.
2. Look for repeated handoff requests to missing expertise (suggests a new agent or skill), vague or unlabeled outputs (tighten the output format), overlapping agents (merge) and stale facts (propose docs updates).
3. Propose changes with a rationale, make the approved ones, validate and log them.

## Changelog entry
```markdown
## YYYY-MM-DD
- Added/Changed/Removed <agent|skill> <name>: <why>
```
