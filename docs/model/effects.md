# Effects, our own rules and big shocks

## In plain words

Every link in the model, such as "people out of work spend this much less" or "this many more fall ill", is an effect: one row with a default, a low and a high, taken from a study wherever one exists. Where no study gives a number, we set one ourselves and say so. This page says how effects are used, which of them matter most, and why ten times the job losses do more than ten times the harm.

## Each effect has one job

An effect is used in one place, so that nothing is counted twice:

- `fiscal_multiplier` and `job_multiplier` are results of the loop, so we never put them in. The app shows what studies found, and nobody has compared the model with them yet.
- `crime_entry` moves people into crime. `crime_property_unemployment` and `crime_violent_unemployment` only size the costs.
- `mortality_after_job_loss` moves people into diedEarly, from all causes. The effects on suicide, alcohol and overdoses are evidence for the reader and are never added. We don't work out which part of the deaths they are.
- `consumption_drop_no_income` and `consumption_drop_per_replacement` are for people without a job, `mpc_by_band` for those with a job and lower pay, and for owners.

## Our own rules

They are rows in `data/effects/model.csv` with a low and a high like all others and confidence low, and the app marks them as ours. A sourced effect with the same ID replaces ours in the next build. There are two kinds: rules that no study can give, such as how fast firms react or the weights of our resentment index, and judgements that wait for a study.

A few choices are only in the code and have no range, because they shape the calculation more than they claim something about the world: the chance of a job falls evenly over the first 8 months, at most 20% of a group's people out of work fall ill or die in one month, those who come back from illness or prison look for work like someone who has been out for 12 months, and offices empty over about 12 months. See [the decision](../decisions/our-own-rules.md).

<!-- example:effects -->
Which effects matter most, ours or not, found by moving each from its low to its high for the United States, which loses 10% of its jobs in two years with output kept. GDP after five years is 7.4% lower with all defaults. Read the order, not the sizes:

| Effect | Ours | GDP lost at its low and high |
| --- | --- | --- |
| `credit_tightening` | yes | 5.1% to 10.4% |
| `mortgage_arrears_without_work` | yes | 5.5% to 10.2% |
| `house_price_unemployment` | yes | 5.8% to 9.6% |
| `investment_response` | yes | 6.5% to 9.9% |
| `mpc_by_band` | no | 6.3% to 8.7% |
| `jobs_per_output_years` | no | 6.8% to 8.9% |
| `price_fall_alone` | no | 5.4% to 7.4% |
| `labour_demand_elasticity` | no | 8.4% to 6.4% |
| `mortgage_default_unemployment` | no | 8.3% to 6.5% |

The chance of unrest is the least certain result. Each rule alone moves it, in the same run: `unrest_base` from 1.3% to 11.9%, `unrest_unemployment` from 2.7% to 9.9%, `jobs_per_output_years` from 4.5% to 6.4%. Never show it without its range.
<!-- /example -->

How the band of 200 runs varies all effects at once is on [Less sure: the range](ranges.md).

## Why a big shock is more than a big small shock

Ten times the losses do more than ten times the harm, through these links and no others:
- **Queues.** More people compete for the same openings, so each waits longer, more lose their benefits, use up their savings, give up or fall ill.
- **Banks.** Lending tightens once bad loans pass the level at which the evidence shows it (`credit_tightening`), which cuts investment and jobs.
- **Homes.** Falling prices leave more owners owing more than the home is worth, which adds defaults.
- **Unrest.** Its chance rises along a curve (logistic), and damages output.
The test measures GDP lost, bad loans and the chance of unrest.

## In the code

- Effects as the engine reads them: [`readRules`](../../src/engine/model/rules.ts) and [`readEffects`](../../src/engine/model/effects.ts).
- Our own rules: [model.csv](../../data/effects/model.csv).
