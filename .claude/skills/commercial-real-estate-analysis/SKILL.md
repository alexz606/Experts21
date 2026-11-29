---
name: commercial-real-estate-analysis
description: "Compare retail listings on effective occupancy cost (base rent + NNN/CAM), occupancy-to-revenue ratio, location fit and building quality, and score candidate sites. Use for site selection and lease-economics questions."
---

# Commercial Real Estate Analysis (SK-20)

> Used by: `financial-modeling-analyst`, `lease-contracts-attorney`, `insurance-risk-manager`, `site-selection-advisor`

## Purpose
Pick the site with the best demand for the rent paid and the least risk.

## Formulas
- **Effective annual rent** = (base $/sf + NNN/CAM $/sf) × sf
- **Occupancy cost ratio** = (rent + CAM + property insurance) ÷ projected revenue. Target **≤ 10%**; kill criterion at **> 12%**.
- Spread free rent and the TI allowance over the lease term to compare listings on equal terms.

## Market reference (docs/04)
Market asking rent is about $36/sf/yr; non-prime $30–$40; Las Olas/downtown $50–$75 (likely too costly). Many listings are NNN plus about $6–$10/sf [Reported].

## Candidate corridors (docs/README open questions)
- Flagler Village / NE Federal Hwy (near the Culture Room, School of Rock, Penny Lane)
- Davie Blvd / SW corridors (lower rent)
- West Broward / Plantation edge (families, schools)

## Site scorecard (weight → score 1–5)
| Criterion | Weight |
|---|---|
| Occupancy cost ratio | 20% |
| Trade-area demand (families, income) | 15% |
| Nearness to schools and venues | 10% |
| Visibility, signage, traffic counts | 10% |
| Parking and loading (drums, PA, rentals) | 10% |
| Flood zone / building resilience | 15% |
| Distance from Guitar Center | 5% |
| Build-out fit (sound isolation, HVAC, power) | 10% |
| Lease flexibility | 5% |

## Sources
LoopNet, Crexi, CityFeet listings; Matthews retail reports; Broward Property Appraiser; FEMA flood maps; city zoning.

## Output
A comparison table of candidate sites, weighted scores and a recommended shortlist with negotiation targets.
