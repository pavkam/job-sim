# Who has no choice when their job goes

2026-12-31. For [starting for want of a job](../model/own-business.md): who has nothing to live on can't wait for a good job and takes what brings something this month. The United States first. Until now the engine could only take nobody, or everybody without benefits.

## In short

| United States | Nobody else at home earns, and the money lasts less than one month | than three months |
| --- | --- | --- |
| **People with a job, if it went** | **10%** (9 to 10) | **15%** (14 to 15) |
| People out of work today whom no support reaches | 17% (14 to 20) | 22% (19 to 25) |

In brackets: the error of the survey, 95%. **So it is one in ten to one in four, never everybody.** For a shock the first row fits, since it hits people who have a job today. The second holds those who are out of work in normal times, and they have less.

## How it was counted

One survey asks the same people about all of it, so nothing had to be joined: the Survey of Income and Program Participation of the Census Bureau, 2023 and 2024, about the years 2022 and 2023. 24,260 people of 18 to 64 with work (some for themselves), 1,883 without one and without support. Script: `scripts/data/no_choice.mjs`.

- **Out of work:** no job all month, and looked for one or was laid off. **No support:** no unemployment pay, social security or help for the poor in that month.
- **Nobody else earns:** no other person in the same home had pay that month.
- **Money:** all accounts at banks of everybody in the home, in December. Shares would take off less than one point.
- **A month:** what a home of that size needs by the official line of poverty. That is little.

## The money runs out

If the job of somebody with a job went today, so many would have no choice after:

|                     | 1 month | 3   | 6   | 12  | 24  | Nobody else earns at all |
| ------------------- | ------- | --- | --- | --- | --- | ------------------------ |
| **All**             | 10%     | 15% | 18% | 22% | 26% | 32%                      |
| Simple work         | 18%     | 22% | 25% | 28% | 29% | 32%                      |
| Some training       | 13%     | 18% | 22% | 25% | 28% | 32%                      |
| Diploma             | 9%      | 13% | 17% | 22% | 26% | 31%                      |
| Degree              | 5%      | 9%  | 13% | 18% | 22% | 32%                      |
| Lowest fifth of pay | 14%     | 18% | 21% | 24% | 25% | 29%                      |
| Highest fifth       | 3%      | 7%  | 11% | 16% | 21% | 34%                      |

The four kinds of work are records (`no_choice_after_…`, marked as estimates since the need of a home is our choice, and `nobody_else_earns`), by the level of schooling that the work asks for, as in the engine. Not by the schooling that people have: of those whose work asks for a diploma, about four in ten hold a degree. Which level an American occupation has is our reading of its title. Who gets benefits starts to count when these end.

**Few of them can pay for a start.** Whoever would have no choice after one month has $300 in money and shares, the middle one. 23% have $1,000 and 4% have $2,500. After three months it is $800, 48% and 25%.

**The last column is the most that it can become, unless the others at home lose their work too.** 48% have one other person who earns, 13% two and 6% more. If each of these lost their work with a chance *u*, it would be 14.5 + 15.4 *u* + 4.4 *u*² + 2.0 *u*³ percent after three months: 18% if one in five does. That takes it that they lose it independently. Couples often work in the same trade, so it may be more.

## How long savings last

All homes, sorted by income for their size. Middle home of each fifth:

| Fifth | Income a month | Money at the bank | Lasts, by the line of poverty | Less than one month | Less than three |
| --- | --- | --- | --- | --- | --- |
| Lowest | $1,400 | $500 | 0.3 months | 64% | 77% |
| Second | $3,700 | $3,700 | 2 | 38% | 56% |
| Middle | $6,500 | $9,500 | 5 | 23% | 40% |
| Fourth | $10,400 | $17,900 | 10 | 11% | 24% |
| Highest | $19,700 | $42,200 | 24 | 6% | 13% |

## Two ends

- **Low, 9% and 13%:** nobody else earns, and what others get, such as a pension, doesn't reach the line of poverty either.
- **High, 13% and 18%:** a home needs twice the line of poverty. For today's people without support 21% and 25%.
- Counting also homes where others earn, but less than the home needs: 11% and 17%.

## Checked against others

- **The bureau's own table for 2023:** 96% of homes have money at the bank, and the middle one of them $10,080. We get 94% and $10,500.
- **The Federal Reserve's survey of what families own, 2025:** 43.7% have less than a month of their income in money and shares. We get 40.5%.
- **The Federal Reserve's yearly survey, 2024:** 77% of those who found no work and got no benefits have no three months of expenses put aside. We get 57%. People there judge by what they really spend, which is more than the line of poverty. So the high end isn't out of reach.
- **Gruber 1999** (NBER 7348, abstract), same survey, decades ago: nearly a third of people out of work could replace less than 10% of the pay they lost from savings.

## What is weak

- **Benefits are forgotten.** 5.5% of those out of work say here that they get unemployment pay. By the official count it is 27%. So some in the second row do have support. With everybody out of work it would be 20% and 25%.
- **A quarter of the amounts at the bank is filled in by the bureau,** two fifths of that from a range that people named.
- **It finds fewer people out of work** than the official count, 4.5 million, since it takes whole months only.
- Debts aren't taken off, nor help from family elsewhere added. Who shares a flat with somebody who earns counts as provided for, also if the two share nothing.
- **Having no choice isn't starting a business.** It says who can't wait. Some of them find another job, however bad, and food help reaches 15%.
- Other countries are on [a page of their own](no_choice_elsewhere.md). In poorer ones support reaches fewer, and nothing here says how many have savings.
