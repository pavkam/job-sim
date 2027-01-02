# Where rents can explain a change in house prices

The [country register](housing_register.md) covers the 180 simulations on 2 January 2027. **31 can value homes from rents.** Of the 149 others, Australia has a gross yield of 2.446% but lacks upkeep. South Korea has a land share but neither yield nor upkeep. Both therefore appear among the 33 places for which the lending calculation seeks a term and turnover. Norway has a turnover observation outside those 33.

## Which gaps change the result

- [Rental value](../../src/engine/model/homeWorth.ts) needs yield above upkeep. To weight income changes it multiplies consumption shares by spending shares for housing in each tenth of the population and adds adjacent tenths. The sum is positive everywhere. Without the two returns the [market calculation](../../src/engine/model/homeMarket.ts) falls back to employment. A term can fall back to remaining life at middle age. All 31 already have a term.
- The [16 disputed rent totals and 80 estimates by fifth](rents_filled.md) concern map entries. Comparing the proposed removal by country, indicator and income group confirmed all 96. Actual rent for tenants is a separate series from the weights above and from the gross return, which includes what owners would pay to rent their homes.
- A credit experiment needs rental valuation, an expected rate path and a starting mortgage rate. The deposit can come from one minus loan-to-value in seven countries. Only Japan has an estimate of cash purchases and Japan lacks a loan ratio. **No country has both.** At least one of the deposit or cash inputs must therefore come from the scenario.
- Forced sales also need the share of households with loans, turnover and a delay. A tenure survey supplies the first for 29 of the 31, missing Israel and Japan. The sole recorded delay covers claim to repossession in England and Wales. Interpreting it as default to sale would omit both ends of the process.
- Construction uses stock and wear, with zero land share assumed when missing. A tax proportional to value cancels from the rental return comparison. The current-value tax experiment uses the smaller of baseline property receipts and `home_tax_gdp` times GDP, with zero sensitivity where that share is missing. A tax per unit of home value cannot fill that gap. Of the 149, 70 have tax over GDP (19 measured, 51 estimated), including Australia. Only 69 of those 70 lack tax over home value.

## Rechecking 43 estimates

I compared the [lending calculation](../../scripts/data/economy_home_lending.mjs) with the country observations, the donor lists and the latest year of each list. All 43 match to four significant figures. Ten countries are required across the series before filling starts. A regional group can be smaller.

| Input | Observations used | Result | Places filled |
|---|---|---:|---:|
| Loan term | Spain, Finland, France, Ireland, Italy, Latvia, Portugal and Slovenia | 24.16 years | 19 |
| Loan term | Those eight plus the US and Japan | 25 years | Australia, Canada, Mexico and South Korea |
| Sales per dwelling | 14 countries, including Norway | 2.558% | 20 |

The first median is halfway between 23 years 4 months and 25 years. Japan's 32.4 years is itself a median of five housing types. Without Japan the nine remaining observations fail the ten-country minimum. A change to this convention affects **all 23** estimates. No missing loan ratio can be justified by counting different buyer groups in the same country as different countries.

For each of the 14 sales observations I divided [Eurostat's 2025 purchases](https://ec.europa.eu/eurostat/databrowser/view/prc_hpi_hsna/default/table?lang=en) by [conventional dwellings at the 2021 census](https://ec.europa.eu/eurostat/databrowser/view/cens_21dwop_r3/default/table?lang=en). All match. Their median before rounding is 2.55755%. The four-year difference in dates matters where building or vacancy changed quickly.

## What a typical value would miss

I held out each place once, predicted its value from the median elsewhere, then compared with the stored figure. Errors are absolute percentage points for annual shares. These are checks on transfer between the places we have. They cannot establish accuracy in the other 149. Some reference values already include estimates.

| Quantity | Places | Median of values | Median error | Mean error |
|---|---:|---:|---:|---:|
| Gross rent yield | 32 | 3.886% | 1.165 | 1.226 |
| Yield with [regional and income groups](../../scripts/data/lib/fill.mjs) | 32 | varies | 1.206 | 1.306 |
| Upkeep | 31 | 0.426% | 0.216 | 0.342 |
| Upkeep without Poland | 30 | 0.402% | 0.226 | 0.277 |
| Loan ratio | 7 | 75.58% | 7.74 | 7.18 |
| Turnover | 14 | 2.558% | 0.592 | 0.829 |

For terms the median absolute error is 3.15 years and the mean is 3.45 years, ignoring the minimum count for this diagnostic. Pooling yields by region did worse on both measures. Poland's 3.053% upkeep deserves a sensitivity check. In [OECD household accounts](https://data-explorer.oecd.org/vis?df[id]=DSD_NAMAIN10%40DF_TABLE5A_T501&df[ag]=OECD.SDD.NAD), CP043 divided by CP04 ranges from 17.77% to 19.45% during 2020–25. The 2023 [value of buildings with land](../../scripts/data/economy_home_costs.mjs) was about 0.965 times GDP. Neither finding warrants deleting Poland.

I also matched the [OECD recurring property taxes](https://data-explorer.oecd.org/vis?df[id]=DSD_REV_COMP_GLOBAL%40DF_RSGLOBAL&df[ag]=OECD.CTP.TPS) in national currency and as a percentage of GDP for the year of each tax-to-value observation. This gives an implied GDP to compare with building stock including land. The median stock was 2.296 times GDP. In 16 places reporting both categories the median household share of all owners' taxes was 40.62%. That sample differs from the wider one used to estimate tax over GDP.

Holding out each of the 32, I multiplied its 4100 share of GDP by the other countries' median 4110-to-4100 ratio, then divided by their median stock over GDP. Median error was 0.029 points and mean error 0.044. The result shares inputs with estimates already in the comparison. The [US series](us_source_checks.md) covers a wider tax base. In 21 countries the years of the two stored tax shares differ. Dividing one by the other can therefore misstate home values.

Keep the observed coverage visible. If an experiment fills yield and upkeep, show the employment result alongside it, tag both estimates and report how conclusions change with the values above. Start with Australia's single missing input. The evidence gives little reason to generate tax per unit of value for a rule that never reads it.
