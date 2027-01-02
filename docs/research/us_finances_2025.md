# Which US family figures can move to 2025 together?

The [Federal Reserve's 9 October 2026 release](https://www.federalreserve.gov/newsevents/pressreleases/other20261009a.htm) contains the fields needed for both [ownership by income](wealth.md) and [family finances by occupation](cohorts.md). On 1 January 2027 fresh downloads of the [2022](https://www.federalreserve.gov/econres/files/scfp2022excel.zip) and [2025](https://www.federalreserve.gov/econres/files/scfp2025excel.zip) public extracts matched the files used for households short of money byte for byte. On 2 January 2027 both tables of the model moved to 2025 together, by [one script](../../scripts/data/us_finances.mjs) with [one calculation](../../scripts/data/lib/scf/survey.ts). A test keeps the [figures of both years](../../scripts/data/lib/scf/us.json) as they are written here.

The two files have the same 362 headings. The earlier one has 4,595 public family records and the later one 4,360. Each family (YY1) has five versions for missing answers. All five are present in both years. Use WGT throughout, keeping the five versions together for uncertainty. Total weights sum to 131.31 million and 134.96 million families. The [survey guide and standard error instructions](https://www.federalreserve.gov/econres/scfindex.htm) explain why treating the five versions as independent would overstate precision.

## All families, by usual income

We reproduced all ten 2022 values at the stored precision. [The existing method](../../scripts/data/wealth.mjs) sorts by NORMINC, takes each row's weight midpoint and averages HEQUITY, which includes indirect holdings. With the same method the ownership rate in the population falls from 57.99% to 56.18%.

| Survey year | Lowest tenth | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | Highest tenth |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2022 | 10.2% | 23.2% | 33.9% | 48.9% | 54.3% | 65.9% | 73.9% | 83.8% | 90.8% | 94.9% |
| 2025 | 9.0% | 21.8% | 28.2% | 44.9% | 52.4% | 64.6% | 77.8% | 80.8% | 85.7% | 96.7% |

In 2025 the lower half, next four tenths and highest tenth give 31.26%, 77.21% and 96.71%. These round to the [published groups](https://www.federalreserve.gov/publications/october-2026-changes-in-us-family-finances-from-2022-to-2025.htm). The published analysis uses the internal file. These groups are a check on the totals and cannot verify each tenth.

Reversing the file order within tied incomes changes one 2025 tenth by 1.08 percentage points and one 2022 tenth by 1.19. Allocating each tie's ownership share proportionately across a cutoff gives 27.69% for the third tenth in 2025, against 28.22% above. Forming tenths in each imputation and averaging gives 27.83%. The model now uses the proportionate shares, which don't depend on the order of the file:

| Survey year | Lowest tenth | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | Highest tenth |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2022 | 10.4% | 22.6% | 33.9% | 49.4% | 54.6% | 65.7% | 73.7% | 83.7% | 90.9% | 94.9% |
| 2025, in the model | 9.0% | 22.4% | 27.7% | 45.3% | 52.2% | 64.3% | 77.6% | 80.7% | 85.9% | 96.7% |

The ranges beside the facts come from drawing whole families anew 200 times, each with its five versions. They are rough. The survey's own replicate weights stand in another file and also count how the families were chosen.

## Employee families

[The occupation calculation](../../scripts/data/cohorts_scf.mjs) keeps reference people aged 25–64 working for an employer (OCCAT1 = 1). The three OCCAT2 classes supply 27 model groups. Their 81 entries match the 2022 calculations to the stored precision. The median months of wages is the weighted median of 12 × LIQ / WAGEINC among those with positive wage income. Share ownership and the home loan indicator (HNH_MORT) use all employee families in the class.

| Class | Months, 2022 → 2025 | Shares, 2022 → 2025 | Home loan, 2022 → 2025 |
| --- | ---: | ---: | ---: |
| Managerial or professional | 1.731 → 1.495 | 81.5% → 75.1% | 61.6% → 57.3% |
| Technical, sales or services | 0.895 → 0.771 | 59.8% → 59.9% | 43.4% → 43.6% |
| Other employees | 0.617 → 0.638 | 52.3% → 55.7% | 45.0% → 47.1% |

These are family finances, grouped by the reference person's occupation. The survey does not show all 27 model occupations separately or require that the reference person has lost a job. Leave the separate displacement survey and the 2009 panel on their own dates.

## The existing 2025 control

[Households short of money](../../scripts/data/short_of_money.mjs) uses all families, a broader liquid asset sum and one month of total income. All six values reproduce. The 43.75% of families below the threshold hold 28.43% of home debt, 41.54% of other debt and 9.88% of the asset basket. They receive 23.64% of income and account for 31.77% of spending including rent and mortgage payments. The [new spending question](https://www.federalreserve.gov/econres/files/2025_scf_changes.pdf) excludes those payments. Using that field alone gives 29.12%. The matching 2022 column contains zeros. It cannot serve as a baseline for spending growth.
