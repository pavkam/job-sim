# How many people work in one place

2026-12-30. The user wants businesses to die as a whole: a child care centre shuts and all its staff go at once. For that the engine needs to know how many people one place holds, by kind of business. The facts are in `economy_place_sizes`, for 31 European countries and the United States.

**In short.** Most places are small, and most jobs aren't in the small ones. A restaurant holds about 4 to 5 people in Europe and 18 in the USA, a shop 4 and 15. So one place that closes costs few jobs, and many must close before a town feels it. In care homes, factories and warehouses it is the other way round: one closing is news.

## What the records say

| Kind | Europe, middle country (lowest to highest) | USA | USA: share of jobs in places with fewer than 20 |
| --- | --- | --- | --- |
| Hairdressers, repairs, clubs | 1.6 (0.9 to 3.6) | 7 | 55% |
| Building | 3.3 (1.5 to 10) | 9 | 35% |
| Shops and car trade | 3.7 (2.6 to 8.5) | 15 | 30% |
| Restaurants and bars | 4.5 (2.9 to 9.8) | 18 | 27% |
| Software, media, telecoms | 4.8 (2.6 to 10) | 24 | 15% |
| Hotels | 5.6 (1.8 to 28) | 28 | 16% |
| Care homes, child care, social work | 7.7 (1.9 to 49) | 24 | 18% |
| Food factories | 12 (5.7 to 30) | 46 | 9% |
| Electronics and cars | 40 (7.8 to 114) | 101 | 3% |

- **Child care in the USA:** 82,162 places with 12.7 employees each. 41% of the jobs are in places with fewer than 20. A nursing home has 79 (own sum from the same file).
- **Europe and the USA don't count the same.** Europe counts owners at work, and places where only the owner works. The USA count places with employees, and only employees. So the gap between the two is smaller than it looks.

Sources: Eurostat `sbs_r_nuts2021` for 2023, [County Business Patterns](https://www.census.gov/programs-surveys/cbp.html) for 2023.

## What it means for the engine

1. **People in a kind of business over people in a place gives the number of places.** Then a closing is a whole place with its staff, its rent and its debts, and not a slice of all.
2. **The average hides two worlds.** Where many places are tiny and a few are large, small ones close often and cost few jobs. One rule for the average place would let too many jobs go at each closing. The share of jobs in small places says how much.
3. **How coarse it is depends on the size of the country.** In a large country thousands of places make a smooth line. In a small one, or in one region, a single factory is a step.

## Lesotho in 2024

The [ILOSTAT series](https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_ECO_EST_NB_A&ref_area=LSO&sex=SEX_T&timefrom=2024&format=.csv) reports employment in thousands. In survey BA:13, both sexes, add manufacturing, construction, mining and utilities, and market services. The four groups contain 271,648 workers. Workplace size is missing for 66,997, or 24.7%. Among the other 204,651, workplaces of 1–4 account for 145,565 workers, those of 5–49 for 39,682 and those of 50 or more for 19,404.

The detailed counts for 10–19 and 20–49 already sum to 39,682. The file gives no separate 5–9 observation. These lines could reflect the survey's coding. They cannot establish that nobody works in a place of 5–9 people.

The previous entry assigned **71.13%** to workplaces with 1–9 people. It comes from 145,564 workers in the detailed 1 and 2–4 bands divided by 204,650 with a reported size. The broad bands differ by one worker after rounding. Neither calculation supplies the missing 5–9 group.

The [updated entry](../../model/countries/lesotho.ts) uses the median shown below and keeps the observed large band. Using the [split for incomplete surveys](workplace_bands.md#how-the-split-works) gives the following comparison for the 204,651 workers of known size.

| Allocation of 5–49 to 5–9 | 1–9 | 10–49 | 50 or more |
| --- | ---: | ---: | ---: |
| Rounded rule, 40% | 78.88% | 11.63% | 9.48% |
| Importer’s median, 2,789 / 6,946 | 78.91% | 11.60% | 9.48% |

Only the last column is observed. Assigning none or all of the middle group to small workplaces would give 71.13% or 90.52%. Those limits apply only to the allocation among known sizes. The 66,997 unknown sizes could move the population share further.

## How the European and US counts were checked

Each number stands beside the same one a year before: 704 of 775 are within 15%, 19 moved more and stay open, 52 have no earlier year. That is the same office twice and not an independent source. The kinds together hold 99.9% of the employees and 99.6% of the places of the American count.

## What the numbers can't say

- **Schools and care of the state are mostly missing in Europe,** because this statistic covers those who sell on the market. For a Dutch school it gives 0.9 people, probably because it sees mainly people who teach on their own. Don't use the European numbers for education, health and care as if they were all of it.
- Banks and insurance aren't in the European table.
- The number of workers per establishment by industry is still missing for Asia, Africa and Latin America. The separate Lesotho comparison counts workers in size bands.
- A number below 1 means places where nobody works, as companies that only own a building.
