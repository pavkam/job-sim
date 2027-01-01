# Which lenders get money back?

Checked 1 January 2027. The model assumes a bank loses 40% of a failed loan, with a range of 20–60%. The [European Banking Authority's 2025 report](https://www.eba.europa.eu/sites/default/files/2025-10/9734d851-6f6e-4c52-a519-9524ca6b724d/EBA%20Report%20on%20Insolvency%20Benchmarks.pdf#page=24) compares bank loans in formal enforcement. Across member states the average net recovery for firms fell from 40.6% in 2018 Q4 to 37.6% in 2023 Q3. The latter implies a loss of **62.4%**. The two samples differ and leave out many private agreements. Keep this as a test of a particular type of failure.

## Results by country of enforcement

EBA tables 10, 11, 14 and 15, simple loan averages in the 2023 Q3 exercise. Net recoveries in percent and years to recovery use different sets of loans. A dash means no published comparison here. The last column gives the [2019 secured hotel case](recovery_by_country.md) in cents per dollar and years, continuing as a business (G) or sold in parts (P).

| Country | Corporate % | Years | Small and medium % | Years | Hotel |
| --- | ---: | ---: | ---: | ---: | ---: |
| AUT | 58.1 | 2.6 | 62.0 | 2.0 | 79.9 / 1.1 G |
| BEL | 31.2 | 4.1 | 52.9 | 3.5 | 89.4 / 0.9 G |
| BGR | 11.2 | 4.7 | 27.4 | 5.7 | 37.7 / 3.3 P |
| CYP | — | — | 46.5 | 7.2 | 73.8 / 1.5 G |
| CZE | 16.7 | 13.4 | 34.6 | 1.9 | 67.5 / 2.1 G |
| DEU | 49.7 | 1.7 | 44.5 | 1.8 | 79.8 / 1.2 G |
| DNK | — | — | 51.0 | 3.5 | 88.5 / 1.0 G |
| EST | — | — | 76.2 | 2.6 | 36.1 / 3.0 P |
| ESP | 8.5 | 1.0 | 11.8 | 1.9 | 77.5 / 1.5 G |
| FIN | 41.5 | 1.8 | 66.3 | 2.6 | 88.0 / 0.9 G |
| FRA | 41.5 | 6.1 | 39.9 | 7.2 | 74.8 / 1.9 G |
| GRC | 15.8 | 2.6 | 9.9 | 1.8 | 32.0 / 3.5 P |
| HRV | 30.8 | 3.9 | 29.4 | 2.4 | 35.2 / 3.1 P |
| HUN | — | — | 25.4 | 4.1 | 44.2 / 2.0 P |
| IRL | — | — | 40.8 | 10.1 | 86.1 / 0.4 G |
| ITA | 11.8 | 3.3 | 11.4 | 4.0 | 65.6 / 1.8 G |
| LTU | 93.6 | 1.9 | 60.8 | 3.4 | 40.3 / 2.3 P |
| LUX | — | — | 60.4 | 24.8 | 43.9 / 2.0 P |
| LVA | — | — | 59.6 | 4.0 | 41.4 / 1.5 P |
| MLT | — | — | — | — | 39.2 / 3.0 P |
| NLD | 20.0 | 1.4 | 41.6 | 1.5 | 90.1 / 1.1 G |
| POL | 26.5 | 2.5 | 29.8 | 2.8 | 60.9 / 3.0 G |
| PRT | 7.9 | 4.2 | 14.1 | 3.9 | 64.8 / 3.0 G |
| ROU | 36.7 | 1.2 | 23.6 | 4.3 | 34.4 / 3.3 P |
| SWE | — | — | 51.4 | 1.3 | 78.1 / 2.0 G |
| SVN | 29.7 | — | 26.9 | 2.4 | 90.0 / 0.8 G |
| SVK | 28.2 | — | 27.8 | 3.2 | 46.1 / 4.0 G |

Corporate results cover 18 countries for money and 16 for time. Small and medium results cover 26 each. In Luxembourg the latter time rests on six loans. The Irish sample includes old loans from before 2008. The EBA omits cells with fewer than five observations from the tables but includes them in the EU figures. The visible country rows alone therefore cannot reproduce the EU numbers.

**Weights change the answer.** Spain has 4,155 corporate and 38,204 smaller-firm loan observations for recovery, against 1,691 and 14,584 for time. Weighting by the amount at default gives net recoveries of 17.2% and 16.7%. That reverses the order of the two unweighted averages. The EBA's EU average gross recovery for firms fell only from 42.5% to 42.2%, while time grew from 3.0 to 4.2 years.

## Using the comparison

Only 55 of the 157 [historical scenarios](recovery_by_country.md) have a loss within the model's range. A creditor with a mortgage on a hotel has a different claim from a supplier or an employee. The report cannot identify two outcomes for the same borrower or the amount a new owner would write down. Keep secured and unsecured claims, costs, delays and [creditor residence](creditors_abroad.md) distinct. A net present recovery already allows for discounting. Neither series supplies a household mortgage loss rate.

Calculated from the [EBA report](https://www.eba.europa.eu/sites/default/files/2025-10/9734d851-6f6e-4c52-a519-9524ca6b724d/EBA%20Report%20on%20Insolvency%20Benchmarks.pdf#page=31) under the [EBA reuse notice](https://www.eba.europa.eu/find-out-about-us/legal-notice). The comparisons with the model and World Bank are ours.
