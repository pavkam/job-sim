# What happens when a job ends, and how far pay can fall

Facts for four rules of the engine. Written on 30 December 2026. Scripts: `job_end.mjs`, `temporary_jobs.mjs` and `pay_floor.mjs` in `scripts/data/`.

| Fact | For | Which rule reads it |
| --- | --- | --- |
| `temporary_share_by_group`: of all workers of a kind of work, how many have a job with an end date (`temporary_share`: of all employees) | 145 countries, 140 by kind of work | Who goes first: these jobs end without notice and without severance pay |
| `notice_months`: after 1, 5 and 10 years in the job | 187 countries | When pay stops: the company pays through the notice, and only then benefits begin |
| `severance_months`: after 1, 5 and 10 years | 187 countries | What a layoff costs the company and what the worker takes along |
| `job_tenure_years`: time in the job so far, on average | 34 countries | Which of the three numbers above holds |
| `minimum_wage_to_middle_pay` | 124 countries, 14 of them 0 | The floor under pay in new contracts |
| `agreement_coverage`: employees whose pay is set by an agreement | 92 countries | Whose pay can change only when an agreement ends |

A missing row means "not known", never 0. A 0 for the minimum wage means that we read that there is none.

## Where they come from

**Notice and severance.** World Bank, Employing Workers, 191 economies. The series has ended: these are the rules of 2019. Every country answers for the same case, a cashier of 19 years in a food shop with 60 workers in the largest city. We had read the law ourselves in five countries. After five years, India, China, Saudi Arabia and Germany differ by about 1% or less, Brazil by 8%. Singapore's law asks for no severance; companies there usually pay about a month for each year. In Bolivia, Oman, Tonga and Venezuela a layoff because a company needs fewer people was not allowed, so they have no number.

**Jobs with an end date.** In Europe Eurostat has them by occupation. Elsewhere the ILO has them by branch, and we add what occupations change within a branch, as seen in 13 European countries with both tables. Tested on those countries, each worked out from the others, the groups are 5.5 points off, against 6.1 when everybody is treated alike. That is a small gain, so the split by kind of work is weak outside Europe, while the share of all employees is measured. Europe's own pattern must not be used elsewhere: building work outside Europe leans far more on such jobs, and teaching far less.

**Minimum wage.** OECD, over the pay of the middle full-time employee, for 33 countries. Elsewhere two ILO tables, which count part-time employees too, so the ratio comes out higher. Above 1 it means that more than half of all employees earn less than the law says. Eurostat names eight European countries without a legal minimum and the ILO six others, the latter as of 2015.

**Agreements.** OECD for its members, else ILO.

## What is missing

- **How long an agreement lasts.** The OECD publishes it in months by country, but its site refuses programs. We have not read it and we fill nothing.
- Time in the job by kind of work: the OECD has it by age only. Its 2025 number for the United Kingdom is 0, a gap that we skip.
- Notice and severance after 2019, except in the five countries above.
- South Africa's minimum wage: the ILO still lists it by kind of work.
- Jobs with an end date in China, Brazil and Ukraine, among others.
- What a survey calls temporary differs. For Japan the ILO has 32% and the OECD 14%, for Australia 28% and 5%. We use the OECD, which asks for a contract with an end date.

## What the numbers can't say

The law is not what happens. People without a contract get neither notice nor severance, whatever the table says; the engine takes them out by the share of informal work. Many companies pay more than the law asks.
