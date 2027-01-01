# What banks lend for a home, how homes are sold, and the tax on homes

Facts for the price of homes: who can still buy when pay falls, how many homes are sold because a loan isn't paid, and what the state loses when prices fall. Written on 30 December 2026. Script: `scripts/data/economy_home_lending.mjs`. No rule of the engine reads them yet.

| Fact | Own number for | What it is for |
| --- | --- | --- |
| `home_loan_to_price` | 7 countries | The part of the price that a buyer has to bring |
| `home_loan_years` | 10 | How much loan a monthly payment carries at a given interest |
| `home_cash_share` | Japan | Buyers whom a bank can't stop |
| `homes_sold_share` | 14 | How much a forced sale weighs in the market |
| `home_sale_months` | United Kingdom | When a loan that isn't paid brings a home to the market |
| `home_tax_gdp` | 104, in 67 of them split by us | What the state takes from homes in a year |

Length and homes sold are filled for the 33 countries where we know what homes earn and cost, with the middle value of similar countries, and marked as estimates. A guess needs at least ten countries with a number of their own. **Loan over price has seven, homes bought without a loan and the months of a forced sale one each, so their gaps stay empty.**

## What banks really lend

Each number is what its own central bank, supervisor or statistics office says of new loans: France, Ireland, Italy, Latvia, Portugal, Slovenia and the United States for the price, and Finland, Spain and Japan too for the length. They are averages of what is lent, not the most that a law allows. From 67% (Slovenia) to 81% (United States) of the price is lent, for 18 (Slovenia) to 32 years (Japan).

**Germany, Spain, Greece and Japan** still lack comparable figures. For the UK, the [Office for National Statistics, section 4](https://www.ons.gov.uk/peoplepopulationandcommunity/housing/bulletins/mortgagestatisticsuk/2025) reports a median loan-to-value ratio of 80.3% on all new mortgage sales in 2025, up from 79.6% in 2024. The median for first-time buyers alone was 85.6%. We keep both separate from the mean used for the other countries.

- The Bundesbank publishes how much is lent above 90% of the price, and the British supervisor how much is lent in each of four bands. Those bands give no exact mean or median.
- The Bank of Greece and the Bank of Lithuania refuse programs. A person would have to fetch their reports.
- Norway's supervisor publishes a survey every year. We haven't read it yet.

## Publishers we take nothing from

Hypostat, the yearly review of the European Mortgage Federation, reserves all rights. The European Central Bank lets anyone use its site, but not the papers that name their authors, and its survey of home loans is one of those. The National Association of Realtors, ATTOM and Redfin in America, the Japan Housing Finance Agency and the central bank of Hungary reserve their rights too. We took no number from any of them and built no estimate on them.

## Homes sold

Eurostat counts the homes that households buy in a year, and the census of 2021 counts all homes. Between 0.7% (Croatia) and 4.9% (Norway) are sold in a year. Germany, Spain, Italy and Greece have no number in that table for recent years.

## Forced sales

In England and Wales the middle case takes 49 weeks from the claim to the day when the home is taken back. The sale comes later, and several missed payments come before.

## The tax on homes

The OECD lists the tax of households alone for 36 countries. Elsewhere we gave homes 49% of the tax that all owners pay, the middle share of those 36.

Whether that tax falls when prices do depends on how often taxed values are renewed. The OECD has a table of it for 2014 on its web pages, which refuse programs, so we don't use it until a person has fetched it. The laws themselves are the better source.

[Germany's federal valuation law, §221](https://www.gesetze-im-internet.de/bewg/__221.html) sets a seven-year cycle, with separate rules in some states. In [Ireland](https://www.revenue.ie/en/property/local-property-tax/valuing-your-property/index.aspx) owners value their home as of 1 November 2025 for the years 2026–30. [Spain's article 28](https://www.boe.es/buscar/act.php?id=BOE-A-2004-4163) permits a general reassessment after five years and requires one from ten years on. To date an actual tax change we still need the local valuation and the year it entered the bill.

## What these numbers can't say

- They are averages. A bank refuses the buyer at the edge, not the average one.
- They are of 2024 to 2026. Before the crisis of 2008 banks lent more in some countries.
- None of them has a second source yet.
