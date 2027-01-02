# Could the German estimate work elsewhere in Europe?

Recalculated on 1 January 2027. **21 more countries have enough information for a comparison.** The two sources cover different people in different years. Neither observes how often the same worker is the sole earner and has little money within reach. These are sensitivity calculations before benefits.

## Who earns at home

For each of 33 countries in 2024 and 2025, take [workers aged 18 and up](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfst_hhindws?lang=en&freq=A&age=Y_GE18&sex=T&unit=THS_PER&wstatus=EMP&time=2024&time=2025) and [adults by who works at home](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfst_hhwhnpt?lang=en&freq=A&unit=THS_PER&time=2024&time=2025). One adult working alone and one worker per mixed couple count for certain. In other mixed homes with W workers and N non-workers, add zero at the low end and at most the smaller of W and N at the high end. If all have three adults the additional count is (2N − W) / 3. Divide by all workers. The [four difficult cases](no_choice_elsewhere.md#where-several-adults-share-a-home) illustrate how much the assumption matters.

The adults working in couples should equal those in all-working couples plus half those in mixed couples. The German script allows 0.5% disagreement. Denmark misses by 3.47% in 2024 and 4.90% in 2025, when 857.2 + 448.9 / 2 gives 1,081.65 thousand against 1,031.1 thousand. Luxembourg misses by 1.66% in 2024 and passes in 2025. Only these three country-years fail. Spain and France carry Eurostat's definition flag (d). France also has a break in 2024.

## How long savings last

The [OECD wealth series](https://sdmx.oecd.org/public/rest/data/OECD.WISE.INE,DSD_WEALTH@DF_WEALTH,/all?startPeriod=2009&dimensionAtObservation=AllDimensions&format=csvfile) gives the shares below [three and six months at the relative poverty line](https://www.oecd.org/content/dam/oecd/en/about/programmes/oecd-data-collection-programme/society/wealth-distribution/oecd-guidelines-wdd.pdf#page=9), SH_LFA_B at PL_25 and PL_50. The 2022 US shares are 46.3% and 57.3%. For each country, take the difference from the US at the same threshold on a standard normal scale. Use the three-month difference for one and three months, the six-month difference for six, twelve and 24.

A check across 30 other countries applied the three-month difference to the US six-month share and compared it with the country's published six-month share. The median absolute error is 1.93 percentage points, averaging the two middle errors. The script's upper middle is 2.14. For the Netherlands the three-month share of 11% implies 17.1% at six months against 26% observed. Use each country's actual six-month anchor. One and two years are extrapolations.

## Results in percent of workers

Each triple gives the low, central and high values. The first is for all workers in 2025, the last for simple work after three months using the indicated wealth year. Error is predicted minus observed in **percentage points** for the separate six-month check.

| Country | Wealth year | Sole earner | Error | Sole earner and short of funds |
| --- | ---: | ---: | ---: | ---: |
| AUT | 2021 | 26.9 / 30.5 / 41.1 | -4.35 | 9.6 / 13.7 / 24.1 |
| BEL | 2020 | 26.9 / 32.4 / 45.5 | -0.35 | 12.8 / 18.6 / 32.6 |
| CZE | 2021 | 23.8 / 27.4 / 40.3 | -7.68 | 10.5 / 14.7 / 26.2 |
| DEU | 2021 | 32.3 / 34.5 / 41.5 | -1.65 | 15.4 / 19.8 / 30.7 |
| ESP (d) | 2021 | 19.9 / 29.8 / 52.8 | 0.30 | 10.0 / 17.8 / 40.1 |
| EST | 2021 | 47.6 / 50.1 / 56.7 | -2.26 | 26.6 / 32.5 / 47.5 |
| FIN | 2019 | 38.6 / 40.1 / 44.7 | -1.59 | 19.7 / 24.2 / 33.5 |
| FRA (d) | 2020 | 33.4 / 37.1 / 46.7 | -0.32 | 16.6 / 21.9 / 35.0 |
| GRC | 2021 | 17.3 / 28.2 / 51.7 | -2.57 | 11.4 / 20.8 / 47.8 |
| HRV | 2020 | 12.9 / 23.2 / 50.3 | 1.59 | 10.9 / 21.7 / 48.5 |
| HUN | 2020 | 20.2 / 25.4 / 40.2 | -3.18 | 11.2 / 18.4 / 36.0 |
| IRL | 2020 | 26.3 / 29.2 / 39.0 | -3.20 | 16.0 / 20.3 / 33.6 |
| ITA | 2020 | 27.4 / 38.1 / 59.7 | -2.15 | 12.5 / 21.0 / 43.1 |
| LTU | 2021 | 52.3 / 54.6 / 60.7 | -5.24 | 39.1 / 48.5 / 56.9 |
| LUX | 2021 | 28.1 / 35.8 / 51.2 | 1.73 | 13.3 / 20.4 / 37.1 |
| LVA | 2020 | 34.7 / 40.3 / 53.8 | -0.96 | 24.5 / 31.6 / 52.4 |
| NLD | 2023 | 30.4 / 31.4 / 35.8 | -8.89 | 5.8 / 8.1 / 15.6 |
| NOR | 2022 | 32.9 / 34.6 / 40.6 | -2.14 | 11.5 / 15.2 / 24.5 |
| POL | 2016 | 24.1 / 30.5 / 46.7 | -0.43 | 14.9 / 21.4 / 41.3 |
| PRT | 2020 | 16.8 / 23.1 / 40.8 | -0.32 | 9.1 / 14.6 / 31.6 |
| SVK | 2021 | 8.6 / 19.0 / 45.8 | -3.93 | 5.1 / 12.9 / 38.4 |
| SVN | 2021 | 18.9 / 24.2 / 41.8 | 1.00 | 13.9 / 19.5 / 37.8 |

For each of four work levels, scale the country's sole-earner share by that level's US share divided by 31.9%. Divide the [US joint share](no_choice.md) by the US level's sole-earner share. Apply the normal-scale difference to that conditional probability, convert back, and multiply by the local level's sole-earner share. Combine the two household bounds, US sampling endpoints and historical extremes of the OECD differences for the outer cases. These are scenarios. A single observed wealth year gives no evidence about changes over time.

**[The calculation](../../scripts/data/lib/households/soleEarners.ts) is one for all countries since 2 January 2027**, and the German numbers of the model come from it unchanged. [The script](../../scripts/data/sole_earners_europe.mjs) read both tables of Eurostat (edition of 10 December 2026) and the OECD file again and gives [every number](../../scripts/data/lib/households/soleEarners.json), with the counts and savings it used. A country whose couples don't add up, or that lacks a year with both three and six months, is refused.

The OECD marks most of these savings with D, another definition than its own, Italy's with B, a break. Finland, the Netherlands and Norway carry no mark. The step misses most where it counts: the six months of the Netherlands come out 8.9 points too low, of Czechia 7.7 and of Lithuania 5.2. **None of the 21 went into the model.** They are no measured count of people who are both alone in earning and short of money, and they leave out all benefits.

All 528 calculations (22 countries × four levels × six entries) stayed within their probability bounds and the five durations increased or held steady. Recalculating Germany reproduced all 72 stored values including endpoints at three significant digits. The wide ranges for Croatia, Greece, Slovakia and Spain and the wealth dates for Poland and Finland deserve particular caution. Bulgaria, Cyprus, Malta, Romania, Sweden, Bosnia and Herzegovina, Montenegro, North Macedonia, Serbia and Türkiye lack the paired OECD measures here. The UK lacks current matching Eurostat counts.
