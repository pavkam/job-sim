# Numbers worked out from other numbers

A share of spending follows from pay, and pay follows from a survey. If the survey changes and nobody works out the share again, the page shows a number that no longer follows from anything. This happened: on 2026-12-31 the shares of spending were out of date in 81 countries and those of investment in 106.

## What was wrong
| Number | Before | Now |
| --- | --- | --- |
| Farmers' share of spending, Angola | 0.156 | 0.270 |
| Farmers' share of spending, Guinea-Bissau | 0.518 | 0.582 |
| Service workers' share of investment, Togo | 0.358 | 0.159 |
| Factory workers' share of investment, Qatar | 0.116 | 0.313 |
| Knowledge workers' share of investment, Iraq | 0.225 | 0.415 |
| What people from abroad would earn at home, for those in the Comoros | $4,736 | $7,873 |

The simulation doesn't read any of them, so no run changed. We tried a tenth of all jobs, of office jobs and of service jobs in eleven countries, and every number stayed the same to the last digit. The page shows them: the share of spending in its table and in the picture of a hundred people.

## What notices it now
- **`scripts/data/stale.mjs`** runs eleven scripts that read nothing but our own records, on the records of today, and names every number that comes out different by more than 0.5%. It writes nothing. GitHub runs all of them (`stale.test.ts`, three minutes). A landing runs only those that read or make something it has changed.
- **`model/medians.test.ts`** does the same for every gap filled with the middle of similar countries.

## What nobody notices yet
91 methods work with facts of ours. The new check holds 10 of them (12,700 numbers). The scripts of the others also need files that aren't in Git, so GitHub can't run them. The largest:

| Script | Makes | From our |
| --- | --- | --- |
| `labour_facts` | kinds of work in each industry, occupations, pay by kind, average pay | employment by kind of work and by industry, GDP, share of pay in GDP |
| `labour_occupation_fill` | pay by occupation | pay by kind of work |
| `labour_facts2` | employment by industry | employment by large industry |
| `economy_sectors_un`, `economy_sectors_tiva` | output by industry | employment by industry |
| `short_of_money` | who owes what among those short of money | households short of money |
| `currency_shares` | what is owed and owned in which money | foreign debt by currency |
| `temporary_jobs` | temporary jobs by kind of work | kinds of work in each industry |
| `economy_debt_holders` | who holds the public debt | public debt held abroad |
| `labour_pay_spread` | how far pay is spread within an occupation | pay and employment by occupation |
| `economy_rent_fill`, `labour_actual_rent`, `economy_rent_total` | rent paid by income | who rents, what households spend |

Whoever has the files of a script can ask the same of it: `RESUME=1 node scripts/data/stale.mjs --one labour_pay_spread`.

**How it was checked:** the check found exactly the two tables that were known to be old and none of the other nine. After both were worked out again it finds none. Nobody else has looked at the new shares yet.
