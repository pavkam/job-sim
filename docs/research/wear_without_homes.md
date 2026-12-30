# What wears out in a year besides homes

`wear_without_homes`: machines, buildings, roads and software that wear out in a year, as a part of GDP. Script: `scripts/data/wear_without_homes.mjs`.

## Why a fact of its own
The capital of a country times the part of it that wears out in a year would be the other way. But the two come from different publishers and don't fit: our capital leaves homes out, the rate of the Penn World Table holds them, and homes wear out slowly. For Germany that gives 6.2% of GDP, where its own accounts give 14.7%. France 5.4% against 14.9%, the United Kingdom 4.4% against 12.7%, Croatia 15.1% against 12.6%.

## Where it comes from
- **The total:** the OECD where it has the country (consumption of fixed capital over GDP), else the World Bank. The newest year is left out: it is a first estimate, and for Croatia and Luxembourg the OECD and Eurostat show two different ones.
- **Homes come off** with our own two facts, what homes are worth and which part of them wears out. Eurostat's line "imputed rents of owner-occupied dwellings" isn't enough: rented homes would stay in.
- **Where homes aren't measured**, they get 16% of the total, the middle of 28 countries. Tried on each of the 28 as if we didn't know it, half are wrong by less than 0.5 points of GDP, nine in ten by less than 2.3. The same part of GDP for all did a little worse and left Niger with almost nothing.
- **Bangladesh, Bhutan, Oman and Timor-Leste:** the total of the World Bank more than doubles or halves within a year. Buildings and machines can't do that, so what it counts has changed. They get the middle of similar countries.

## Checks
Eurostat agrees with the OECD in 26 countries. Iceland differs by 11% and stays open. Where the OECD and the World Bank have the same country and year, half are within 0.4 points of GDP, nine in ten within 1.6. Latvia is off by 3.2.

## What it can't say
- The wear of public buildings and roads is in it. Who wants only companies has to take the state's part off.
- China (22%) comes from the World Bank alone, for 2021, and part of its numbers are estimates of its staff. No second source was read.
- Ireland (23%) and Japan (23%) are the highest of the OECD. Why wasn't looked into.
