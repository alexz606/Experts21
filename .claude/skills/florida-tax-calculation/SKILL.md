---
name: florida-tax-calculation
description: "Apply Florida and Broward sales/use tax rules and payroll tax (FICA, FUTA, Florida reemployment tax) to transactions, pricing and budgets. Use for any question about taxes collected or paid by the store."
---

# Florida Sales & Payroll Tax Calculation (SK-09)

> Used by: `financial-modeling-analyst`, `tax-accounting-advisor`, `employment-hr-advisor`, `talent-training-manager`

## Purpose
Calculate taxes correctly in models and in operations. This is not formal tax advice. Final positions need a Florida CPA.

## Sales & use tax
- Broward combined rate is **7%** (6% state + 1% county surtax) [Verified]. Register with FDOR on Form DR-1 before the first sale.
- **Taxable:** sales of tangible goods (instruments, accessories, used gear) and **rentals of tangible goods** such as instruments and PA systems [Check with FDOR].
- **Generally not taxable:** lessons, which are services [Check].
- **Repairs:** parts are taxable. Labor treatment depends on how it is invoiced [Check FDOR rules on repair services].
- **Back-to-school sales tax holiday (August):** confirm whether it is still in effect and which items qualify (instruments and supplies) each year [Check].
- Returns are usually due on the 20th of the following month. Frequency depends on liability [Check].

## Payroll taxes (employer side)
| Tax | Rate | Wage base | Label |
|---|---|---|---|
| Social Security + Medicare (FICA) | 7.65% | SS base per IRS | [Verified, general] |
| FUTA | 6.0% less up to 5.4% credit ≈ 0.6% | First $7,000 | [Verified, general] |
| FL reemployment tax | 2.7% new-employer rate for the first 10 quarters | First $7,000 | [Verified] |
| State income tax | None | — | [Verified] |

## Procedure
1. Identify the type of transaction (sale, rental, service, repair, consignment).
2. Apply the rate and show the formula.
3. Mark any item still marked [Check] and list it for CPA review.

## Output
A calculation table plus a "Needs CPA confirmation" list.
