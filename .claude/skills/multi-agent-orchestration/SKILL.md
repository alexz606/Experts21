---
name: multi-agent-orchestration
description: "Break a question into sub-tasks, brief the right expert agents, run them in parallel or in sequence, cross-check their outputs, resolve conflicts and keep a decision log. Use when a question needs more than one expert."
---

# Multi-Agent Orchestration (SK-04)

> Used by: `engagement-lead`, `orchestrator`

## Purpose
Coordinate several expert agents so they produce one consistent answer.

## Procedure
1. **Decompose.** List the sub-questions. For each one, note which other sub-questions it depends on. Example: site choice → lease terms → occupancy cost → P&L.
2. **Select the panel.** Use skill `expert-routing`. Pick 1 lead and 1–5 supporting agents. Keep the panel as small as the question allows.
3. **Brief each expert** with the template below. Each expert starts with fresh context and cannot see this conversation, so the brief must stand on its own.
4. **Run independent sub-tasks in parallel.** Run dependent ones in order, and pass earlier outputs into later briefs.
5. **Cross-review round.** Send each expert the outputs it depends on or conflicts with, and ask it to confirm, correct or object. Example: give the site advisor's rent figures to the financial modeling analyst.
6. **Resolve conflicts**:
   - A [Verified] source beats [Reported], which beats [Estimate].
   - When the experts' own domains disagree (e.g. legal vs. marketing), the domain owner's view wins on its own topic.
   - If the conflict is still unresolved, present both views and the decision the consultant has to make.
7. **Synthesize.** Use skill `executive-synthesis`.
8. **Log** the decision in `deliverables/decision-log.md`.

## Expert brief template
```text
You are being consulted as <ROLE> (<ID>) on the Fort Lauderdale music store project.
Context: <2–5 lines of what is already known or decided, with numbers>
Your question: <one specific question>
Inputs from other experts: <pasted outputs or "none">
Constraints: <budget, timeline, model A/B, assumptions to use>
Deliver: Standard Expert Response (Answer, Analysis, Assumptions, Risks, Handoffs, Sources) in ≤ <N> words.
```

## Decision log entry
```markdown
### <YYYY-MM-DD> — <decision title>
- Question: …
- Panel: <IDs>
- Decision / recommendation: …
- Key assumptions: …
- Open items: …
```
