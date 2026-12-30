# Why businesses close

2026-12-30. The closing rule needs to know which closings are about money and which are not. The facts are in `economy_closing_reasons`, made by `scripts/data/closing_reasons.mjs`.

**In short.** In the USA somewhat less than half of the closings of companies with employees are about money, by our estimate 45%. It could be anything from 21 to 64%. The rest is about the owner, who retires, falls ill, dies or begins something else. It differs a lot by kind: about 67% in hotels and restaurants, 28% in health and care.

## What owners say

The US Census Bureau asked owners whether the company had stopped, and why. They could name several reasons. Shares of all companies with employees that had stopped:

| Reason | 2012 | 2017 |
| --- | --- | --- |
| Too little cash or sales | 32% | 21% |
| No loan for the business | 6% | 2% |
| Sold | 17% | 26% |
| Retired | 15% | 25% |
| Ill or died | 8% | 7% |
| Began another business | 6% | 8% |
| Another reason | 33% | 22% |

By kind, 2017, and our estimate of the part that is about money, from both years:

| Kind | Too little cash or sales | Retired | Sold | About money, our estimate |
| --- | --- | --- | --- | --- |
| Hotels and restaurants | 30% | 12% | 43% | 67% (30 to 79) |
| Media, software sold ready-made, telecoms | 31% | 14% | 31% | 62% (31 to 79) |
| Shops | 28% | 22% | 34% | 56% (28 to 67) |
| Factories | 28% | 27% | 34% | 54% (28 to 64) |
| Building | 18% | 34% | 10% | 42% (18 to 62) |
| Law, accounting, consulting, software made to order | 17% | 27% | 15% | 35% (17 to 63) |
| Health and care, child care too | 13% | 33% | 26% | 28% (13 to 51) |
| Banks and insurance | 10% | 30% | 33% | 27% (10 to 53) |

**How we estimate.** Sold companies go on, so we leave them out, as the statistics of closings do ([US codebook](https://www.census.gov/content/dam/Census/programs-surveys/business-dynamics-statistics/codebook-glossary.pdf), p. 5). Then we compare those who named too little cash or sales with those who named a reason of their own. It takes for granted that "another reason" splits in the same way.

## What it means for the closing rule

- **Two kinds of closing.** One that follows sales and costs, and one that doesn't: a part of all owners stops each year, whatever the business earns. Only the first should rise when sales fall.
- **Half is a fair guess for all kinds together,** but wrong for single ones. In health and care most closings are about the owner. So the normal closing rate there says little about how close to the edge places are.
- **The two may not be fully apart.** In 2017 more had sold or retired and fewer lacked cash than in 2012. One reading is that an owner near retirement sells in a good year and closes in a bad one. The surveys can't show whether that is so.

## Other studies

- **New US companies** begun from 1989 to 1992 and closed by 1996: owners called about a third successful when they closed ([Headd](https://www2.census.gov/ces/wp/2001/CES-WP-01-01.pdf), abstract and PDF p. 9). The rest called it unsuccessful. That is the owner's own view, not a count of losses.
- **Poorer countries,** small firms in nine surveys: 41% closed because of a loss, 26% for sickness or family, 11% for a better chance, 22% something else ([McKenzie and Paffhausen](https://documents1.worldbank.org/curated/en/215441510078083132/pdf/WPS8236.pdf), PDF p. 23). Of women 35.5% name a loss, of men 49%.
- **Germany,** small and medium firms whose owner plans to close by 2025: age or no interest in the family counts in about half of them. 34% made a loss in 2020, of all such firms 12% ([KfW](https://www.kfw.de/PDF/Download-Center/Konzernthemen/Research/PDF-Dokumente-Fokus-Volkswirtschaft/Fokus-2022/Fokus-Nr.-393-Juli-2022-Geschaeftsaufgaben.pdf), pp. 3 and 5). That was a year of the pandemic, so it is no test for a normal one.

## What the numbers can't say

- **They are from one country.** For others the share is a guess. The Global Entrepreneurship Monitor asks owners in many countries, but we couldn't open its terms, so nothing here is from it.
- **Two years differ much.** Of the comparisons between 2012 and 2017 two thirds are more than a quarter apart. We don't know what part is the years and what part the new survey.
- **Who answers.** Of 5.7 million companies 3.2 million reported on this in 2017. 4.4% of them had stopped, and the count of closings by the same office is higher, 7.5%. The two aren't the same measure, but owners who failed may well be missing. Then the part for money is too low.
- **One number for a whole sector** stands for several of our kinds: child care has that of all health and care. These are marked as estimates.
- **People who work alone** aren't in the tables. In 2012, 21% of them named too little cash or sales, and half "another reason".
