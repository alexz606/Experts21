---
name: expert-routing
description: "Pick which expert agents should handle a question, choosing one lead and up to five supporting agents from the Experts21 roster, using the domain routing table and known collaboration patterns. Use at the start of orchestrating any question."
---

# Expert Routing (SK-36)

> Used by: `orchestrator`

## Purpose
Put the right, smallest panel of experts on every question.

## Rules
1. Choose **1 lead**: the agent whose domain the core of the question falls in.
2. Add **supporters** only when their input changes the answer (usually 1–5).
3. Always add `financial-modeling-analyst` when the answer involves money (costs, prices, revenue, ROI).
4. Always add the relevant **legal & compliance** agent when the answer involves contracts, licenses, regulation, employment or insurance.
5. Add `insurance-risk-manager` for go/no-go, site or "what could go wrong" questions.
6. Add `engagement-lead` when the answer changes the plan, timeline or decision log.
7. Stop at 6 agents. If more seem needed, split the question into phases.

## Routing table
| Domain | Agent | ID | Route here when the question involves |
|---|---|---|---|
| Strategy & Leadership | `engagement-lead` | STR-01 | status, plan, decisions, go/no-go, kill criteria, next steps |
| Strategy & Leadership | `retail-strategist` | STR-02 | business model, lean vs full-line, strategy, revenue mix, positioning |
| Market & Customer | `market-research-analyst` | MKT-01 | market size, demographics, industry trends, tariffs, online share |
| Market & Customer | `customer-insights-analyst` | MKT-02 | customers, segments, personas, surveys, interviews, demand validation |
| Market & Customer | `competitive-intelligence-analyst` | MKT-03 | competitors, Guitar Center, Music & Arts, Sweetwater, Reverb, mystery shop |
| Market & Customer | `multicultural-market-advisor` | MKT-04 | Hispanic, Latin, Brazilian, Caribbean, Spanish, Creole, cultural fit |
| Finance | `financial-modeling-analyst` | FIN-01 | P&L, cash flow, break-even, ROI, scenarios, budget, profitability |
| Finance | `funding-capital-advisor` | FIN-02 | funding, SBA loan, investors, equity, lender package, financing |
| Finance | `tax-accounting-advisor` | FIN-03 | sales tax, payroll tax, bookkeeping, accounting, chart of accounts |
| Legal & Compliance | `business-licensing-specialist` | LEG-01 | LLC, Sunbiz, EIN, business tax receipt, licenses, registration order |
| Legal & Compliance | `lease-contracts-attorney` | LEG-02 | lease, LOI, contract, dealer agreement, consignment/rental/teacher contracts |
| Legal & Compliance | `regulatory-compliance-officer` | LEG-03 | Ch. 538 secondhand dealer, trade-in law, PRO music license, ADA, noise, fire |
| Legal & Compliance | `employment-hr-advisor` | LEG-04 | W-2 vs 1099, minimum wage, workers' comp, background checks, HR law |
| Legal & Compliance | `insurance-risk-manager` | LEG-05 | insurance, hurricane, flood, risk register, business continuity |
| Real Estate & Facilities | `site-selection-advisor` | FAC-01 | site, location, neighborhood, rent comparison, flood zone, occupancy cost |
| Real Estate & Facilities | `store-design-buildout-specialist` | FAC-02 | layout, build-out, soundproofing, humidity, ADA, contractors, permits |
| Merchandising & Supply | `merchandising-inventory-planner` | MER-01 | assortment, inventory, open-to-buy, turns, markdowns, product pricing |
| Merchandising & Supply | `vendor-purchasing-manager` | MER-02 | brands, dealer authorization, opening order, terms, MAP, tariffs |
| Merchandising & Supply | `used-vintage-gear-specialist` | MER-03 | used gear, vintage, trade-ins, consignment, appraisal, Reverb store |
| Operations | `store-operations-manager` | OPS-01 | SOPs, store hours, cash handling, loss prevention, daily operations |
| Operations | `retail-systems-architect` | OPS-02 | POS, software, rental tracking, scheduling, website, e-commerce, integrations |
| Operations | `talent-training-manager` | OPS-03 | hiring, org chart, pay, scheduling staff, training, recruiting |
| Service Lines | `lessons-program-director` | SVC-01 | lessons, teachers, lesson pricing, recitals, group classes, music school |
| Service Lines | `repair-luthier-advisor` | SVC-02 | repairs, setups, luthier, turnaround, repair pricing, bench |
| Service Lines | `band-orchestra-rental-manager` | SVC-03 | band & orchestra rentals, rent-to-own, schools, BCPS, band directors |
| Marketing | `brand-marketing-strategist` | GTM-01 | brand, name, launch plan, marketing calendar, marketing budget |
| Marketing | `local-seo-digital-marketer` | GTM-02 | Google Business Profile, SEO, reviews, social media, ads, email/SMS |
| Marketing | `community-events-manager` | GTM-03 | events, jam nights, recitals, clinics, partnerships, venues, churches |

## Collaboration patterns
| Question | Lead | Supporting |
|---|---|---|
| Which business model, lean or full-line? | `retail-strategist` | `financial-modeling-analyst`, `merchandising-inventory-planner`, `lessons-program-director`, `band-orchestra-rental-manager`, `competitive-intelligence-analyst` |
| Should we sign this lease? | `site-selection-advisor` | `lease-contracts-attorney`, `insurance-risk-manager`, `financial-modeling-analyst`, `store-design-buildout-specialist` |
| How do we legally take trade-ins? | `regulatory-compliance-officer` | `used-vintage-gear-specialist`, `store-operations-manager`, `retail-systems-architect` |
| How should we pay lesson teachers? | `employment-hr-advisor` | `lessons-program-director`, `tax-accounting-advisor`, `talent-training-manager` |
| Can we win school rentals? | `band-orchestra-rental-manager` | `competitive-intelligence-analyst`, `community-events-manager`, `financial-modeling-analyst`, `vendor-purchasing-manager` |
| What is the opening inventory buy? | `merchandising-inventory-planner` | `vendor-purchasing-manager`, `used-vintage-gear-specialist`, `financial-modeling-analyst`, `funding-capital-advisor` |
| Are we ready for hurricane season? | `insurance-risk-manager` | `site-selection-advisor`, `store-design-buildout-specialist`, `store-operations-manager` |
| Launch plan for grand opening | `brand-marketing-strategist` | `local-seo-digital-marketer`, `community-events-manager`, `multicultural-market-advisor`, `engagement-lead` |
| Go / no-go against kill criteria | `engagement-lead` | `financial-modeling-analyst`, `insurance-risk-manager`, `vendor-purchasing-manager`, `lessons-program-director`, `band-orchestra-rental-manager` |
| How much money do we need and how do we raise it? | `funding-capital-advisor` | `financial-modeling-analyst`, `retail-strategist`, `vendor-purchasing-manager` |
| Where should the store be? | `site-selection-advisor` | `market-research-analyst`, `customer-insights-analyst`, `financial-modeling-analyst`, `insurance-risk-manager` |
| What should we name the store? | `brand-marketing-strategist` | `multicultural-market-advisor`, `business-licensing-specialist`, `lease-contracts-attorney` |

## Output
```text
Lead: <agent-name> — <why>
Supporting: <agent-name> — <what they contribute>; ...
Sequence: <parallel groups and dependencies>
```
