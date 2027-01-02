# What banks lend for a home, how homes are sold, and the tax on homes

[The lending calculation](../../scripts/data/economy_home_lending.mjs) records who can buy when pay falls, how sales affect prices and what the state might lose. The figures below include countries shown only on the map. The [country register](housing_register.md) gives coverage for the simulations as of 2 January 2027.

| Fact | Coverage before filling | What it is for |
| --- | --- | --- |
| `home_loan_to_price` | 7 countries | The share financed by the loan |
| `home_loan_years` | 9 observed and Japan estimated | How much loan a monthly payment carries at a given interest |
| `home_cash_share` | Japan, estimated | Purchases without borrowing |
| `homes_sold_share` | 14 | How much a forced sale weighs in the market |
| `home_sale_months` | England and Wales | Time from a claim to repossession |
| `home_tax_gdp` | 104, in 67 of them split by us | What the state takes from homes in a year |

[Rechecking the estimates](housing_inputs.md) gave 23 loan terms and 20 turnover rates filled by medians. The calculation considers all 33 countries with a land figure. Only 31 have both rent and upkeep. Missing loan ratios, cash shares and delays stay empty because each series has fewer than ten observations.

## What banks really lend

The [source check](mortgage_observations.md) covers the original figures for France, Portugal, Slovenia and Ireland, the dates behind them and the discrepancy between the two Irish releases. Italy, Latvia and the United States bring the list of loan ratios to seven. Finland, Spain and Japan also contribute to loan terms. [Japan’s buyer surveys](japan_home_loans.md) show how the loan term and cash estimate differ from a ratio for mortgage borrowers.

Spain now has separate observations for price and appraisal. Norway includes other collateral and Hungary reports a quarterly flow. The UK figures are medians, German bands leave the mean unknown and the Greek report requires a permitted reading. Compare like quantities before filling any gaps. The [country limits and exceptions](mortgage_limits.md) explain how the rules at origination differ from these observations.

## Limits on reuse

Hypostat, the yearly review of the European Mortgage Federation, reserves all rights. The European Central Bank lets anyone use its site, but not the papers that name their authors, and its survey of home loans is one of those. The National Association of Realtors, ATTOM and Redfin in America, the Japan Housing Finance Agency and the central bank of Hungary reserve their rights too. The model takes no values from these sources. The research notes cite individual findings to explain what each survey covers.

## Homes sold

Eurostat counts the homes that households buy in a year, and the census of 2021 counts all homes. Between 0.7% (Croatia) and 4.9% (Norway) are sold in a year. Germany, Spain, Italy and Greece have no number in that table for recent years.

## Forced sales

[The time from claim to repossession](mortgage_sale.md) in England and Wales was 49.1 weeks at the median in April–June 2026 and 52.0 in July–September. The stored figure uses the earlier quarter. A forced sale also takes time before the claim and after repossession. The US and Spanish rules on starting proceedings and the Japanese examples give no single number of missed payments to add.

## The tax on homes

Of the 104 countries with tax relative to GDP, 36 have a household figure from the OECD and 67 use our estimate. We applied the median household share of about 49% to their total recurrent property tax. The United States has a separate [BEA figure](us_source_checks.md). Of the 104, 101 are in the simulation.

[When home prices reach tax bills](home_tax_dates.md) checks eight European countries and every US state plus DC. A house can be inspected every few years while its value is adjusted every year. Reference prices, notice dates, caps and the first bill using a new value can all differ. The current model uses simplified responses to prices. It has no country calendar for reassessments.

## What these numbers can't say

- A typical loan says little about a buyer close to a limit.
- They are of 2024 to 2026. Before the crisis of 2008 banks lent more in some countries.
- Checking a quotation or repeating a calculation from its inputs leaves the [independent comparison](check_register.md) open.
