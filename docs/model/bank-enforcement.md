# What banks got back when they went to court

The model takes it that a bank loses 40% of a loan that fails, from 20% to 60%. That is our own judgement. The European Banking Authority counted one part of such loans: those to companies in the EU on which banks went to court, up to the third quarter of 2023. We keep its tables 10, 11, 14 and 15 in [bankEnforcement.json](../../model/bankEnforcement.json) as a test. **They don't set our number.**

## What it found

On average over the countries 37.6% came back after costs, so **62.4% was lost**. That is a little above our range. It was 40.6% at the end of 2018.

What that is not:

- **Not all failed loans.** Many are settled without a court, and those aren't in it.
- **Not home loans**, and not what a sale of a whole business brings.
- **Not ended.** Cases that still run are counted too, and more may come back.
- **Not before the wait.** What came back is already in the worth of the day of default. The years stand beside it and must not be taken off again.

## One country, two answers

| Spain | Loans | Each loan alike | Large loans weigh more | Loans with a time | Years |
| --- | ---: | ---: | ---: | ---: | ---: |
| Larger companies | 4,155 | 8.5% | 17.2% | 1,691 | 1.0 |
| Smaller companies | 38,204 | 11.8% | 16.7% | 14,584 | 1.9 |

Counted by loans, smaller companies paid back more. Counted by money, larger ones did. So a number without its weighing says little. And the time comes from fewer loans than the recovery, so the two don't describe the same cases.

## Where it says nothing

- Larger companies: money back in 18 countries, time in 16. Smaller ones: 26 each. Malta is hidden, since it had fewer than five loans.
- [enforcedIn](../../src/engine/model/bankEnforcement.ts) says whether there were no loans or too few to show, and marks fewer than 30 as few. Luxembourg's 24.8 years come from six loans. The mark at 30 is ours.
- The [hotel case](hotel-case.md) covers 157 countries and describes one hotel with a mortgage. This counts real loans in the EU, with and without a pledge. Neither checks the other.

The tables are pictures in the report, so we read them by eye. Weighed by their loans they give the published 22.4% and 3.4 years again, and by country 37.6% and 4.2 years. The [research note](../research/creditor_losses.md) has the source and its terms.
