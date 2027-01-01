# Who buys what: cheap places and restaurants

2026-12-30. Facts: `eating_out_cheap_share_by_band` in `data/facts/labour_buys.csv`, checks in `data/checks/labour_buys.csv`. Methods: `m_eating_out_cheap` (measured) and `m_eating_out_cheap_fill` (estimated), in `data/methods/labour_buys.csv`. Made by `scripts/data/labour_buys.mjs` from downloads in `data/raw/buys/` (not in Git).

## What the number says
Of what one income tenth spends on eating out, the share that goes to cheap places: fast food, take-away, snacks and canteens. The rest goes to restaurants with service at the table. Drinks are left out. It splits the one kind of business `food_service` of `spending_ratio_by_band` (`spending_bands.md`) into two parts. That table already says how much each tenth spends there in all.

## Where it comes from
- **United States:** BLS Consumer Expenditure Surveys, by fifth of income before taxes. Series 190400 (food at fast food, carry out, delivery, cafeterias) and 190500 (full-service restaurants), 2022 and 2023, the only years with this split. bls.gov refuses programs, so the Internet Archive copy of the time-series database was read.
- **United Kingdom:** ONS Family Spending, table 3.1E5, by fifth of equivalised disposable income, April 2023 to March 2025. Cheap means take-away meals eaten at home, other take-away and snack food, and canteens (11.1.3 to 11.1.5). Full service means restaurant and café meals (11.1.1).
- **Each value** is the mean of the two years. Both tenths of a fifth take the fifth's value.
- **Everyone else:** the mean of the US and the UK for the same fifth, marked estimated. This stated rule was accepted because the split by name was asked for.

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

# Who buys what: shares by kind, and how each half cuts

Facts: `spending_share_by_band` (category `<band>|<kind>`) in the same files. Effects: `spending_cut_<kind>_<lower|upper>` in `data/effects/labour_buys.csv`. Kinds onto our kinds of business: `data/taxonomy/spending_kinds.csv`, made by `scripts/data/spending_kinds.mjs`, with shares adding up to 1 for each kind and the same weights as `spending_bands.mjs` (`scripts/data/lib/buying.mjs`).

## Shares
- **Eleven kinds:** food for home, eating out, travel and holidays, sport, culture and entertainment, paid care (home help, nurseries, care homes), housing, energy at home, repairs and upkeep of the home, everyday goods (clothes and shoes, medicines, drink and tobacco, cleaning goods, books), goods that can wait (cars, furniture, appliances, electronics, jewellery, sports equipment), and everything else. Eating out is split further by `eating_out_cheap_share_by_band`.
- **Measured:** 33 European countries (Eurostat household budget survey, newest of 2020, 2015 and 2010) and the US (BLS CE 2023, its published series read through the BLS API, which needs no key; they equal Table 1101). US repairs count owners only.
- **US housing:** owners count what they pay, not the rent they save, so the US housing share is lower than Europe's.
- **Everyone else:** the median of the measured countries of the same income level, scaled to add up to 1, marked estimated. Poorer countries take the upper-middle median (Montenegro, North Macedonia, Serbia, Türkiye, Kosovo).
- **Japan** (Family Income and Expenditure Survey 2023, yearly income fifths, Statistical Yearbook table 22-2): coarser groups. Leisure services include package tours and lodging, owners count no housing cost, and paid care is not shown, so it takes the high-income median. Cars sit with their running costs, so goods that can wait are too small.
- **Brazil** (POF 2017-2018, IBGE tables 6715, 6972, 6977): seven classes of family income, weighted into fifths by their number of families, so marked estimated. Food is split into home and out by table 6972; paid care takes the upper-middle median.
- **India** keeps the estimate: the HCES 2023-24 report gives spending by class and item groups only for all households or by state, never both together. The split exists only in the unit-level data, which needs a sign-up.

## Second check
Somebody who did not enter the shares worked them out again from a fresh download, with a script of their own (`scripts/data/check_spending_bands.mjs`): all 3,630 of 33 European countries and all 16,060 filled ones agree. This shows that they were read and calculated rightly, not that the surveys are right: no second survey was read. The United States, Japan and Brazil (110 each) were not worked out again.

**Rent is too small in five countries.** The surveys of Czechia, Malta, the United Kingdom and North Macedonia hold no rent that owners save, and most others do. In Kosovo the parts of housing add up to 86 of its 296 per mille. These numbers are marked as open. North Macedonia and Kosovo are two of the five countries that stand in for all poorer ones.

## How each half cuts

The figures in brackets describe variation across spending steps. [Resampling by country](spending_uncertainty.md) gives a separate interval for each median.

When a household's total spending is 1% lower, by how many percent each kind is lower. The value is measured between neighbouring fifths of the same country and year: median over 33 countries, with the middle half as the range. Lower is fifths 1 to 3, upper is 3 to 5.

| Kind | Poorer half | Richer half |
| --- | --- | --- |
| Food for home | 0.66 (0.51 to 0.91) | 0.38 (0.21 to 0.52) |
| Fast food, take-away, canteens | 1.55 (0.9 to 2.36) | 1.6 (1.15 to 2.06) |
| Restaurants with table service | 1.83 (1.07 to 2.79) | 2.45 (1.77 to 3.16) |
| Travel and holidays | 1.8 (1 to 3.04) | 2.65 (1.8 to 3.16) |
| Sport, culture, entertainment | 1 (0.41 to 1.89) | 1.68 (1 to 2.68) |
| Paid care | 1.98 (1 to 2.36) | 2.42 (0.42 to 4.76) |
| Housing | 0.41 (-0.54 to 0.72) | 0.37 (-0.47 to 0.67) |
| Energy at home | 0.23 (-0.16 to 0.58) | 0.13 (-0.24 to 0.36) |
| Repairs and upkeep of the home | 1.61 (0.58 to 2.7) | 1.35 (0.17 to 2.75) |
| Everyday goods | 1.21 (0.82 to 1.48) | 1.09 (0.8 to 1.35) |
| Goods that can wait | 2.52 (1.55 to 3.14) | 2.38 (1.56 to 3.24) |
| Everything else | 1.6 (1.22 to 2.02) | 1.24 (0.97 to 1.49) |

- **Eating out split:** within eating out, cheap places move about 0.8 to 0.9 times as much as eating out as a whole, and table service 1.1 to 1.2 times (US series and UK table). So a richer household that cuts back cuts restaurants more than fast food.
- **Second reading, the US 2023 table by fifth:**
  - Energy (0.56 and 0.51) agrees.
  - Food for home is a little higher (0.77 and 0.68).
  - Eating out is lower (1.23 and 1.29), travel lower (1.43 and 1.95), sport and culture higher (2.05 and 2.22).
- **Second reading, Greece 2010-2015,** a real slump (spending per person -12%), upper two fifths, whose spending fell 18%:
  - Goods that can wait 2.32, everyday goods 1.10 and housing 0.25 agree.
  - Eating out 1.33 and travel 0.86 fell less steeply than the gradient between fifths, as short slumps usually do.
  - Food for home held (-0.14).
  - Energy rose despite the fall (-0.96) because energy taxes went up.
- **Third reading, the US 2007-2010** in prices of 2007 (CPI-U), BLS series by fifth. Fifths 4-5 spent 9% less, fifths 1-2 5% less:
  - Goods that can wait fell hardest: 2.83 for fifths 4-5, 6.1 for fifths 1-2 (new cars and furniture are put off).
  - Everyday goods 1.2 for fifths 4-5; for fifths 1-2 they held (-0.31), as did food for home and energy.
  - Housing 0.84 to 1.01 and the rest 0.39 to 0.68: rents and mortgage interest are not cut in three years.
  - The fifths are not the same households in both years, and repairs are not shown before 2010.
- **Greece cautions:** the richest fifth lost most also because taxes on it rose, and because the households counted richest after the slump are not the same ones. The poorer fifths spent only 4% less, too little to read.
- **2020 is left out.** Restaurants and travel stopped then because they were closed, not because people had less.

## Fear for the job
Measured in `worry.md`, by income quarter (EC consumer survey): planned large purchases fall equally in every quarter. Planned saving falls in all of them, so the extra saving of people in work (`precautionary_saving`) comes from the upper groups.

## What it can't say
- **Differences between richer and poorer households at one time are not a slump.** They show how spending differs with permanent income, and cuts in a short slump are usually smaller for holidays and eating out. Greece is the one measured slump, and it is confounded.
- **Paid care is measured in few countries:** many surveys put it under other groups.

## A second reading over time

National accounts give household spending by purpose in volumes (Eurostat nama_10_co3_p3, 32 countries, 1995-2024 without 2020 and 2021). Each kind against total spending, within each country: a part that stays for good and a part that waits while spending stands below its own slow average, with the speed that fits best (our calculation, the same fit as for new homes in building.md; data/raw/longrun/co3.json).

| Kind | Default, poorer / richer half | For good (s.e.) | Waits at first (s.e.) | Years to fade |
|---|---|---|---|---|
| goods_durable | 2.52 / 2.38 | 1.91 (0.15) | 0.57 (0.44) | 3 (2-8) |
| travel | 1.8 / 2.65 | 0.74 (0.22) | 1.52 (0.50) | 2 (2-2) |
| eat_out | – / – | 1.02 (0.14) | 1.22 (0.40) | 2 (2-2) |
| food_home | 0.66 / 0.38 | 0.55 (0.06) | 0.31 (0.16) | 3 (2-7) |
| leisure | 1 / 1.68 | 1.43 (0.12) | 0.53 (0.41) | 3 (2-12) |
| goods_everyday | 1.21 / 1.09 | 1.37 (0.12) | -0.26 (0.16) | 10 (4-15) |
| rent | 0.41 / 0.37 | 0.59 (0.13) | -0.38 (0.26) | 7 (4-15) |
| energy | 0.23 / 0.13 | 0.31 (0.07) | -0.46 (0.32) | 2 (2-15) |
| care | 1.98 / 2.42 | 1.76 (0.44) | -1.01 (0.57) | 6 (3-15) |
| home_repair | 1.61 / 1.35 | 0.39 (0.57) | 1.06 (0.73) | 12 (4-15) |

Durables agree with the defaults: about 2.5 in the first years, settling near 1.9. Travel and eating out are cut more at first and come back within two years. These readings mix in prices that moved over thirty years, such as cheaper flights and electronics, so the defaults stay with the budget survey, which compares households at the same prices. They compare different households at one time, not the same households later.
