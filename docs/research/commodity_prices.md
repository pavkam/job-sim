# Oil, ores and food when the world buys less

Task 580: how much world prices of fuel, ores and food fall in a world slump, who loses and who gains, and whose state lives on them.

## What was found

**Prices.** The World Bank's structural estimate (Commodity Markets 2022, chapter 4, Kabundi, Nagle, Ohnsorge and Yamazaki): "A demand shock that increased global economic growth by 1 percentage point raised global oil prices by 11 percentage points and global metal prices by between 4 and 10 percentage points, cumulatively, within about half a year", and "Demand collapses during global recessions were the main drivers of sharp declines in energy and metal prices." Their shock is a point of world industrial production, which swings more than GDP.

Our own check (`scripts/data/commodity_prices.mjs`) puts the yearly change of the Pink Sheet's real price indices next to world GDP growth, 1971-2025. One point of world growth goes with:

| Kind | 1971-2025 | 1990-2025 | Default (low, high) |
| --- | --- | --- | --- |
| Oil, gas and coal | 6.4 (s.e. 2.2) | 9.8 (2.0) | 8 (6, 11) |
| Ores and metals | 5.1 (1.2) | 6.0 (1.4) | 5 (4, 10) |
| Food | 2.2 (1.0) | 0.8 (0.9) | 1.5 (0, 2.2) |

This is a correlation. Supply shocks are in it too, and they hide part of the link: oil fell by half in 2015 while the world grew 3.2%. The two ways agree in size for oil and metals. For food, the evidence that a world slump lowers prices is weak.

Episodes, real log changes: oil fell 42% in 2009 and 38% in 2020, metals 34% in 2009 but rose 3% in 2020 when mines closed too, and food fell 12% in 2009 but rose 8% in 2020.

**Who loses and who gains.** For each country, net exports of fuel, of ores and metals and of food as a share of GDP (WDI trade shares times goods trade over GDP, 2025 for most; about 180 countries): Norway +18.9% and Saudi Arabia +18.4% of GDP in fuel, Nigeria +11.5%, Chile +17.6% in ores and metals, Australia +6.2%. Importers gain: India −3.9% and Japan −3.1% in fuel. `resource_rents_share_gdp` gives what oil, gas, coal, minerals and forests earn above their cost (World Bank, 2021; Saudi Arabia 25.6%, Nigeria 8.6%).

**The state.** Where `resource_share_revenue` is known (Saudi Arabia 54.6%, Nigeria 35.3%), the state's income from resources falls at least in proportion to the price (`resource_revenue_price_pass`, 1 to 2). We found no study of that pass-through, so it is our judgement, marked low.

## Only the price, never the volume twice

The model already lowers what a country sells abroad when the world buys less. This rule adds only the change in price, on what the country still sells less what it buys: `income change = net exports × elasticity × world output gap`. A fall in amounts is never counted here.

## What the numbers can't say

- How long prices stay low. Lower prices cut investment in new mines and wells, which lifts prices later. We found no number for the speed, so the rule ties the price to how far world output is below its path.
- Gas and coal are priced by region; the energy index is mostly oil.
- Trade shares come from customs data; re-exports (Singapore, the Netherlands) make net fuel trade look bigger or smaller than what the country produces.
- We found no second source for net trade that we may read without a key.
