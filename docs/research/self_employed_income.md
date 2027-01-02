# How much earnings vary when people work for themselves

In 2023 the self-employed in the US sample earned more on average but the middle person earned **$30,085 against $52,147** for employees. The difference in the middle persists when we restrict both groups to people with work all year averaging at least 35 hours a week ($50,040 and $63,677). These are tests of the model's results. Earnings also reflect hours, business capital, costs, reporting and which businesses survive. They cannot identify ability or how fast someone learns.

## Annual earnings

Recalculated 1 January 2027 from the [four US SIPP releases](need_lasts.md#the-same-people-a-year-apart). Ages 20–62 in December, all 12 months observed, positive December person weight. Use start and end months in up to seven jobs. Require at least one active month and the same type of work whenever working. Exclude people combining or switching types. Sum [TPEARN](https://www2.census.gov/programs-surveys/sipp/tech-documentation/data-dictionaries/2023/2023_SIPP_Data_Dictionary.pdf#page=2626) including zero and losses. Each percentile is the first nominal dollar amount reaching that fraction of the group's weight. Counts are unweighted.

| Year | Work | People | Mean | P10 | P25 | Median | P75 | P90 | Zero or loss (%) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2020 | Own | 1,988 | 68,381 | -4,970 | 0 | 20,106 | 64,021 | 168,532 | 28.47 |
| 2020 | Employee | 19,613 | 59,632 | 8,500 | 22,900 | 42,000 | 73,602 | 120,660 | 0.24 |
| 2021 | Own | 1,489 | 82,442 | 0 | 103 | 26,867 | 74,760 | 179,496 | 24.14 |
| 2021 | Employee | 14,146 | 64,590 | 10,881 | 25,762 | 45,883 | 79,029 | 128,008 | 0.12 |
| 2022 | Own | 1,519 | 85,306 | 0 | 2,004 | 32,088 | 77,213 | 177,202 | 22.54 |
| 2022 | Employee | 13,467 | 69,392 | 12,060 | 28,153 | 49,519 | 84,232 | 137,144 | 0.13 |
| 2023 | Own | 1,338 | 79,943 | 0 | 761 | 30,085 | 83,123 | 196,537 | 23.85 |
| 2023 | Employee | 12,737 | 73,264 | 12,831 | 29,508 | 52,147 | 87,817 | 142,206 | 0.12 |

In 2023, 7.45% of the self-employed reported a loss and 16.40% zero after weighting. Do not remove them before calculating the median.

## What happened to the same people?

Link sample unit, person and panel across consecutive releases, requiring the same group both years. Use the Census Bureau's two-year weights for [2020–21](https://www2.census.gov/programs-surveys/sipp/data/datasets/2022/lgtwgt2022yr2_csv.zip), [2021–22](https://www2.census.gov/programs-surveys/sipp/data/datasets/2023/lgtwgt2023yr2_csv.zip) and [2022–23](https://www2.census.gov/programs-surveys/sipp/data/datasets/2024/lgtwgt2024yr2_csv.zip). Compare people starting with positive earnings. A fall below three quarters of those earnings includes a year ending in loss. The figures exclude people who leave a group or the survey.

| Fall greater than 25% | Own | Employee |
| --- | ---: | ---: |
| 2020–21 | 45.4% | 16.1% |
| 2021–22 | 42.5% | 16.3% |
| 2022–23 | 46.0% | 16.4% |
| 2022–23, all year and at least 35 hours on average in both years | 43.6% | 11.3% |
| 2022–23, positive earnings both years | 36.0% | 16.3% |

For the last pair 590 and 6,385 stayed in their group, of whom 473 and 6,381 began with positive earnings. The gap of 29.6 percentage points has an approximate 95% interval of **24.5 to 34.7 points**. Recalculate the gap for [each replicate](https://www2.census.gov/programs-surveys/sipp/data/datasets/2024/lgtrw2024yr2_csv.zip). The [variance](https://www2.census.gov/programs-surveys/sipp/tech-documentation/source-accuracy-statements/2024/SIPP-2024-SA.pdf#page=32) is four times the average squared difference from the full estimate. All 6,975 weights matched the separate two-year file within 0.01. Keeping only stable sex and an age change of 0–2 years gave 46.2% and 16.2%. Following the [three-year group](https://www2.census.gov/programs-surveys/sipp/data/datasets/2024/lgtwgt2024yr3_csv.zip) from 2021, just 28.4% of self-employed workers who lost over a quarter of earnings in 2022 regained their original nominal earnings in 2023.

## Worked out again on 2 January 2027

[This calculation](../../scripts/data/lib/pay/own_earnings.ts) read the four yearly files that the project had fetched and gives every number of the table above, the two medians of people in work all year, and the same counts of people who stayed (590 and 6,385, of whom 473 and 6,381 began with positive earnings). Only [sums](../../scripts/data/lib/pay/own_earnings.json) are kept. Two things the table didn't say: a job in "another arrangement" counts with employees, and blank earnings are months without work.

**The falls with their weights and error are not confirmed again.** The weights for two years, the 240 replicates and the three-year group stand in files that aren't in the project's archive: lgtwgt2022yr2_csv.zip, lgtwgt2023yr2_csv.zip, lgtwgt2024yr2_csv.zip, lgtrw2024yr2_csv.zip and lgtwgt2024yr3_csv.zip. The Census site refuses programs. By heads, without any weight, falls of more than a quarter are close to the above:

| | Own | Employee | Own, all year and 35 hours | Employee, the same |
| --- | ---: | ---: | ---: | ---: |
| 2020–21 | 43.4% | 15.7% | 39.4% | 10.2% |
| 2021–22 | 43.0% | 16.5% | 40.4% | 12.1% |
| 2022–23 | 46.3% | 16.0% | 45.9% | 11.3% |

[The rule for starting on one's own](../model/own-business.md#against-what-people-earn) is held against these numbers. It misses both.

## How other sources compare

- [Insee, France 2022](https://www.insee.fr/fr/statistiques/7457170) classifies by main income and includes all work, without adjusting for hours. Annual P10, P25, median, P75, P90 in euros were 820, 4,450, 16,610, 39,250 and 76,980 for the self-employed against 3,360, 11,170, 21,150, 30,830 and 45,180 for private employees. Means were 33,180 and 24,700. Agriculture is excluded. In a [matched study of entrants in 2011–12](https://www.insee.fr/fr/statistiques/fichier/4470792/ERI20-D2.pdf#page=16), micro-enterprise owners remained about €4,000 behind their employee comparison for three years. Other sole proprietors had a significant gain only in year one.
- [UK tax records](https://ifs.org.uk/publications/trends-pension-saving-among-long-term-self-employed), figure 2.3 and appendix 4, also show larger annual swings for long-term self-employment. The sample requires five years and excludes very low starting incomes. [Belgium, page 5](https://socialsecurity.belgium.be/sites/default/files/content/docs/en/publications/silc/monitoring-report-self-employed-2026.pdf#page=5) reports 2024 poverty rates of 9.1–14.2% for the self-employed depending on definition. Household poverty cannot stand in for individual earnings.
- [CBS, Netherlands 2025](https://www.cbs.nl/nl-nl/faq/zzp/hoeveel-verdienen-zzp-ers-en-hoeveel-vermogen-hebben-ze) gives means and medians of €54,000 and €44,400 without employees, €81,600 and €66,900 with employees. [Australia 2023–24](https://www.abs.gov.au/statistics/labour/earnings-and-working-conditions/personal-income-australia/latest-release) gives A$12,305 and A$65,256 as medians for unincorporated business and employee income. The [recipient groups](https://www.abs.gov.au/methodologies/personal-income-australia-methodology/2023-24) overlap.
- **Startup money as a test only.** [Insee's 2018 survey](https://www.insee.fr/fr/statistiques/4770853) excludes people under the micro-entrepreneur rules, which is a legal status and not a size. At least €16,000 went into 59% of accommodation and food businesses, 56% of industrial firms and 36% overall. The US employer figure is also high for accommodation and food. [France 2022](https://www.insee.fr/fr/statistiques/8231755) includes micro-enterprises and 37.5% reported no initial funds. Do not transfer a threshold or a US median between these populations.
