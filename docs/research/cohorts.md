# Cohorts: who reacts differently when the job goes

Status 2026-12-29. Everything here was worked out from microdata opened in this project; the scripts are `scripts/data/cohorts_*.mjs`, the downloads `data/raw/cohorts/` (not in Git).

**Short answer.** Occupations differ much more in what they *have* (pay, savings, degrees, shares) than in how fast they find work after a layoff. In the United States, 1 to 3 years after a layoff, about two thirds of nearly every cohort are back at work. What differs is **how often they are laid off**, **where they land** (their own field or another group), **what pay they accept** and **who leaves the workforce**. The numbers below are measured for the United States only.

## 1. Software developers against office clerks

US, people laid off 2017-2025 (Displaced Worker Supplements of January 2020-2026, 282 software and IT professionals, 611 office clerks and secretaries), and people at work in the same surveys. Pay from BLS OEWS 2025 (`data/facts/labour_oews.csv`), savings from the Survey of Consumer Finances 2022. The model itself has had savings, shares and home loans [from the survey of 2025](us_finances_2025.md) since 2 January 2027.

| | Software and IT professionals | Office clerks and secretaries | All |
| --- | --- | --- | --- |
| Pay, times the average | 1.89 (developers 1.94) | 0.68 (general clerks) | 1 |
| Degree / median age / home owned (household) | 79% / 39 / 69% | 27% / 43 / 69% | 41% / 41 / 68% |
| Months of wages in bank accounts (SCF class) | 1.7 (managerial and professional) | 0.9 (technical, sales, services) | 1.2 |
| Hold shares / home loan (SCF class) | 81% / 62% | 60% / 43% | 69% / 53% |
| Laid off a year, per 100 | 1.7 | 1.6 | 1.5 |
| Back at work at the survey | 67% (61%-73%) | 66% (62%-69%) | 68% |
| Out of the workforce | 15% | 17% | 15% |
| Weeks without work before the next job (median) | 8 | 7 | 6 |
| Still looking: weeks so far (mean), 27+ weeks (monthly survey) | 32, 44% | 20, 23% | 24, 30% |
| New job pays 20% less or worse | 22% | 28% | 26% |
| New job in another of our 8 groups | 22% (15%-31%) | 57% (55%-63%) | 44% |
| Works for themselves now | 10% | 6% | 8% |
| Moved to another city for work | 9% | 2% | 6% |
| Got unemployment insurance | 50% | 40% | 37% |

So the idea holds, but not where one would guess: a laid-off developer is **not** back at work faster. The developer stays in the field, holds pay better, moves for work and claims benefits more often; the clerk more often ends up in another group, and more leave the workforce. Moving abroad is not asked in any of these surveys.

## 2. Through the crises

Same surveys, 2002-2026. Codes changed in 2003 and 2020, so this uses the survey's own broad classes: computer and mathematical occupations against office and administrative support (all clerks, wider than the cohort above). January 2002 and 2004 come from NBER's copies of the supplement files; Census keeps only the monthly part.

| Layoffs in | Survey | Laid off a year per 100: computer / office / all | Back at work: computer / office / all | Out of workforce: computer / office / all | Without work 27+ weeks: computer / office / all |
| --- | --- | --- | --- | --- | --- |
| 1999-2001 | Jan 2002 | 4.3 / 2.7 / 2.6 | 66% / 61% / 62% | 9% / 17% / 13% | 2% / 13% / 8% |
| 2001-2003 | Jan 2004 | 5.5 / 3.0 / 2.9 | 72% / 62% / 65% | 7% / 16% / 13% | 23% / 21% / 19% |
| 2007-2009 | Jan 2010 | 3.4 / 4.1 / 4.0 | 64% / 43% / 48% | 6% / 17% / 14% | 16% / 21% / 17% |
| 2017-2019 | Jan 2020 | 1.8 / 1.6 / 1.4 | 71% / 71% / 70% | 13% / 19% / 14% | 9% / 16% / 11% |
| 2019-2021 | Jan 2022 | 1.5 / 2.1 / 1.9 | 62% / 62% / 66% | 19% / 24% / 19% | 17% / 24% / 24% |
| 2021-2023 | Jan 2024 | 1.4 / 1.7 / 1.4 | 75% / 71% / 67% | 10% / 14% / 15% | 18% / 12% / 13% |
| 2023-2025 | Jan 2026 | 2.1 / 1.4 / 1.6 | 64% / 66% / 67% | 12% / 6% / 13% | 23% / 10% / 11% |

- **Dot-com bust (2001-03)**: computer workers were laid off almost twice as often as anyone (5.5 against 2.9 in 100 a year), yet found work more often than average and seldom left the workforce.
- **2008 (2007-09)**: the reverse. Computer work was laid off less than average; office workers were hit hardest: only 43% back at work, 17% gone from the workforce.
- **2020 (2019-21)**: office workers left the workforce most (24%); computer workers were laid off less than average (1.5 against 1.9 in 100 a year).
- **Tech layoffs (2023-25)**: computer workers again laid off more often (2.1 against 1.6), still looking longer (23% without work for 27 weeks or more, against 11%).

Check against BLS: for 2007-09 we count 7.4 million long-tenured displaced with 48% reemployed, 38% unemployed, 15% out; BLS published 6.9 million, 49%, 36%, 15% (news release of 26 August 2010, read in the Internet Archive copy; bls.gov refuses scripts). The shares agree within 2 points; our counts are 5 to 8% higher (16.3 against 15.4 million in all) and we found no reason: `differs_open`. The 2024 release could not be opened (archive offline).

## 3. Cohorts: 22 out of 39 occupations

`data/taxonomy/cohorts.csv` lists them, each in one of the 8 groups, with the reason for the cut. They cover every occupation once; a level-3 occupation in a cohort is carved out of its parent (cashiers out of shop and market sellers). Cuts were made where farmers are not employees at all (subsistence), where the measured reaction differs (hired farm hands, cashiers, health, teachers, software, managers), where a cohort is large and the user named it (drivers, builders, fast food, call centres), or both. Kept together because they react alike or the survey is too thin to tell them apart: the five factory occupations; doctors and nurses (doctors are laid off too rarely to measure); engineers, scientists, lawyers and creative work. **Business owners are not an occupation**: owners come from status in employment and from the research on owners' wealth, not from this list. Domestic workers and street traders are inside cleaners and shop and market sellers and are not measured apart.

Effects in `data/effects/cohorts.csv` (one row per cohort and behaviour, column `cohort`, `applies_to` USA): each is the cohort's value divided by that of all displaced US workers, with the 90% bootstrap interval, so 1 is what the model does today. Layoff risk takes the lowest and highest of the four surveys instead. "Job finding" is -ln(share of the labour force still unemployed at the survey), the rate if finding work were equally likely each month. Also in the file: early retirement, disabled after the layoff, benefit take-up, moving for work.

| Cohort | Group | n | Layoff risk | Job finding | Leaves workforce | Pay down 20%+ | Changes group | Own boss after |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Farmers growing their own food (`subsistence`) | farming | – | not measured | not measured | not measured | not measured | not measured | not measured |
| Hired farm hands (`farm_labour`) | farming | 97 | 1.32 (0.92–2.01) | 0.66 (0.51–0.90) | 1.26 (0.82–1.72) | 0.65 (0.14–1.32) | 1.55 (1.23–1.81) | 1.15 (0.18–2.70) |
| Farmers and fishers who sell (`farm_sellers`) | farming | 60 | 0.99 (0.60–1.48) | 0.82 (0.55–1.24) | 1.40 (0.78–2.00) | – | 1.78 (1.50–2.03) | – |
| Factory workers (`factory`) | factory | 523 | 1.37 (1.05–1.62) | 1.00 (0.88–1.07) | 1.26 (1.13–1.57) | 1.07 (0.93–1.26) | 1.11 (1.02–1.27) | 0.45 (0.28–0.64) |
| Builders and electricians (`builders`) | trades | 531 | 1.33 (1.02–1.54) | 0.99 (0.88–1.21) | 0.94 (0.79–1.10) | 1.06 (0.85–1.28) | 0.54 (0.45–0.61) | 1.05 (0.55–1.35) |
| Drivers and delivery (`drivers`) | trades | 357 | 0.94 (0.76–1.02) | 1.01 (0.90–1.18) | 1.13 (0.86–1.36) | 1.22 (0.93–1.55) | 0.71 (0.58–0.86) | 1.08 (0.60–1.45) |
| Labourers and refuse collectors (`labourers`) | trades | 453 | 1.22 (1.05–1.39) | 0.82 (0.75–0.91) | 1.02 (0.86–1.25) | 0.79 (0.59–1.02) | 1.30 (1.20–1.47) | 1.25 (0.84–1.81) |
| Cashiers (`cashiers`) | services | 114 | 0.91 (0.59–1.22) | 0.74 (0.59–0.93) | 1.32 (0.88–1.81) | – | 1.20 (0.91–1.43) | – |
| Shop and market sellers (`shop_market`) | services | 480 | 1.14 (0.93–1.26) | 1.08 (0.91–1.24) | 1.25 (1.02–1.50) | 0.81 (0.61–1.09) | 1.26 (1.13–1.37) | 0.51 (0.18–0.84) |
| Fast food and kitchen helpers (`fast_food`) | services | 215 | 1.38 (0.89–2.30) | 0.96 (0.79–1.21) | 1.30 (0.86–1.63) | 0.47 (0.27–0.68) | 1.07 (0.86–1.30) | 0.33 (0.08–0.61) |
| Cooks, waiters and hairdressers (`hospitality`) | services | 636 | 1.24 (0.90–1.97) | 1.10 (1.02–1.24) | 1.14 (0.99–1.46) | 0.73 (0.56–0.88) | 0.99 (0.86–1.08) | 1.05 (0.72–1.29) |
| Cleaners and domestic workers (`cleaners`) | services | 183 | 1.01 (0.72–1.25) | 0.77 (0.60–0.96) | 1.20 (0.82–1.57) | 1.03 (0.70–1.34) | 0.86 (0.68–1.10) | 0.76 (0.12–1.45) |
| Doctors, nurses and health staff (`health`) | care | 292 | 0.54 (0.50–0.61) | 1.34 (1.18–1.57) | 0.94 (0.74–1.17) | 1.10 (0.86–1.45) | 0.62 (0.51–0.74) | 1.19 (0.70–1.66) |
| Teachers (`teachers`) | care | 180 | 0.41 (0.30–0.54) | 1.28 (1.07–1.59) | 0.99 (0.60–1.29) | 0.87 (0.61–1.17) | 0.59 (0.42–0.78) | 0.55 (0.20–0.97) |
| Care workers and childcare (`care_workers`) | care | 207 | 0.62 (0.46–0.73) | 0.92 (0.70–1.05) | 1.25 (0.77–1.61) | 0.89 (0.55–1.23) | 1.24 (1.03–1.48) | 0.26 (0.12–0.51) |
| Police, fire, security and armed forces (`protect_armed`) | care | 83 | 0.52 (0.30–0.68) | 0.73 (0.52–1.05) | 1.03 (0.57–1.65) | 1.17 (0.56–1.86) | 1.27 (0.94–1.60) | – |
| Office clerks and secretaries (`office_clerks`) | office | 611 | 1.05 (0.87–1.17) | 0.99 (0.90–1.09) | 1.14 (0.96–1.29) | 1.06 (0.91–1.26) | 1.27 (1.23–1.42) | 0.75 (0.49–1.03) |
| Customer service and call-centre clerks (`call_centre`) | office | 347 | 1.21 (1.14–1.29) | 1.05 (0.88–1.21) | 1.10 (0.88–1.41) | 0.83 (0.57–1.01) | 1.28 (1.13–1.45) | 0.78 (0.28–1.26) |
| Software and IT professionals (`software`) | knowledge | 282 | 1.11 (0.80–1.45) | 0.95 (0.80–1.12) | 0.97 (0.63–1.27) | 0.83 (0.57–1.09) | 0.50 (0.35–0.70) | 1.29 (0.83–1.84) |
| Finance and business professionals (`business_pro`) | knowledge | 958 | 1.02 (0.97–1.14) | 0.99 (0.91–1.07) | 0.75 (0.65–0.90) | 1.15 (1.04–1.25) | 1.05 (0.97–1.13) | 1.28 (1.08–1.59) |
| Engineers, scientists, lawyers and creative professionals (`knowledge_other`) | knowledge | 887 | 0.98 (0.79–1.09) | 1.13 (1.03–1.24) | 0.81 (0.71–0.94) | 0.97 (0.90–1.18) | 0.73 (0.66–0.82) | 1.26 (0.96–1.67) |
| Managers and executives (`managers`) | executive | 881 | 0.98 (0.84–1.09) | 0.98 (0.91–1.06) | 0.76 (0.60–0.87) | 1.26 (1.14–1.36) | 1.21 (1.13–1.33) | 1.29 (1.08–1.60) |

A row resting on fewer than 5 people who show the behaviour (or are still looking, for job finding) is left out, so the model keeps 1 there ("–"): 20 of 270 cells, most of them early retirement, illness and moving.

**A coarser cut of 16** (column `coarse` in the same file), for when 22 cost the engine too much: six pairs of the same group whose 90% ranges overlap in every behaviour both have are merged: builders with drivers, office with call-centre clerks, health staff with teachers, the two farm cohorts that sell or are hired, care workers with police and armed forces, cashiers with shop and market sellers. Each merged cohort has its own rows in the effects file. Software and IT professionals overlap the rest of knowledge work just as much, but stay apart because they are the case the user named; they would be the next merge.

Confidence is medium where at least 300 people were surveyed and the interval is narrower than 0.5, low otherwise. Facts per cohort (layoff rate, degree, median age, home, savings, home loan, shares) are in `data/facts/cohorts.csv`, checked by another researcher in `data/checks/cohorts.csv`, those of the six merged cohorts too; savings, home loans and shares come from the three SCF classes, so they are marked estimated.

## 4. Other countries: what holds and what doesn't

The US ratios stay in the US, since nothing shows that they travel; elsewhere the model keeps 1. Three other sources were opened to see whether the US pattern travels. None of them goes into a run. Scripts: `scripts/data/cohorts_intl.mjs` and `scripts/data/cohorts_mex.mjs`.

- **Unemployment by former occupation is not layoff risk.** ILOSTAT publishes the unemployed by former occupation and employment by occupation for 65 countries since 2015 (`UNE_PUNE_SEX_OCU_NB_A`, `EMP_TEMP_SEX_OCU_NB_A`). For the US, the ratio this gives by ISCO major group correlates only weakly with the layoff risk of our survey (r = 0.41 over 9 groups). Managers make up 0.58 of the average unemployment but are laid off at 0.98 of the average rate; craft workers 0.89 against 1.33. Quits, ended temporary jobs and time spent looking all go into it. It must not be used as `cohort_layoff_risk`. What it does show: in Thailand, Egypt, the Philippines, Vietnam, Turkey and Ghana, farm workers are almost never unemployed (0.03 to 0.31 of the average), because they work their own land. Clerks are 1.2 to 4.1 times the average in those countries, against 0.67 to 1.14 in the US, Germany, France, Italy, Spain and the Netherlands.
- **France (euro area, strong benefits): who stays out long differs.** Insee's Enquête emploi 2025 detail file has no reason for losing the job, but it has the occupation of the last job and how long the person has looked. Of the unemployed who had a job, 40% have looked 6 months or more (n = 14,385). Former managers 56% (ratio 1.39), clerks 43% (1.06), professionals 36% (0.89). Among US unemployed job losers, 27 weeks or more: all 30%, managers 0.95, clerks 0.79, professionals 1.11. So a manager who is out of work in France stays out longest, and in the US about as long as others. The order by occupation does not carry over.
- **Mexico (middle income, no unemployment insurance): a layoff survey in all but name.** In the first quarter of each year, INEGI's ENOE asks everyone who lost a job how it ended (P9A, P9B), when (P9F), in which occupation (P9G, SINCO 2019) and at what pay (P9MCAN), and whether they got severance (P9N). Of the 7,249 people aged 20 to 64 who lost a job (closure, staff cut, contract not renewed, dismissed) in 2024 or early 2025:
  - 47% have a job again (90%: 45%–47%) and 30% have left the workforce. The US figures are 68% and 15%, but the US survey asks 1 to 3 years after the layoff, Mexico 0 to 15 months.
  - 65% of those back at work work informally, and 13% on their own account.
  - 6% still live partly on a severance payment. Nobody gets unemployment insurance.
  - 50% are now in another occupation division, against 45% who change group in the US (divisions and groups are not the same cut).
  - Same as the US: managers and officials take the largest cuts (median pay ratio 0.76; 54% lose a fifth or more, against 25% of all), and crafts and building workers are back at work most often (62%).
  - Different from the US: sales workers are back least often (35%), and farm workers leave the workforce most (44%).
  - Weak points: one quarter; a third of those back at work give no comparable pay; SINCO divisions are not ISCO groups. INEGI publishes no SINCO–ISCO table that we could find.
- **Not opened**: registers (Germany's IAB, the Nordic registers). Their microdata need an application, which our rules don't allow. Also not opened: the euro-area wealth survey (HFCS) and studies of layoffs outside the US.
- **Not measured anywhere we could find**: how own-food farmers, street traders and domestic workers react to a shock (they are not laid off, they lose customers). Nobody asks who **moves abroad** after a layoff. In places like Singapore a work permit ends with the job, but how many leave and how fast is not published (see the Singapore dossier, `docs/research/countries/SGP.md`). No study we found gives deaths, illness or crime after a layoff by occupation (none of the effects in `data/effects/effects.csv` is by occupation).
- **What we should not claim**:
  - that a developer recovers faster (the data say about as fast);
  - that the US order of cohorts holds in France or Mexico (it partly reverses);
  - that unemployment by occupation measures layoffs;
  - that savings differ within an SCF class;
  - that the 2023-25 tech layoffs are over (the 2026 survey stops at December 2025).

[A repeat using the 2025 survey](us_finances_2025.md) checks the three employee classes and the separate ownership calculation by income. The figures on this page still describe the earlier calculation.

## How sure, and what is weak

- Samples are small: 60 to 958 laid-off people per cohort over four surveys. Intervals are wide for farm cohorts, cashiers, police and armed forces.
- People were laid off 1 to 3 years before the survey, so "back at work" mixes short and long times since the layoff; it is the same mix for every cohort.
- Pay before and after is nominal. The 2021-23 inflation lifts the second, about equally for all, so only ratios are used.
- The occupation crosswalk (Census > SOC > ISCO) shares codes that fit several occupations equally.
- Second source: the monthly part of the same survey (how long unemployed job losers have been looking) agrees: software and IT professionals and builders who are still looking have looked longest (32 weeks on average, all 24), cashiers, health staff, police and office clerks the shortest (19 to 20).
