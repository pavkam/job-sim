# Contracts, hours, mining, empty places and years in the job, read a second time

`node scripts/data/review_jobs_again.mjs` reads the saved originals in `data/raw/g13` and compares. It asks nothing of the network. `--write` records the checks, `--verify` compares them with what stands, `--detail` prints the sums. They are in `scripts/data/lib/jobs-again.mjs`, written without the code that made the numbers. Where a PDF is read, its text from `pdftotext -layout` lies beside it.

| Records | Compared | Signed |
| --- | ---: | ---: |
| Jobs with an end date by kind of work, the ones that moved | 291 | 291 |
| Full-time week, lent | 26 | 26 |
| Mining, and power with water, in the Democratic Republic of the Congo and Luxembourg | 4 | 4 |
| What Luxembourg's groups of workers add and invest, the ones that moved | 12 | 12 |
| Empty places in Japan | 3 | 3 |
| Years in the job, United States and Taiwan | 2 | 2 |

Nearly all of them are estimates. That they agree says that the sum follows its rule, not that the country looks like that.

## Jobs with an end date
All 1,120 shares come out to the fourth decimal, the 291 that moved and the 829 that didn't. We signed the 291.

## The full-time week
The 118 countries behind the medians come out first, then the 26. The correction is 0.9367, the middle of 36 countries.
- **Who counts as a peer.** The ILO also has 17 small places that we don't simulate. They are left out, as the rule looks only at countries with a record. With them the middle would be 1.010 instead of 1.014 for rich countries, and 1.020 instead of 1.018 for the two middle levels of income.
- **Unknown hours.** In three surveys behind the medians many employees gave no hours: 62% in Iraq, 61% in the Comoros and 44% in Tunisia. The rule doesn't look at that.

## Mining and power
| | Line, of GDP | Mining | Power and water |
| --- | ---: | ---: | ---: |
| Democratic Republic of the Congo, 2024 | 26.342% | 25.717% | 0.625% |
| Luxembourg, 2025 | 0.867% | 0.035% | 0.831% |

Each pair adds up to its published line but for the rounding of the line, about one part in 100,000.

**Luxembourg's note named the wrong number, and now names the right one.** It said that the 0.069% of GDP which the ground earned in 2012 to 2014 was scaled down. The rule takes what the miners would usually add where that is more, and it is: 0.084%. The record is 42.1% of that. The values were right.

## Empty places in Japan
All 18 reports of 2017 to 2025 were read, a half-year and a year for each. Both count workplaces with five or more regular employees. The means are 1.97 months for all work and 2.21 in health and care.
- **Health and care begin in 2021, all work in 2017.** The reports give health and care for the earlier years too. From 2017 on the mean would be 1.86 months, not 2.21. Nothing says why the years differ.
- **2018 was changed later.** The report of 2018 has 1,357.5 thousand open places, the next one 1,338.7. We keep the first, as the starts are from the same year's report. The table by business of 2018 is a picture, so health and care of that year come from the next report.

## Years in the job
- **United States, 6.91 years.** 35,439 employees of 15 and older, January 2024, each with the weight made for this question. Nine with a weight but no answer are left out. Half have been there for four years or less. Two in a hundred stand at 31 years, the longest time in the file, so the true mean is a little higher.
- **Taiwan, 6.8 years.** The ILO's table of areas puts it in Asia and the Pacific with the World Bank's "High income". Australia, Japan, South Korea and New Zealand are the only ones there with a number. All four come out of the OECD's tables. Their middle is 6.796 from the records and 6.795 before rounding. For Japan the OECD counts everybody at work, not only employees.
