# Workers from abroad who lose their job

A worker may be allowed to look for a job, qualify for benefits or leave the country. Each has its own evidence. The 2 January 2027 update uses `scripts/data/moving_home.mjs` and `node scripts/data/work_rules.mjs --verify`.

## What we have

| Fact | For | How |
| --- | --- | --- |
| `job_tied_stay_share` measures dependence on work among noncitizen workers | 36 countries | Valid work permits over workers without citizenship in Europe. An upper bound of all in Singapore and four Gulf countries. Adults among temporary workers and their families in the US. No share for Bahrain. |
| `must_leave_months` gives a conditional period for a covered worker | 37 countries | Includes 25 estimates under EU law. The start and purpose differ across permits. |
| `noncitizen_mean_age` | 111 countries by citizenship, elsewhere all workers | ILO surveys |
| `moving_cost`: what a move costs once, in months of pay | one number, 8, from 5 to 24 | two studies |

A missing row means we lack evidence for a number. Permission to stay and an actual departure are separate. See [the Dutch check of permits, benefits and observed moves](migrant_departures.md).

## The laws

| Country | Time without a job | Where it stands |
| --- | --- | --- |
| Qatar | 14 days, 30 until June 2026 | an official of the ministry in Gulf Times, 16 June 2026; KPMG says the same |
| Singapore | 14 days for a work permit, up to 30 for an S Pass, up to 90 for an Employment Pass; 25 days on average | Ministry of Manpower |
| Bahrain | 30 days without work for [eligible transfers](source_replacements.md#bahrain) | Decision 79/2009, articles 7–8 and Law 19/2006, article 25 |
| Oman | 60 days, by then the employer has to have sent the worker home | Labour Law, Article 14 |
| Saudi Arabia | 60 days | the ministry's platform Qiwa, as quoted by two newspapers |
| United States | Shorter of 60 days or remaining validity, once per authorised period, subject to discretion | [8 CFR 214.1(l)(2), January 2025 edition](us_source_checks.md) |
| Kuwait | set by the ministry, at most 6 months; we know only this limit | Decree-Law 114/2024, Article 15, in Arab Times |
| South Korea | 3 months from the application for another workplace, which is due within one month | Act on the Employment of Foreign Workers, Article 25(3) |
| Ireland, Norway | up to 6 months | the ministry; the immigration office |
| Australia | 180 days in a row, 365 in all | F2024L00776 |
| United Kingdom | 60 days, read for the case that the employer loses its licence, not for a layoff | gov.uk |
| EU without Denmark and Ireland | Three months in total during validity, six after more than two years holding the permit. Notice and national conditions apply. | [Directive 2024/1233, article 11(4) and implementation notice](collective_sources.md) |

An older Qatari law speaks of 90 days. Whoever reads only that is wrong by a factor of six.

## What waits at home

`origin_pay` and `origin_job_chance`: average pay and the share who have work among those who want it, in the countries of birth, weighted by how many come from each. For 227 places, all estimated. Script: `scripts/data/migrants_home.mjs`.

Counted by what it buys, a worker in Qatar would have about a third of the average pay there, in Singapore and the USA a little more than a quarter, in Germany half. In Turkey, Lebanon, Jordan and Uganda most people from abroad fled a war. For them pay does not decide.

## What a move costs

- Bayer and Juessen (2012): two thirds of a year of household income, for a move between US states. Their working paper of 2007 had 0.4 of a year. The older method gives two years, and they show why that is too much.
- Kennan and Walker (NBER 9585): young men in the USA who move back home pay $18,065 on average, 5 to 8 months of their pay. That is the only measurement of a move back that we could open.
- So 8 months, from 5 to 24. For a return to another country nobody has measured it. The way is longer, but people know the place, and in the Gulf the employer pays the ticket.

## What we keep apart as a test

[Bijwaard, Schluter and Wahba, table 4](https://docs.iza.org/dp5722.pdf#page=17) find a higher rate of departure during unemployment in Dutch records for 1999–2007. The [comparisons by origin and earnings](migrant_departures.md) give the size and limits of this check.

[Statistics Netherlands, tables 3.3.1–3.3.4](https://www.cbs.nl/nl-nl/longread/statistische-trends/2025/komen-en-gaan-van-arbeidsmigranten-in-de-periode-2005-2021?onepage=true) counts departures whatever the reason. Of workers who arrived in 2013–16, 66.6% from the EU or EFTA and 62.0% of skilled migrants from elsewhere left within five years. Across arrivals in 2005–16, 80.5% of the lowest-paid fifth from the EU or EFTA left within five years. Those cohorts include workers who kept a job. Leaving the Netherlands may also mean moving to a third country.

## What the numbers can't say

- In nine EU countries there are more permits than the survey finds workers. There the share is set to 1, which is a little too high: some workers are from the EU.
- The EU countries may allow longer than the directive asks. We did not read 25 national laws.
- The Emirates are missing: their site for laws blocks programs, and the newspapers differ, from 30 to 180 days.
- Families are not counted. When a worker has to leave, husband, wife and children often leave as well.
- For Australia, South Korea and the United Kingdom we have the time but not how many it holds for.
- Canada, Japan, Malaysia, Switzerland, Denmark and New Zealand have such rules too. We have not read them, or their pages did not open.
