# Can countries with similar incomes and debts fill missing figures?

Only the **total value of household assets** passed the test set before calculation on 1 January 2027. Neither the asset mix nor the speed at which loans change rate passed. The test uses the same country records available to the model. The results describe gaps and possible estimates. Eleven totals were filled from it on 2 January 2027, see the end. Nothing else was.

## The comparison

Hide each country in turn and predict it from the rest. The benchmark is the median of all other countries. The first alternative takes the median for the same region and income level, widening [the group](../../scripts/data/lib/fill.mjs) until it has at least four members. The second takes the median of the five nearest countries by straight-line distance using two coordinates.

- The logarithm of GDP at purchasing power parity divided by population, from the [World Bank indicators](https://data.worldbank.org/indicator/NY.GDP.MKTP.PP.CD).
- The logarithm of loans relative to GDP. For households use the sum of consumer and mortgage debt, which preserves the [IMF household total](https://api.imf.org/external/sdmx/2.1/data/IMF.FAD,GDD/) where the split is estimated. For companies use bank loans to companies.

Divide each coordinate by its standard deviation among the remaining donors. Both inputs must be positive. Repeat the test predicting countries outside the euro area using only members. To pass, a method has to lower mean error by at least 25% in the first test and do at least as well as the benchmark in the second.

For wealth use only measured totals and countries with all six [asset shares](wealth.md) measured. Scale the six component medians to sum to one. Taiwan has no purchasing-power GDP observation here. The loan test keeps the original comparison set in [the earlier study](loans_by_years.md), excluding Brazil under the source terms and the eight new estimates built from mortgage histories. Some reference rates are estimates from reported contracts. The [balance sheet](https://data.ecb.europa.eu/data/datasets/BSI) and [interest rate](https://data.ecb.europa.eu/data/datasets/MIR) sources describe different aspects of the loan.

## Mean errors

Each cell gives the benchmark, the region and income method, then the five nearest. Counts in parentheses are hidden countries. For total wealth, the error is the absolute natural logarithm of prediction divided by observation. For the mix it is half the sum of the six absolute differences in percentage points, the share allocated to the wrong assets. The other errors are percentage points.

| Quantity | One country at a time | Outside the euro area |
| --- | --- | --- |
| Household loans following the policy rate | (22) 33.19 / 33.00 / 34.91 | (4) 34.60 / 34.60 / 46.45 |
| Company loans following the policy rate | (17) 14.74 / 15.36 / 21.48 | (8) 13.38 / 13.38 / 22.88 |
| Other household loans repriced within a year | (14) 17.73 / 17.26 / 15.94 | (2) 51.65 / 51.65 / 54.85 |
| Total household assets relative to GDP | (35) 0.412 / 0.373 / 0.285 | (15) 0.429 / 0.429 / 0.270 |
| Six asset shares | (32) 15.95 / 16.25 / 15.80 | (12) 22.75 / 22.75 / 21.63 |

Only two eligible countries report the remaining company repricing measure, too few for five neighbours. Do not equate how soon a loan resets with the size of the payment change.

## Where an estimate is defensible

The five nearest reduce the mean error in total wealth by 30.8% and 37.0%. They beat the benchmark for 24 of 35 countries and 11 of the 15 outside the euro. Dropping any one error from the first average still gives an improvement between 28% and 36%. In nine tenths of cases the observed amount lies within a factor of about 1.74 of the estimate in the first test and 1.82 in the second. These are sample errors. Some misses are larger, particularly Romania when every donor uses the euro.

Among 129 missing totals with positive predictors, 33 lie inside both donor ranges (about $25,902 to $163,354 per person at purchasing power parity and 10.75% to 112.15% debt to GDP). For 22 of those, the debt itself was filled from country medians. That leaves **ALB ARE CHN CRI HKG KAZ MKD MUS MYS SAU THA** with a separately sourced debt total. Check each observation's scope, year and reuse terms before entering any estimate. Show the five sources and a range at least as wide as dividing and multiplying by 1.82. Keep current published totals and known components. A household asset total alone cannot say how much a family loses when share prices fall.

[The calculation](../../scripts/data/lib/wealth/nearest.ts) was written again on 2 January 2027 and a test holds both trials as they stand here. The estimates are in the model with [their five countries](../../scripts/data/lib/wealth/nearest.json), in years of GDP:

| Place | Estimate | From | To | The five |
| --- | ---: | ---: | ---: | --- |
| ALB | 2.92 | 0.936 | 5.31 | MEX LVA HUN ROU BGR |
| ARE | 3.3 | 1.81 | 6.01 | AUT SVN CZE ITA LTU |
| CHN | 3.79 | 2.08 | 6.9 | CYP GRC PRT SVK JPN |
| CRI | 2.63 | 1.45 | 4.79 | BGR GRC LVA MEX HRV |
| HKG | 5.59 | 3.07 | 10.2 | DNK NLD SWE USA AUS |
| KAZ | 1.9 | 1.04 | 3.55 | LVA HUN BGR POL LTU |
| MKD | 2.63 | 1.45 | 4.79 | MEX BGR GRC LVA HRV |
| MUS | 2.6 | 1.43 | 4.73 | BGR GRC HRV SVK LVA |
| MYS | 3.79 | 2.08 | 6.9 | CYP PRT JPN SVK GRC |
| SAU | 5.02 | 2.76 | 9.14 | AUT ITA MLT DEU CZE |
| THA | 3.79 | 2.08 | 6.9 | CYP PRT GRC SVK JPN |

The range is the factor of 1.82 both ways, made wider where one of the five lies beyond it, as Romania does for Albania. All debts come from the IMF's one series (2022 for Mauritius, 2023 for Thailand, 2024 for the others), and only its split into home loans and other loans is ours. That split doesn't matter here, since both parts are added. None of the eleven has any asset share, so the rules that need to know what people own stay off there. Mainland China, Hong Kong and the Gulf states are unlike the mostly European countries they are filled from, in ways that income and debt don't show.
