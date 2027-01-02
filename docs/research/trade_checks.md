# Trade and expenditure comparisons, 2 January 2027

`node scripts/data/check_trade_edition.mjs --verify` reads archived files in `data/raw` and compares the results with the stored checks. It never makes a network request. Specify one or more groups to replay them separately. Run without the flag to preview new comparisons. The explicit `--apply` option records the results. Raw data and redistribution limits stay with their respective publishers.

## Currency and machinery

The `currencies` group reads sheet 2 of the [Global Currencies Database](https://globalcurrenciesdatabase.com/publications-datasets/) August 2025 edition. It uses the latest observation on each side independently. It covers 910 published shares, eight world medians and [eight estimates for China](source_replacements.md#china). The world calculations had 75 export and 73 import donors. China's 27.2% is a single settlement figure for 2024. The remaining 72.8% uses eight donors for exports and nine for imports. Recalculating the eight estimates gives no new evidence about the currency on a particular bill.

The `machines` group reads 50 [FIGARO](https://ec.europa.eu/eurostat/databrowser/view/naio_10_fcp_ii4/default/table) destination tables for 2023. It includes C26, C28 and J62_63 across all uses. The 131 estimated import shares use medians of 37 high-income economies or 12 middle-income ones. Exports by Albania, Montenegro, North Macedonia and Serbia include sales to the rest of the world. The common denominator excludes sales at home.

## Household purchases and national spending

The `demand` group reproduces 49 FIGARO estimates for 2024 by passing imported costs through domestic suppliers until each change is below 10⁻¹³. This checks the original linear solve. Visitors are removed and resident purchases abroad added once. A further 38 economies use 2022 [OECD TiVA](https://sdmx.oecd.org/sti-public/rest/data/OECD.STI.PIE,DSD_TIVA_MAINLV@DF_MAINLV,1.2/DFD_FVA+FD_VA.._T.W...?startPeriod=2022&endPeriod=2022&format=csvfilewithlabels). Use the world counterpart W for both amounts. The source covers all domestic final demand, including government and investment. The importer used to take whichever partner appeared last.

All 78 outstanding [UN national accounts](https://data.un.org/Explorer.aspx?d=SNAAMA) components match 2024 GDP in the same dollar table. Guam has a separate [BEA table, page 6](https://www.bea.gov/sites/default/files/2024-04/gugdp0424.pdf#page=6). For 2022, private investment of $2,013 million and government spending of $4,633 million use GDP of $6,910 million. Government investment is included only with government spending. The earlier contributions in `240b8c900` preclude sign-off by the lead.

## Merchandise and travel

The `commodities` group checks 54 medians separately from the [nine direct weights](checking_amounts.md). Calculate each donor's commodity share of merchandise times merchandise trade over trade in goods **and services** for each year first. Then average the selected years and take the median across donors.

The `travel` group uses [World Development Indicators](https://databank.worldbank.org/source/world-development-indicators), 16 December 2026. Multiply the travel percentage of services by the same side's dollar value of services and divide by 100 and GDP. BX is receipts and BM spending abroad. These data also use balance of payments reports. Of 380 observations, 368 match to six significant digits. Mexico and Sweden on both sides and Türkiye on receipts differ by under 0.5%. Canada's 2025 receipts were 2.19011% of GDP in the model and 2.21795% on rechecking. Maldives' spending abroad was 7.10557% and 6.76751% respectively. The [national releases and GDP comparison](travel_editions.md) confirm the Maldivian debit and the printed Libyan credit, and rule out GDP alone as the explanation for the two differences. The differences remain open. The 2025 pairs for Curaçao and Sint Maarten still lack complete matching inputs. No missing amount is treated as zero.

## Agreement dates and US customs

The `markets` group checks 177 non-EU entries alongside [the EU review](trade_dates.md). The [UK list](https://www.gov.uk/guidance/uk-trade-agreements-in-effect) and [schedule 1](https://www.legislation.gov.uk/uksi/2020/1457/schedules) cover 109 dates. [Liechtenstein's trade in goods](https://www.gov.uk/guidance/trade-with-liechtenstein) comes under the Swiss agreement. [Madagascar](https://www.gov.uk/guidance/summary-of-the-esa-uk-economic-partnership-agreement-epa) joined in 2024. Comoros signed but had yet to bring the agreement into effect. The US and New Zealand checks include separate [CAFTA-DR](https://www.trade.gov/cafta) dates and the individual [CPTPP](https://www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/cptpp/information-for-exporters) start dates. The year of the archived notice is separate from the effective year.

The [USAFacts table](https://usafacts.org/answers/what-is-the-average-us-tariff-rate-overall/country/united-states/) gives August 2026 rates and a separate annual comparison for 2025. All 168 original entries matched. The importer missed 26 rows with uppercase exponents and the Holy See. It now reads all 195 reporting partners and preserves positive rates below 0.00001. Blank rates for Gaza, Nauru, Iran and Guinea-Bissau stay absent. [Census distinguishes the dutiable value](https://www2.census.gov/programs-surveys/trade/guide/sec2.html) from all imports. This table supplies only the rate over all goods. Calculating the other rate needs matching duty and dutiable-value amounts. The 27 additional entries have since been [read again](review_trade_updates.md).

### Rate on dutiable imports

The August 2026 partner table has 199 entries. The Gaza Strip, Guinea-Bissau, Iran and Nauru (listed as Naoero) have a blank August rate. The available 195 percentages cannot give either the dollar numerator or how much trade was duty free. No authorized country-level monthly totals were available from Census or DataWeb. Thus all 199 dutiable denominators are missing here. A missing amount is distinct from a reported zero.

Run `node scripts/data/compare_duties.mjs --csv` to see the coverage and the separate rates. The optional `--require-totals` fails if there is no computable rate on dutiable goods. The inputs are the archived USAFacts page and, when available, a normalized `data/raw/trade_customs/consumption-2026-08.csv` with these columns.

```csv
partner,period,edition,basis,unit,calculatedDuties,consumptionValue,dutiableValue
```

Use one row per country of origin, the partner name as printed, `2026-08`, a common source edition, `consumption`, `USD`, then three monthly amounts from that edition. Keep absent amounts blank. Keep general imports, year-to-date totals and cash collections separate. The dollar amounts are calculated duties and the customs values of all imports for consumption and of the dutiable subset. Divide the same duties by each positive base. The last column compares the independently calculated all-goods fraction to the published fraction in percentage points. Differences stay visible. A zero denominator yields no rate. Neither the published record nor the simulation changes.

## Mining exports

The [2024 supply comparison](mining_supply.md) and [country evidence](mining_origins.md) separate product trade, potential re-exports and domestic industry output in the fourteen extreme cases.

The `mining` group checks the [BACI edition and HS codes](checking_amounts.md), 23 medians from named OECD donors and ten using the closest eight resource rents. It preserves uncapped results in the comparison. Four mining industries [changed size](industry_footnotes.md) after the earlier recheck. With the same 2024 exports and GDP, the revised shares of estimated sales are as follows.

| Economy | Earlier | Revised |
| --- | ---: | ---: |
| Algeria | 81.75% | 76.58% |
| Azerbaijan | 73.23% | 80.79% |
| Oman | 76.66% | 77.29% |
| Zimbabwe | 39.72% | 40.92% |

These four replacements need a different reader. The other 77 comparisons were renewed. The 95% ceiling still binds in 26 places. Of these, ARM, ECU, KGZ, LAO, LSO, MRT, MNG, MOZ, NCL, NGA, SUR, TGO, UZB and ERI have raw ratios above 1.5. Re-exports and the domestic production denominator need separate evidence in each case.
