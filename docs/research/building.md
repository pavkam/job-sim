# Who builds for whom

2026-12-30. Facts: `construction_share_by_buyer` (category the buyer) in `data/facts/labour_building.csv`, checks in `data/checks/labour_building.csv`. Effects: `construction_cut_<buyer>` in `data/effects/labour_building.csv`. Methods in `data/methods/labour_building.csv`. Made by `scripts/data/labour_building.mjs` from downloads in `data/raw/buys/build/` (not in Git).

## What the numbers say
Builders work for four buyers:
- households buying new homes,
- households repairing and improving the homes they have,
- businesses,
- the state.

The share of each is its part of all building in a year. In a slump the four move very differently, so one number for construction would mislead.

## Where it comes from
- **United States:** Census value of construction put in place (C30), 12 months of 2025 added up. New homes are new single-family and multifamily homes, improvements are the rest of private residential, business is private nonresidential, and the state is all public building. Maintenance is left out.
- **United Kingdom:** ONS construction output by sector, current prices, 2025, repair and maintenance included. Infrastructure (roads, rail, water and power networks) isn't split by payer, so half goes to the state and half to business, marked estimated.
- **Europe, 33 countries:** Eurostat investment in dwellings and in other buildings and structures, 2023. The state is the building of public administration, education and health (industries O, P, Q). Eurostat doesn't split homes into new and improvements, so the US and UK split is used (0.43 of home building is repairs and improvements), marked estimated.
- **Everyone else:** the median of the measured countries of the same income level, marked estimated.

| | New homes | Repairs, improvements | Business | State |
| --- | --- | --- | --- | --- |
| United States 2025 | 0.24 | 0.17 | 0.35 | 0.24 |
| United Kingdom 2025 | 0.20 | 0.16 | 0.37 | 0.27 |
| Europe, middle country 2023 | 0.22 | 0.16 | 0.39 | 0.16 |

## How each part moved in 2007-2012
The slope is measured across European countries: the change in each part against the change in household income or GDP. The range is two standard errors, like the 95% confidence intervals of the studies we cite.

| Effect | Against | Default / low / high |
| --- | --- | --- |
| `construction_cut_homes_new` | real household income | 3.99 / 1.71 / 6.39 |
| `construction_cut_homes_renovation` | real household income | 0.91 / 0.35 / 1.66 |
| `construction_cut_business` | GDP | 2.26 / 0.89 / 3.64 |
| `construction_cut_state`, first two years | GDP | 0.64 / -0.53 / 1.80 |
| `construction_cut_state_late`, five years | GDP | 2.25 / 1.02 / 3.49 |

- **Homes:** investment in dwellings fell 2.7% per 1% of household income, and about a third more in every country at once, as credit dried up. A slump that starts in the banks hits builders harder than the slope says.
- **New homes against repairs:** improvements fell only 0.19 (US) and 0.26 (UK) times as much as new homes. The slope for homes is split by that.
- **US readings 2007-2012** (current dollars): new homes -55%, improvements -14%, business -19%, state -3% (+9% by 2009).
- **UK readings 2007-2012** (volume): private new homes -32%, private repairs and maintenance -9%, private industrial and commercial -34%, public work +18%.
- **The state** held up, or built more, in the first two years: +6% in the middle country by 2009. From 2010 the states that had to cut budgets cut building by a third or more (Greece, Ireland, Spain, Portugal, Croatia). So over five years it moved with GDP almost as much as business did. That is an effect of budgets, not of household income.

## Who pays for homes by income
- **Repairs and upkeep** are in `spending_share_by_band` as `home_repair` (`buys.md`). They are 2 to 3% of a household's spending in the US, more for richer households.
- **Buying homes:** only Brazil's survey (POF 2017-18) shows it by income. The richest fifth of families paid 85% of all home purchases. Per family, against the average family, the five fifths paid 0.06, 0.10, 0.24, 0.35 and 4.25. Renovation (0.23 to 2.47) is spread about like spending (0.37 to 2.28). No other open survey has it, so there is no fact for it.

## Checks
- In every country the four shares add up to 1, and each lies between 0 and 1.
- **Europe, state:** set against all government investment, which also holds equipment and software and so is an upper bound. Ours is below it in all 29 countries.
- **US against the UK:** read as the nearest second source, with the reasons for each difference noted.

## What the 28 kinds of business need
- **Construction needs four rows,** one per buyer: their slopes run from 0.6 to 4.
- **Building materials** (cement, glass in `mfg_process`) and **property sales** (`real_estate`) follow new homes. They would need a second row too if the engine is to tell them apart.
- **Factories that sell to households** need no second row. `spending_kinds.csv` already gives each kind of household spending its own cut and maps it onto factories: goods that can wait (cars, furniture, electronics, 2.4) go mostly to `mfg_elec_veh` and `mfg_light`, everyday goods (1.1 to 1.2) to `mfg_food`, `mfg_light` and `mfg_process`.
- **Machinery and vehicles bought by firms** (`mfg_metal`, `mfg_elec_veh`) follow business investment, not households. Measuring it the same way (Eurostat machinery and equipment) is the next step if wanted.

## What it can't say
- **The state is under-read in Europe:** roads built by state companies outside O, P and Q count as business. Poland's business share of 0.68 is surely too high.
- Poorer countries are filled from upper-middle Europe. There the state and own-built homes surely weigh differently.
- Slopes across countries mix the size of the slump with its causes: housing bubbles in Spain, Ireland and the Baltic states.
