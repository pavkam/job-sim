# The state's budget: taxes on pay, trend growth and what more debt costs

Facts for the plan of the state's budget. Written on 30 December 2026. Script: `scripts/data/state_budget.mjs`.

| Fact | For | Which rule reads it |
| --- | --- | --- |
| `income_tax_from`, `income_tax_rate` | 40 countries | What the state loses when pay falls: less than in proportion or more, by the step |
| `worker_contribution_from`, `_rate` and `company_contribution_from`, `_rate` | 40 countries | What insurance loses, and what a job costs the company. Pay above a ceiling brings nothing |
| `tax_average_pay` | 40 countries | Turns the steps into dollars |
| `trend_growth_real`, `trend_growth_prices` | 190 countries each | How fast GDP grows under a debt when nothing happens |
| `bond_extra_currency_union`, `bond_extra_foreign_money` (effects) | all | What lenders ask more for added debt, by the kind of money |

## Taxes on pay

The OECD has the steps of the law for its 38 members, 2025. The law alone gives a wrong tax in many of them, because credits shrink as pay rises. So we test it: the steps, with one amount free of tax, must give back what the OECD publishes as paid at 67, 100, 133 and 167% of average pay, to within 1.5% of pay. Where they don't, the steps come from what is paid at those four levels. Each record says which way it was made.

Three rates in the table had a slipped digit: Greece 90 for 9%, Portugal 0.244 for 24.4%, the USA 2.4 for 24%. The script finds such slips against the year before and against the rates paid.

The table doesn't say whether a ceiling holds for a week, a month or a year. Only one of them gives back the published contributions, and we take that one.

The four OECD comparison points do not test pay below 67% of the average. There we draw one line from the amount that the law leaves free.

[Two countries outside the OECD](tax_laws.md) bring the total to 40. Romania was checked against Eurostat at six levels of pay. South Africa uses a 2025 earnings estimate and the under-65 rebate, with a separate check against the annual tax tables. A country needs a full set of income tax and both payroll schedules. If any one is missing, the model uses effective rates and explains that choice.

## Trend growth

The IMF's outlook goes to 2031. We take the middle of its last three years. In a few countries a new mine or gas field still moves these years: Mozambique has 3.1, 9.8 and 13.1%. The record shows all three.

## What more debt costs, by the kind of money

Dell'Erba, Hausmann and Panizza (2013) separate states by the money they owe in. For debt higher by 100% of GDP lenders ask, against Germany or the USA: 0.3 points more from rich states with their own money, 2.6 from members of the euro, and in emerging countries 1.4 with no debt in foreign money up to 7.7 with all of it. We add the last two to `bond_rate_per_debt`. For a fixed exchange rate we found nothing.

## Rules on debt and deficit

Script: `scripts/data/budget_rules.mjs`. The rule of the engine that reads them: when debt or deficit passes a limit, the state must cut spending or raise taxes, by as much and as fast as its rule says.

| Fact | For | What it says |
| --- | --- | --- |
| `budget_rule_limit`, `budget_rule_years` | 42 countries | The numbers in the law, of the country and of its union |
| `spending_growth_limit` | Brazil | Spending grows by 70% of the growth of revenue, between 0.6 and 2.5% a year |
| `budget_rule_state` | 105 countries | Which kind of answer we have |

- **European Union, 27 countries.** Debt 60% and deficit 3% of GDP. Above 90% of GDP debt must fall by a point a year, between 60 and 90% by half a point, over a plan of four to seven years.
- **Romania.** Steps by the level of debt: above 50% of GDP public pay is frozen, above 55% social assistance too, above 60% debt must be brought down. The law names no end and allows an exception in extraordinary times. The government wrote in 2026 that it is changing parts of it.
- **Germany.** 0.35% of GDP for the federal state and the same for its regions together, without the business cycle. Defence above 1% of GDP doesn't count.
- **India and Nigeria** allow a deficit of 3% of GDP, India plans more. **Kenya** limits debt to 55% in present value and is above it.
- **Norway, the United Kingdom and the USA** have a rule without a number of this kind. Norway spends 3% of its fund a year over time, the United Kingdom must balance its current budget in the third year, the USA has a limit in dollars. [Public Law 119-21, section 72001](https://www.govinfo.gov/content/pkg/PLAW-119publ21/html/PLAW-119publ21.htm) increased that limit by $5 trillion in July 2025. The section gives the increase. A total ceiling also needs the amount in force before that increase.
- **Two unions with a central bank of their own:** CEMAC in Central Africa (debt 70%, deficit 1.5%) and the Eastern Caribbean (debt 60% by 2035).

59 more countries had a rule on the IMF's list of 2021, but we haven't read the numbers. The West African union signed a new pact in October 2026 whose text we couldn't find. A country missing from the list may still have a rule.

## What is missing

- **Countries outside the OECD.** No tax steps for them, Romania included. The best source we know has terms of use that we could not read.
- How companies carry losses into later years: the same source.
- The databases of the IMF and the European Commission on budget rules refuse programs. With them the 59 countries could be filled.
- Regional taxes above 167% of average pay in Switzerland, Canada and Spain: we carry on what was paid beside the national tax below it.
