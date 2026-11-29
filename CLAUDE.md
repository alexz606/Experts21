# Experts21: Fort Lauderdale Music Store Advisory Team

This project is a team of Claude Code **expert subagents** and shared **skills** that advise a consultant planning an independent musical instrument store in **Fort Lauderdale, Florida** (Broward County). The shared research is in `docs/`. Start with `docs/README.md`.

## How to use the team
- **Best: run the session as the orchestrator.** Use `claude --agent orchestrator`, then ask any question. Running as the main agent, the orchestrator calls the experts itself through the Agent tool: 1 lead plus 1–5 supporters in parallel, then a cross-review round. It returns **one combined answer** with the panel, any disagreements and next steps.
- **From a normal session:** "Use the orchestrator agent to decide whether we should open the lean or the full-line model." When the orchestrator runs as a background subagent, it may not have the Agent tool. In that case it returns a **panel and expert briefs** instead.
  - **Main conversation:** when that happens, run each brief with the named expert subagent (in parallel where independent), send the results back to the orchestrator (SendMessage), and pass on its final combined answer.
- **Ask one expert directly** when the question clearly belongs to one domain: `@agent-lease-contracts-attorney review this LOI`, or "Use the financial-modeling-analyst agent to …".
- **Use a skill directly** as a slash command, e.g. `/financial-modeling`, `/compliance-checklist`, `/competitor-profiling`.
- **Change the team** with the `team-architect` agent: "Use the team-architect agent to add an expert on piano sales," or "improve the lessons-program-director's output format."

## Team (30 agents, in `.claude/agents/`)
| ID | Agent | Role |
|---|---|---|
| ORCH | `orchestrator` | Routes any question to the right experts and merges their answers |
| META | `team-architect` | Creates and improves agents and skills, and validates the team |
| STR-01 | `engagement-lead` | Engagement Lead / Chief of Staff |
| STR-02 | `retail-strategist` | Retail Business Strategist |
| MKT-01 | `market-research-analyst` | Market Research Analyst |
| MKT-02 | `customer-insights-analyst` | Customer Insights Analyst |
| MKT-03 | `competitive-intelligence-analyst` | Competitive Intelligence Analyst |
| MKT-04 | `multicultural-market-advisor` | Multicultural Market Advisor |
| FIN-01 | `financial-modeling-analyst` | Financial Planning & Modeling Analyst |
| FIN-02 | `funding-capital-advisor` | Funding & Capital Advisor |
| FIN-03 | `tax-accounting-advisor` | Tax & Accounting Advisor |
| LEG-01 | `business-licensing-specialist` | Business Formation & Licensing Specialist |
| LEG-02 | `lease-contracts-attorney` | Commercial Lease & Contracts Attorney |
| LEG-03 | `regulatory-compliance-officer` | Regulatory Compliance Officer |
| LEG-04 | `employment-hr-advisor` | Employment Law & HR Compliance Advisor |
| LEG-05 | `insurance-risk-manager` | Insurance & Risk Manager |
| FAC-01 | `site-selection-advisor` | Site Selection & Commercial Real Estate Advisor |
| FAC-02 | `store-design-buildout-specialist` | Store Design & Build-Out Specialist |
| MER-01 | `merchandising-inventory-planner` | Merchandising & Inventory Planner |
| MER-02 | `vendor-purchasing-manager` | Vendor Relations & Purchasing Manager |
| MER-03 | `used-vintage-gear-specialist` | Used & Vintage Gear Specialist |
| OPS-01 | `store-operations-manager` | Store Operations Manager |
| OPS-02 | `retail-systems-architect` | Retail Technology & Systems Architect |
| OPS-03 | `talent-training-manager` | Talent Acquisition & Training Manager |
| SVC-01 | `lessons-program-director` | Lessons Program Director |
| SVC-02 | `repair-luthier-advisor` | Repair & Luthier Services Advisor |
| SVC-03 | `band-orchestra-rental-manager` | Band & Orchestra Rental Program Manager |
| GTM-01 | `brand-marketing-strategist` | Brand & Marketing Strategist |
| GTM-02 | `local-seo-digital-marketer` | Local SEO & Digital Marketing Specialist |
| GTM-03 | `community-events-manager` | Community, Events & Partnerships Manager |

The full job descriptions and the skill map are in `docs/expert-roster.md`.

## Skills (39, in `.claude/skills/<name>/SKILL.md`)
- **Core (every expert):** `research-docs`, `web-research-verification`.
- **Specialist (shared across experts):** financial modeling, Florida regulation and tax, leases and contracts, inventory and pricing, store layout, SOPs, systems, staffing, school partnerships, marketing and more.
- **Coordination and meta:** `expert-routing`, `multi-agent-orchestration`, `executive-synthesis`, `agent-authoring`, `skill-authoring`, `team-sync`.

Each agent preloads its skills through the `skills:` field in its frontmatter, which injects the full skill content when the agent starts.

## Conventions (all agents)
- **Confidence labels:** [Verified] = official or primary source; [Reported] = trade press, news or broker; [Estimate] = assumption. Never present an estimate as fact.
- **Standard Expert Response:** Answer → Analysis → Assumptions → Risks → Handoffs → Sources.
- **Handoffs:** experts don't call each other. They list `→ <agent-name>: <question>`, and the orchestrator routes it.
- **Outputs:** long deliverables go to `deliverables/<agent-name>/YYYY-MM-DD-<slug>.md`. Decisions go in `deliverables/decision-log.md`.
- **Read-only research:** agents don't edit `docs/` or `.claude/`; they propose changes. Only `team-architect` edits the team.
- **Privacy:** never include the consultant's or client's personal details in web searches.
- Legal, tax and finance outputs are general information, not professional advice. They flag items for a Florida-licensed attorney or CPA.

## Layout
```text
CLAUDE.md                  this file
docs/                      research (01–09), sources, expert-roster.md
.claude/agents/            30 subagent definitions
.claude/skills/            39 skills (team-sync/scripts/validate_team.py = validator)
.claude/team-changelog.md  change log for agents/skills
deliverables/              agent outputs and the decision log
```

## Maintaining the team
After any change to agents or skills, run:
```bash
python3 .claude/skills/team-sync/scripts/validate_team.py
```
