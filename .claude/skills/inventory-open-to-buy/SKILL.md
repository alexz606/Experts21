---
name: inventory-open-to-buy
description: "Plan assortment, opening inventory allocation, open-to-buy budgets, turnover and GMROI targets, reorder points, aging and markdown rules, and consignment versus owned stock. Use for any buying, stocking or inventory-health question."
---

# Inventory Planning & Open-to-Buy (SK-22)

> Used by: `financial-modeling-analyst`, `merchandising-inventory-planner`, `vendor-purchasing-manager`, `used-vintage-gear-specialist`, `retail-systems-architect`

## Purpose
Keep the right gear in stock without tying up cash.

## Formulas
- **Open-to-buy (at cost)** = planned sales (cost) + planned end-of-month inventory − beginning-of-month inventory − on order
- **Turns** = annual COGS ÷ average inventory at cost. Target **2–3+** for new gear, **4–6+** for accessories.
- **GMROI** = gross margin $ ÷ average inventory at cost. Target > 2.0 [Estimate].
- **Weeks of supply** = on-hand ÷ average weekly sales

## Opening inventory allocation (Model B, new gear ~$150k–$300k) [Estimate starting point]
| Category | Share |
|---|---|
| Electric/acoustic guitars & bass | 35% |
| Amps, pedals, effects | 15% |
| Accessories, strings, cables, cases | 15% |
| Keyboards / digital pianos | 10% |
| Drums & percussion (incl. Latin) | 10% |
| Live sound / recording essentials | 7% |
| Band & orchestra accessories, print | 8% |
Adjust these shares to the customer segments (MKT-02) and dealer minimums (MER-02).

## Aging and markdown rules
- At 90 days unsold: reposition and promote. At 180 days: mark down 10–20%, list on Reverb or ask the vendor for a stock balance. At 270+ days: clear at cost.
- Use **consignment** and **special order** for expensive, slow-moving items.

## Output
Category plan (Sales | GM% | Avg inventory | Turns | GMROI), monthly OTB, aging report rules and reorder points for core accessories.
