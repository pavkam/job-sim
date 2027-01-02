# What changes when the household survey changes

These nine latest surveys represent less than half the population of a previous survey. The closest earlier year with all inputs to the national calculation can also have low coverage. The tables compare both it and the most populous earlier edition when they differ. All figures come from the ILO series [for population](https://rplumber.ilo.org/data/indicator/?id=GED_TWAP_HHT_NB_A&format=.csv&timefrom=2010) and [for employment](https://rplumber.ilo.org/data/indicator/?id=GED_PEPR_SEX_HHT_CHL_RT_A&format=.csv&timefrom=2010), read on 30 December 2026 under CC BY 4.0.

Each column uses one country, survey and year. The five household shares count adults aged 25–54 across the five reported household types. The employment rates refer to adults of the indicated sex in that type. For nuclear families the ILO employment concept is restricted to heads and spouses. Children are identified by relationship and may be adults. The [comparison of populations](household_comparison.md) explains the difference from an under-18 definition. Counts refer to the people represented by each survey. A changed survey code or coverage can move the results without a change in family behaviour.

The comparison estimates the share of workers with another earner. It weights each type by its own workers. For couples we assume independent employment and use the harmonic mean of the two employment rates. For a wider household we use the overall rate of that group. The other two groups contribute zero. A dash means unavailable. U marks an unreliable published cell. Population and employment flags use O for alone, C for couples without children, K for couples with children, L for one parent and E for extended households. Other letters in parentheses retain the ILO flags. No missing rate was replaced with a value from another year.

The [full comparison by household type and sex](../../scripts/data/lib/households/changes.csv) gives every measure and its change. All levels are percentages. Changes are the selected year minus the comparison year in percentage points, before rounding. These calculations leave the simulation and its source checks unchanged. Run `node scripts/data/household_coverage.mjs --verify` with both archived CSVs in `data/raw/households`.

| Country | Selected survey and people | Prior complete survey and people | Largest earlier survey and people | Coverage loss against largest |
| --- | --- | --- | --- | ---: |
| BWA | BX:15710 (2024), 139,983 | BX:15710 (2023), 148,498 | BX:15710 (2021), 862,934 | 83.78% |
| GTM | BA:660 (2025), 854,303 | BA:660 (2024), 5,580,098 | BA:660 (2022), 5,713,350 | 85.05% |
| GUY | BA:1214 (2024), 110,680 | BA:1214 (2021), 263,528 | BA:1214 (2021), 263,528 | 58.00% |
| KEN | BX:3465 (2021), 1,175,220 | BX:3465 (2019), 13,144,378 | BX:3465 (2019), 13,144,378 | 91.06% |
| LTU | BA:185 (2025), 192,149 | BA:2245 (2024), 1,153,764 | BA:2245 (2010), 1,244,306 | 84.56% |
| MDG | BX:220 (2022), 795,024 | BA:7423 (2015), 6,527,011 | BA:7423 (2015), 6,527,011 | 87.82% |
| POL | BA:432 (2025), 3,418,732 | BA:432 (2024), 2,400,716 | BA:2241 (2019), 13,689,757 | 75.03% |
| RWA | BA:1590 (2025), 560,165 | BA:1590 (2024), 510,824 | BA:1590 (2018), 3,143,598 | 82.18% |
| TUN | BA:743 (2022), 9,647 | BB:16926 (2021), 3,253,497 | BA:743 (2017), 3,636,708 | 99.73% |

## Workers estimated to live with another earner

| Country | Selected % | Prior % | Change | Widest % | Change | Missing in the selected year |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| BWA | 36.74 | 43.29 | -6.55 | 38.06 | -1.32 | None |
| GTM | 57.82 | 60.22 | -2.39 | 54.00 | +3.83 | None |
| GUY | 46.95 | 45.20 | +1.75 | 45.20 | +1.75 | None |
| KEN | 60.83 | 59.75 | +1.09 | 59.75 | +1.09 | None |
| LTU | 42.46 | 49.61 | -7.15 | 62.18 | -19.72 | None |
| MDG | 55.72 | 84.90 | -29.19 | 84.90 | -29.19 | One parent, women working / One parent, men working |
| POL | 59.65 | 56.94 | +2.71 | 69.46 | -9.80 | None |
| RWA | 72.35 | 52.56 | +19.79 | 57.86 | +14.49 | None |
| TUN | 28.08 | 64.10 | -36.02 | 41.47 | -13.39 | Alone, women working / Alone, men working / One parent, men working |

The selected year in Madagascar lacks both lone-parent rates by sex. The entry for that group is unreliable even for the sexes combined. In Tunisia the 2022 survey represents just 9,647 people. The changes above can reflect a change in whom the survey covers.

## Flags in the original tables

- BWA 2024 (BX:15710) has flags on employment men L (U).
- BWA 2023 (BX:15710) has flags on employment men L (U).
- MDG 2022 (BX:220) has flags on population L (U), employment all L (U).
- TUN 2022 (BA:743) has flags on population O (U), employment all O (U), employment women L (U).
