# Who owes the loans, and how often each size of company closes

Counts of closures give each business the same weight. To measure loans at risk, we also need the share of debt held by firms of each size and how much lenders recover. A closure alone cannot tell us whether a bank lost money.

## What we have

| Fact | For | From |
| --- | --- | --- |
| `small_company_loans`: the part of bank loans to companies that small and medium-sized ones owe | 51 countries | OECD |
| `employers_closing_by_size`: companies with employees that close in a year | 31 European countries and the USA | Eurostat, US Census |
| `staff_in_closing_by_size`: the part of the staff who work in a company that closes | the same | the same |

Script: `scripts/data/company_sizes.mjs`. Closings are the mean of years without a slump: 2022 and 2023 in Europe, the years to March 2017, 2018, 2019, 2022 and 2023 in the USA.

## What it says

**In the United States, the only country that shows large companies apart:**

| Staff at the start of the year | Companies that close | Staff in companies that close |
| --- | --- | --- |
| 1 to 4 | 9.7% | 7.6% |
| 5 to 9 | 4.8% | 4.6% |
| Under 500 | 7.4% | 3.6% |
| 500 or more | 0.6% | 0.2% |
| All | 7.4% | 1.8% |

- **Counted by staff, closings are a quarter of what they are counted by companies.** In Europe the difference is larger still: 5.9% against 0.8% in Germany, 8.6% against 1.0% in France, 7.2% against 1.8% in Italy.
- **Small companies owe between 10% (Canada) and 85% (Latvia) of bank loans**, in the middle country 44%. In the United States it is 20% (2021).
- **An example.** If the debts of a class failed as its staff does, 0.9% of the bank loans of American companies would be owed by companies that close in a year: 20% × 3.6% + 80% × 0.2%. By the count of companies it would be 7.4%. Bonds are left out, and mostly large companies have them, so for all debt it would be less.

## How we would use it

Give each kind of business two sizes, small and large, with their own part of the debt and their own rate of closing. For the large ones take the American rate of 0.2 to 0.6% and mark it as a guess elsewhere. The OECD table also has bad loans of small companies and of all. We looked at them, but **they stay a test**: no class and no year was chosen by them.

## Large companies by kind of business

Script: `scripts/data/large_companies.mjs`.

- **How much of a kind they are** (`staff_in_large_companies`, `sales_of_large_companies`): 35 European countries, companies with 250 people or more, and the United States, 500 or more. In Germany they have 82% of the people who make cars and electronics, 54% in food, 14% in construction and 13% in restaurants. In Italy it is 57, 28, 6 and 12%.
- **Large companies shut places and go on** (`large_company_places_closing`, `staff_in_closing_large_places`, only the United States). In a normal year 6.2% of their places shut, with 2.6% of their people. Only 0.2% are in a company that closes as a whole. So a place that shuts costs jobs, but seldom means a loan that isn't paid. In companies with fewer than 500 people 9.8% of places shut, with 5.0% of the people.
- **How often large companies close elsewhere** is a guess for 179 countries: the American rate, but never more than that of companies with 10 people or more in the country itself. We give a range from none to the rate of those with 10 or more. Nothing tests it.

## How it was checked

- The part of small companies follows from the amounts in the same table in all but two countries that publish both (Luxembourg and the Netherlands are 1.5 and 2.3 points apart).
- In seven countries it moved by more than 10 points in five years: China, Germany, Greece, Israel, Kazakhstan, Latvia and Poland. Lending alone hardly does that, so they are open.
- The Census also has a table by average size. In it 0.6% of companies with 100 to 499 people close, by size at the start of the year 1.9%. A company that closes has half its size on average over the year, so the first table is wrong for this. We took the second.
- **Eurostat's older table disagrees for companies with 10 people or more.** From 2017 to 2019 it has two to four times as many of them closing in Germany, France, the Netherlands and Austria. Eurostat began a new table with 2021, and we did not find out which of the two is right. These records are open. For all sizes together the two mostly agree.

## A check within manufacturing

The [US Census Bureau's Quarterly Financial Report, third quarter 2026](https://www2.census.gov/econ/qfr/pubs/qfr26q3.pdf) gives a balance sheet by industry and assets. Sum short-term bank loans, the part of long-term bank loans due within a year and the remaining long-term bank loans. Exclude trade payables and loans from other lenders. Divide the sum for corporations with assets below $50 million by the sum for all asset sizes in that industry.

| Manufacturing corporations | QFR table | Share of bank debt below $50 million in assets |
| --- | --- | ---: |
| All manufacturing | 1.1 | 4.81% |
| Nondurable goods | 2.1 | 3.38% |
| Durable goods | 15.1 | 6.20% |
| Pharmaceuticals and medicines | 12.1 | 0.59% |
| Fabricated metal products | 22.1 | 16.00% |

For manufacturing as a whole, the numerator is $36,470 million and the denominator $758,369 million. Durable and nondurable goods sum to both. The smaller asset brackets in tables 34.1 and 35.1 give $36,471 million after rounding. The last two examples in the table are parts of wider industries. Do not add them to the totals.

The survey selects manufacturers with at least $5 million in assets and tabulates them by assets in the quarter. Missing smaller companies, a corporate balance sheet and an asset cutoff make this a poor substitute for a closure rate by staff. [BACH](https://www.eccbso.org/wba/databases) offers European accounts by industry and size. Access is free but the prior attempt required registration. No account or restricted table was used. [Lesotho's missing size group](place_sizes.md#lesotho-in-2024) illustrates another problem with treating workplace sizes as company sizes.

## What the numbers can't say

- **Each country says for itself what "small" is**, some by staff, some by sales, some by the size of the loan. The list is on pages of the OECD that refuse programs, so somebody has to open them by hand. Until then don't hold one country against another.
- A large company can stop paying and stay open: its lenders take a loss and it goes on. Closings miss that, so for large ones they are the least that fails.
- That debts follow staff within a class is our assumption. Companies with much property and few people owe more.
- In Europe closing also means that the last employee left while the owner goes on alone.
