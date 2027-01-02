# Leaving work, short-time work, rents and leases: a second reading

Run `node scripts/data/review_rules.mjs`. `--detail` lists every record that stays open and why, `--write` keeps the checks and `--verify` compares them with what was kept. The tables lie in `data/raw/g8`, which isn't in Git. Without a file its records stay open.

## What was read
| Records | Read again from |
| --- | --- |
| Retiring or falling ill after a layoff | ILOSTAT, employment by five-year age, the survey and year that the record names |
| Pension age, pension as a share of pay | OECD Pensions at a Glance, tables DF_DPS and DF_PRR |
| Years in the job | OECD, tables DF_TENURE_AVE and DF_TENURE_DIS |
| Notice and severance where no layoff is allowed | World Bank, table of labour laws 2004–2020 |
| Work that anybody may begin | the five texts of Japan, Kenya, Mexico and England |
| Short-time work | MISSOC tables of 1 January 2026, a paper of the European Commission of 2010, and 21 laws or official pages |
| Rents | OECD table PH6.1, the European Central Bank, a survey of German tenants, section 558 of the German civil code, Eurostat ilc_hcmp05, US Census table A-4 |
| Leases of businesses | Statistics Canada table 33-10-0817, the laws of Argentina and Italy, pages of the French and Dutch states |
| Months that a place stays empty | Eurostat, Statistics Canada tables 14-10-0372 and 14-10-0054, NBER paper 16265, Skills for Care |

## Result
| Task | Records | Checked | Open |
| --- | --- | --- | --- |
| 2343 | 929 | 929 | 0 |
| 2344 | 230 | 207 | 23 |
| 2346 | 255 | 107 | 148 |
| 2357 | 132 | 132 | 0 |
| 2358 | 237 | 234 | 3 |

No value was changed. One record is in open doubt.

**Japan, what the company pays for an idle hour.** The record says 0.25. That holds for the first 30 days. After them the state gives back only half to small companies and a quarter to large ones, unless at least a tenth of the idle time goes into training. Both the leaflet and the rules of September 2026 say so. Over the 100 days that our record of months allows, a company that trains nobody would pay 0.3375.

## What a check means here
- **Early exit.** The American shares by age are printed with four digits, so a record can't be rebuilt to the last digit. Each was accepted only if it lies within what that rounding allows. This tests the weighting by age and the years to the pension age. The American shares themselves need the surveys of 2020, 2022 and 2026, which we don't have. Nobody has counted early exit in the other countries.
- **Filled records** of pension age, years in the job, notice, severance and offices: the sum was done again from the countries named. It says nothing on whether the guess is good.
- **Short-time work.** Where the law pays idle hours like unemployment, our own benefit rate was put in again. Where a text names no contributions and the company owes no pay, the nought follows from our method, not from the text.
- **Spain.** The record of contributions rests on a text of 2010. Article 153 bis of the social security law in force says the same outright.
- **Rents.** The OECD table gives no shares of leases, so "all leases follow this rule" is a guess everywhere but in Germany. For Finland and the United States the table also answers yes to regular rent increases, while the record lets the rent stand until the lease ends.
- **Open places.** They are places open over people who start, so a stock over a flow. Nobody timed them.

## What stays open
| Records | Why |
| --- | --- |
| 143 noughts for short-time work | They stand where no law was read. There is nothing to compare them with |
| 21 cohorts of displaced people | The surveys of January 2020, 2022 and 2026 are missing |
| 1, years in the job, United States | The file has fixed columns, and we have no list of them |
| 1, years in the job, Taiwan | The World Bank's list, by which the group was formed, doesn't name it |
| 3, places in Japan | Changed on another branch |
| Short-time work: contributions in Greece and India | The company pays half the wage itself. The texts are silent, and for Japan and Korea we do count contributions on such pay |
| Short-time work: contributions in Switzerland | Taken over from Liechtenstein |
| Short-time work: pay in Korea | Taken over from Japan. Two other Korean records are built on it |
| Short-time work: pay in Finland | The text quoted says that the benefit is lower than the full one, and we take the full one |

## Worth a look
- Italy: the law binds theatres for nine years, and arts and sport has six.
- Italy: the company's contributions for idle hours use a rate of 2010, which is half as high for small companies.
- India: the text is the bill of 2020, not the act. After 45 days pay stops only if the worker agreed to it.
