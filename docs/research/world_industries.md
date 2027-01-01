# Which industries make up the world

Checked 1 January 2027. The world row combines two calculations. [UNdata's national accounts](https://data.un.org/Data.aspx?d=SNAAMA&f=grID%3a201) supply seven broad branches. Most detailed shares are estimates inside them. Only farming and construction stand alone and use the method called `m_world_of_accounts`. The other 26 use `m_sector_un`.

## What adds up

Sum the 2024 dollar amounts for economies with GDP in [table 101](https://data.un.org/Data.aspx?d=SNAAMA&f=grID%3a101) and divide each branch of table 201 by their combined GDP. Leave out former states and the separate Zanzibar row. There are 211 economies with GDP, together $110.766 trillion. Only 208 have a farming entry. Keep the same GDP denominator. Count manufacturing once by subtracting it from mining, manufacturing and utilities.

All seven published world branch sums match within 0.0002 percentage points of GDP. Together they account for 95.4225% of GDP. The UN total value added row gives 95.5436%. The 0.1211 point difference remains. A match for a branch cannot validate the split inside it.

## What would change with country weights

Figures are percentages of GDP. **Countries** multiplies each country's industry share by its dollar GDP, adds these products and divides by the GDP of covered countries. **Within branch** keeps those relative weights inside each branch and restores its UN total. This last column is a comparison only. Figures are rounded separately.

| Industry | Current world | Countries | Within branch |
| --- | ---: | ---: | ---: |
| Farming, forestry and fishing | 4.087 | 4.220 | 4.087 |
| Mining and quarrying | 2.642 | 3.017 | 2.990 |
| Energy, water and waste | 2.626 | 2.298 | 2.278 |
| Food, drink and tobacco factories | 2.563 | 2.134 | 2.021 |
| Clothing, wood, paper and furniture factories | 2.282 | 2.741 | 2.597 |
| Chemicals, plastics and building materials | 3.595 | 3.923 | 3.717 |
| Metal, machinery and repair | 3.854 | 3.483 | 3.300 |
| Electronics, electrical equipment and vehicles | 2.530 | 3.367 | 3.190 |
| Construction | 5.532 | 5.445 | 5.532 |
| Wholesale | 5.425 | 3.806 | 4.046 |
| Shops and car trade | 6.212 | 6.824 | 7.255 |
| Hotels and accommodation | 0.554 | 0.540 | 0.575 |
| Restaurants, cafes and fast food | 1.607 | 1.808 | 1.922 |
| Road, rail, sea and air transport | 2.640 | 2.962 | 3.020 |
| Warehousing, post and delivery | 1.958 | 1.437 | 1.465 |
| Software, media and telecoms | 4.763 | 4.781 | 4.876 |
| Banks and finance | 4.055 | 4.782 | 4.953 |
| Insurance and pensions | 0.694 | 0.979 | 1.014 |
| Property and real estate | 9.666 | 9.144 | 9.470 |
| Legal and accounting firms | 1.176 | 1.323 | 1.370 |
| Consulting, engineering, design and research | 4.347 | 3.770 | 3.904 |
| Business support, cleaning and security services | 3.345 | 3.264 | 3.381 |
| Government and defence | 6.041 | 5.826 | 6.033 |
| Education | 5.069 | 4.280 | 4.433 |
| Hospitals, doctors and clinics | 4.579 | 3.987 | 4.129 |
| Care homes and social work | 1.032 | 1.299 | 1.345 |
| Arts, sport and entertainment | 1.201 | 0.875 | 0.906 |
| Repairs, personal and household services | 1.347 | 1.557 | 1.613 |

The country calculation uses 209 economies with all 28 shares and GDP, worth 99.796% of the separate 2025 world GDP figure. American Samoa, the Isle of Man, the Northern Mariana Islands, Saint Martin (French part) and the US Virgin Islands have GDP alone. Anguilla, the Cook Islands, Montserrat, North Korea and the British Virgin Islands have shares alone. Different years and sources also affect the difference from 100%.

GDP years range from 2019 to 2025 and industry years from 2018 to 2025. Only 60 countries have the same year for both and only Afghanistan and Yemen have 2024 for both. In a separate check, substituting the 19 revised [country accounts](industry_footnotes.md) moves every country-weighted share by less than 0.01 percentage points. The largest change is in banking. Repeat this comparison when country accounts and [missing employment](few_people.md) change, before using it in a world scenario.
