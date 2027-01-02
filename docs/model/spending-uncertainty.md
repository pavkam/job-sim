# How sure the 24 spending responses are

## In plain words

When a household spends 1% less in all, it cuts restaurants by more than 1% and food by less. We read 24 such numbers, twelve kinds of spending for the poorer and the richer half, from budgets of 33 European countries ([what they are for](spending.md#what-is-cut-first)). Two questions about them are easily mixed up:

- **How much do places differ?** Half of all steps from one fifth of incomes to the next lie in the *range in use*. Runs with a range draw from it.
- **How sure is the middle one?** We drew 33 countries again, some twice and some not at all, 50,000 times, and took the middle each time. In 95 of 100 draws it lay in the last column.

The second is not an error of a forecast, and **it changes nothing in any run**. The numbers in use and the ranges that are drawn stay as they were.

| Spending | Half | Countries | In use | Range in use | Standard error of the middle | Middle in 95 of 100 draws |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Paid care | poorer | 7 | 1.98 | 1.00 to 2.36 | 1.189 | 1.000 to 8.092 |
| Paid care | richer | 11 | 2.42 | 0.42 to 4.76 | 0.977 | 0.712 to 4.700 |
| Cheap places to eat | poorer | 33 | 1.55 | 0.90 to 2.36 | 0.186 | 1.316 to 1.994 |
| Cheap places to eat | richer | 33 | 1.60 | 1.15 to 2.06 | 0.160 | 1.276 to 1.935 |
| Table service | poorer | 33 | 1.83 | 1.07 to 2.79 | 0.220 | 1.556 to 2.360 |
| Table service | richer | 33 | 2.45 | 1.77 to 3.16 | 0.246 | 1.959 to 2.965 |
| Energy | poorer | 33 | 0.23 | −0.16 to 0.58 | 0.093 | 0.042 to 0.397 |
| Energy | richer | 33 | 0.13 | −0.24 to 0.36 | 0.059 | −0.002 to 0.247 |
| Food at home | poorer | 33 | 0.66 | 0.51 to 0.91 | 0.051 | 0.581 to 0.792 |
| Food at home | richer | 33 | 0.38 | 0.21 to 0.52 | 0.029 | 0.332 to 0.441 |
| Goods that last | poorer | 33 | 2.52 | 1.55 to 3.14 | 0.134 | 2.200 to 2.748 |
| Goods that last | richer | 33 | 2.38 | 1.56 to 3.24 | 0.209 | 1.835 to 2.556 |
| Everyday goods | poorer | 33 | 1.21 | 0.82 to 1.48 | 0.080 | 1.000 to 1.323 |
| Everyday goods | richer | 33 | 1.09 | 0.80 to 1.35 | 0.083 | 0.970 to 1.252 |
| Home repairs | poorer | 31 | 1.61 | 0.58 to 2.70 | 0.488 | 1.000 to 2.408 |
| Home repairs | richer | 32 | 1.35 | 0.17 to 2.75 | 0.287 | 1.000 to 1.884 |
| Leisure | poorer | 31 | 1.00 | 0.41 to 1.89 | 0.112 | 0.758 to 1.397 |
| Leisure | richer | 32 | 1.68 | 1.00 to 2.68 | 0.253 | 1.145 to 2.122 |
| Everything else | poorer | 33 | 1.55 | 1.21 to 2.07 | 0.088 | 1.387 to 1.755 |
| Everything else | richer | 33 | 1.18 | 0.94 to 1.47 | 0.064 | 1.088 to 1.340 |
| Rent | poorer | 32 | 0.41 | −0.54 to 0.72 | 0.128 | 0.086 to 0.612 |
| Rent | richer | 32 | 0.37 | −0.47 to 0.67 | 0.156 | −0.012 to 0.587 |
| Travel | poorer | 33 | 1.80 | 1.00 to 3.04 | 0.292 | 1.389 to 2.459 |
| Travel | richer | 33 | 2.65 | 1.80 to 3.16 | 0.115 | 2.429 to 2.893 |

## What to keep in mind

- **Paid care of the poorer half rests on seven countries and eleven steps.** Ten of the 50,000 draws held none of the seven and are left out of that line alone. Up to 8.1 means that we hardly know it.
- For **energy** and **rent** of the richer half, no cut at all is within reach.
- A country keeps all its steps in a draw, since they come from the same survey. All 24 use the same draws.
- **Cheap places and table service** are not counted apart in the 33 countries. Eating out as a whole is split by a factor from surveys of the United States and the United Kingdom.

| Factor on eating out | Lies between | The British survey alone |
| --- | ---: | ---: |
| Cheap places, poorer half | 0.9028 and 0.9050 | 0.8305 |
| Table service, poorer half | 1.0676 and 1.0715 | 1.1131 |
| Cheap places, richer half | 0.7699 and 0.7734 | 0.7509 |
| Table service, richer half | 1.1820 and 1.1847 | 1.1375 |

  The American half can't be worked out again: nobody has yet saved a copy of that table that we may use. The numbers in use still tell between which two the factor lies, because only those round to all of them. The table above shows the outer limits. How sure the split itself is stays open.
- Not in it: who was asked in each survey, the different years (2020 in most, 2015 in seven), and that budgets of richer and poorer households at one time aren't what one household does after losing a job.

## In the code

- The draws: [`uncertainty`](../../scripts/data/lib/spendingDraws.mjs) and [`drawCountries`](../../scripts/data/lib/spendingDraws.mjs). [The script](../../scripts/data/spending_uncertainty.mjs) writes [the record](../../model/spendingUncertainty.json).
- The recipe and a first count by somebody else: [the research note](../research/spending_uncertainty.md).
