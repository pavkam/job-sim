# The state's budget: taxes on pay, trend growth and what more debt costs

Facts for the plan of the state's budget. Written on 30 December 2026. Script: `scripts/data/state_budget.mjs`.

| Fact | For | Which rule reads it |
| --- | --- | --- |
| `income_tax_from`, `income_tax_rate` | 38 countries | What the state loses when pay falls: less than in proportion or more, by the step |
| `worker_contribution_from`, `_rate` and `company_contribution_from`, `_rate` | 38 countries | What insurance loses, and what a job costs the company. Pay above a ceiling brings nothing |
| `tax_average_pay` | those with an exchange rate | Turns the steps into dollars |
| `trend_growth_real`, `trend_growth_prices` | 190 countries each | How fast GDP grows under a debt when nothing happens |
| `bond_extra_currency_union`, `bond_extra_foreign_money` (effects) | all | What lenders ask more for added debt, by the kind of money |

## Taxes on pay

The OECD has the steps of the law for its 38 members, 2025. The law alone gives a wrong tax in many of them, because credits shrink as pay rises. So we test it: the steps, with one amount free of tax, must give back what the OECD publishes as paid at 67, 100, 133 and 167% of average pay, to within 1.5% of pay. Where they don't, the steps come from what is paid at those four levels. Each record says which way it was made.

Three rates in the table had a slipped digit: Greece 90 for 9%, Portugal 0.244 for 24.4%, the USA 2.4 for 24%. The script finds such slips against the year before and against the rates paid.

The table doesn't say whether a ceiling holds for a week, a month or a year. Only one of them gives back the published contributions, and we take that one.

Nothing published tests pay below 67% of the average. There we draw one line from the amount that the law leaves free.

## Trend growth

The IMF's outlook goes to 2031. We take the middle of its last three years. In a few countries a new mine or gas field still moves these years: Mozambique has 3.1, 9.8 and 13.1%. The record shows all three.

## What more debt costs, by the kind of money

Dell'Erba, Hausmann and Panizza (2013) separate states by the money they owe in. For debt higher by 100% of GDP lenders ask, against Germany or the USA: 0.3 points more from rich states with their own money, 2.6 from members of the euro, and in emerging countries 1.4 with no debt in foreign money up to 7.7 with all of it. We add the last two to `bond_rate_per_debt`. For a fixed exchange rate we found nothing.

## What is missing

- **Countries outside the OECD.** No tax steps for them, Romania included. The best source we know has terms of use that we could not read.
- How companies carry losses into later years: the same source.
- Rules on debt and deficits. The pages of the IMF and the European Commission that have them refuse programs.
- Regional taxes above 167% of average pay in Switzerland, Canada and Spain: we carry on what was paid beside the national tax below it.
