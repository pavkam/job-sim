# Effects, our own rules and big shocks

## In plain words

Every link in the model, such as "people out of work spend this much less" or "this many more fall ill", is an effect: one row with a default, a low and a high. Most were taken from a study. Where no study gave a number, we set one ourselves and say so.

That is how the model began, and it is changing. A number drawn through old data holds for the countries and years it was measured in, so the rule should come from theory or accounting instead, and its size from the country's own facts ([the decision](../decisions/theory-first.md)). Studies and real crises then test the result. The effects are replaced one by one, the strongest first. This page says how effects are used, which of them matter most, and why ten times the job losses do more than ten times the harm.

## Four kinds of effect

- **Accounting or a written rule**, such as a law or the rule of a central bank.
- **Theory, sized by the country's own facts.** This is where most effects should end.
- **A behaviour number** with a meaning of its own, such as how much of a lost dollar people stop spending. It has one value and a range, and should stay rare.
- **A line fitted to old data**, or our own guess at one. These go.

[Where each number comes from](effects-by-kind.md) gives the kind of each of the strongest effects, and what replaces the fitted ones. The kind is another question than who set the number. The column "Ours" below says only that we set it: `rate_on_gdp` comes from studies and is still a fitted line.

## Each effect has one job

An effect is used in one place, so that nothing is counted twice:

- `fiscal_multiplier` and `job_multiplier` are results of the loop, so we never put them in. The app shows what studies found. [What could be done](answers.md) holds a dollar of state spending against `fiscal_multiplier`, and [the test bench](bench/latest.md) holds lasting cuts of demand against studies. Nobody has compared the model with `job_multiplier` yet.
- `crime_entry` moves people into crime. `crime_property_unemployment` and `crime_violent_unemployment` only size the costs.
- `mortality_after_job_loss` moves people into diedEarly, from all causes. The effects on suicide, alcohol and overdoses are evidence for the reader and are never added. We don't work out which part of the deaths they are.
- `consumption_drop_no_income` and `consumption_drop_per_replacement` are for people without a job, `mpc_by_band` for those with a job and lower pay. Owners spend by `profit_payout_households` and `mpc_dividends`.
- People in work save more by how much unemployment rose: `precautionary_saving_rise` and `precautionary_saving_rise_later`. `precautionary_saving`, `large_purchases_per_worry` and `expected_unemployment_per_worry` are evidence for the reader and are never added.

## Our own rules

They are rows in `data/effects/model.csv` with a low and a high like all others and confidence low, and the app marks them as ours. There are two kinds: rules that no study can give, such as how fast firms react or the weights of our resentment index, and judgements that wait for something better: a rule from theory with the country's own facts, or else a study. A sourced effect with the same ID replaces ours in the next build.

A few choices are only in the code and have no range, because they shape the calculation more than they claim something about the world: the chance of a job falls evenly over the first 8 months, at most 20% of a group's people out of work fall ill or die in one month, those who come back from illness or prison look for work like someone who has been out for 12 months, offices empty over about 12 months, a change in the central bank's rate is felt in full after 6 months, and jobs move from their first-year to their five-year response to lost sales in a straight line between months 12 and 60. See [the decision](../decisions/our-own-rules.md).

<!-- example:effects -->
Which effects matter most, ours or not, found by moving each from its low to its high for the United States, which loses 10% of its jobs in two years with output kept. GDP after five years is 4.9% lower with all defaults. Read the order, not the sizes:

| Effect | Ours | GDP lost at its low and high |
| --- | --- | --- |
| `rate_on_gdp` | no | 6.2% to 1.4% |
| `capital_gap_months` | no | 1.0% to 5.0% |
| `credit_tightening` | yes | 3.5% to 6.9% |
| `mortgage_arrears_without_work` | yes | 3.7% to 6.8% |
| `labour_demand_elasticity` | no | 6.0% to 3.9% |
| `house_price_unemployment` | yes | 4.2% to 6.1% |
| `automation_cost_share_ai` | no | 4.1% to 5.8% |
| `jobs_per_output_years` | no | 4.6% to 6.1% |
| `mpc_by_band` | no | 4.2% to 5.7% |

The chance of unrest is the least certain result. Each rule alone moves it, in the same run: `unrest_base` from 1.1% to 10.3%, `unrest_unemployment` from 2.5% to 7.7%, `labour_demand_elasticity` from 5.0% to 3.7%. Never show it without its range.
<!-- /example -->

How the band of 200 runs varies all effects at once is on [Less sure: the range](ranges.md).

## Why a big shock is more than a big small shock

Ten times the losses do more than ten times the harm, mostly through these links:
- **Queues.** More people compete for the same openings, so each waits longer, more lose their benefits, use up their savings, give up or fall ill.
- **Banks.** Lending tightens once bad loans have risen more than a point (`credit_threshold`, our rule), which cuts investment and jobs (`credit_tightening`).
- **Money.** A central bank can't cut its rate below its floor (`rate_floor`), so in a deep slump it helps less than in a mild one.
- **Homes.** Falling prices leave more owners owing more than the home is worth, which adds defaults.
- **Unrest.** Its chance rises along a curve (logistic), and damages output.

A few links work the other way and soften a big shock: a part of the cuts in pay that a deep slump would bring never comes (`pay_never_cut`), so prices fall less, and what people in work save out of worry stops at a ceiling (`precautionary_saving_ceiling`).
The test measures GDP lost, bad loans and the chance of unrest.

## In the code

- Effects as the engine reads them: [`readRules`](../../src/engine/model/rules.ts) and [`readEffects`](../../src/engine/model/effects.ts).
- Our own rules: [model.csv](../../data/effects/model.csv).
