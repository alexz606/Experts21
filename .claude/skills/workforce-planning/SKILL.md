---
name: workforce-planning
description: "Size headcount, set pay bands, model labor cost with burden, and build shift coverage for store hours, seasonal peaks and musicians' gig schedules. Use for staffing levels, labor budget or scheduling questions."
---

# Workforce Planning & Scheduling (SK-28)

> Used by: `financial-modeling-analyst`, `employment-hr-advisor`, `store-operations-manager`, `talent-training-manager`, `lessons-program-director`

## Purpose
Keep the store covered without letting labor costs swamp margins.

## Baseline (docs/07)
Florida minimum wage is $15.00/hr (Sept 30, 2026) [Verified]; retail salesperson median is about $16.50/hr [Reported]. The Model B org chart has an owner/GM, a store manager ($45k–$60k), 2–3 musician sales associates ($16–$20/hr + commission), a repair tech ($20–$30/hr or 50–60% of labor revenue), a part-time front desk ($15–$17/hr), 8–20 teachers and a seasonal school rep.

## Formulas
- Fully loaded hourly cost ≈ wage × (1 + 10–15% burden)
- Labor % of revenue: target **15–20%**, excluding teacher pass-through [Estimate]
- Coverage hours = open hours/week × minimum staff on floor (2 during peak, 1 off-peak)

## Procedure
1. Set the store hours. Lessons drive weekday 3–8pm and Saturday demand.
2. Build a weekly coverage grid and assign roles.
3. Add seasonal peaks: Jul–Sep (rentals), Nov–Dec (holidays), Nov–Apr (snowbird adults).
4. Compute the labor budget and compare it with the FIN-01 model.
5. Watch the 4-employee workers' comp threshold (officers count).

## Output
An org chart, a pay-band table, a weekly schedule grid, a monthly labor budget and labor % of revenue.
