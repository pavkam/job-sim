# Who buys what: cheap places and restaurants

2026-12-30. Facts: `eating_out_cheap_share_by_band` in `data/facts/labour_buys.csv`, checks in `data/checks/labour_buys.csv`. Methods: `m_eating_out_cheap` (measured) and `m_eating_out_cheap_fill` (estimated), in `data/methods/labour_buys.csv`. Made by `scripts/data/labour_buys.mjs` from downloads in `data/raw/buys/` (not in Git).

## What the number says
Of what one income tenth spends on eating out, the share that goes to cheap places: fast food, take-away, snacks and canteens. The rest goes to restaurants with service at the table. Drinks are left out. It splits the one kind of business `food_service` of `spending_ratio_by_band` (`spending_bands.md`) into two parts. That table already says how much each tenth spends there in all.

## Where it comes from
- **United States:** BLS Consumer Expenditure Surveys, by fifth of income before taxes. Series 190400 (food at fast food, carry out, delivery, cafeterias) and 190500 (full-service restaurants), 2022 and 2023, the only years with this split. bls.gov refuses programs, so the Internet Archive copy of the time-series database was read.
- **United Kingdom:** ONS Family Spending, table 3.1E5, by fifth of equivalised disposable income, April 2023 to March 2025. Cheap means take-away meals eaten at home, other take-away and snack food, and canteens (11.1.3 to 11.1.5). Full service means restaurant and café meals (11.1.1).
- **Each value** is the mean of the two years. Both tenths of a fifth take the fifth's value.
- **Everyone else:** the mean of the US and the UK for the same fifth, marked estimated. The lead accepted this stated rule because the user asked for the split by name.

| Fifth | US 2022 | US 2023 | UK 2023-24 | UK 2024-25 | Elsewhere (estimated) |
| --- | --- | --- | --- | --- | --- |
| Poorest | 0.543 | 0.605 | 0.445 | 0.405 | 0.50 |
| Second | 0.554 | 0.556 | 0.460 | 0.424 | 0.50 |
| Middle | 0.534 | 0.586 | 0.389 | 0.367 | 0.47 |
| Fourth | 0.513 | 0.532 | 0.363 | 0.371 | 0.44 |
| Richest | 0.454 | 0.498 | 0.343 | 0.307 | 0.40 |

## What it shows
- **In both countries the poorer the household, the larger the cheap share.** Rich households still spend more at cheap places in money. In the US the richest fifth spends 3.7 times what the poorest spends at fast food, and 5.7 times at full-service restaurants (2023).
- **So a lost dollar of a rich household** falls more on restaurants with table service and less on fast food than a lost dollar of a poor one. This holds even though no group leaves fast food alone.
- **The UK's cheap share is lower** because the line is drawn elsewhere: a café meal is full service in the UK, while the US counts cafeterias and carry out as fast food.

## Checks
- Each year is set against the other year of the same survey. They agree within a tenth except for the poorest US fifth, 0.543 against 0.605. That fifth holds only some hundreds of sampled households.
- The US and the UK are each other's second source, with the difference explained above.
- Every value lies between 0 and 1.

## What it can't say
- Nothing was measured outside the two countries. Where eating out is mostly street food, the cheap share is surely higher than the rule gives.
- The 2020 closures are not in these years.
