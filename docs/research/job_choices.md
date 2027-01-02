# Two open cases, and what other choices would give

`node scripts/data/review_open_cases.mjs` reads the saved pages in `data/raw/g14`, and `--write` records the checks. `node scripts/data/compare_job_choices.mjs` reads `data/raw/g13` and only prints. Its rules are in `scripts/data/lib/job-choices.mjs`, with tests. No value was changed.

## Closed: the inflation target of the Dominican Republic
The target is 4%, and prices may rise one percentage point faster or slower. [Diario Libre](https://www.diariolibre.com/economia/macroeconomia/2026/12/30/el-bcrd-aumenta-su-tasa-de-interes-a-575--anual/3762457) gives it in its report on the decision of 30 December 2026. The [council of Central American central banks](https://www.secmca.org/tasa-de-politica-monetaria-de-republica-dominicana-79/) gave the same on 2 December. The policy rate is another number: the same decision raised it from 5.50% to 5.75%. Both texts pass on what the bank says, so they confirm the reading, not the bank.

## Closed: workers from abroad in Singapore
| Foreigners on a work pass, December 2025 | Over | Share |
| ---: | --- | ---: |
| 1,635,700 | them and the 2,456,400 residents in the labour force, middle of 2025 | 39.97% |
| 1,635,700 | all 4,117,000 people in work, end of 2025 | 39.73% |

The record uses the first. It mixes two dates, and its residents include those who look for a job, while the note of `noncitizen_worker_share` speaks of people at work. The second has one date and only people in work, from the ministry's [employment table](https://stats.mom.gov.sg/statistics/employment/). The residents in it, 2,481,300, are more than the whole resident labour force half a year before, as one comes from registers and the other from a survey of homes. The difference is a quarter of a percentage point.

## Japan: the years decide which takes longer
Months that a place stays empty, each year counted once:

| Years | All work | Health and care | Difference |
| --- | ---: | ---: | ---: |
| 2021 to 2025 | 2.05 | 2.21 | +0.16 |
| 2017 to 2025 | 1.97 | 1.86 | −0.12 |
| 2017 to 2020 | 1.88 | 1.42 | −0.46 |

The records take all work from 2017 and health and care from 2021. Set side by side they say that health and care takes 0.23 months longer. Over the same years that is 0.16, or the other way round.

**What supports each period.** All years come from the same survey, with five or more regular employees, the same day in June and the same table. For 2018 the table by business is a picture, so health and care is taken from the report of 2019. We found no reason for the later start, neither in the reports nor in our notes. **So the model should use the same years for both.** From 2017 is the better choice, as it uses all that is published: health and care would go from 2.21 to 1.86 months. This needs a decision.

## The full-time week without surveys where most gave no hours
In two of the 118 surveys behind the medians more than half of the employees gave no hours: Iraq 2021 (62%) and the Comoros 2021 (61%). Tunisia 2021 has 44%. None of the countries behind the correction comes near, so the correction stays 0.9367.

| Income | Lent to | Now | Without the two | With their older survey |
| --- | ---: | ---: | ---: | ---: |
| Upper middle | 8 | 1.0178 (39) | 1.0165 (38) | 1.0178 (39) |
| Lower middle | 8 | 1.0180 (38) | 1.0156 (37) | 1.0180 (38) |
| High | 9 | 1.0140 (22) | 1.0140 (22) | 1.0140 (22) |
| Low | 1 | 1.1002 (19) | 1.1002 (19) | 1.1002 (19) |

In brackets is the number of countries. The rule that asks for at least four is never used. Sixteen of the 26 weeks would move, by a quarter of a percent at most. Without Tunisia too, the lower middle would be 1.0143 from 36 countries.

**The countries' own numbers matter more.** Iraq's full-time week is 1.376 in the records. Its survey of 2012, where everybody gave hours, would give 1.103. The Comoros would go from 1.130 to 1.053 with 2014. Those surveys are old, but 1.376 rests on four in ten employees.
