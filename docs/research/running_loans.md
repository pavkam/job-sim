# How the bank's rate reaches loans that are running

2026-12-30. Made by `scripts/data/running_loans.mjs` from the ECB. For part 1 of [the design of the rate](../model/rate.md). First the euro area; other countries follow.

## What we have
| Fact | For | Germany | France | Italy | Spain | Netherlands |
| --- | --- | --- | --- | --- | --- | --- |
| `household_loans_moving_rate`: follows the bank | 18 countries | 5% | 4% | 27% | 47% | 6% |
| `household_loans_set_anew`: of the rest, new rate in a year | 12 countries | 18% | 17% | 27% | 38% | 20% |
| `company_loans_moving_rate`: follows the bank | 9 countries | 39% | 48% | none | 76% | 51% |

In Finland, Estonia, Latvia, Lithuania and Malta more than 80% of what people owe follows the bank. So the same step of the ECB reaches people there within months, and in France and Germany over many years.

## How
Banks report which loans end or get a new rate within 12 months (`D12`) and within 24 (`D24`). A loan that follows the bank is in both. Of loans with a rate for years, about twice as many come due in two years as in one. So `2 D12 - D24` leaves the loans that follow. Loans made for up to a year are added.

What is set anew comes from what people signed in twelve months at a rate that stays, over what they owe at such rates.

## Where the sum fails
`D24` can't be smaller than `D12` or more than twice as large if loans come due evenly. Where that happens in any of the four quarters we give no figure.
- **Companies in twelve countries**, Italy, Ireland, Finland, Portugal and Greece among them. Loans made for one to two years are in the first count and not in the second. What is certain is only the most it can be, `D12` with the short loans: 90% in Italy, 83% in Ireland.
- **People in Bulgaria, Croatia and Slovakia.** In Slovakia far more comes due in the second year than in the first.

The same loans of one to two years push the figures of the other nine countries up for companies, by an amount we don't know.

## What the numbers can't say
- All are our sums, marked as estimated. No other publisher has the part that follows for loans that are running.
- The yearly part has a second value from `D24 - D12`: loans that end or are reset by their old contract. It is far lower almost everywhere (Germany 6% against 18%), since it leaves out what is paid back in instalments or early and lent again. Three stay open. In Ireland the second value is as high as ours, so the true part may be both together. In Cyprus and Portugal ours is above 50%, and we don't know why.
- **Companies have no figure for the yearly part.** The ECB doesn't publish by country how much companies sign at a fixed rate.
- Loans for consumption count as fixed, which is a guess.
- Households aren't split into home loans and others: the ECB publishes the first count only for all loans together.
- Only banks. Bonds of companies aren't in it.
