# Expert Roster: Fort Lauderdale Music Store Advisory Team

This roster lists the expert agents a consultant would want for planning and launching an independent music store in Fort Lauderdale, FL. It is based on the research in this folder ([README](README.md)). Each role is implemented as a Claude Code subagent in `.claude/agents/`, and each skill as a project skill in `.claude/skills/<skill-name>/SKILL.md`. Skills are defined once and **shared** by several agents through each agent's `skills:` list.

**30 agents** (28 domain experts + orchestrator + team architect) · **39 skills** (2 core skills shared by every expert, 33 specialist skills, 4 coordination/meta skills).

## How to read this

- **ID** (e.g. `FIN-01`) is the roster identifier. **Agent** is the subagent name and file (`.claude/agents/<agent>.md`).
- **Key docs** lists the research files each agent loads first (numbers match `docs/NN-*.md`).
- Skills are listed per agent in Part 1 and per skill in Part 2 (the *Used by* column). Both lists are generated from the agents' `skills:` frontmatter.
- Each agent's model ("brain"), first name and personality are listed in [agent-brains.md](agent-brains.md). Each agent's own documents live in `knowledge/<agent-name>/`.
- Ask the **`orchestrator`** any question. It assembles the right panel of experts and returns one combined answer. `engagement-lead` (STR-01) manages the overall plan and decision log.

## Part 1: Agents


### Strategy & Leadership

| ID | Role | Agent | One-line job description | Key docs | Specialist skills |
|---|---|---|---|---|---|
| STR-01 | **Engagement Lead / Chief of Staff** | `engagement-lead` | Runs the advisory team: assigns questions, merges agent outputs into recommendations for the consultant, and tracks open questions, decisions and kill criteria. | README, 09, expert-roster | `executive-synthesis`, `multi-agent-orchestration`, `project-planning`, `lender-package-prep`, `risk-assessment` |
| STR-02 | **Retail Business Strategist** | `retail-strategist` | Chooses the business model (lean boutique vs. full-line + rentals), the revenue mix and the competitive positioning that leans on service lines over price. | 01, 03, 04, 05 | `executive-synthesis`, `financial-modeling`, `customer-segmentation`, `competitor-profiling`, `risk-assessment`, `pricing-margin-analysis`, `brand-positioning` |

### Market & Customer

| ID | Role | Agent | One-line job description | Key docs | Specialist skills |
|---|---|---|---|---|---|
| MKT-01 | **Market Research Analyst** | `market-research-analyst` | Sizes the Fort Lauderdale/Broward opportunity with Census, NAMM and IBISWorld data and tracks industry trends such as tariffs and the shift to online sales. | 01 | `executive-synthesis`, `demographic-labor-data` |
| MKT-02 | **Customer Insights Analyst** | `customer-insights-analyst` | Builds and validates the customer segments (parents, adult learners, gigging players, collectors, churches) through surveys and interviews. | 02 | `demographic-labor-data`, `customer-segmentation`, `survey-interview-design` |
| MKT-03 | **Competitive Intelligence Analyst** | `competitive-intelligence-analyst` | Profiles and mystery-shops Guitar Center, Music & Arts, local independents, School of Rock and online players, and maps the gaps the store can exploit. | 03 | `competitor-profiling` |
| MKT-04 | **Multicultural Market Advisor** | `multicultural-market-advisor` | Covers the Hispanic, Brazilian and Caribbean communities: product mix (Latin percussion, nylon-string, cuatro), language needs and culturally fitting outreach. | 02, 07, 08 | `demographic-labor-data`, `customer-segmentation`, `survey-interview-design`, `brand-positioning`, `bilingual-content`, `event-planning` |

### Finance

| ID | Role | Agent | One-line job description | Key docs | Specialist skills |
|---|---|---|---|---|---|
| FIN-01 | **Financial Planning & Modeling Analyst** | `financial-modeling-analyst` | Builds the startup budget, 3-year P&L, cash-flow forecast, break-even and scenario models for both store models. | 04, 05 | `executive-synthesis`, `financial-modeling`, `cost-estimation`, `lender-package-prep`, `florida-tax-calculation`, `commercial-real-estate-analysis`, `inventory-open-to-buy`, `pricing-margin-analysis`, `workforce-planning` |
| FIN-02 | **Funding & Capital Advisor** | `funding-capital-advisor` | Puts together the capital stack (owner equity, SBA 7(a)/504, vendor floor-plan, rental-fleet financing) and prepares the lender package. | 04, 09 | `financial-modeling`, `lender-package-prep`, `risk-assessment`, `vendor-evaluation` |
| FIN-03 | **Tax & Accounting Advisor** | `tax-accounting-advisor` | Sets up the books and handles Florida sales and use tax (7% Broward; rentals, lessons, repair labor), payroll and reemployment tax, and the chart of accounts. | 05, 06 | `florida-tax-calculation`, `florida-regulatory-lookup`, `compliance-checklist`, `worker-classification`, `retail-systems-selection` |

### Legal & Compliance

| ID | Role | Agent | One-line job description | Key docs | Specialist skills |
|---|---|---|---|---|---|
| LEG-01 | **Business Formation & Licensing Specialist** | `business-licensing-specialist` | Takes the store through Sunbiz entity and DBA filing, EIN, FDOR registration, the city and county Business Tax Receipts, and BCPS vendor registration, in the right order. | 06 | `project-planning`, `florida-regulatory-lookup`, `compliance-checklist`, `school-partnerships` |
| LEG-02 | **Commercial Lease & Contracts Attorney** | `lease-contracts-attorney` | Reviews and negotiates the lease (TI allowance, CAM caps, free rent, personal guarantee), dealer agreements, consignment, rental and teacher contracts. | 04, 06, 09 | `florida-regulatory-lookup`, `contract-lease-review`, `commercial-real-estate-analysis` |
| LEG-03 | **Regulatory Compliance Officer** | `regulatory-compliance-officer` | Owns ongoing compliance: Florida Ch. 538 secondhand dealer rules, PRO music licensing for events, ADA, the noise ordinance and fire and occupancy rules. | 06, 09 | `florida-regulatory-lookup`, `compliance-checklist`, `risk-assessment`, `sop-design` |
| LEG-04 | **Employment Law & HR Compliance Advisor** | `employment-hr-advisor` | Advises on whether teachers are W-2 or 1099, the $15 Florida minimum wage, workers' comp thresholds, background checks for staff who work with minors, and I-9 and new-hire reporting. | 06, 07 | `florida-tax-calculation`, `florida-regulatory-lookup`, `compliance-checklist`, `contract-lease-review`, `worker-classification`, `workforce-planning` |
| LEG-05 | **Insurance & Risk Manager** | `insurance-risk-manager` | Designs coverage (BOP, flood, windstorm, business interruption, inventory, liability), runs the risk register and writes the hurricane plan. | 05, 09 | `executive-synthesis`, `cost-estimation`, `florida-regulatory-lookup`, `risk-assessment`, `hurricane-insurance-planning`, `commercial-real-estate-analysis` |

### Real Estate & Facilities

| ID | Role | Agent | One-line job description | Key docs | Specialist skills |
|---|---|---|---|---|---|
| FAC-01 | **Site Selection & Commercial Real Estate Advisor** | `site-selection-advisor` | Shortlists and scores sites on rent, NNN/CAM, flood zone, building age, traffic, parking and nearness to schools and venues. | 01, 04, 09 | `financial-modeling`, `demographic-labor-data`, `contract-lease-review`, `risk-assessment`, `hurricane-insurance-planning`, `commercial-real-estate-analysis` |
| FAC-02 | **Store Design & Build-Out Specialist** | `store-design-buildout-specialist` | Plans the layout, soundproofed lesson rooms, humidified acoustic room, repair bench and ADA compliance, and manages build-out permits and contractors. | 04, 06 | `project-planning`, `cost-estimation`, `florida-regulatory-lookup`, `hurricane-insurance-planning`, `store-layout-planning` |

### Merchandising & Supply

| ID | Role | Agent | One-line job description | Key docs | Specialist skills |
|---|---|---|---|---|---|
| MER-01 | **Merchandising & Inventory Planner** | `merchandising-inventory-planner` | Sets the category mix, open-to-buy, turnover targets (2–3+ turns a year) and markdown and aging rules so inventory doesn't tie up cash. | 01, 05, 09 | `financial-modeling`, `risk-assessment`, `store-layout-planning`, `inventory-open-to-buy`, `pricing-margin-analysis`, `vendor-evaluation`, `retail-systems-selection`, `seasonal-campaign-planning` |
| MER-02 | **Vendor Relations & Purchasing Manager** | `vendor-purchasing-manager` | Secures authorized-dealer status, negotiates opening orders, terms, MAP and return rights, and watches tariff-driven cost changes. | 03, 04, 09 | `contract-lease-review`, `inventory-open-to-buy`, `pricing-margin-analysis`, `vendor-evaluation` |
| MER-03 | **Used & Vintage Gear Specialist** | `used-vintage-gear-specialist` | Runs trade-ins, consignment and appraisals, prices used gear against Reverb, and manages the Reverb storefront. | 01, 05, 06 | `competitor-profiling`, `contract-lease-review`, `inventory-open-to-buy`, `pricing-margin-analysis`, `used-gear-appraisal`, `sop-design`, `bilingual-content` |

### Operations

| ID | Role | Agent | One-line job description | Key docs | Specialist skills |
|---|---|---|---|---|---|
| OPS-01 | **Store Operations Manager** | `store-operations-manager` | Writes the day-to-day SOPs: opening and closing, cash handling, loss prevention, store hours, service-desk workflow and seasonal readiness. | 05, 07, 09 | `project-planning`, `compliance-checklist`, `hurricane-insurance-planning`, `store-layout-planning`, `sop-design`, `retail-systems-selection`, `workforce-planning`, `hiring-training-design` |
| OPS-02 | **Retail Technology & Systems Architect** | `retail-systems-architect` | Picks and connects the POS and inventory system, rental tracking, lesson scheduling, website/e-commerce and the Reverb sync. | 04, 05 | `cost-estimation`, `inventory-open-to-buy`, `vendor-evaluation`, `retail-systems-selection` |
| OPS-03 | **Talent Acquisition & Training Manager** | `talent-training-manager` | Designs the org chart, pay bands and seasonal staffing, hires musician-salespeople and techs, and runs vendor product training. | 07 | `cost-estimation`, `florida-tax-calculation`, `demographic-labor-data`, `worker-classification`, `sop-design`, `workforce-planning`, `hiring-training-design` |

### Service Lines

| ID | Role | Agent | One-line job description | Key docs | Specialist skills |
|---|---|---|---|---|---|
| SVC-01 | **Lessons Program Director** | `lessons-program-director` | Designs the lesson program (pricing, teacher model, scheduling, recitals, adult group classes) to reach 150–250 weekly students. | 02, 05, 07 | `financial-modeling`, `customer-segmentation`, `survey-interview-design`, `competitor-profiling`, `worker-classification`, `store-layout-planning`, `pricing-margin-analysis`, `sop-design`, `retail-systems-selection`, `workforce-planning`, `hiring-training-design`, `school-partnerships`, `event-planning` |
| SVC-02 | **Repair & Luthier Services Advisor** | `repair-luthier-advisor` | Defines the repair menu, prices and turnaround standards, bench setup and tools, and outside repair partnerships for brass and woodwind. | 03, 05 | `financial-modeling`, `competitor-profiling`, `store-layout-planning`, `pricing-margin-analysis`, `used-gear-appraisal`, `sop-design`, `hiring-training-design` |
| SVC-03 | **Band & Orchestra Rental Program Manager** | `band-orchestra-rental-manager` | Builds the rent-to-own fleet and contracts, BCPS band-director relationships, rental nights and loaner and repair service for schools. | 02, 03, 05, 08 | `financial-modeling`, `survey-interview-design`, `competitor-profiling`, `contract-lease-review`, `pricing-margin-analysis`, `vendor-evaluation`, `sop-design`, `retail-systems-selection`, `school-partnerships`, `seasonal-campaign-planning` |

### Marketing

| ID | Role | Agent | One-line job description | Key docs | Specialist skills |
|---|---|---|---|---|---|
| GTM-01 | **Brand & Marketing Strategist** | `brand-marketing-strategist` | Owns brand positioning, the launch plan, the yearly marketing calendar and budget allocation across channels. | 08 | `project-planning`, `cost-estimation`, `customer-segmentation`, `brand-positioning`, `local-seo-marketing`, `bilingual-content`, `event-planning`, `seasonal-campaign-planning` |
| GTM-02 | **Local SEO & Digital Marketing Specialist** | `local-seo-digital-marketer` | Runs the Google Business Profile, review generation, local search, social and video content, the email and SMS list, and website conversion. | 08 | `used-gear-appraisal`, `retail-systems-selection`, `brand-positioning`, `local-seo-marketing`, `bilingual-content`, `seasonal-campaign-planning` |
| GTM-03 | **Community, Events & Partnerships Manager** | `community-events-manager` | Plans jam nights, clinics and recitals and builds partnerships with venues, School of Rock, churches and festivals. | 03, 08 | `survey-interview-design`, `school-partnerships`, `local-seo-marketing`, `bilingual-content`, `event-planning`, `seasonal-campaign-planning` |

*Every expert above also preloads the core skills `research-docs` and `web-research-verification`.*


### Coordination & meta agents

| ID | Role | Agent | One-line job description | Skills |
|---|---|---|---|---|
| ORCH | **Orchestrator** | `orchestrator` | Takes any question, decides which experts to bring in, has them work together, and returns one combined answer. | `research-docs`, `executive-synthesis`, `multi-agent-orchestration`, `risk-assessment`, `expert-routing` |
| META | **Team Architect (Meta Agent)** | `team-architect` | Creates new agents and skills and improves existing ones, keeping the whole team consistent and validated. | `research-docs`, `web-research-verification`, `agent-authoring`, `skill-authoring`, `team-sync` |

## Part 2: Skills

| ID | Skill (folder) | Description | Used by | # agents |
|---|---|---|---|---|
| SK-01 | **Research Doc Retrieval** (`research-docs`) | Read and cite the project's Fort Lauderdale music store research in docs/, preserving [Verified]/[Reported]/[Estimate] labels. Use at the start of every task before answering any question about the store. | All 28 experts + `orchestrator`, `team-architect` | 30 |
| SK-02 | **Web Research & Source Verification** (`web-research-verification`) | Find, verify and cite current external sources and label each claim [Verified], [Reported] or [Estimate]. Use whenever an answer needs facts that are missing from docs/ or may have changed since the research date. | All 28 experts + `team-architect` | 29 |
| SK-03 | **Executive Synthesis & Reporting** (`executive-synthesis`) | Turn analysis into a concise decision memo with a bottom line, recommendation, numbers, risks, confidence and next steps. Use when presenting conclusions to the consultant or merging several experts' findings. | `engagement-lead`, `retail-strategist`, `market-research-analyst`, `financial-modeling-analyst`, `insurance-risk-manager`, `orchestrator` | 6 |
| SK-04 | **Multi-Agent Orchestration** (`multi-agent-orchestration`) | Break a question into sub-tasks, brief the right expert agents, run them in parallel or in sequence, cross-check their outputs, resolve conflicts and keep a decision log. Use when a question needs more than one expert. | `engagement-lead`, `orchestrator` | 2 |
| SK-05 | **Project Planning & Timeline Management** (`project-planning`) | Build and maintain the pre-launch project plan with tasks, owners, durations, dependencies and the critical path. Use for questions about launch timing, sequencing or how long something will take. | `engagement-lead`, `business-licensing-specialist`, `store-design-buildout-specialist`, `store-operations-manager`, `brand-marketing-strategist` | 5 |
| SK-06 | **Financial Modeling** (`financial-modeling`) | Build P&L, monthly cash-flow, break-even, unit-economics and scenario models for the store and its revenue lines. Use for any question involving profitability, cash needs, pricing impact or what-if scenarios. | `retail-strategist`, `financial-modeling-analyst`, `funding-capital-advisor`, `site-selection-advisor`, `merchandising-inventory-planner`, `lessons-program-director`, `repair-luthier-advisor`, `band-orchestra-rental-manager` | 8 |
| SK-07 | **Cost Estimation & Budgeting** (`cost-estimation`) | Turn quotes, listings and benchmarks into line-item budgets with low/base/high ranges and contingency. Use when estimating startup, build-out, systems, staffing, marketing or insurance costs. | `financial-modeling-analyst`, `insurance-risk-manager`, `store-design-buildout-specialist`, `retail-systems-architect`, `talent-training-manager`, `brand-marketing-strategist` | 6 |
| SK-08 | **Funding & Lender Package Preparation** (`lender-package-prep`) | Prepare SBA 7(a)/504 loan applications, sources-and-uses tables and lender-ready business plan summaries, and compare financing options. Use when planning how to fund the store or preparing for lenders and investors. | `engagement-lead`, `financial-modeling-analyst`, `funding-capital-advisor` | 3 |
| SK-09 | **Florida Sales & Payroll Tax Calculation** (`florida-tax-calculation`) | Apply Florida and Broward sales/use tax rules and payroll tax (FICA, FUTA, Florida reemployment tax) to transactions, pricing and budgets. Use for any question about taxes collected or paid by the store. | `financial-modeling-analyst`, `tax-accounting-advisor`, `employment-hr-advisor`, `talent-training-manager` | 4 |
| SK-10 | **Demographic & Labor Data Analysis** (`demographic-labor-data`) | Pull and interpret Census/ACS demographics, BLS wage data and market-size data at city, county and metro level, including trade-area estimates. Use for market sizing, site selection or wage benchmarking. | `market-research-analyst`, `customer-insights-analyst`, `multicultural-market-advisor`, `site-selection-advisor`, `talent-training-manager` | 5 |
| SK-11 | **Customer Segmentation & Personas** (`customer-segmentation`) | Define, size and prioritize customer segments and personas with their needs, spending, lifetime value and channels. Use when deciding who to serve, what to offer them or how to reach them. | `retail-strategist`, `customer-insights-analyst`, `multicultural-market-advisor`, `lessons-program-director`, `brand-marketing-strategist` | 5 |
| SK-12 | **Survey & Interview Design** (`survey-interview-design`) | Design questionnaires and interview guides for parents, band directors, musicians, churches and other customers, then summarize the findings. Use when an assumption needs validating with real customers. | `customer-insights-analyst`, `multicultural-market-advisor`, `lessons-program-director`, `band-orchestra-rental-manager`, `community-events-manager` | 5 |
| SK-13 | **Competitor Profiling & Mystery Shopping** (`competitor-profiling`) | Profile competitors, plan lawful mystery shops and calls, compare prices, services and turnaround in a matrix, and map exploitable gaps. Use for any question about Guitar Center, Music & Arts, local independents, lesson schools or online sellers. | `retail-strategist`, `competitive-intelligence-analyst`, `used-vintage-gear-specialist`, `lessons-program-director`, `repair-luthier-advisor`, `band-orchestra-rental-manager` | 6 |
| SK-14 | **Florida & Local Regulatory Lookup** (`florida-regulatory-lookup`) | Look up and cite Florida Statutes and City of Fort Lauderdale, Broward County, FDOR and DFS rules, fees, forms and processes. Use for any legal, licensing, permitting, tax-registration or compliance question. | `tax-accounting-advisor`, `business-licensing-specialist`, `lease-contracts-attorney`, `regulatory-compliance-officer`, `employment-hr-advisor`, `insurance-risk-manager`, `store-design-buildout-specialist` | 7 |
| SK-15 | **Compliance Checklist & Calendar** (`compliance-checklist`) | Convert regulatory requirements into ordered pre-opening checklists and a recurring compliance calendar with owners and renewal dates. Use when planning licensing steps or tracking ongoing filings and renewals. | `tax-accounting-advisor`, `business-licensing-specialist`, `regulatory-compliance-officer`, `employment-hr-advisor`, `store-operations-manager` | 5 |
| SK-16 | **Contract & Lease Review** (`contract-lease-review`) | Review leases, dealer agreements, consignment, rental (rent-to-own) and teacher contracts; flag risky clauses red/yellow/green and draft term sheets and redlines. Use before signing or negotiating any agreement. This is not a substitute for a Florida-licensed attorney. | `lease-contracts-attorney`, `employment-hr-advisor`, `site-selection-advisor`, `vendor-purchasing-manager`, `used-vintage-gear-specialist`, `band-orchestra-rental-manager` | 6 |
| SK-17 | **Worker Classification Analysis** (`worker-classification`) | Apply IRS common-law, DOL/FLSA and Florida tests to decide whether workers, especially lesson teachers and repair techs, are W-2 employees or 1099 contractors, and compare engagement models. Use for teacher pay models or contractor questions. | `tax-accounting-advisor`, `employment-hr-advisor`, `talent-training-manager`, `lessons-program-director` | 4 |
| SK-18 | **Risk Assessment & Mitigation** (`risk-assessment`) | Maintain a risk register that scores likelihood × impact, assigns owners and mitigations, defines warning indicators, and checks kill criteria. Use when evaluating any decision's downside or running a go/no-go review. | `engagement-lead`, `retail-strategist`, `funding-capital-advisor`, `regulatory-compliance-officer`, `insurance-risk-manager`, `site-selection-advisor`, `merchandising-inventory-planner`, `orchestrator` | 8 |
| SK-19 | **Insurance & Hurricane Preparedness** (`hurricane-insurance-planning`) | Design the insurance program (BOP, property, windstorm, flood, business interruption, inventory, liability, workers' comp), check flood zones, and write the hurricane and continuity plan. Use for insurance, site risk or storm-season questions. | `insurance-risk-manager`, `site-selection-advisor`, `store-design-buildout-specialist`, `store-operations-manager` | 4 |
| SK-20 | **Commercial Real Estate Analysis** (`commercial-real-estate-analysis`) | Compare retail listings on effective occupancy cost (base rent + NNN/CAM), occupancy-to-revenue ratio, location fit and building quality, and score candidate sites. Use for site selection and lease-economics questions. | `financial-modeling-analyst`, `lease-contracts-attorney`, `insurance-risk-manager`, `site-selection-advisor` | 4 |
| SK-21 | **Store Layout & Space Planning** (`store-layout-planning`) | Plan store zones, square footage, adjacencies, customer flow, acoustic isolation for lesson and demo rooms, humidity control and ADA access. Use for build-out design, space allocation or fixture questions. | `store-design-buildout-specialist`, `merchandising-inventory-planner`, `store-operations-manager`, `lessons-program-director`, `repair-luthier-advisor` | 5 |
| SK-22 | **Inventory Planning & Open-to-Buy** (`inventory-open-to-buy`) | Plan assortment, opening inventory allocation, open-to-buy budgets, turnover and GMROI targets, reorder points, aging and markdown rules, and consignment versus owned stock. Use for any buying, stocking or inventory-health question. | `financial-modeling-analyst`, `merchandising-inventory-planner`, `vendor-purchasing-manager`, `used-vintage-gear-specialist`, `retail-systems-architect` | 5 |
| SK-23 | **Pricing & Margin Analysis** (`pricing-margin-analysis`) | Set and test prices for products and services using margin and markup math, MAP, online price checks, Reverb comps and price-matching policy. Use for any pricing, discount, bundle or margin question. | `retail-strategist`, `financial-modeling-analyst`, `merchandising-inventory-planner`, `vendor-purchasing-manager`, `used-vintage-gear-specialist`, `lessons-program-director`, `repair-luthier-advisor`, `band-orchestra-rental-manager` | 8 |
| SK-24 | **Vendor & Supplier Evaluation** (`vendor-evaluation`) | Assess and compare suppliers (instrument brands and distributors, rental-fleet sources, software and service vendors) on authorization requirements, terms, minimums, territory, MAP, support and tariff exposure. Use when choosing or negotiating with any vendor. | `funding-capital-advisor`, `merchandising-inventory-planner`, `vendor-purchasing-manager`, `retail-systems-architect`, `band-orchestra-rental-manager` | 5 |
| SK-25 | **Used Gear Appraisal & Marketplace Listing** (`used-gear-appraisal`) | Inspect and value used and vintage instruments and gear, set buy, trade and consignment offers, run stolen-gear checks, and write Reverb/eBay listings. Use for trade-ins, consignment, buying collections or online listings. | `used-vintage-gear-specialist`, `repair-luthier-advisor`, `local-seo-digital-marketer` | 3 |
| SK-26 | **SOP & Process Design** (`sop-design`) | Write clear standard operating procedures with purpose, steps, controls and records for sales, service intake, rentals, trade-ins, lessons, cash handling and opening/closing. Use when defining or improving any repeatable store process. | `regulatory-compliance-officer`, `used-vintage-gear-specialist`, `store-operations-manager`, `talent-training-manager`, `lessons-program-director`, `repair-luthier-advisor`, `band-orchestra-rental-manager` | 7 |
| SK-27 | **Retail Systems Selection & Integration** (`retail-systems-selection`) | Define requirements for and compare POS, serialized inventory, rental rent-to-own billing, lesson scheduling, repair tickets, consignment, e-commerce, Reverb sync and accounting tools, and design how data flows between them. Use for any technology or software question. | `tax-accounting-advisor`, `merchandising-inventory-planner`, `store-operations-manager`, `retail-systems-architect`, `lessons-program-director`, `band-orchestra-rental-manager`, `local-seo-digital-marketer` | 7 |
| SK-28 | **Workforce Planning & Scheduling** (`workforce-planning`) | Size headcount, set pay bands, model labor cost with burden, and build shift coverage for store hours, seasonal peaks and musicians' gig schedules. Use for staffing levels, labor budget or scheduling questions. | `financial-modeling-analyst`, `employment-hr-advisor`, `store-operations-manager`, `talent-training-manager`, `lessons-program-director` | 5 |
| SK-29 | **Hiring & Training Program Design** (`hiring-training-design`) | Write job descriptions, interview rubrics, background-check policy, onboarding (30/60/90) and product/vendor training plans. Use when recruiting or training store staff, techs or teachers. | `store-operations-manager`, `talent-training-manager`, `lessons-program-director`, `repair-luthier-advisor` | 4 |
| SK-30 | **School & Education Partnerships** (`school-partnerships`) | Build Broward County Public Schools relationships: vendor registration, band and orchestra director outreach, rental nights, weekly school repair routes, loaners and compliant director support. Use for school rentals, educational sales or school-related marketing. | `business-licensing-specialist`, `lessons-program-director`, `band-orchestra-rental-manager`, `community-events-manager` | 4 |
| SK-31 | **Brand Positioning & Messaging** (`brand-positioning`) | Define positioning, value proposition, brand voice, naming/tagline criteria and segment-specific messages. Use when creating or testing the store's brand, name, taglines or core messages. | `retail-strategist`, `multicultural-market-advisor`, `brand-marketing-strategist`, `local-seo-digital-marketer` | 4 |
| SK-32 | **Local SEO & Digital Marketing** (`local-seo-marketing`) | Run Google Business Profile, reviews, listings consistency, local keyword targeting, social media, paid local ads and compliant email/SMS. Use for online visibility, lead generation or digital campaign questions. | `brand-marketing-strategist`, `local-seo-digital-marketer`, `community-events-manager` | 3 |
| SK-33 | **Bilingual Content Creation** (`bilingual-content`) | Write social posts, web copy, demo/video scripts, signage and surveys in English and Spanish (plus Brazilian Portuguese and Haitian Creole when needed), written natively rather than literally translated. Use for any customer-facing content. | `multicultural-market-advisor`, `used-vintage-gear-specialist`, `brand-marketing-strategist`, `local-seo-digital-marketer`, `community-events-manager` | 5 |
| SK-34 | **Event & Community Program Planning** (`event-planning`) | Plan recurring and one-off events (jam nights, open mics, clinics, recitals, swap meets, festival booths) with logistics, compliance, budgets, partners and success metrics. Use for any event or community program. | `multicultural-market-advisor`, `lessons-program-director`, `brand-marketing-strategist`, `community-events-manager` | 4 |
| SK-35 | **Seasonal Campaign Planning** (`seasonal-campaign-planning`) | Plan the yearly marketing and promotions calendar around back-to-school, holidays, snowbird season, recital and summer camp seasons and hurricane season, with campaign briefs and monthly budget allocation. Use for timing promotions or building the marketing calendar. | `merchandising-inventory-planner`, `band-orchestra-rental-manager`, `brand-marketing-strategist`, `local-seo-digital-marketer`, `community-events-manager` | 5 |
| SK-36 | **Expert Routing** (`expert-routing`) | Pick which expert agents should handle a question, choosing one lead and up to five supporting agents from the Experts21 roster, using the domain routing table and known collaboration patterns. Use at the start of orchestrating any question. | `orchestrator` | 1 |
| SK-37 | **Agent Authoring** (`agent-authoring`) | Create a new Experts21 subagent or improve an existing one in .claude/agents/, following Claude Code subagent conventions and this team's standard body template, then register it with the team. Use when adding, splitting, merging or improving an agent. | `team-architect` | 1 |
| SK-38 | **Skill Authoring** (`skill-authoring`) | Create a new Experts21 skill or improve an existing one in .claude/skills/<name>/SKILL.md, following Claude Code skill conventions, then wire it into the agents that need it. Use when a repeatable procedure, checklist or reference should be shared across agents. | `team-architect` | 1 |
| SK-39 | **Team Sync & Validation** (`team-sync`) | Validate the Experts21 team configuration and keep the agents, skills, docs/expert-roster.md, the expert-routing table and CLAUDE.md in sync; run improvement reviews and log changes. Use after any change to agents or skills, or for a periodic team health check. | `team-architect` | 1 |

## Part 3: Most widely shared specialist skills

These skills are used by the most agents. Build and test them first, since many agents rely on them.

| Skill | # agents |
|---|---|
| SK-06 `financial-modeling` | 8 |
| SK-18 `risk-assessment` | 8 |
| SK-23 `pricing-margin-analysis` | 8 |
| SK-14 `florida-regulatory-lookup` | 7 |
| SK-26 `sop-design` | 7 |
| SK-27 `retail-systems-selection` | 7 |
| SK-03 `executive-synthesis` | 6 |
| SK-07 `cost-estimation` | 6 |
| SK-13 `competitor-profiling` | 6 |
| SK-16 `contract-lease-review` | 6 |

## Part 4: Collaboration patterns

Typical questions and which agents the `orchestrator` puts on them:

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
