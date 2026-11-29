# How to Talk to Your Experts

This guide shows how to put questions to the Experts21 team: through the orchestrator (several experts, one answer), to one specific expert, or to the whole team. Agent names are listed in [expert-roster.md](expert-roster.md) and [CLAUDE.md](../CLAUDE.md).

## Two ways to start a session

| Mode | How | When to use it |
|---|---|---|
| **Orchestrator as the session (recommended)** | Run `claude --agent orchestrator` in the project folder, then type your question | Any question that spans several domains. The orchestrator calls the experts itself, in parallel. |
| **Normal session** | Run `claude` (or open the project in the app) and name the agent in your prompt | Quick questions to one expert, or when you want to direct the work yourself |

> In a normal session, when the orchestrator runs as a background helper it can't call experts itself. It returns a panel and ready-to-run briefs, and the main conversation runs them and hands the results back (see `CLAUDE.md`). You get one combined answer either way; it just takes an extra step.

---

## 1. Multi-expert prompts (coordinated through the orchestrator)

Each prompt below is written to bring in several experts. The orchestrator decides the final panel, but these are the experts you should expect to see in its **Panel** table. In a normal session, start each prompt with **"Use the orchestrator agent to…"**. In an orchestrator session, paste the prompt as written.

### Example 1: Choosing the business model
```text
Decide whether we should open with Model A (lean boutique: used/vintage, repairs, lessons)
or Model B (full-line store with band & orchestra rentals), or start with A and grow
into B by year 2. Assume about $300k of available capital including loans. Give me
3-year cash flow for each option, the minimum cash point, which kill criteria each
option is most at risk of failing, and a clear recommendation.
```
**Expected panel:** `retail-strategist` (lead), `financial-modeling-analyst`, `merchandising-inventory-planner`, `lessons-program-director`, `band-orchestra-rental-manager`, `insurance-risk-manager`.

### Example 2: Evaluating a specific site and lease
```text
We found a 2,400 sf space on N Federal Hwy in Flagler Village: $34/sf base, NNN
estimated at $9/sf, 5-year term, 3% annual escalations, 2 months free rent, $15/sf TI
allowance, personal guarantee required. Should we sign? Score the site, compute the
occupancy cost ratio against our projected revenue, flag the riskiest lease clauses
and what to negotiate, and check flood-zone and insurance implications.
```
**Expected panel:** `site-selection-advisor` (lead), `lease-contracts-attorney`, `financial-modeling-analyst`, `insurance-risk-manager`, `store-design-buildout-specialist`.

### Example 3: Launching a used-gear and trade-in program legally
```text
We want to accept used-guitar trade-ins and consignment from the first day we open.
Design the program end to end: what Florida Chapter 538 requires, the trade-in and
consignment workflow at the counter, how we price offers against Reverb, what our POS
must capture for police reporting, and the contract terms for consignors. Give me a
launch checklist with owners.
```
**Expected panel:** `regulatory-compliance-officer` (lead), `used-vintage-gear-specialist`, `store-operations-manager`, `retail-systems-architect`, `lease-contracts-attorney`.

### Example 4: Winning back-to-school season
```text
Our target opening is May next year. Build the plan to win Broward County Public Schools
band and orchestra business for the fall: which schools to target first, how big the
rental fleet should be and how to finance it, rental pricing and rent-to-own terms,
the July–August marketing and rental-night calendar, and staffing for the peak.
Include the expected first-year rental revenue and payback.
```
**Expected panel:** `band-orchestra-rental-manager` (lead), `financial-modeling-analyst`, `vendor-purchasing-manager`, `community-events-manager`, `brand-marketing-strategist`, `talent-training-manager`.

**Tips for multi-expert prompts**
- Give **numbers and constraints** (budget, dates, square footage, Model A or B). The experts build on them instead of guessing.
- Say **what you want back** (a recommendation, a checklist, a cash-flow table).
- Ask for **"show where the experts disagreed"** if you want to see the trade-offs.
- Add **"save the result to deliverables"** to keep a copy and log the decision in `deliverables/decision-log.md`.

---

## 2. Asking one specific expert

Use this when the question clearly belongs to one domain. There are three ways to do it in a normal session.

**a) @-mention the agent** (type `@` and pick it from the list):
```text
@agent-lease-contracts-attorney Review the attached LOI and give me a red/yellow/green
table of the clauses, plus my top 5 negotiation asks.
```

**b) Name it in plain language:**
```text
Use the tax-accounting-advisor agent to tell me which of our revenue lines are subject
to Florida sales tax: instrument sales, rentals, lessons, repair parts and repair labor.
```
```text
Use the competitive-intelligence-analyst agent to build a mystery-shop plan for
Guitar Center Hallandale and Coconut Creek.
```

**c) Run a whole session as that expert:**
```bash
claude --agent financial-modeling-analyst
```
Then every message goes straight to that expert. For example: "Build the Model B break-even with rent at $40/sf instead of $36/sf."

**Bonus: use a skill directly** without an agent, as a slash command:
```text
/compliance-checklist
/pricing-margin-analysis Price a starter guitar bundle: guitar cost $180, MAP $299, plus setup and 4 lessons
```

---

## 3. Asking the whole team

The orchestrator normally keeps panels small (1 lead + up to 5 experts) so answers stay focused. To get a **full-team review**, say so explicitly and let it work in phases. This takes longer and uses more resources, so save it for milestone reviews.

**Whole-team go/no-go review:**
```text
Run a full-team readiness review of the plan as it stands. Consult every expert on the
team in phases, one domain at a time (Strategy, Market & Customer, Finance, Legal &
Compliance, Real Estate & Facilities, Merchandising, Operations, Service Lines,
Marketing). Ask each expert for: (1) the status of their area, (2) their top risk,
(3) the one decision they need from me. Then give me one combined go/no-go assessment
against the kill criteria, the 10 most important open decisions ranked, and a 90-day
action plan with owners. Save it to deliverables.
```

**Lighter version: one representative per domain:**
```text
Ask one lead expert from each domain for their single biggest concern about opening
by next May, then combine those into one prioritized risk list with recommended actions.
```

**Team maintenance** (talks to the team itself, not the business question):
```text
Use the team-architect agent to audit the team: run the validator, look at recent
deliverables, and propose improvements to any agent or skill that is underperforming.
```

---

## Quick reference

| I want to… | Say / run |
|---|---|
| Get one answer from several experts | `claude --agent orchestrator`, then ask, or "Use the orchestrator agent to…" |
| Ask a single expert | `@agent-<name> …`, or "Use the <name> agent to…", or `claude --agent <name>` |
| Get the whole team's view | Ask the orchestrator for a "full-team review in phases, one domain at a time" |
| Use one procedure directly | `/<skill-name> …` |
| Add or improve an expert | "Use the team-architect agent to…" |
