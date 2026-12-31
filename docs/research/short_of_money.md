# Who is short of money, and which part of loans they owe

When the interest on running loans rises, who has something put aside can go on spending. Who hasn't has to cut. So the engine asks how many households are short of money and how much of all loans is theirs. Script: `scripts/data/short_of_money.mjs`.

## What it means
**Short of money:** less in cash, deposits, shares and bonds than one month of one's own income before tax. Pension savings are left out. The measure is what people are used to live on, not the poverty line.

## What was found
Two surveys publish their answers household by household, free to use. We counted ourselves:

| | Households short of money | Their part of home loans | Of other loans | Of income | Of spending | Of what all own |
| --- | --- | --- | --- | --- | --- | --- |
| United States, 2025 | 44% | 28% | 42% | 24% | 32% | 10% |
| United States, 2022 | 41% | 24% | 38% | 21% | not asked | 10% |
| Mexico, 2019 | 85% | 79% | 76% | 83% | not asked | 71% |

- **They aren't only the poorest.** In the United States in 2025, 71% of the lowest tenth by income are short of money, 45 to 47% in the middle and 11% of the top tenth. In Mexico it is 76% even of the top tenth.
- **Spending** in the United States is with rent and what is paid on home loans. Without homes it is 29%. For Mexico we take the middle between their part of income and of households, 84%, marked as a guess.

- **What they own** is before debts: money, homes, land, businesses and pension savings, without cars and furniture.

## Who becomes short of money
The American central bank asked the same 3,857 families in 2007 and again in 2009. We counted by the same line. Script: `scripts/data/becomes_short.mjs`, fact `becomes_short_of_money`.

| | After two years | In one year, worked out |
| --- | --- | --- |
| Not short, then short | 22.8% (20.9 to 24.8) | 13.1% (12 to 23) |
| Short, then no longer | 22.6% (20.5 to 24.9) | 13.0% |

- **Just as many go each way**, so the part that is short hardly moved: 46% to 48%. A rule that knows only the way in would make everybody short in the end.
- **From two years to one** we take the same chance in both years. If nobody came back in between it would be 12%, and if all who move do so at once 23%.
- **Held against others:** with two weeks of income as the line we get 17.3% in two years. Kaplan, Violante and Weidner have 18.4% from the same survey (working paper 20073, table 4).
- **Rather high for calm times.** These were years of crisis, and some of it is noise near the line. Of families with over two months put aside, 15.5% were short two years later.
- **All other countries get the American number, as a marked guess.** We found no other survey with free answers that asks the same families twice.

## How the other countries were filled
- **27 more countries of the OECD.** The OECD counts who has less than three months at the poverty line. In the United States in 2022 that was 46%, against 41% for a month of one's own income. The others get the same distance.
- **Europe outside it, and Turkey.** Eurostat asks who could pay an unexpected bill of about a month at the poverty line. We add the usual distance of the countries that have both. Half are off by less than 7 points, nine in ten by less than 22.
- **All others:** by income per person. Half are off by less than 7 points, nine in ten by less than 30. It was tried mostly on rich countries.
- **Their part of loans, income, spending and wealth:** the middle of the two distances in the table above, with the two as the range. We draw no line by how rich a country is: two countries make no rule.
- **The link to the OECD's number uses the American survey of 2022**, because the OECD's number is of 2022 too.

Each guess has its range in its note. The Eurostat number stands beside it as a record of its own, `cannot_pay_a_month_of_basics`.

## Held against other work
G. Kaplan, G. Violante and J. Weidner (2014) count households that live from pay to pay. This is a test. No number was made from it.
- United States: 31% when pay comes every two weeks, 9 points more when it comes every month. So 40%, against our 41% in 2022 and 44% in 2025.
- **A warning from the American survey of 2025.** Asked what they would do with money that comes once and unexpectedly, those short of money would spend 24% of it and the others 21%. Those short of money would pay back loans with 39%, the others with 23%. Theory says that who is short spends nearly all. It is about money that comes once, not about pay that lasts, and people don't always do what they say.
- Canada, the United Kingdom and Germany: more than 30%, or closer to it. Ours are 30%, 35% and 30%.
- France, Italy and Spain: around 20%, and Australia about half of the United States. A month instead of two weeks adds about 5 points. Ours are 31%, 28%, 32% and 35%, so higher. Their surveys are from about 2010, ours from 2020 and 2021.

## What it can't say
- **Brazil** (66%, between 37% and 96%) and **Turkey** (31%, between 25% and 52%) have no survey that asks this. By income per person Turkey would be at 53%.
- In Germany, Spain, Greece, Austria, the Netherlands and Norway more people tell Eurostat that they can't pay a month of basics than we count as short of money. Both can't be true. The checks are open.
- Croatia: 77% from the OECD number, 31% by what people tell Eurostat.
- The survey of Mexico has no line for cash at home, so its 85% is too high by an unknown part.
- Canada, Italy and Spain also give out surveys. The first refuses programs, the other two allow research only, so they weren't read.
