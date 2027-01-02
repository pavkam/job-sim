# Tax on homes and its dates

## In plain words

When home prices fall, the tax on homes may fall at once, years later or never. It depends on what the bill rests on and when that was last looked at. An ordinary run uses one simple rule for every country. The engine also has optional rules, for experiments, and a list of dates as the authorities state them.

## Four answers to one fall of prices

Say that property brings in 100 a year, 60 of it from homes, and home prices fall by 10%.

| Rule | What it moves | Change of receipts | What owners spend |
| --- | --- | ---: | --- |
| Ordinary run | all that property brings in | −10 | unchanged |
| `fixed assessment` | nothing | 0 | unchanged |
| `current value` | what homes pay, and never more than property brings in | −6 | a part of what they save (`mpc_dividends`) |
| A dated assessment | the same, for the share of places that it covers | 0 until the first bill that counts the fall | a part of what they save |

- A land-only assessment needs its own comparable `landPrices` on both reference dates. A fall in building prices alone leaves this bill unchanged. Missing land observations stop the experiment.
- **The ordinary run stays as it is.** It moves the tax on offices and land with the price of homes too, and doesn't count that owners have more left. That is a simplification.
- **Homes' share** is `home_tax_gdp` times GDP. 101 of the 180 countries have it, [36 measured and 65 estimated](../research/housing_register.md). A run with an optional rule says in `housing.tax` what it moved and whether that tax is known, a reported zero, or missing. Where it is missing nothing moves, and the run names the gap. That is no finding that homes pay no tax.

## A dated assessment

Keep these apart: the day whose **prices** count, the day of the **assessment**, the **notice**, the **first bill**, the **rate**, a **cap**, and which homes in which place they hold for. Until the first bill of a new assessment the one before it holds.

$$
\text{bill} = \min\big(\text{ceiling},\ r\,(B_0 + p\,(B_1 - B_0))\big)
$$

- $B_0$: the base that was taxed before. $B_1$: the new one, from prices on the two days, an official index or a value that the authority set, after any cap on a rise. $r$: the rate.
- $p$: the part of a rise that counts this year, 1 where the law phases nothing in. A lower value counts at once.
- **A correction** replaces the value on the bill and counts from what held before that one.
- **What nobody knows stays unknown.** Without a first bill there is no amount. An interval in a law or a visit to the building gives no date.
- **Plans** aren't counted unless the experiment says so.

To use it in a run, give `housing.taxes` the dated home, the share of the country's receipts that it covers and where that is known from. We have no such share for any place yet, so no run of the app uses it.

## The dates we have

| Where | On bills now | Next |
| --- | --- | --- |
| Germany, 11 states with the federal valuation | values of 2022, first billed in 2025 | valuation in 2029, first bill unknown |
| Baden-Württemberg | land of 2022 | 2029, first bill unknown |
| Hesse | area and location, 2022 | 2036, first bill unknown |
| Bavaria, Hamburg | area, 2022 | no general repeat |
| Lower Saxony | area and location, 2022 | no general repeat. The factor is updated every seven years |
| Denmark | 2022, moved on by an index, partly provisional | final values can come in 2027 |
| Estonia, land | 2022, first billed in 2024 | 2026, first billed in 2028 |
| Ireland | November 2025, for 2026 to 2030 | planned: November 2030 |
| Sweden, small houses | 2024 | planned: 2027, by prices of 2025, with a ceiling |
| Greece | zones of 2022 | an update planned for 2027, without prices or a date |
| Barcelona | schedule in effect since 2018 | may begin from 2023, has to from 2028. Neither says that it did |
| Italy | tariffs in effect since 1992, by prices of 1988 and 1989 | no general date found |

**The United States** has a record for each of the 50 states and the District of Columbia. It says how often values, full revaluations and visits are due, which differ. Where only one town or county was read, the record says so, and its years stand in a record of their own. Options that need an approval, and delays, stand apart from the usual cycle. An average of the 51 rules would mean nothing without what each state collects, so the code refuses one. The national tax on homes stays the figure of the Bureau of Economic Analysis.

Each record names its law or official page. The [research](../research/home_tax_dates.md) says more.

## What it leaves out

- The run counts in money of the start. A value fixed in money loses worth with inflation, and neither the fixed nor the dated rule counts that.
- How many homes of a country fall under each rule, and who pays less than the rule says.

## In the code

- The four answers: [`beginHomeTax`](../../src/engine/model/homeTax.ts), and [`normalTaxation`](../../src/engine/model/taxation.ts) for the ordinary run.
- The bill on a day: [`billOn`](../../src/engine/model/homeAssessment.ts).
- The records: [`ASSESSMENTS`](../../model/homeTax/index.ts). Worked examples: [`homeTax.test.ts`](../../model/homeTax/homeTax.test.ts).
