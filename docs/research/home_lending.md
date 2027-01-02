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

The OECD lists the tax of households alone for 36 countries. Elsewhere we gave homes 49% of the tax that all owners pay, the middle share of those 36.

Whether that tax falls when prices do depends on how often taxed values are renewed. The OECD has a table of it for 2014 on its web pages, which refuse programs, so we don't use it until a person has fetched it. The laws themselves are the better source.

[Germany's federal valuation law, §221](https://www.gesetze-im-internet.de/bewg/__221.html) sets a seven-year cycle, with separate rules in some states. In [Ireland](https://www.revenue.ie/en/property/local-property-tax/valuing-your-property/index.aspx) owners value their home as of 1 November 2025 for the years 2026–30. [Spain's article 28](https://www.boe.es/buscar/act.php?id=BOE-A-2004-4163) permits a general reassessment after five years and requires one from ten years on. To date an actual tax change we still need the local valuation and the year it entered the bill.

## What these numbers can't say

- A typical loan says little about a buyer close to a limit.
- They are of 2024 to 2026. Before the crisis of 2008 banks lent more in some countries.
- Checking a quotation or repeating a calculation from its inputs leaves the [independent comparison](check_register.md) open.
