# People aged 80 and over

The project's oldest age band starts at 65. In 2025, the share aged at least 80 **within that band** ranged from 15% in India to 36% in Japan. The two bands answer different questions. Neither tells us how many people need paid care.

## A count for every place we can simulate

We used the [UN Population Division's 2024 revision by single year of age](https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard)/CSV_FILES/WPP2024_PopulationBySingleAgeSex_Medium_2024-2100.csv.gz), already used for [the age check](../../scripts/data/check_life_years.mjs). Calculations here are ours, under [CC BY 3.0 IGO](https://creativecommons.org/licenses/by/3.0/igo/). The [2025 values are medium projections](https://population.un.org/wpp/assets/Files/WPP2024_Methodology.pdf#page=10). They refer to [1 July](https://population.un.org/dataportal/data/indicators/47/locations/900/start/2020/end/2024/metadata).

Each country has 101 age rows. Sum PopTotal for starting ages 80 through 100 inclusive, counting the open-ended 100+ row once. Multiply the sum by 1,000 for people. For a share, use the same file for the denominator. The table shows rounded results to avoid implying precision down to the last person.

| Population | Millions aged 80+ | Share of everyone | Share of those 65+ |
| --- | ---: | ---: | ---: |
| World | 168.31 | 2.04% | 19.6% |
| Brazil | 4.37 | 2.05% | 17.9% |
| China | 36.92 | 2.61% | 17.5% |
| Germany | 6.30 | 7.49% | 31.6% |
| India | 16.18 | 1.11% | 15.0% |
| Japan | 13.14 | 10.67% | 35.6% |
| United States | 14.58 | 4.20% | 22.8% |

We repeated the sum for 2024 and 2025 for 237 UN areas and the world separately. In 2025 the sum by sex differed from the combined 80+ count by at most 11 people, consistent with rounded input rows. In every case 80+ fits inside 65+, which fits inside the total. The world total of 8,231.6 million also agrees with [the UN summary](https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2025_wup2025_summary_of_results.pdf#page=94), which uses the same population revision.

The codes match 235 country or territory records plus the world. That covers all 181 simulations and all 217 entries with a population. ALA, ATF, HMD, IOT, NFK, PCN and SGS have no separate match. BES and MYT occur only on the UN side. Do not assign their counts to another place.

**Not in the app yet.** [The counts](../../scripts/data/lib/age/from80.json) of 237 places and the world were worked out again on 2 January 2027 from the table that the project had fetched on 31 December, since the site's rules for programs answered with a redirect that day. They stand beside the three age shares, never as a fourth one, and they say nothing of who needs care. [The calculation](../../scripts/data/lib/age/from80.ts) refuses a missing or a second age.

## Why the denominator matters

The model and UN all-age totals differ by more than 5% of the UN number in 15 of 217 cases, including 11 simulations. Use the same year for the comparison, 2025 except Taiwan in 2024. The five differences above 10% are the US Virgin Islands, Moldova, Curaçao, Albania and Togo. Check the territory and population definition before combining any two series.

[Eurostat's 1 January 2025 share, PC_Y80_MAX](https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table) supplies a second comparison for 40 countries and territories. The median absolute difference is 0.18 percentage points. France's result is provisional, Romania's estimated and Poland's both.

| Differences over half a percentage point | Eurostat | UN |
| --- | ---: | ---: |
| Monaco | 9.4% | 16.26% |
| Cyprus | 4.4% | 3.51% |
| Malta | 4.3% | 5.12% |
| Greece | 7.1% | 7.63% |
| Montenegro | 3.3% | 3.80% |

The cut uses unrounded differences. [Cyprus's submission](https://ec.europa.eu/eurostat/cache/metadata/EN/demo_pop_esms_cy.htm) covers the government-controlled area. Dates, age reporting and population coverage matter. Monaco's discrepancy remains unexplained. Keep both values visible and avoid treating the projection as a direct count. Store 80+ separately from the three age shares that already add to one.
