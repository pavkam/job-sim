# Counting carers by the work they do

Within [personal care occupations](../../model/kit/taxonomy/occupations.ts), [ISCO 531 and 532](https://webapps.ilo.org/ilostat-files/ISCO/newdocs-08-2021/ISCO-08/ISCO-08%20EN%20Vol%201.pdf#page=265) separate childcare workers and teaching aides from personal care workers in health services. The job a person does matters here. An estimate of [how much of social care is child day care](child_care.md) counts everyone working for certain providers, including their managers and cleaners. It misses teaching aides employed by schools.

## Two published splits

We added the two child occupations and three health occupations, then checked each subtotal and the sum of both against the separate published rows. Both sexes, all working hours, checked 1 January 2027.

| Country and date | Childcare workers | Teaching aides | Health care assistants | Home care | Other personal health care | All five | Share in 531 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Finland, end of 2024 | 42,798 | 18,564 | 98,342 | 37,466 | 15,135 | 212,305 | 28.9% |
| Norway, fourth quarter of 2025 | 92,810 | 12,938 | 94,246 | 14,321 | 69,871 | 284,186 | 37.2% |

- [Statistics Finland, employment, 115r](https://statfin.stat.fi/PxWeb/pxweb/en/StatFin/StatFin__tyokay/115r.px/) reports people aged 18–74 in the last week of December. In 2023 the same comparison was 63,206 of 202,862, or 31.2%. [Use and attribution](https://stat.fi/en/about-us/get-to-know-statistics-finland/legislation/terms-of-use).
- [Statistics Norway, 12542](https://www.ssb.no/en/statbank/table/12542) reports 105,563 of 284,418 in 2024, or 37.1%. Select all hours (P000-100), including part-time workers once. The publisher masks counts of one and two. The [2024 and 2025 totals](https://data.ssb.no/api/pxwebapi/v2/tables/12542/data?lang=en&outputformat=json-stat2&valueCodes%5BYrke%5D=53,531,5311,5312,532,5321,5322,5329&valueCodes%5BKjonn%5D=0&valueCodes%5BArbeidsTidRen%5D=P000-100&valueCodes%5BContentsCode%5D=Lonnstakere&valueCodes%5BTid%5D=2024,2025) add exactly. [Use and attribution](https://www.ssb.no/en/diverse/lisens).
- Both series are national occupational classifications. We computed the shares. Use each country's ratio inside its existing group 53 only as an estimate. A change in the survey year or total employed then leaves the parent intact. Keep the two annual results visible. [Cedefop's European comparison, figure 2](https://www.cedefop.europa.eu/en/data-insights/care-workers-skills-opportunities-and-challenges-2023-update) gives about one third for the childcare group. A European average cannot tell us a missing country's split.

Finland’s table was read again on 2 January 2027. The [Norwegian calculation](../../scripts/data/carers_norway.mjs) uses the five counts recorded on 1 January. On 2 January the table service redirected requests for its access rules and we made no fresh download. Statistics Norway permits reuse under [CC BY 4.0](https://www.ssb.no/en/diverse/lisens). We checked that the five counts add up, kept the earlier year as an alternative and rounded the child share within each country’s existing parent group. Health care gets the remainder. Neither split assigns a training rule to its parent.

## The US counts do not line up

[US Census Bureau, 2025 American Community Survey, one-year table B24114](https://www2.census.gov/programs-surveys/acs/summary_file/2025/table-based-SF/data/1YRData/acsdt1y2025-b24114.dat), national row 0100000US, counts 167,279,529 civilian workers aged 16 or over. Using [the survey labels](https://api.census.gov/data/2025/acs/acs1/groups/B24114.html) gives these two **candidate** groups.

| Survey lines | Count |
| --- | ---: |
| 165 teaching assistants and 313 childcare workers | 1,882,646 + 976,193 = 2,858,839 |
| 244 home health aides, 245 personal care aides, 246 nursing assistants, 247 orderlies and psychiatric aides | 636,926 + 1,809,857 + 1,454,391 + 75,797 = 3,976,971 |

That makes 6,835,810 people, **4.09%** of civilian employment. The existing US entry is **2.09%** of employment after grouping and rescaling a different survey (ILOSTAT EMP_TEMP_SEX_OC2_NB_A, BA:453, 2025). The ratio within these Census occupations would be 41.8% with teaching assistants and 19.7% if they were all removed. Neither is ready to use. The survey classification, age and civilian coverage differ. On 2 January 2027 we read the ILO's own row: 3,411,258 of 163,492,861 people aged 16 or over, which is 2.09% before any rescaling. So the rescaling is not the reason, and the lists of jobs must be. Child care comes to 20% to 53% of the group by [where the line is drawn](../../scripts/data/lib/care/us_census.ts). The census site refuses programs, so its margins of error and a table between the two lists are still missing. The (i) of the US carers says all this. The Census data and metadata imply no endorsement of our grouping.

The number employed in a job gives no information on how many of them had to train before they could start. [The qualification check](care_qualifications.md) treats that separately.
