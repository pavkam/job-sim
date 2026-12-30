# Effects, our own rules and big shocks

## In plain words

Every link in the model, such as "people out of work spend this much less" or "this many more fall ill", is an effect: one row with a default, a low and a high, taken from a study wherever one exists. Where no study gives a number, we set one ourselves and say so. This page says how effects are used, which of them matter most, and why ten times the job losses do more than ten times the harm.

## Each effect has one job

An effect is used in one place, so that nothing is counted twice:

- `fiscal_multiplier` and `job_multiplier` are results of the loop, so we never put them in. The app shows what studies found, and nobody has compared the model with them yet.
- `crime_entry` moves people into crime. `crime_property_unemployment` and `crime_violent_unemployment` only size the costs.
- `mortality_after_job_loss` moves people into diedEarly, from all causes. The effects on suicide, alcohol and overdoses are evidence for the reader and are never added. We don't work out which part of the deaths they are.
- `consumption_drop_no_income` and `consumption_drop_per_replacement` are for people without a job, `mpc_by_band` for those with a job and lower pay. Owners spend by `profit_payout_households` and `mpc_dividends`.
- People in work save more by how much unemployment rose: `precautionary_saving_rise` and `precautionary_saving_rise_later`. `precautionary_saving`, `large_purchases_per_worry` and `expected_unemployment_per_worry` are evidence for the reader and are never added.

## Our own rules

They are rows in `data/effects/model.csv` with a low and a high like all others and confidence low, and the app marks them as ours. A sourced effect with the same ID replaces ours in the next build. There are two kinds: rules that no study can give, such as how fast firms react or the weights of our resentment index, and judgements that wait for a study.

A few choices are only in the code and have no range, because they shape the calculation more than they claim something about the world: the chance of a job falls evenly over the first 8 months, at most 20% of a group's people out of work fall ill or die in one month, those who come back from illness or prison look for work like someone who has been out for 12 months, offices empty over about 12 months, a change in the central bank's rate is felt in full after 6 months, and jobs move from their first-year to their five-year response to lost sales in a straight line between months 12 and 60. See [the decision](../decisions/our-own-rules.md).

<!-- example:effects -->
Which effects matter most, ours or not, found by moving each from its low to its high for the United States, which loses 10% of its jobs in two years with output kept. GDP after five years is 4.8% lower with all defaults. Read the order, not the sizes:

| Effect | Ours | GDP lost at its low and high |
| --- | --- | --- |
| `credit_tightening` | yes | 2.8% to 7.9% |
| `mortgage_arrears_without_work` | yes | 3.0% to 7.6% |
| `rate_on_gdp` | no | 6.3% to 1.8% |
| `house_price_unemployment` | yes | 3.3% to 7.1% |
| `investment_response` | yes | 4.2% to 6.8% |
| `mpc_by_band` | no | 3.7% to 6.1% |
| `labour_demand_elasticity` | no | 6.0% to 3.7% |
| `price_fall_alone` | no | 2.9% to 4.8% |
| `mortgage_default_unemployment` | no | 5.8% to 4.0% |

The chance of unrest is the least certain result. Each rule alone moves it, in the same run: `unrest_base` from 1.1% to 10.8%, `unrest_unemployment` from 2.6% to 8.3%, `labour_demand_elasticity` from 5.2% to 3.9%. Never show it without its range.
<!-- /example -->

How the band of 200 runs varies all effects at once is on [Less sure: the range](ranges.md).

## Why a big shock is more than a big small shock

Ten times the losses do more than ten times the harm, mostly through these links:
- **Queues.** More people compete for the same openings, so each waits longer, more lose their benefits, use up their savings, give up or fall ill.
- **Banks.** Lending tightens once bad loans have risen more than a point (`credit_threshold`, our rule), which cuts investment and jobs (`credit_tightening`).
- **Money.** A central bank can't cut its rate below its floor (`rate_floor`), so in a deep slump it helps less than in a mild one.
- **Homes.** Falling prices leave more owners owing more than the home is worth, which adds defaults.
- **Unrest.** Its chance rises along a curve (logistic), and damages output.

A few links work the other way and soften a big shock: beyond 5 points more out of work prices fall no further (`phillips_kink`), and what people in work save out of worry stops at a ceiling (`precautionary_saving_ceiling`).
The test measures GDP lost, bad loans and the chance of unrest.

## In the code

- Effects as the engine reads them: [`readRules`](../../src/engine/model/rules.ts) and [`readEffects`](../../src/engine/model/effects.ts).
- Our own rules: [model.csv](../../data/effects/model.csv).
