---
name: skill-authoring
description: "Create a new Experts21 skill or improve an existing one in .claude/skills/<name>/SKILL.md, following Claude Code skill conventions, then wire it into the agents that need it. Use when a repeatable procedure, checklist or reference should be shared across agents."
---

# Skill Authoring (SK-38)

> Used by: `team-architect`

## Purpose
Capture repeatable expertise once and share it with every agent that needs it.

## Claude Code skill conventions (code.claude.com/docs/en/skills)
- Path: `.claude/skills/<skill-name>/SKILL.md`. `name` should equal the directory name (lowercase, hyphens).
- `description` says **what it does and when to use it**. Claude uses it to decide when to load the skill. The listing truncates description plus `when_to_use` at 1,536 characters.
- Don't set `disable-model-invocation: true` on team skills, because that prevents preloading into agents.
- Supporting files (reference docs, templates, scripts) live next to SKILL.md and are linked from it. Scripts are run, not loaded into context.
- Users can invoke a skill directly with `/skill-name`.

## Team body template
```markdown
# <Title> (SK-NN)
> Used by: <agent names>
## Purpose
## Procedure (numbered)
## Templates / formulas / reference tables
## Rules / quality checks
## Output
```

## Procedure
1. Check the existing skills (`ls .claude/skills`) to avoid duplicates. Extend an existing skill if it covers most of the need.
2. Assign the next SK ID and a kebab-case name.
3. Write the SKILL.md with concrete steps, templates and Fort Lauderdale facts from `docs/`, each with its confidence label.
4. Add the skill to the `skills:` list of every agent that should preload it, and update the skill's "Used by" line.
5. Register it (see `team-sync`) and run the validator.
