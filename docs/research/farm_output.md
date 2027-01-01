# What farms using only family labour produce

Checked 1 January 2027. [Eurostat's farm labour table](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ef_lf_fam?lang=en&leg_form=TOTAL&age=TOTAL&sex=T&farmtype=TOTAL&geoLevel=country) gives a closer comparison than legal ownership. Among holdings above the survey threshold, divide standard output for farms with 100% family labour (PC100) by output for all holdings. Use EUR, all types, legal forms, ages and both sexes. Standard output values crops and livestock at common prices per hectare or head. The [2023 coefficients](https://ec.europa.eu/eurostat/cache/metadata/en/ef_simsif23_it.htm) average 2018–22. This measures production capacity. It does not measure cash sales, profit or a household's actual harvest.

## Share of each total, percent

The first three columns use the 2023 survey, including annual work units for labour. Where both surveys reconcile, the two output years show how much results can move. They give a sensitivity range, with no assigned probability. The last column is the model's share of own-account workers and family helpers, including forestry and fishing. It assumes equal output per worker when the farm option is used without a separate output assumption.

| Country | Holdings | Work | Output | Output 2020 | Workers in model (year) |
| --- | ---: | ---: | ---: | ---: | ---: |
| BEL | 24.0 | 15.1 | 15.3 | 15.9 | 61.1 (2025) |
| BGR | 43.5 | 26.3 | 9.3 | 11.2 | 28.8 (2025) |
| CZE | 75.6 | 23.2 | 11.2 | 11.0 | 23.9 (2025) |
| DNK | 21.3 | 6.3 | 2.6 | 2.8 | 25.1 (2025) |
| DEU | 32.1 | 14.3 | 9.3 | — | 22.3 (2025) |
| EST | 49.4 | 25.1 | 8.8 | — | 25.9 (2024) |
| IRL * | 7.3 | 6.1 | 3.1 | — | 61.4 (2025) |
| GRC | 25.4 | 20.3 | 13.4 | 16.1 | 79.3 (2025) |
| ESP * | 53.8 | 29.8 | 24.9 | — | 28.2 (2025) |
| FRA | 15.9 | 6.1 | 3.4 | — | 24.6 (2025) |
| HRV | 58.5 | 48.7 | 34.4 | 35.0 | 41.8 (2025) |
| ITA | 81.0 | 51.3 | 47.7 | 25.6 | 25.3 (2025) |
| LVA | 50.5 | 42.6 | 24.5 | 27.8 | 36.8 (2025) |
| LTU | 91.0 | 65.5 | 41.5 | — | 39.4 (2025) |
| HUN | 82.8 | 38.5 | 30.3 | — | 28.0 (2025) |
| MLT | 36.2 | 32.3 | 33.1 | 40.1 | 63.5 (2024) |
| NLD | 16.0 | 6.5 | 6.6 | 8.4 | 36.3 (2025) |
| AUT | 31.3 | 18.5 | 17.6 | 30.0 | 61.7 (2020) |
| POL | 63.8 | 58.0 | 44.7 | 42.5 | — |
| PRT | 25.9 | 15.5 | 4.6 | 7.9 | 32.7 (2025) |
| ROU | 42.1 | 33.5 | 21.8 | — | 72.1 (2025) |
| SVN | 76.8 | 70.7 | 54.9 | — | 79.0 (2025) |
| SVK | 39.3 | 10.7 | 5.0 | 6.2 | 17.0 (2024) |
| FIN | 41.5 | 23.4 | 16.2 | — | 55.9 (2025) |
| SWE * | 74.6 | 44.2 | 26.9 | — | 49.3 (2025) |
| NOR | 18.3 | 9.3 | 6.5 | 7.0 | 32.9 (2025) |
| SRB | 71.1 | 65.6 | 55.1 | — | 92.5 (2025) |

All four labour classes sum to the 2023 output total within €10 in each of these 27 countries. In 24 the total also agrees exactly with the [legal-form table](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ef_m_farmleg?lang=en&unit=EUR&farmtype=TOTAL&so_eur=TOTAL&uaarea=TOTAL&leg_form=TOTAL&geoLevel=country) for the same coverage. **Set aside the three starred comparisons.** Relative to that table, the labour totals differ in Ireland (+20.42%), Spain (+0.35%) and Sweden (−0.30%). The cause is open. Cyprus and Luxembourg have suppressed 2023 cells. Iceland's latest match here is 2020. Do not recover suppressed cells by subtraction.

The model's worker share exceeds the output share in 23 of 26 comparisons, with Italy, Lithuania and Hungary going the other way. Poland has no matching four-status input. Neither worker counts nor accounts give a guaranteed bound. On a separate all-holdings basis, 17 countries have matching 2023 totals and a stored legal-form measure. In all 17 that measure exceeds the labour-only share, by 44.30 percentage points at the median. In France they are 44.6% and 3.45%. Keep the [legal-form comparison](farming.md) separate.

## Ethiopia

The 2021 labour shares for own-account workers and family helpers sum to 98.20% after rounding and normalisation. Assigning the remaining 1.80% of workers 74% of output, as in the earlier accounts exercise, would imply **155 times** as much output per worker. That 74% is a diagnostic assumption. Mixed income includes returns on a household's land and equipment. Neither that residual nor the fraction of produce eaten at home identifies who hired labour.

The [2021–22 panel survey](https://microdata.worldbank.org/catalog/6161) offers a test for household crop farms. Link household, parcel and field identifiers in [planting](https://microdata.worldbank.org/catalog/6161/data-dictionary/F15?file_name=sect3_pp_w5) and [harvest labour](https://microdata.worldbank.org/catalog/6161/data-dictionary/F44?file_name=sect10_ph_w5). Require zero hired days and zero days worked by other households at every stage for the strict group. Show exchange labour separately. Leave incomplete labour answers unknown. Count each [field and crop harvest](https://microdata.worldbank.org/catalog/6161/data-dictionary/F42?file_name=sect9_ph_w5) once, convert to comparable units and use [crop sales](https://microdata.worldbank.org/catalog/6161/data-dictionary/F50?file_name=sect11_ph_w5) to price retained crops as well. Weight the value of all crops, including what was eaten at home, by the survey's cross-sectional weights.

The panel excludes Tigray and has other coverage losses. [Commercial farms](https://ess.gov.et/wp-content/uploads/2014/09/2.2014_E.C-COMMERCIAL-FARM-REPORT_FINAL.pdf#page=6) have a separate frame. A household crop ratio would still omit livestock and farms outside that sample. The [World Bank public-use conditions](https://microdata.worldbank.org/terms-of-use) require registration and restrict redistribution. Only the questionnaires and catalogue were used here. No national output split can be inferred from them.
