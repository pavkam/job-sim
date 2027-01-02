# What each country has for the housing experiments

## In plain words

An ordinary run lets house prices follow the share of people without work. An experiment can ask for more: homes valued by their rents, buyers who need a loan, homes that banks sell. Each asks for facts that few countries have. Where one is missing, the run falls back or leaves that part out, and names the gap. Nothing is filled in silently.

## Homes valued by rents

It needs a year's rent and a year's upkeep, both as shares of what homes are worth, and the rent has to be the larger one.

| | Places | House prices then follow |
| --- | ---: | --- |
| Both known | 31 | rents and interest rates |
| Upkeep missing, rent known | 1, Australia | the share without work, as ever |
| Both missing | 148 | the share without work, as ever |

## What a scenario still has to bring

| | Has | For buyers with a loan, still needed | For forced sales, needed on top |
| --- | --- | --- | --- |
| United States | rents, upkeep, loan over price, years | mortgage rate, part bought without a loan | months to the sale |
| Japan | rents, upkeep, years, a rough part bought without a loan | mortgage rate, deposit | months to the sale, homes with a loan |
| Israel | rents, upkeep, years | mortgage rate, part without a loan, deposit | months to the sale, homes with a loan |
| Australia | rents, years | the same, and upkeep | months to the sale |
| South Korea | years | the same, and rents and upkeep | months to the sale, homes with a loan |
| Norway | homes sold in a year, homes with a loan | the same, rents, upkeep and years | months to the sale |

- **The mortgage rate** always comes from the scenario. The rate of the central bank is another one, and the run moves both by the same expected change.
- **The deposit** is one less the loan over the price. Seven countries have that, only Japan has the part bought without a loan, and **nobody has both**.
- **The months to a forced sale** aren't known for any country ([why](home-loan-numbers.md)).
- Without rents and upkeep the credit terms of a scenario change nothing: there is no value of homes that they could cap.

## Two numbers for the tax on homes

101 places have it over **GDP**: that moves what the state collects ([Tax on homes](home-tax.md)). 32 have it over **what homes are worth**. They don't stand in for each other, and the second one isn't needed here: a tax that is a fixed part of the price takes the same part of the return before and after.

The [register](../research/housing_register.md) lists all 180 places, input by input.

## In the code

- What a country has and lacks: [`housingNeeds`](../../src/engine/model/housingNeeds.ts).
- The rules: [`beginHomeMarket`](../../src/engine/model/homeMarket.ts) and [`homesOf`](../../src/engine/model/homeWorth.ts).
