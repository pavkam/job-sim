# What banks lend for a home, how homes are sold, and the tax on homes

Facts for the price of homes: who can still buy when pay falls, how many homes are sold because a loan isn't paid, and what the state loses when prices fall. Written on 30 December 2026. Script: `scripts/data/economy_home_lending.mjs`. No rule of the engine reads them yet.

| Fact | Own number for | What it is for |
| --- | --- | --- |
| `home_loan_to_price` | United States | The part of the price that a buyer has to bring |
| `home_loan_years` | United States, Japan | How much loan a monthly payment carries at a given interest |
| `home_cash_share` | Japan | Buyers whom a bank can't stop |
| `homes_sold_share` | 14 countries | How much a forced sale weighs in the market |
| `home_sale_months` | United Kingdom | When a loan that isn't paid brings a home to the market |
| `home_tax_gdp` | 104, in 67 of them split by us | What the state takes from homes in a year |

Homes sold are filled for the 33 countries where we know what homes earn and cost, with the middle value of similar countries, and marked as estimates. **The four facts on loans and forced sales have too few countries to guess from, so their gaps stay empty.**

## Why so little on loans

The two best collections may not be passed on. Hypostat, the yearly review of the European Mortgage Federation, reserves all rights. The European Central Bank lets anyone use its site, but not the papers that name their authors, and its survey of home loans is one of those. Three American sources, the National Association of Realtors, ATTOM and Redfin, reserve their rights too. We took no number from any of them and built no estimate on them. National central banks and statistics offices publish much of the same, each on its own terms. That is the next step.

## Homes sold

Eurostat counts the homes sold in a year, and the census of 2021 counts all homes. Between 0.7% (Croatia) and 4.9% (Norway) are sold in a year. Germany, Spain, Italy and Greece don't report to that table.

## Forced sales

In England and Wales the middle case takes 49 weeks from the claim to the day when the home is taken back. The sale comes later, and several missed payments come before.

## The tax on homes

The OECD lists the tax of households alone for 36 countries. Elsewhere we gave homes 49% of the tax that all owners pay, the middle share of those 36.

Whether that tax falls when prices do depends on how often taxed values are renewed. The OECD has a table of it for 2014 on its web pages, which refuse programs, so we don’t use it until a person has fetched it. The laws themselves are the better source.

## What these numbers can't say

- They are averages. A bank refuses the buyer at the edge, not the average one.
- Homes that companies buy to let are not in Eurostat's count.
- None of them has a second source yet.
