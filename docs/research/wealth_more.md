# What households own in Brazil, Turkey and Mexico

2026-12-30. Made by `scripts/data/wealth_more.mjs`, added to `wealth_by_asset`. Before, only 27 European countries and the United States had it.

| | Homes and land | Deposits | Bonds | Listed shares and funds | Other companies | Pensions |
| --- | --- | --- | --- | --- | --- | --- |
| Brazil, 2025, guess | 63% (49 to 75) | 6% (4 to 9) | 8% (5 to 11) | 7% (5 to 9) | 9% (6 to 13) | 7% (5 to 10) |
| Turkey, 2025, guess | 84% (74 to 90) | 9% (6 to 15) | 1% (0 to 1) | 3% (2 to 5) | 2% (1 to 3) | 1% (1 to 2) |
| Mexico, 2025 | 65% | 8% | 0% | 11% | 1% | 16% |

What they own in all, before debts, in years of GDP (`household_wealth`): Brazil 3.4 as a guess (2.5 to 5.0), Turkey 2.6 as a guess (1.6 to 4.1), Mexico 3.0.

## How
- Deposits, bonds, shares, funds and pensions are from the balance sheets of households at the OECD. They are published for all three.
- **Homes with land** are published for Mexico. For Brazil and Turkey the OECD has no figure. We take the middle of 28 countries that have one: 2.2 years of what a country makes.
- Which shares are listed isn't published for Brazil and Turkey. We take 14% of all shares, the middle of the countries that say.
- One guess touches all six parts, since they add up to one. So all six are marked as guesses for Brazil and Turkey.

## Checked
- Tried on the 28 countries as if we didn't know their homes, half of the guesses are off by less than a third, and nine in ten by less than 88%. This is a weak guess.
- The ranges are for homes worth 1.2 and 3.7 years of what a country makes. Eight in ten countries lie between.
- Where Eurostat also has homes with land, the OECD gives the same parts. For the United States one part differs by 6 points: the Federal Reserve sorts some things differently and is a year newer.

## What the numbers can't say
- They are for all households together. Most people own a home or nothing, and few own shares.
- How much of the money in Turkey is in gold at home isn't known to any of the sources.
- Austria, Denmark, Greece, Latvia and Romania publish homes without land. Their part of homes in `wealth_by_asset` is too low, as their notes say.
- Britain, Japan, Switzerland and others have money but no homes at the OECD. Their own statistics weren't read, so they are left out instead of guessed.
