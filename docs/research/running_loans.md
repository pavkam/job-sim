# How the bank's rate reaches loans that are running

2026-12-30. For part 1 of [the design of the rate](../model/rate.md). The euro area comes from the ECB (`scripts/data/running_loans.mjs`), Brazil and Turkey each from their own central bank (`scripts/data/running_loans_brazil.mjs`, `running_loans_turkey.mjs`). Other countries follow.

**Both parts mean the same everywhere: of the loans in the money of the country that were there already.** Loans in foreign money are a fact of their own, `loans_in_foreign_currency_by_borrower`.

## What we have
| Fact | For | Germany | France | Italy | Spain | Netherlands |
| --- | --- | --- | --- | --- | --- | --- |
| `household_loans_moving_rate`: follows the bank | 18 countries | 5% | 4% | 27% | 47% | 6% |
| `household_loans_set_anew`: of the rest, new rate in a year | 12 countries | 16% | 16% | 25% | 33% | 15% |
| `company_loans_moving_rate`: follows the bank | 9 countries | 39% | 48% | none | 76% | 51% |

In Finland, Estonia, Latvia, Lithuania and Malta more than 80% of what people owe follows the bank. So the same step of the ECB reaches people there within months, and in France and Germany over many years.

## How
Banks report which loans end or get a new rate within 12 months (`D12`) and within 24 (`D24`). A loan that follows the bank is in both. Of loans with a rate for years, about twice as many come due in two years as in one. So `2 D12 - D24` leaves the loans that follow. Loans made for up to a year are added.

What is set anew comes from what people signed in twelve months at a rate that stays, over what they owe at such rates. Some of these loans only make what is owed larger, so we take off growth / (1 + growth). `household_loans_growth` says by how much all that people owe grew in the same twelve months: 1.9% in Germany, 10% in Portugal, 21% in Bulgaria. It is for all loans, also those that follow the bank, and we take the same growth for the others.

## Where the sum fails
`D24` can't be smaller than `D12` or more than twice as large if loans come due evenly. Where that happens in any of the four quarters we give no figure.
- **Companies in twelve countries**, Italy, Ireland, Finland, Portugal and Greece among them. Loans made for one to two years are in the first count and not in the second. What is certain is only the most it can be, `D12` with the short loans: 90% in Italy, 83% in Ireland.
- **People in Bulgaria, Croatia and Slovakia.** In Slovakia far more comes due in the second year than in the first.

The same loans of one to two years push the figures of the other nine countries up for companies, by an amount we don't know.

## What the numbers can't say
- All are our sums, marked as estimated. No other publisher has the part that follows for loans that are running.
- The yearly part has a second value from `D24 - D12`: loans that end or are reset by their old contract. It is far lower almost everywhere (Germany 6% against 16%), since it leaves out what is paid back in instalments or early and lent again. Two stay open. In Ireland the second value is higher than ours (25% against 20%), so the true part is at least that. In Cyprus ours is above 50%, and we don't know why.
- **Companies have no figure for the yearly part.** The ECB doesn't publish by country how much companies sign at a fixed rate.
- Loans for consumption count as fixed, which is a guess.
- Households aren't split into home loans and others: the ECB publishes the first count only for all loans together.
- Only banks. Bonds of companies aren't in it.

## Brazil and Turkey
| Fact | Brazil | Turkey |
| --- | --- | --- |
| `household_loans_moving_rate` | 1.8% | 64% |
| `household_loans_set_anew` | 37% (31 to 41) | 81% (70 to 100) |
| `company_loans_moving_rate` | 29% | 53% |
| `company_loans_set_anew` | 61% (47 to 100) | 81% (70 to 100) |
| companies' loans in foreign money | 8% (4 to 12) | 49% |
| people's loans in foreign money | none found | 0%, by law |

**Brazil** has a register of every loan, with what its rate is tied to and when it is due. Only loans tied to CDI or Selic count as following.
- Another 30% of what people owe is tied to a reference rate, the TR, almost all of it home loans. Its [formula is law](https://normativos.bcb.gov.br/Lists/Normativos/Attachments/50511/Res_4624_v2_P.pdf) (Resolution 4,624, articles 5 and 6). It takes 93% of a market rate for one month and cuts it by a divisor that grows with the rate itself, so the TR moves by much less than the bank's rate.
- For companies 20% is tied to other rates. The public file doesn't split them.
- The register doesn't name the currency. We count loans for exports and imports that aren't tied to a rate of Brazil as foreign money. 4% surely are: advances on contracts to exchange money.
- All loans of people add up to 4.82 trillion reais, against 4.7 in the monthly note of the central bank. For companies it is 2.98 against 2.7. That gap is open. At ordinary banks alone 28% of what companies owe follows, so the part hardly depends on it.
- The licence is the ODbL. These figures stand for Brazil alone and must not go into a median or any figure for another country.

**Turkey** is put together from single figures in one report.
- People: cards and overdrafts are 64% of what they owe to banks and finance companies. A rule ties their highest rate to the bank's. Purchases by card that cost no interest are in it, and nobody publishes how many.
- Companies: 53% of loans in lira don't have a fixed rate. The report gives this for people and companies together. Half of what companies owe to banks here is in foreign money, which doesn't follow the bank here. It is counted apart.
- **Who also earns in foreign money:** 30% of the loans in foreign money of large companies belong to those whose exports of three years and own foreign money cover them in full. Two years before it was 18%. We found no other country that says this by borrower.
- People who live in Turkey may not take a loan in foreign money, at home or abroad (Decree 32, articles 17 and 17/A).
- Fixed loans in lira still run for 11.7 months on average. We take them to be repaid in equal parts.

**Not the same as in the euro area.** Loans made for less than a year are in the part that follows there, and in the part set anew here.

**Not found at an open place:** for both, for how many years a new rate is fixed, and which part of a move reaches savers.

## United States and the United Kingdom
Script: `scripts/data/running_loans_usa.mjs`.

| Fact | United States | United Kingdom |
| --- | --- | --- |
| `home_loans_owed_moving_rate` | 3.8% (at most 8.0%) | 11.2% |
| `home_loans_set_anew` | 12.2% | not found |
| `household_loans_moving_rate` | 9.8% (at most 12.8%) | not found |

- **Home loans in the US** come from the National Mortgage Database, one in twenty of all first loans on homes. 8.0% of what is owed has a rate that can move. Half of that was made in the last four years and may still have a fixed rate, so it doesn't count.
- **Cards** are 7.6% of what people owe. 93% of the offers by mail in 2025 had a rate that moves ([Federal Reserve](https://www.federalreserve.gov/publications/files/ccprofit2026.pdf), page 8). We take that part for all cards.
- **Second loans on a home** are in neither, and no part set anew was found for car and student loans. So `household_loans_set_anew` stays empty.
- **The UK figure** is a single one, quoted. How many fixed rates end within a year wasn't found at a place that allows its use.

**Looked for and not found:**
- Companies in the US and the UK: no recent figure at an open place. The Bank of England writes only that much of their lending is at floating rates.
- Japan: the central bank writes that floating rates account for the majority of housing loans, without a number.
- China: no part of loans that follows the bank was found.
- India: the site of the central bank refuses programs. A person can fetch it.
