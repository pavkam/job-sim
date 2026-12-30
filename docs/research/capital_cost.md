# What capital costs a company: tax and loans

2026-12-30. Made by `scripts/data/capital_cost.mjs` from the OECD. For part 3 of [the design of the rate](../model/rate.md).

| Fact | For | United States | China | Japan | Germany | Brazil | Turkey |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `new_capital_tax` | 105 countries | 4% | 16% | 29% | 11% | 37% | 10% |
| `profit_tax_rate` | 145 countries | 26% | 25% | 30% | 30% | 34% | 25% |
| `company_capital_borrowed` | 42 countries | 19% | none | 29% | 31% | 27% | 59% |

## Tax is two numbers
- **`new_capital_tax`: how much more a new machine must earn because of tax.** The law lets a company take off more or less than the real wear. So where everything may be taken off at once, as for machines in the United States, tax hardly holds an investment back, whatever the rate. In Poland the law gives back more than it takes: -10%.
- **`profit_tax_rate`: the rate in the law.** Interest comes off the profit in full, so this is what a loan saves.

**How to use the first.** The OECD divides by what is left *after* tax. We tested that on all 525 figures of 2025. What must be earned before tax is so what owners ask times `1 + new_capital_tax`. It must not go into `1 / (1 - tax)`.

**What is in it.** It is worked out for a return of 3% after tax, above rising prices. Part of the investment is paid with loans. We conclude that from the table: where all may be taken off at once, an investment from a company's own money would give 0%, and the table has -12% for the United States and -14% for Germany. So the tax that interest saves at the start is in it already and must not be taken off again. The OECD's paper on it stands on a site that refuses programs.

## Which part is borrowed
Loans and bonds over loans, bonds and the value of shares, at the end of 2025. Three things to know:
- **It moves with share prices.** 19% in the United States is low because shares there are dear. That fits `equity_price_per_profit`, which is a price of the day too.
- **Bills that companies haven't paid each other aren't in it.** The OECD's own ratio of debt to shares counts them. With them it would be 31% in the United States.
- **For nine countries** (the United States, Japan, Canada, Korea, Switzerland, Brazil, Chile, New Zealand, Iceland) it holds what companies owe and own among themselves too. The others leave that out.

## Checked
- `company_capital_borrowed`: 36 countries against the debts of the IMF. The United States, Japan, the United Kingdom, Italy and Canada are within 5%. Open: Turkey (59% against 31%), Hungary (18 against 36), New Zealand (26 against 16) and Mexico (31 against 21).
- `new_capital_tax`: five countries against a calculation by KPMG for the European Commission, both for 2024. Same order of size, but Germany has 11% here and 23% there, the Netherlands 23% and 14%. The mix of assets differs and KPMG's isn't published. So the size is right and the second digit is not.
- `profit_tax_rate`: we found no second source that is free to use.

## What the numbers can't say
- Limits on taking off interest aren't in any of the three.
- Small businesses often pay less than the rate in the law.
- Countries without a figure have a guess, see below, Russia among them.

## The countries without a figure
Made by `scripts/data/capital_cost_fill.mjs`, marked as estimated. For each way we guessed the known countries as if we didn't know them, and took the way that missed by less.

| Fact | Guessed for | The way we took | Half miss by less than | The way we left |
| --- | --- | --- | --- | --- |
| `company_capital_borrowed` | 195 | median of similar countries | 5 points | the country's own company debt (IMF) with shares as in similar countries: 9 points |
| `profit_tax_rate` | 92 | median of similar countries | 4 points | median of all: 5 points |
| `new_capital_tax` | 132 | 0.60 x rate / (1 - rate), with the rate in the law of the country | 5 points | median of similar countries: 9 points |

- **The third has a reason in theory.** If nothing of a machine's cost could be taken off, tax would add rate / (1 - rate). The 0.60 is the part of that which is left in the middle country, after what the law lets a company take off. In half of the countries it is between 0.40 and 0.78.
- **The first rests on few poorer countries.** Only five of the 42 aren't rich: Brazil, Mexico, Colombia, Indonesia and Turkey. So India, China, South Africa and Nigeria all get 31%. That says "about a third" and no more.
- One in ten guesses misses by 14 points or more for the first, 15 for the second and 19 for the third.

## Two numbers that theory leaves open
`machines_replace_people` (0.5, from 0.3 to 0.9) and `spending_put_off` (0.35, from 0.06 to 0.8). What was read: [Machines for people, and what owners do with lasting profits](owners_and_machines.md).
