# Housing inputs in the 180 simulations

On 2 January 2027, 31 places had the rent and upkeep needed to value a home. Australia had rent alone. The other 148 lacked both. Each three-letter country code appears once below. Countries on the same row have exactly the same coverage. See [what the price rule uses](housing_inputs.md) for the calculation and its limits.

M means the record is marked measured. That includes ratios, approximations and observations for only part of the market. E means estimated. A dash means no record. These labels describe the data, without judging whether a figure fits a particular experiment.

| Input | Record | M | E | Missing |
|---|---|---:|---:|---:|
| Gross yield | `home_rent_yield` | 27 | 5 | 148 |
| Upkeep | `home_upkeep_share` | 19 | 12 | 149 |
| Tax / value | `home_tax_share` | 15 | 17 | 148 |
| Tax / GDP | `home_tax_gdp` | 36 | 65 | 79 |
| Loan / value | `home_loan_to_price` | 7 | 0 | 173 |
| Term | `home_loan_years` | 9 | 24 | 147 |
| Cash | `home_cash_share` | 0 | 1 | 179 |
| Turnover | `homes_sold_share` | 14 | 20 | 146 |
| Delay | `home_sale_months` | 1 | 0 | 179 |
| With loan | `home_tenure_share` for ownership with a mortgage | 39 | 0 | 141 |
| Land | `home_land_share` | 28 | 5 | 147 |
| Buildings | `dwellings_stock` | 28 | 152 | 0 |
| Wear | `dwellings_wear` | 28 | 152 | 0 |
| Tenants | `home_tenure_share` for market rent | 118 | 62 | 0 |

All 180 have the recovery time (`slump_months`, estimated), remaining life at middle age (`years_left_at_middle_age`) and a positive sum of spending weights for housing. All have ten matched income bands. Eight of the ten contribute in North Macedonia and all ten elsewhere. None has the separate `mortgaged_households` record. The column for households with loans shows the fallback. The delay column covers only a part of the period between missing a payment and a sale.

## Rent and upkeep both available

| Country | Count | Gross yield | Upkeep | Tax / value | Tax / GDP | Loan / value | Term | Cash | Turnover | Delay | With loan | Land | Buildings | Wear | Tenants |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ISR | 1 | E | E | E | E | – | E | – | E | – | – | E | E | E | M |
| GRC | 1 | E | E | E | E | – | E | – | E | – | M | E | M | M | M |
| ROU | 1 | E | E | E | M | – | E | – | E | – | M | E | M | M | M |
| CAN MEX | 2 | M | E | E | E | – | E | – | E | – | M | M | E | E | M |
| LUX | 1 | M | E | E | E | – | E | – | E | – | M | M | M | M | M |
| BGR | 1 | M | E | E | E | – | E | – | M | – | M | M | M | M | M |
| DEU | 1 | M | E | M | M | – | E | – | E | – | M | M | M | M | M |
| EST | 1 | M | M | E | E | – | E | – | E | – | M | M | M | M | M |
| DNK HUN | 2 | M | M | E | E | – | E | – | M | – | M | M | M | M | M |
| ESP | 1 | M | M | E | E | – | M | – | E | – | M | M | M | M | M |
| CZE POL SVK SWE | 4 | M | M | M | M | – | E | – | E | – | M | M | M | M | M |
| AUT BEL HRV LTU NLD | 5 | M | M | M | M | – | E | – | M | – | M | M | M | M | M |
| FIN | 1 | M | M | M | M | – | M | – | M | – | M | M | M | M | M |
| GBR | 1 | M | E | M | M | – | E | – | E | M | M | M | E | E | M |
| JPN | 1 | M | E | E | E | – | E | E | E | – | – | M | E | E | M |
| IRL | 1 | E | E | E | E | M | M | – | M | – | M | E | M | M | M |
| LVA | 1 | E | E | E | M | M | M | – | E | – | M | E | M | M | M |
| ITA | 1 | M | M | E | E | M | M | – | E | – | M | M | M | M | M |
| PRT | 1 | M | M | E | E | M | M | – | M | – | M | M | M | M | M |
| USA | 1 | M | M | M | M | M | M | – | E | – | M | M | E | E | M |
| FRA SVN | 2 | M | M | M | M | M | M | – | M | – | M | M | M | M | M |

## Missing rent or upkeep

| Country | Count | Gross yield | Upkeep | Tax / value | Tax / GDP | Loan / value | Term | Cash | Turnover | Delay | With loan | Land | Buildings | Wear | Tenants |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| AUS | 1 | M | – | E | E | – | E | – | E | – | M | M | E | E | M |
| AFG ARE BEN BHR BIH BLR COG COM CUB DJI DZA ETH FJI GMB HTI IRN IRQ JOR LBN LBY MDG MNE MOZ MRT MYS NCL OMN PNG RUS SDN SLB SOM TCD TJK TKM TWN UZB VUT YEM | 39 | – | – | – | – | – | – | – | – | – | – | – | E | E | E |
| ALB ARM BDI BGD BOL BRN BWA GHA GNB GUM IND KWT LKA LSO MAC MDV MKD MMR MWI NGA NPL PAK PRI PSE PYF QAT SAU SRB STP TLS TON TZA UGA VCT VEN WSM ZMB ZWE | 38 | – | – | – | – | – | – | – | – | – | – | – | E | E | M |
| CYP MLT | 2 | – | – | – | – | – | – | – | – | – | M | – | M | M | M |
| AGO BRB CIV CMR COD CPV GAB GIN GTM HND LAO MLI NER NIC SEN SLE SLV SUR TTO | 19 | – | – | – | E | – | – | – | – | – | – | – | E | E | E |
| ARG AZE BFA BHS BRA CHN ECU EGY GEO HKG IDN KEN KGZ KHM LCA MNG MUS NAM PER PHL SGP SWZ THA TUR URY | 25 | – | – | – | E | – | – | – | – | – | – | – | E | E | M |
| GUY PRY TUN UKR | 4 | – | – | – | M | – | – | – | – | – | – | – | E | E | E |
| BLZ BTN DOM JAM KAZ LBR MAR MDA PAN RWA TGO VNM ZAF | 13 | – | – | – | M | – | – | – | – | – | – | – | E | E | M |
| CHL COL CRI ISL NZL | 5 | – | – | – | E | – | – | – | – | – | M | – | E | E | M |
| CHE | 1 | – | – | – | M | – | – | – | – | – | M | – | E | E | M |
| NOR | 1 | – | – | – | M | – | – | – | M | – | M | – | M | M | M |
| KOR | 1 | – | – | – | E | – | E | – | E | – | – | M | E | E | M |

Count only the places with a simulation, excluding the world and places shown only on the map. The two tenure columns use the categories `own_mortgage` and `rent_market`. The latter describes the market and does not enter the calculation of rental value.
