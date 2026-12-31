# Newer input-output figures in place of WIOD 2014

2026-12-29. Facts in `data/facts/countries_figaro.csv` (`sector_household_share`, `sector_inputs`), made by `scripts/data/figaro.mjs`; checks in `data/checks/countries_figaro.csv`.

## What changed
Fourteen countries had their household share of sales and their inputs between kinds of business from WIOD (2016 release, year 2014). Eurostat's FIGARO tables (naio_10_fcp_ii4, industry by industry, basic prices) now give **2024** for 13 of them: Brazil, Bulgaria, China, India, Indonesia, Ireland, Japan, Korea, Mexico, Norway, Romania, Russia and Switzerland. Taiwan is not in FIGARO and keeps WIOD 2014.

The definitions are the same as in `economy_wiod.mjs`:
- **Household share:** what households in the country buy of its own products, over everything those products are used for, at home and abroad.
- **Inputs:** what the buying industry buys of the country's own products, over the buyer's output.

## Old against new
Household share of sales in percent, WIOD 2014 → FIGARO 2024, and the median gap over all 28 kinds of business (points):

| Country | Median gap | Shops | Restaurants | Culture, sport | Food factories | Building | Property |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BGR | 6 | 17 → 32 | 93 → 65 | 36 → 32 | 55 → 44 | 2 → 2 | 62 → 73 |
| BRA | 4 | 43 → 60 | 79 → 76 | 55 → 50 | 56 → 49 | 0 → 0 | 82 → 82 |
| CHE | 7 | 58 → 42 | 68 → 46 | 33 → 19 | 32 → 25 | 4 → 2 | 94 → 76 |
| CHN | 6 | 15 → 19 | 43 → 36 | 40 → 11 | 35 → 57 | 0 → 2 | 47 → 68 |
| IDN | 6 | 36 → 33 | 73 → 66 | 58 → 8 | 52 → 58 | 0 → 1 | 87 → 58 |
| IND | 7 | 38 → 34 | 57 → 44 | 42 → 19 | 61 → 68 | 0 → 0 | 98 → 95 |
| IRL | 6 | 67 → 90 | 67 → 76 | 43 → 52 | 1 → 12 | 2 → 2 | 73 → 82 |
| JPN | 5 | 60 → 30 | 67 → 65 | 83 → 38 | 57 → 47 | 0 → 1 | 94 → 78 |
| KOR | 3 | 26 → 64 | 54 → 46 | 66 → 58 | 39 → 31 | 0 → 0 | 68 → 60 |
| MEX | 5 | 49 → 47 | 82 → 94 | 89 → 87 | 72 → 68 | 0 → 0 | – → 79 |
| NOR | 3 | 31 → 33 | 76 → 81 | 35 → 41 | 43 → 29 | 1 → 1 | 56 → 60 |
| ROU | 7 | 12 → 74 | 28 → 62 | 26 → 47 | 73 → 65 | 11 → 1 | 78 → 80 |
| RUS | 7 | 40 → 82 | 65 → 80 | 50 → 52 | 71 → 66 | 2 → 0 | 51 → 53 |

- **Household shares:** of 358 compared, 175 are within 5 points of WIOD. The median change is -0.6 points, so there is no overall shift.
- **Inputs:** of 10,024 compared, 9,795 are within 5 points of the buyer's sales.

## Why the larger jumps
- **68 of them: WIOD grouped industries.** WIOD's tables for these countries put some kinds of business together: hotels with restaurants, health with social care, culture with personal services, and in some countries wholesale with retail. Each member of a group got the group's figure. FIGARO has 64 industries and shows each on its own. Example: China's social care fell from 59% (the group with health) to 12%. These checks say `differs_explained`.
- **115 others** differ by more than 5 points without such a reason. They are marked `differs_open`, not explained case by case. Likely causes:
  - **Trade margins.** In both databases shops are counted by their margin, not the goods they sell. WIOD's national tables give retail a household share of only 12% in Romania and 26% in Korea, which is hard to believe. FIGARO gives 74% and 64%, closer to the European and OECD tables we already use (mostly 60-80%, from 31% in Spain to 93% in Malta).
  - **Exports.** Exports grew a lot in Ireland (multinationals), so a smaller share of output goes to households there: transport fell from 27% to 4%.
  - **Ten years of change:** China's household share of food factories rose from 35% to 57%, and of property from 47% to 68%, as households took a larger part of GDP. Russia's 2024 economy is shaped by the war and sanctions.
  - **Balancing.** FIGARO is balanced to each country's national accounts and trade with all others, so it differs in method from WIOD.

## What it cannot say
- 2024 is the newest year Eurostat disseminates. It may be revised.
- For non-EU countries FIGARO estimates many cells from national supply and use tables that are older than 2024.
- Hotels and restaurants are one industry in FIGARO, and so are law firms and consulting. We split each by the number of divisions, so the two get the same or half each. Somebody who did not enter them worked all 2,756 of these numbers out again (`scripts/data/check_figaro_split.mjs`), and all agree. That shows that we did what we say. It doesn't show that the two are alike.
