# Which industries make up the world

Rebuilt 2 January 2027. The world row combines two calculations. [UNdata's national accounts](https://data.un.org/Data.aspx?d=SNAAMA&f=grID%3a201) supply seven broad branches. Most detailed shares are estimates inside them. Only farming and construction stand alone and use the method called `m_world_of_accounts`. The other 26 use `m_industries_world`.

## What adds up

Sum the 2024 dollar amounts for economies with GDP in [table 101](https://data.un.org/Data.aspx?d=SNAAMA&f=grID%3a101) and divide each branch of table 201 by their combined GDP. Leave out former states and the separate Zanzibar row. There are 211 economies with GDP, together $110.766 trillion. Only 208 have a farming entry. Keep the same GDP denominator. Count manufacturing once by subtracting it from mining, manufacturing and utilities.

All seven published world branch sums match within 0.0002 percentage points of GDP. Together they account for 95.4225% of GDP. The UN total value added row gives 95.5436%. The 0.1211 point difference remains. A match for a branch cannot validate the split inside it.

## What changed with country weights

Figures are percentages of GDP. **Countries** multiplies each country's industry share by its dollar GDP, adds these products and divides by the GDP of covered countries. **Within branch** keeps those relative weights inside each branch and restores its UN total. The last column is now in the model. Figures are rounded separately.

| Industry | Before | Countries | Within branch |
| --- | ---: | ---: | ---: |
| Farming, forestry and fishing | 4.087 | 4.222 | 4.087 |
| Mining and quarrying | 2.642 | 3.016 | 2.989 |
| Energy, water and waste | 2.626 | 2.299 | 2.279 |
| Food, drink and tobacco factories | 2.563 | 2.133 | 2.021 |
| Clothing, wood, paper and furniture factories | 2.282 | 2.741 | 2.597 |
| Chemicals, plastics and building materials | 3.595 | 3.923 | 3.716 |
| Metal, machinery and repair | 3.854 | 3.484 | 3.300 |
| Electronics, electrical equipment and vehicles | 2.530 | 3.368 | 3.190 |
| Construction | 5.532 | 5.445 | 5.532 |
| Wholesale | 5.425 | 3.805 | 4.046 |
| Shops and car trade | 6.212 | 6.821 | 7.252 |
| Hotels and accommodation | 0.554 | 0.542 | 0.576 |
| Restaurants, cafes and fast food | 1.607 | 1.810 | 1.924 |
| Road, rail, sea and air transport | 2.640 | 2.962 | 3.020 |
| Warehousing, post and delivery | 1.958 | 1.437 | 1.465 |
| Software, media and telecoms | 4.763 | 4.781 | 4.876 |
| Banks and finance | 4.055 | 4.792 | 4.963 |
| Insurance and pensions | 0.694 | 0.980 | 1.015 |
| Property and real estate | 9.666 | 9.139 | 9.465 |
| Legal and accounting firms | 1.176 | 1.323 | 1.370 |
| Consulting, engineering, design and research | 4.347 | 3.769 | 3.904 |
| Business support, cleaning and security services | 3.345 | 3.262 | 3.378 |
| Government and defence | 6.041 | 5.828 | 6.036 |
| Education | 5.069 | 4.279 | 4.432 |
| Hospitals, doctors and clinics | 4.579 | 3.987 | 4.130 |
| Care homes and social work | 1.032 | 1.300 | 1.346 |
| Arts, sport and entertainment | 1.201 | 0.875 | 0.907 |
| Repairs, personal and household services | 1.347 | 1.551 | 1.606 |

The country calculation uses 209 economies with all 28 shares and GDP, worth 99.796% of the separate 2025 world GDP figure. American Samoa, the Isle of Man, the Northern Mariana Islands, Saint Martin (French part) and the US Virgin Islands have GDP alone. Anguilla, the Cook Islands, Montserrat, North Korea and the British Virgin Islands have shares alone. Different years and sources also affect the difference from 100%.

GDP years range from 2019 to 2025 and industry years from 2018 to 2025. Only 62 countries have the same year for both and only Afghanistan and Yemen have 2024 for both.

Run `node scripts/data/industry_world.mjs --detail` after rebuilding [country accounts](industry_footnotes.md) and [missing employment](few_people.md). It reads the saved dollar tables and the current national figures. Add `--apply` to update the world. The denominator for the country mix includes all 28 entries for each economy. A missing GDP or incomplete breakdown excludes the whole economy from this calculation. A reported loss keeps its sign. The residual between the UN branches and total value added is left as published.

## Pay and employment

The same run updates three distinct series. Employment uses national employment counts, or workforce when the employment total is missing. Employee compensation ratios use each industry's dollar value added. The share working for themselves uses the employment share in the industry times the national workforce. Each denominator includes only countries with the corresponding value and positive weight. Weights for one series never fill gaps in another. The update changed 15 employment shares, 23 pay ratios and 10 self-employment shares at the displayed precision. The 28 employment shares sum to 0.99999993.

## Scenario comparisons on 2 January

Compared with the release before these worker and industry changes, all nine world scenarios completed across all 180 economies and all 43 metrics stayed finite. The largest change in final GDP was +0.00153% of starting GDP in the US robot scenario. Final unemployment moved by at most 0.00116 percentage points.

We also ran six scenarios for each of 60 individual economies, including controls. Final GDP moved most in Vanuatu, down 0.469% of starting GDP in the slow drain. Oman had the largest change in final unemployment, up 0.497 percentage points in the slow drain. The nine places with accounts and no employment breakdown can only be checked in the source records. Each has 28 source locations and allocation ranges on its estimates. These comparisons capture the combined changes. World scenarios sum country runs, so they cannot by themselves test the world source record.
