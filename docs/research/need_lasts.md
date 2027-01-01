# Do people with little else to live on keep a business longer?

There is no clear evidence of that in the comparisons below. The reason someone started a business and the resources they have today are different questions. Neither comparison measures the value a founder places on a month outside the business.

## The same people a year apart

We checked the [2021](https://www.census.gov/programs-surveys/sipp/data/datasets/2021-data/2021.html), [2022](https://www.census.gov/programs-surveys/sipp/data/datasets/2022-data/2022.html), [2023](https://www.census.gov/programs-surveys/sipp/data/datasets/2023-data/2023.html) and [2024](https://www.census.gov/programs-surveys/sipp/data/datasets/2024-data/2024.html) public files of the US Survey of Income and Program Participation. Each covers the previous calendar year. Link December to the following December by sample unit and person. An independent count from the monthly files reproduced all four group sizes and rates below.

Take people aged 20–62 whose only work in December was their own business. Require at least 15 hours a week on average during months worked in those businesses. For those months subtract earnings at other jobs from total earnings including profits or losses. Compare the monthly average with the [household poverty threshold](https://api.census.gov/data/2024/sipp/variables/RHPOV.json) in December. A household with no other earner and [assets at financial institutions](https://api.census.gov/data/2024/sipp/variables/THVAL_BANK.json) below three months of that threshold counts as having little else. This can include established owners, people receiving transfers and people who chose to start.

| December circumstances | Matched observations | No longer self-employed next December |
| --- | ---: | ---: |
| Little else, earnings below threshold | 182 | 21.4% |
| Others, earnings below threshold | 632 | 15.2% |
| Little else, earnings at or above threshold | 143 | 10.3% |
| Others, earnings at or above threshold | 947 | 9.5% |

Across both earnings groups, 7.8% of those with little else moved to another job, 3.8% were looking for work and 4.8% did neither. The corresponding figures for others were 6.4%, 0.9% and 4.5%. A person running a different business still counts as self-employed.

Of 3,395 eligible person-years, 1,904 could be followed. About 44% were lost. The rates use December weights from the first year of each pair. The [Census Bureau distinguishes these from longitudinal weights](https://www2.census.gov/programs-surveys/sipp/tech-documentation/source-accuracy-statements/2024/SIPP-2024-SA.pdf#page=11). People can contribute more than one pair. Treat these as descriptive results for respondents we could follow.

Reweighting the four rows in order with the [two-year files](self_employed_income.md#what-happened-to-the-same-people) gives 23.3%, 15.8%, 10.0% and 9.7%. One person-year in the last group lacks this weight, leaving 1,903. Both calculations show a larger raw gap for those earning less than the threshold.

The odds ratio for leaving was 1.37, with an approximate 95% interval of 0.91–2.06, allowing for earnings bands, age, schooling, sex, hours and year, with errors grouped by sample unit. A stricter definition excluding support and requiring low other income gave 1.11 (0.70–1.78). Neither comparison settles the direction. Earnings bands still allow differences within each band.

## Why someone started

[Block and Sandner](https://www.diw.de/documents/publikationen/73/98689/diw_sp0191.pdf) classified German founders by how their previous job ended. The raw average duration was 3.4 years after dismissal and 4.3 years after leaving voluntarily. The difference lost statistical significance after accounting for education, especially training in the profession. Controls for household income and industry did not recover it. The comparison does not fix earnings from the business.

A [German study of subsidised starts](https://docs.iza.org/dp8817.pdf#page=17) found 80.7% of grant recipients and 72.6% of regular founders still self-employed after 19 months. The [follow-up sample](https://docs.iza.org/dp12690.pdf#page=15) went from 79.7% against 71.7% in the first wave to 71.1% against 77.9% at 40 months. A grant, time since entry and a return from part-time work can all affect this comparison. The first wave alone would give a misleading answer.

## What this means for the model

The [optional rule](../model/own-business.md) values time outside the business equally by default (`inNeed = 1`). The alternative of staying for any return would set it to zero. The evidence supports allowing exits even when there is little else to live on. Equality remains an assumption.

The earlier survey calculation divided the excess exit rate for people with little else and low earnings by the excess for others with low earnings. Both used the same reference rate for others above the threshold. Point estimates varied from 1.25 to 2.17 over five definitions. In 2,000 resamples of sample units, the lowest 2.5th percentile was 0.22, rounded to 0.2 in the draft. The 0.23 in the worked experiments is the setting actually tried. This ratio of exit rates cannot identify the value of time, and taking the lowest endpoint across definitions does not give a confidence limit for that value. Keep 0.23 as a sensitivity check. No parameter was fitted here.
