# What gets cheaper with technology, and what does not

2026-12-29. Made by `scripts/data/economy_costs.mjs` from downloads in `data/raw/costs/` (not in Git). Facts in [`model/world.ts`](../../model/world.ts), effects in [`model/effects/costsTechnology.ts`](../../model/effects/costsTechnology.ts).

## Two shares for each kind of business
For each euro a kind of business sells, from the EU27 input-output table of 2022 (Eurostat `naio_10_cp1700`, imports included):

- `sector_automatable_cost_share`: what it pays employees, times the share of its workers' tasks that AI or robots could do. Exposure comes from our occupation records (ILO generative AI, robot tiers), weighted by the occupations of each industry's workers in 8 EU labour force surveys (ILOSTAT `EMP_TEMP_SEX_OCU_EC2_NB_A`). A task that both could do counts once.
- `sector_scarce_cost_share`: what it pays for farm, forest and fish goods, mined goods, fuels, electricity and gas, water, and land and buildings. For farming, mining and property its own surplus is added, which is mostly rent.

| Highest automatable | | Highest scarce | |
| --- | --- | --- | --- |
| care homes | 0.33 | property | 0.68 |
| education | 0.30 | farming | 0.59 |
| government | 0.27 | mining | 0.56 |
| personal services | 0.24 | energy and water | 0.37 |
| health | 0.22 | food factories | 0.25 |

Software, banks and law firms come out lower than expected (0.11 to 0.14). Their workers are highly exposed to AI, but pay is only a quarter of what they sell, and the rest is bought services, profit and capital. Factories are low on both counts.

## How much of a saving reaches prices
`cost_price_pass_through`: 0.85 (0.55 to 1) after some years.
- Nordhaus (2008), US industries 1948-2001: "at least 95 percent of productivity growth is passed on to consumers in lower prices".
- Ganapati, Shapiro and Walker (2020): a cost rise of 1 dollar raises prices by 70 cents within a year or two, in six US manufacturing industries.
- Amiti, Itskhoki and Konings (2019), Belgian firms: 65% on average. Small firms pass on everything, large firms about 55%.

The literature agrees that nearly everything reaches prices in the long run, and less in the short run, especially where a few large firms sell.

## The check: cost disease
`cost_disease_relative_price`, Nordhaus (2008): "technologically stagnant sectors clearly have rising relative prices". Relative prices moved −0.965 per point of relative productivity growth, not different from one for one. What fell behind got dearer; what AI speeds up should get cheaper by the same rule.

## What the numbers cannot say
- This is one table: the EU27 stands for the world (`WLD`, estimated). Poorer countries pay less for work and more for materials, so their automatable shares are smaller. FIGARO and WIOD can give country tables in the same way; not done yet.
- Pay is for employees only. The self-employed are missing (farming, personal services), and the farming surplus that counts as rent includes farmers' own pay, so farming's scarce share is too high.
- Exposure is what could be done, not what will be. These are direct costs only: inputs bought from other businesses carry their own shares, which the model reaches through `sector_inputs`.
- Hotels and restaurants share one EU code, and so do law and accounting firms. Head offices are left out of consulting.
- Second reading of the pay part: the national accounts by industry (nama_10_a64) agree within 10% for 24 of 28 kinds of business. The four that differ (chemicals, transport, warehousing, property) are not published at the same detail for the EU27. The scarce share has no second source yet.
