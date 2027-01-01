# What changes when eating out gets dearer?

Checked on 1 January 2027. These are comparisons for [prices by industry](../model/price-by-kind.md). No model coefficient is chosen from them.

## Prices and volumes in the same years

The US [Bureau of Economic Analysis, August 2012 national accounts](https://apps.bea.gov/scb/pdf/2012/08%20August/NIPA%20Tables/0812_income_outlays.pdf) gives annual quantity indexes in table 2.4.3 and the matching price indexes in table 2.4.4. Use lines 27 (food and non-alcoholic drinks for use off the premises) and 83 (purchased meals and beverages). This excludes accommodation and meals furnished to employees. The price and quantity indexes both use 2005 as 100.

| United States | 2008 | 2009 | 2010 | Change in two years |
| --- | ---: | ---: | ---: | ---: |
| Groceries, price | 112.786 | 113.848 | 114.166 | +1.22% |
| Groceries, volume | 102.832 | 101.098 | 102.710 | −0.12% |
| Purchased meals, price | 111.707 | 115.595 | 117.102 | +4.83% |
| Purchased meals, volume | 102.542 | 97.941 | 100.023 | −2.46% |

Eating out became relatively dearer and its volume fell further. **Both volumes fell in 2009 and both recovered in 2010.** Income, changing tastes and the choice of cheaper sellers could also change volumes. These four series cannot tell how much a change in one price moved purchases of the other.

The [USDA food expenditure series](https://catalog.data.gov/dataset/food-expenditure-series) includes purchases by governments, businesses and non-profits. An all-purchaser total cannot replace either household series. The USDA site did not allow an automated check of its current files. We used the paired BEA tables throughout the US comparison.

## Did other countries see the same prices?

Annual percentage changes, calculated from unrounded ratios of the published annual average indexes. For Europe take [Eurostat HICP](https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_aind/default/table), INX_A_AVG, CP01 for food and non-alcoholic drinks and CP111 for catering including canteens. National coverage and the definition of meals differ from the US accounts. Compare directions within a country.

| Country | Groceries 2009 | Meals 2009 | Groceries 2010 | Meals 2010 | Groceries 2008–10 | Meals 2008–10 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| United States | 0.94 | 3.48 | 0.28 | 1.30 | 1.22 | 4.83 |
| Germany | -1.35 | 2.07 | 1.48 | 1.24 | 0.11 | 3.33 |
| Spain | -1.05 | 2.15 | -0.42 | 1.27 | -1.46 | 3.44 |
| France | 0.07 | 1.29 | 0.78 | 0.44 | 0.85 | 1.73 |
| Portugal | -3.44 | 2.35 | -0.25 | 1.01 | -3.68 | 3.38 |
| United Kingdom | 5.51 | 2.82 | 3.41 | 3.21 | 9.10 | 6.12 |

The UK is an exception. Grocery prices rose faster than catering prices in both years.

## What a 1% price rise might do to quantity

These studies cover different buyers, goods and lengths of time. A minus sign means less bought. The price is what the buyer pays.

| Purchase | Response in percent | What the estimate covers |
| --- | ---: | --- |
| Cereals at home | −0.60 | [Andreyeva and colleagues, table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC2804646/), 24 estimates. The reported interval for the magnitude is 0.43–0.77. A cereal estimate cannot stand for the whole basket. |
| Meals away | −0.81 | Same review, 13 estimates, interval 0.56–1.07. The intervals overlap. |
| Bus travel | About −0.4 short run, −1 long run | [UK review, PDF p. 42](https://assets.publishing.service.gov.uk/media/5a80627b40f0b62305b8ad6b/finding-the-balance-sustainable-travel.pdf#page=42). Fares alone leave out journey time. |
| Clothing | −0.56 | [US apparel expenditure, 1984–2017, appendix](https://www.igef.cuhk.edu.hk/igef_media/working-paper/IGEF/igef%20working%20paper%20no.%2066%20english%20version.pdf#page=30). An aggregate time series also reflects changes in product mix. |
| Home care | About −0.4 | [Roquebert and Tenand](https://pubmed.ncbi.nlm.nih.gov/28660657/), subsidised older clients in one French department. |
| Electricity | −0.16 short run, −0.38 long run | [Review of electricity demand](https://arxiv.org/abs/2607.21285), working paper. The short-run estimate falls to −0.09 in the better identified subset and is statistically indistinguishable from zero. |

These are responses to a good's own price. [Competition between sellers](local_prices.md) and [responses to lost income](buys.md) are separate questions.
