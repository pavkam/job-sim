# Which vacancies and hires can we compare?

Divide open jobs by hires per month. That gives months of hiring represented by the vacancies on hand. It approximates the average wait to fill a vacancy if flows are steady and the hires fill the kinds of vacancies counted. Neither condition holds everywhere. Checked on 1 January 2027 against [the existing calculation](empty_places.md).

## Two figures we can reproduce

**Canada.** The [vacancy survey](https://www150.statcan.gc.ca/n1/pub/75-514-g/75-514-g2024001-eng.htm) includes jobs open on the first of the month or becoming vacant during it, with work to do that month and recruitment outside the organisation. The [tenure survey](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1410005401) counts workers who still have their job. Divide [vacancies](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1410037201) in series v1212389466 by a third of v2085318, first converting thousands to people. The mean is **1.587 months** over 133 matching months from April 2015 through October 2026. April–September 2020 are absent. Counting those six as zeros would bias the answer down. Missing people who started and left again biases it up.

**Japan.** The Survey on Employment Trends covers establishments with at least five regular workers in the industries surveyed. [Entrants, p. 5](https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/gaikyou.pdf#page=5) include secondments from other companies and returns from secondment, excluding transfers within the same company. The [end-June 2025 count, pp. 16–17](https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-1/dl/gaikyou.pdf#page=16) and [full-year entries, pp. 7 and 12](https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/gaikyou.pdf#page=7) now cover the same year. This compares one seasonal snapshot to twelve months of hiring.

| Coverage | Open, thousands | Entrants, thousands | 2025 months | Mean through 2024 | Mean through 2025 |
| --- | ---: | ---: | ---: | ---: | ---: |
| All surveyed industries from 2017 | 1,359.5 | 7,526.8 | 2.167 | 1.948 | 1.972 |
| Health and welfare from 2021 | 246.9 | 1,215.2 | 2.438 | 2.148 | 2.206 |

Each year contributes once. The existing series ends in 2024. The last column is a check for the next update. Health and welfare share one observation. The report for the first half of 2026 cannot supply a full year's entrants.

## Where the count of people starting matters

- **South Korea.** The [monthly establishment survey](https://laborstat.moel.go.kr/hmp/svyRspnsGuidance/svySumry.do?leftMenuId=00100011002159&menuId=001000110021592161) covers non-farm employment. The [definitions, p. 9](https://sri.kostat.go.kr/boardDownload.es?bid=12030&list_no=428784&seq=1#page=9) require active recruitment on the last business day and work that can start within a month. Use hires (채용), excluding [other entries such as transfers and returns from leave](https://www.korea.kr/news/policyNewsView.do?newsId=156443669). The [published rates](https://laborstat.moel.go.kr/lsm/bbs/selectBbsDetail.do?bbsId=LSS110&bbsSn=39&leftMenuId=0010001100&menuId=0010001100126&selectMenuId=0010001100126&svyOdr=0&sysId=0010001&upperMenuId=0010001100) have different denominators. Vacancies include open posts in the base, while the entry rate uses employment averaged across dates. We have no verified monthly pair of like-for-like counts in the project yet.
- **Australia.** The [vacancy survey](https://www.abs.gov.au/methodologies/job-vacancies-australia-methodology/aug-2026) counts immediately available posts on the third Friday in February, May, August and November. The [2.4 million people who started their current job](https://www.abs.gov.au/statistics/labour/jobs/job-mobility/latest-release) in the year to February 2026 omit every spell that already ended. Averaging those survivors over twelve months would miss short jobs. A [study using ABS DataLab, p. 26](https://www.abs.gov.au/system/files/documents/a5de80bcc9446224bfdda46770ff5647/ABS%20and%20RBA%20Joint%20Conference%20-%20Just%20How%20Efficient%20is%20the%20Australian%20Labour%20Market.pdf#page=26) uses tenure under three months. Its underlying counts would need a public equivalent with the coverage of the vacancy survey.
- **United Kingdom.** The [headline vacancy series](https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/employmentandemployeetypes/methodologies/aguidetolabourmarketstatistics/pdf#page=10) averages three months of external recruitment and excludes agriculture, forestry and fishing. [Payroll inflows](https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/earningsandworkinghours/methodologies/userguidetoearningsandemploymentfrompayasyouearnrealtimeinformation/pdf#page=5) miss people paid in both months who changed employer. Job-to-job moves alone omit people arriving from outside work. The [Labour Force Survey variable EMPLEN](https://www.ons.gov.uk/file?uri=%2Femploymentandlabourmarket%2Fpeopleinwork%2Femploymentandemployeetypes%2Fmethodologies%2Flabourforcesurveyuserguidance%2Fvol3aj2026.pdf#page=141) includes a category below three months. A matched count needs employees in the covered industries, the same dates and an allowance for short spells that have ended. England's adult care sample cannot stand for the whole UK.

## Can income per person fill any other gaps?

Before comparing the answers, we required at least a 25% reduction in mean absolute error against the median, no worse error outside Eurostat and five independent, comparable destinations. The proposed estimate was the median of the five nearest countries by log GDP per person at purchasing power parity. We used the 33 stored national entries, before any 2025 update to Japan.

| Test | Five nearest | All available donors |
| --- | ---: | ---: |
| Hide each country in turn, months of absolute error | 0.596 | 0.570 |
| Hide Canada, Japan and the US together, train on 30 Eurostat countries | 0.790 | 0.529 |

The second test predicts 1.12 months for Canada, 1.11 for Japan and 1.83 for the US. The common median is 1.185. There are only three outside cases, including an old US estimate in working days. The proposed rule fails both comparisons and the sample requirement. Keep the gaps and show the range. No sector or country estimate follows from this test.
