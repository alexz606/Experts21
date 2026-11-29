---
name: financial-modeling
description: "Build P&L, monthly cash-flow, break-even, unit-economics and scenario models for the store and its revenue lines. Use for any question involving profitability, cash needs, pricing impact or what-if scenarios."
---

# Financial Modeling (SK-06)

> Used by: `retail-strategist`, `financial-modeling-analyst`, `funding-capital-advisor`, `site-selection-advisor`, `merchandising-inventory-planner`, `lessons-program-director`, `repair-luthier-advisor`, `band-orchestra-rental-manager`

## Purpose
Turn assumptions into numbers that are clear, traceable and labeled.

## Model structure
1. **Assumptions block.** Every input gets a value, a label and a source. Start from `docs/04` and `docs/05`.
2. **Revenue by line:** new product, used/consignment, accessories, lessons (store share), repairs, B&O rentals, PA rentals.
3. **Gross margin by line** [Estimate defaults from docs/05]:

   | Line | Margin |
   |---|---|
   | New gear | 25–35% |
   | Accessories | 45–60% |
   | Used (owned) | 35–50% |
   | Consignment | 20–30% commission |
   | Repairs | 60–80% |
   | Lessons (store share) | 30–50% |
   | Rentals | High |
4. **Operating expenses:** rent + CAM, payroll + ~10–15% burden, utilities, insurance, card fees (~2.5–3%), software, marketing, debt service.
5. **Monthly cash flow** for 36 months. Include seasonality: peaks in Aug–Sep (back to school) and Nov–Dec (holidays), higher adult traffic Nov–Apr, softer summer.
6. **Break-even** = fixed monthly costs ÷ blended gross margin. Example: $45k ÷ 0.40 ≈ $112k/month.
7. **Scenarios:** low / base / high. **Sensitivities:** rent ±20%, margin ±5 pts, lesson count ±30%, rental fleet size.

## Procedure
- Use Bash/Python for calculations when available, and show the formulas so others can check them.
- Check that the cash balance never goes negative without a flag, that margins are consistent with prices, and that payroll matches the org chart from OPS-03.
- Report the minimum cash balance and the month it occurs. This sets the working-capital need.

## Output
A summary table (Revenue, GM, Opex, EBITDA, cumulative cash for Y1–Y3), the break-even month, the minimum cash point, a sensitivity table and the labeled assumptions list. Save full models to `deliverables/<agent>/` as markdown or CSV.
