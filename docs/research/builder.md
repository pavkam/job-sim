# Evidence under the scenario builder

The studies below inform three choices in the [scenario builder](../../src/scenario/draw.ts). How fast does AI improve? How much of the time saved costs jobs? What new work follows? The [effect records](../../model/effects/labourBuilder.ts) give reference values, ranges and sources. The [three stories](../../src/scenario/ready.ts) use different settings.

The records are `ai_ability_growth`, `jobs_per_time_saved`, `new_work_per_job_lost`, `new_work_years_later` and `new_work_pay`.

## How fast AI gets better

The [index calculation](../../scripts/data/labour_builder.mjs) starts with the fraction of tasks seen in use, `c`. With **ability** `a` it counts `1 − (1 − c)ᵃ`. Today's ability is one. In a scenario the builder applies that curve separately within the tasks software and robots can reach. For example, if half the job requires hands, software can reach at most the other half. The dial sets the yearly growth in ability.

These three measures describe different kinds of work.

| Measure | 2024-2026 | Ability a year |
|---|---|---|
| Anthropic Economic Index: jobs with at least a quarter of their tasks seen in use | 36% (Dec 2024-Jan 2025) to 49% (Nov 2025), then barely changed (Feb 2026) | +77% (+104% to Nov 2025) |
| METR 50% time horizon (length of software tasks done half the time) | doubles every 89 days since 2024; every 7 months 2019-2025 | not a share; see below |
| GDPval: deliverables as good as or better than an expert's, 44 digital occupations | 13.7% (GPT-4o, May 2024) to 47.6% (Claude Opus 4.1, Aug 2025); about 74% for the top model at ICLR 2026 | +226% |

- **The index is reproduced.** From Anthropic's first data we get 36.2% of 974 jobs with a quarter of their tasks seen and 4.1% with three quarters. Anthropic published 36% and 4%. Reaching 49% under the builder's law takes an ability of 1.87.
- **When the horizon doubled.** Over those months, each doubling of METR's horizon coincided with a 19% rise in ability inferred from observed use and a 33% rise in ability inferred from GDPval. The comparison alone cannot establish cause.
- **Reference values.**
  - Default +77% a year from the index, including the quiet months up to February 2026.
  - Low +35% a year using the rise per doubling at the slower pace of 2019–2025.
  - High +226% a year from GDPval.
- **What the player sees.** The [dial](../../src/scenario/dials.ts) runs from 0% to 200% in five-point steps. “AI stops improving in 2027” uses 75%, the closest step to 77%. “Slow, then a leap” uses 10% and a separate threefold jump in 2030. “Robots join in” uses 35%. The high comparison of 226% is beyond the dial.
- **The honest limit.**
  - The index counts tasks seen in use, so it also grows with more people using it and with every new sample.
  - GDPval covers chosen digital tasks.
  - [METR's original series](https://metr.org/time-horizons/) measures software tasks. Its last update was 8 September 2026. METR flags measurements above 16 hours as unreliable with that set of tasks. The [November report](https://metr.org/blog/2026-11-20-q4-2026-capability-update/) combines the old tasks with a harder set. It finds about 3.6 months per doubling on the combined set. The same models score lower when the harder tasks are included. Joining the two levels would confuse a change of test with a change of ability.
  - Each says how fast things went in 2024-2026, not that they go on.

## The part of the time saved that costs jobs

When machines do a share U of the work in an occupation, the builder removes a share U(d + (1 − d)U) of its jobs. All three stories start with d = 50%.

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
- **Reference values.** The default is 0.5, with a low of 0 from firms so far and a high of 0.85 from industries where demand has levelled off.
- **The form.**
  - The direction fits. Demand satiates as use grows, so d rises (Bessen).
  - Occupations that were nearly all automated vanished, like telephone operators (Feigenbaum and Gross).
  - No study measures the curve in between. The jobs found elsewhere, such as the new clerical work after the operators, are the builder's new work, not d.

## New work: how much, how soon, at what pay

For every 100 jobs lost, the first two stories assume 50 new jobs after two years, paying 80% of the old rate. “Robots join in” assumes 40 after three years, paying 70%. The [robot settings](../../src/scenario/judgements.ts) allow for machines doing some of the new work too. These choices describe jobs in total. They do not tell us which displaced workers get them.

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
