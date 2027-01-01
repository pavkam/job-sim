# Evidence under the scenario builder

Some laws of the builder (`src/scenario/draw.ts`) were only our judgement until now: how fast AI gets better, the part of the time saved that costs jobs, and the new work that follows.
- **Effects:** `ai_ability_growth`, `jobs_per_time_saved`, `new_work_per_job_lost`, `new_work_years_later` and `new_work_pay` in [`model/effects/labourBuilder.ts`](../../model/effects/labourBuilder.ts).
- **Script:** `scripts/data/labour_builder.mjs`.

## How fast AI gets better

The builder's unit is **ability**. What AI reaches of a job is 1 − (1 − today)^ability, and the dial says how much ability rises each year. No published measure is a share of all work. Three come near it:

| Measure | 2024-2026 | Ability a year |
|---|---|---|
| Anthropic Economic Index: jobs with at least a quarter of their tasks seen in use | 36% (Dec 2024-Jan 2025) to 49% (Nov 2025), then barely changed (Feb 2026) | +77% (+104% to Nov 2025) |
| METR 50% time horizon (length of software tasks done half the time) | doubles every 89 days since 2024; every 7 months 2019-2025 | not a share; see below |
| GDPval: deliverables as good as or better than an expert's, 44 digital occupations | 13.7% (GPT-4o, May 2024) to 47.6% (Claude Opus 4.1, Aug 2025); about 74% for the top model at ICLR 2026 | +226% |

- **The index is reproduced.** From Anthropic's first data we get 36.2% of 974 jobs with a quarter of their tasks seen and 4.1% with three quarters. Anthropic published 36% and 4%. Reaching 49% under the builder's law takes an ability of 1.87.
- **When the horizon doubled.** Over those months, each doubling of METR's horizon coincided with a 19% rise in ability inferred from observed use and a 33% rise in ability inferred from GDPval. The comparison alone cannot establish cause.
- **Proposal.**
  - Default +77% a year: the index, including the quiet months up to February 2026.
  - Low +35%: the rise per doubling, at the slower pace of 2019-2025.
  - High +226%: GDPval.
- **Compared with the builder.** All three are far faster than its 10% and 25%. At +77% a year, ability is 30 times today's within 6 years, so the year in which it stops matters more than the speed.
- **The honest limit.**
  - The index counts tasks seen in use, so it also grows with more people using it and with every new sample.
  - GDPval covers chosen digital tasks.
  - [METR's original series](https://metr.org/time-horizons/) measures software tasks. Its last update was 8 September 2026. METR flags measurements above 16 hours as unreliable with that set of tasks. The [November report](https://metr.org/blog/2026-11-20-q4-2026-capability-update/) combines the old tasks with a harder set. It finds about 3.6 months per doubling on the combined set. The same models score lower when the harder tasks are included. Joining the two levels would confuse a change of test with a change of ability.
  - Each says how fast things went in 2024-2026, not that they go on.

## The part of the time saved that costs jobs

The builder loses U(d + (1 − d)U) of an occupation's jobs when machines do U of its work. Today d = 50%.

- **The industries of Bessen (2019).** In his model an industry's jobs change with its productivity by the elasticity of demand less 1. So d = 1 − elasticity.
  - When cotton, steel and cars were young, demand was elastic (2.1 to 6.8) and jobs grew: d was below 0.
  - Once demand was satiated (0.02 to 0.16), d was 0.84 to 0.98.
- **Firms that adopt now.**
  - Spanish firms that bought robots made 20-25% more and created 10% more jobs (Koch, Manuylov and Smolka).
  - Their French competitors lost jobs: 20 points more adoption meant 3.2% fewer jobs in the industry (Acemoglu, Lelarge and Restrepo).
  - In the US one robot per thousand workers cut employment by 0.2 points (Acemoglu and Restrepo). In Germany the jobs lost were made up in services (Dauth and others).
- **Generative AI so far.**
  - Danish chatbot users saved 2.8% of their hours. Effects on hours or pay above 1% are ruled out (Humlum and Vestergaard), so d was at most about 0.35 there.
  - Census: AI-using firms rarely cut jobs (CES-WP-26-25).
- **Proposal.** Default 0.5, low 0 (firms so far), high 0.85 (satiated industries).
- **The form.**
  - The direction fits. Demand satiates as use grows, so d rises (Bessen).
  - Occupations that were nearly all automated vanished, like telephone operators (Feigenbaum and Gross).
  - No study measures the curve in between. The jobs found elsewhere, such as the new clerical work after the operators, are the builder's new work, not d.

## New work: how much, how soon, at what pay

The builder's last question gives new jobs for each one lost, the years until they come, and their pay against the old. Today it is 40%, 3 years and 70%.

| | Default | Low | High | From |
|---|---|---|---|---|
| New jobs per job lost | 0.5 | 0 | 1 | New tasks against displaced ones, US: 0.35 of 0.7 a year in 1987-2017, 0.47 of 0.48 in 1947-1987 (Acemoglu and Restrepo 2019) |
| Years until they come | 2 | 0 | 10 | Displaced workers mostly back at work after two years (Lachowska, Mas and Woodbury); new occupations about a decade after the innovations behind them (Autor and others 2024) |
| Pay against the old | 0.8 | 0.65 | 0.93 | One less the lasting pay loss of displaced workers (0.2); hourly wages stay 7% lower (Lachowska and others) |

- **How much.**
  - German robots and telephone operators are the high end: losses in manufacturing were made up in services (Dauth and others), and later cohorts of young women were no less employed (Feigenbaum and Gross).
  - US commuting zones and French industries exposed to robots are the low end: they lost jobs on net.
  - Most of today's jobs are in specialties new since 1940. But new work answers technologies that complement work, not automating ones (Autor and others), so it need not grow with the jobs that machines take.
- **How soon.** In national accounts and in Germany, new tasks came in the same years as the losses. No study measures the wait after one wave of automation as such.
- **At what pay.** This is the pay of the people who lost their jobs.
  - Earnings are about 16% lower in the long run and hourly wages about 7% lower (Lachowska and others).
  - Long-serving men lost 18% to 35% (Frenette and others). The loss is about twice as large when unemployment is high (Davis and von Wachter).
  - Workers at Dutch firms that automated lost 9% of one year's earnings over five years (Bessen and others 2025).
  - The telephone operators were in lower-paid work a decade later.
  - New occupations as such paid more than average after 1980 when professional, and less when in services. So their pay has no single number.
