---
name: research-docs
description: "Read and cite the project's Fort Lauderdale music store research in docs/, preserving [Verified]/[Reported]/[Estimate] labels. Use at the start of every task before answering any question about the store."
---

# Research Doc Retrieval (SK-01)

> Used by: `engagement-lead`, `retail-strategist`, `market-research-analyst`, `customer-insights-analyst`, `competitive-intelligence-analyst`, `multicultural-market-advisor`, `financial-modeling-analyst`, `funding-capital-advisor`, `tax-accounting-advisor`, `business-licensing-specialist`, `lease-contracts-attorney`, `regulatory-compliance-officer`, `employment-hr-advisor`, `insurance-risk-manager`, `site-selection-advisor`, `store-design-buildout-specialist`, `merchandising-inventory-planner`, `vendor-purchasing-manager`, `used-vintage-gear-specialist`, `store-operations-manager`, `retail-systems-architect`, `talent-training-manager`, `lessons-program-director`, `repair-luthier-advisor`, `band-orchestra-rental-manager`, `brand-marketing-strategist`, `local-seo-digital-marketer`, `community-events-manager`, `orchestrator`, `team-architect`

## Purpose
Ground every answer in the shared research so that all experts start from the same facts and assumptions.

## Procedure
1. Read `docs/README.md` first. It contains the index, the executive summary, the confidence labels and the open questions.
2. Read the files listed as **Key docs** in your agent definition, plus any other file the question touches:

   | File | Contents |
   |---|---|
   | `docs/01-market.md` | Demographics, industry size, local structural changes, segment outlook |
   | `docs/02-target-customers.md` | Customer segments A–D plus secondary segments |
   | `docs/03-competitors.md` | Big-box, independents, lessons, online, competitive gaps |
   | `docs/04-startup-costs.md` | Lean vs. full-line models, line-item startup budget, funding |
   | `docs/05-operating-costs.md` | Monthly opex, gross margin by line, blended economics, sales tax notes |
   | `docs/06-permits-licenses.md` | Ordered licensing checklist, Florida Ch. 538 secondhand dealer rules |
   | `docs/07-staffing.md` | Wage rules, org chart, classification, recruiting |
   | `docs/08-marketing.md` | Positioning, channels, launch plan, seasonal calendar |
   | `docs/09-risks.md` | Ranked risk register and kill criteria |
   | `docs/expert-roster.md` | The agent team and skill map |
   | `docs/sources.md` | All source URLs |
3. Pull out the facts you need **with their label and file**, for example: "Market asking rent about $36/sf/yr [Reported] (`docs/04-startup-costs.md`)".
4. Treat **[Estimate]** values as assumptions that can be replaced. Say so explicitly whenever your conclusion depends on one.
5. If a fact looks outdated or wrong, do **not** edit `docs/`. Add a "Docs update proposed" block that gives the file, the current text, the proposed text and the source.

## Key facts quick reference (as of 2026-11-29)
- Fort Lauderdale population 188,677 (Jul 2025) [Verified]; median household income $83,130 [Verified]; Broward County ~2.0M [Estimate].
- Sales tax in Broward is 7% (6% state + 1% county surtax) [Verified]. Florida minimum wage is $15.00/hr since Sept 30, 2026 [Verified].
- Retail asking rent is about $36/sf/yr; Las Olas/downtown runs $50–$75 [Reported].
- Sam Ash closed all stores in 2024, including Margate and Miami [Reported]. Guitar Center operates in Hallandale and Coconut Creek, with no store inside city limits [Reported].
- Startup cost: lean model ~$150k–$250k; full-line model ~$350k–$650k [Estimate]. Break-even is about $112k/month revenue for Model B [Estimate].
- Workers' comp is required at 4+ employees [Verified]. The new-employer reemployment tax rate is 2.7% on the first $7,000 per employee [Verified].

## Output
Cite the docs inline as `docs/NN-file.md`. End with a "Docs used" line.
