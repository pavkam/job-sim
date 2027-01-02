# Households: who else at home earns when a job is lost

The shared-pay rule can use the estimated share living with another earner. The partner and child care rules read household groups and employment directly. The [household comparison](household_comparison.md) checks which measures can be used together. See `scripts/data/households.mjs`.

| Fact | Countries | Quality |
| --- | --- | --- |
| `household_kind`: alone, couple, couple with children, alone with children, wider household | 142 | Measured (ILO, aged 25 to 54) |
| `at_work_by_household_kind`: women and men in each kind who work | 142 | Measured (ILO) |
| `other_earner_share`: of people at work, how many live with another who works | 142, and about 70 filled | Estimated |

## What we found
- In couples with children 90 to 97% of the men work nearly everywhere. The women make the difference: 80% in Germany, 73% in the USA and in Nigeria, 68% in Romania, 64% in Brazil, 43% in India, 26% in Egypt, 5% in Yemen.
- So another wage remains at home for about 7 in 10 workers in Nigeria and Romania, 6 in 10 in Brazil, Germany, India and the USA, 4 in 10 in Egypt and 2 in 10 in Yemen.
- Germany isn't ahead of Brazil here, though more of its women work: 23% of Germans of that age live alone, against 8% in Brazil.

## How the guess is made, and how good it is
Nobody publishes for all countries who lives with whom. We take the shares of women and men at work in each kind of household and let the one have nothing to do with the other. In a wider household we count one more grown-up.

Eurostat counts the couples with children in which one or both work. In 27 countries we can compare: the guess is 1.6 points too low in the middle case, and too low in 20 of them. The worst are Montenegro (12 points), North Macedonia and Italy (5 to 6). Czechia is 4.5 points the other way. Nothing was changed after the test.

## How gaps were filled
Where there is no survey we take the middle one of at least five places of the same income level in the same part of the world, else of the same income level. That holds for China, Japan, Russia, Norway and Finland too. It is a weak guess for a single country.

Places where more than half of the workers come from abroad, such as Qatar, Kuwait and the Emirates, stay empty where they have no survey: most of these workers live without their family, and no other country tells about them.

### Four Nordic countries and a check against Germany

[Eurostat's household labour table](https://ec.europa.eu/eurostat/databrowser/view/lfst_hhindws/default/table) supplies all 200 cells checked on 1 January 2027. For 2024 and 2025 take population and employment by sex at ages 25–54 for a single adult or a couple with or without resident children and for other households. The five population groups add to the published total within 200 people in each country and year, consistent with rounding to hundreds.

The shares below use the [published totals for both sexes](../../scripts/data/lib/households/under18.json). Summing separately rounded counts for men and women can change the last digit, as it does for Sweden in 2024 and Denmark and Finland in 2025.

Each group share below is a percentage of all people aged 25–54. Employment is the percentage working among women or men in the group. These are individuals. We cannot tell which partners both work.

| Country and year | In a couple with children | Working, women / men | Lone parents | Working, women / men |
| --- | ---: | ---: | ---: | ---: |
| Germany 2024 | 33.42 | 78.4 / 93.1 | 3.89 | 72.7 / 87.5 |
| Denmark 2024 | 31.37 | 86.6 / 94.9 | 5.94 | 73.4 / 91.7 |
| Finland 2024 | 33.56 | 82 / 91.5 | 3.47 | 75.4 / 86.3 |
| Norway 2024 | 35.39 | 87.5 / 93.6 | 4.3 | 60.3 / 90.1 |
| Sweden 2024 | 41.73 | 88 / 95.4 | 1.97 | 81.3 / 89.6 |
| Germany 2025 | 33.51 | 78.5 / 93 | 3.87 | 74.5 / 84.7 |
| Denmark 2025 | 25.15 | 87 / 95.2 | 5.47 | 72.4 / 91.2 |
| Finland 2025 | 33.43 | 80.9 / 90.3 | 3.66 | 75.5 / 82.3 |
| Norway 2025 | 35.95 | 87.5 / 93.8 | 3.85 | 62.9 / 68.6 |
| Sweden 2025 | 40.11 | 85.2 / 94 | 2.18 | 79.6 / 85.6 |

**The groups do not match closely enough to substitute one source for the other.** In Germany in 2024, employment among women in couples with children is 78.4% here and 79.5% in the ILO series. But the proportion of adults in those couples is 33.4% here and 46.3% in our table. The [ILO's household definitions](https://ilostat.ilo.org/databases/gend/description/) distinguish household heads and partners from other members. Check where adult children were counted. Denmark's share in other households jumps from 16.4% to 30.6% in one year. Check that change before using the Danish split.

**Australia** reports [families by parental employment and the age of the youngest dependant](https://www.abs.gov.au/statistics/labour/employment-and-unemployment/labour-force-status-families/jun-2025), including dependent students aged 15–24. Tables 7 and 9 cannot cover people living alone. The [TableBuilder file](https://www.abs.gov.au/statistics/microdata-tablebuilder/available-microdata-tablebuilder/labour-force-status-families) describes family members, but the family unit by itself cannot supply the five person-level denominators.

## What the numbers can't say
- They count people aged 25 to 54, not the young and the old.
- Wider households can have three or four who earn. We count two.
- They say nothing of how much the other one earns.
- Thirty countries have no survey since 2018. The year stands with each record.
