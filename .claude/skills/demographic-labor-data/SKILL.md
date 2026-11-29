---
name: demographic-labor-data
description: "Pull and interpret Census/ACS demographics, BLS wage data and market-size data at city, county and metro level, including trade-area estimates. Use for market sizing, site selection or wage benchmarking."
---

# Demographic & Labor Data Analysis (SK-10)

> Used by: `market-research-analyst`, `customer-insights-analyst`, `multicultural-market-advisor`, `site-selection-advisor`, `talent-training-manager`

## Purpose
Size demand and benchmark wages with official data.

## Sources
| Need | Source |
|---|---|
| Population, income, households | Census QuickFacts; data.census.gov ACS 5-year (e.g. B19013 median household income, B01001 age/sex, B03003 Hispanic origin, B11005 households with children) |
| Wages by occupation | BLS OEWS, Miami–Fort Lauderdale–West Palm Beach MSA (retail salespersons 41-2031; musicians and music teachers) |
| School enrollment | Broward County Public Schools / Florida DOE |
| Industry size | IBISWorld, NAMM (via docs/01) |

## Procedure
1. Define the **trade area**, usually a 15–25 minute drive (about a 5–10 mile radius) around the candidate site, and list the ZIP codes or census tracts in it.
2. Pull population, households with children aged 5–17, median income, age profile and Hispanic/Caribbean share.
3. Estimate demand. Example: households × participation rate [Estimate] × annual spend [Estimate]. Show every input.
4. Always report the **geography, vintage and source** of each number.

## Baseline (docs/01)
- Fort Lauderdale population 188,677 (2025) and median household income $83,130 [Verified].
- Retail salesperson median wage in the metro is about $16.50/hr [Reported].

## Output
A table (Metric | Geography | Value | Vintage | Source | Label) plus a demand estimate that shows its formula.
