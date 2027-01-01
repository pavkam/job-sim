# Which loans follow the bank, where nobody publishes it
Script: `scripts/data/loans_follow_by_years.mjs`. What is published is in [running_loans.md](running_loans.md).

## What we have
`household_loans_moving_rate` for eight more countries of Europe, all estimated. The range is what the test below found, less where another table sets a limit, and wider where a second look gave a lower number. It stands beside the number in the app.

| Country | Part that follows | Most likely between | Limit from another table |
| --- | --- | --- | --- |
| Bulgaria | 98% | 79 and 98% | 98% |
| Croatia | 22% | 4 and 41% | 42% |
| Czechia | 6% | 0 and 25% | |
| Denmark | 36% | 17 and 54% | |
| Hungary | 20% | 2 and 39% | |
| Poland | 64% | 46 and 83% | |
| Romania | 63% | 43 and 82% | |
| Slovakia | 6% | 0 and 14% | 14% |

## How
What people owe today was signed over many years. The European Central Bank publishes for each month which part of the new home loans has a rate that moves. We take twenty years of it. A loan is taken to be paid back evenly over that time, so an old month counts less than a new one. This is bookkeeping: no number in it was chosen to fit.

The limit is what ends or gets a new rate within 12 months, with loans made for up to a year. A loan that follows the bank is always in it.

## The test
We wrote the test and what counts as passed down before we calculated. In 19 countries the part is known from other tables:

| Country | Our sum | Known | Miss, points |
| --- | --- | --- | --- |
| Austria | 45% | 40% | +4 |
| Belgium | 8% | 5% | +4 |
| Cyprus | 71% | 72% | −1 |
| Estonia | 91% | 94% | −2 |
| Finland | 97% | 94% | +2 |
| France | 4% | 4% | 0 |
| Germany | 13% | 5% | +7 |
| Greece | 57% | 68% | −10 |
| Ireland | 37% | 26% | +11 |
| Italy | 34% | 27% | +7 |
| Latvia | 93% | 85% | +9 |
| Lithuania | 93% | 83% | +10 |
| Luxembourg | 50% | 44% | +6 |
| Malta | 59% | 82% | −23 |
| Netherlands | 17% | 6% | +11 |
| Portugal | 66% | 55% | +11 |
| Slovenia | 37% | 19% | +19 |
| Spain | 34% | 47% | −12 |
| Sweden | 76% | 80% | −4 |

- It is 8 points off on average. The middle value of the other countries would be 31 off.
- All 19 are on the right side of one half.
- It is more often too high than too low. People who paid back or changed to a fixed rate early are still counted as they signed.

## A second look
Somebody who had not entered the numbers worked them out again, with each month counted by the money lent in it, where the sum above counts all months the same (`scripts/data/check_loans_by_years.mjs`). On the 19 known countries that is as good: 8 points off on average. For Bulgaria, Czechia, Denmark and Slovakia it gives the same within 3 points, for Croatia 13%, Hungary 13% and Poland 53%, all within the range. **Romania is open**: 43% instead of 63%, since much more was lent in the later years, when fewer loans had a rate that moves. The second sum may be too low: it counts loans in lei only, and hardly any were made before 2013.

## What failed, so we don't fill it that way
Our usual way takes the middle value of similar countries. We tested it, and a second one with the five countries closest in income and in loans to GDP. The mean miss in points, leaving one country out:

| Fact | Plain middle value of all | Usual way | Five closest |
| --- | --- | --- | --- |
| People, part that follows (22 countries) | 33 | 33 | 35 |
| Companies, part that follows (17) | 15 | 15 | 22 |
| People, set anew in a year (14) | 18 | 17 | 16 |

- **Neither is better than a plain guess.** Countries fall into two groups: nearly all loans follow the bank, or nearly none. Income and the size of loans don't say which.
- **Outside the euro** we tested from the euro countries alone, since nearly all gaps are outside. People: 35 points off, companies 13, and what is set anew in a year 52.
- **So these stay without a figure**: people outside Europe, companies everywhere, and what is set anew. Brazil isn't among the countries, since the licence of its central bank doesn't allow it.

[A repeat of both tests](wealth_and_rates_test.md) reports the errors for every method, including the test outside the euro area. Only total household assets passed.

## What the numbers can't say
- Loans for consumption aren't in the sum, though the fact is about all loans of people.
- A rate that is fixed for some years and moves later counts as fixed.
- In Croatia the months begin in 2011, in Romania in 2007. Some months are withheld.
- For companies the known countries lie between 39% in Germany and 98% in Norway.
