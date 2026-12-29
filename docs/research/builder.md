# Evidence under the scenario builder

Two laws of the builder (`src/scenario/draw.ts`) were only our judgement until now. The first is how fast AI gets better. The second is the part of the time saved that costs jobs.
- **Effects:** `ai_ability_growth` and `jobs_per_time_saved` in `data/effects/labour_builder.csv`.
- **Script:** `scripts/data/labour_builder.mjs`.

## How fast AI gets better

The builder's unit is **ability**. What AI reaches of a job is 1 − (1 − today)^ability, and the dial says how much ability rises each year. No published measure is a share of all work. Three come near it:

| Measure | 2024-2026 | Ability a year |
|---|---|---|
| Anthropic Economic Index: jobs with at least a quarter of their tasks seen in use | 36% (Dec 2024-Jan 2025) to 49% (Nov 2025), then barely changed (Feb 2026) | +77% (+104% to Nov 2025) |
| METR 50% time horizon (length of software tasks done half the time) | doubles every 89 days since 2024; every 7 months 2019-2025 | not a share; see below |
| GDPval: deliverables as good as or better than an expert's, 44 digital occupations | 13.7% (GPT-4o, May 2024) to 47.6% (Claude Opus 4.1, Aug 2025); about 74% for the top model at ICLR 2026 | +226% |

- **The index is reproduced.** From Anthropic's first data we get 36.2% of 974 jobs with a quarter of their tasks seen and 4.1% with three quarters. Anthropic published 36% and 4%. Reaching 49% under the builder's law takes an ability of 1.87.
- **What a doubling of the horizon did.** Over the same months, each doubling of METR's horizon raised the ability by 19% in use, and by 33% on GDPval.
- **Proposal.**
  - Default +77% a year: the index, including the quiet months up to February 2026.
  - Low +35%: the rise per doubling, at the slower pace of 2019-2025.
  - High +226%: GDPval.
- **Compared with the builder.** All three are far faster than its 10% and 25%. At +77% a year, ability is 30 times today's within 6 years, so the year in which it stops matters more than the speed.
- **The honest limit.**
  - The index counts tasks seen in use, so it also grows with more people using it and with every new sample.
  - GDPval covers chosen digital tasks.
  - METR measures software tasks.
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
