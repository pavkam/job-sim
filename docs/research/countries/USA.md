# United States: how a job shock moves

Every number below was read on 2026-12-29 in the source named next to it. Facts that code reads are in `data/facts/economy_countries.csv`, checks in `data/checks/economy_countries.csv`. The United States is the country our standard model was built on, so this dossier is mostly about what it gets wrong.

## 1. The channels, and what hardly exists here

1. **Thin unemployment insurance.** In 2024 only 27% of unemployed workers received benefits: 9% in Kentucky, 59% in Minnesota (NELP brief, p. 1, from Department of Labor data). Most states pay for 26 weeks; 13 pay fewer, down to 12 weeks in Kentucky, Florida and North Carolina (p. 3).
2. **Health insurance goes with the job.** 63.2% of adults aged 19 to 64 are insured through an employer (Census P60-288, p. 10). A layoff can take the household's health cover with it.
3. **Layoffs come fast and are often temporary.** In April 2020 unemployment rose to 14.7%. 18.1 million people were on temporary layoff, about ten times as many as the month before, and payrolls fell by 20.5 million. Leisure and hospitality lost 7.7 million jobs, 47% of the industry (BLS Employment Situation, April 2020).
4. **Mortgages and shares.** 65.7% of households own their home (Census, Q4 2025). Mortgages are $13.17 trillion and home equity lines $0.43 trillion of the $18.8 trillion that households owe (New York Fed, p. 2). Many families hold shares, directly or through retirement accounts: 52% to 82% of working families, depending on the kind of work (Survey of Consumer Finances 2022; our cohort facts). Wealth moves with the stock market, not only with jobs.
5. **Pay after a layoff.** Of the 3.3 million workers displaced in 2023 to 2025 from jobs held at least 3 years, 66.1% had work again in January 2026, 18.3% were unemployed and 15.7% had left the labour force. Of those back in full-time work, about 49% earned as much as before, against about 62% in the survey two years earlier (BLS Worker Displacement, 27 August 2026).

**Hardly there:** severance by law (pay at a layoff is up to the contract); the notice rule for large layoffs (WARN) could not be opened at the Department of Labor (403); help that reaches people who never held a covered job.

## 2. How it works

- **Losing work.** Unemployment insurance is run by each state. How long it pays and who gets it vary more between states than between many countries.
  - In deep recessions Congress adds weeks and money for a while, as in 2008 to 2013 and in 2020. The Congressional Budget Office pages on 2020 could not be opened (403), so no amounts are given here.
- **Housing.** Two thirds own their home, most with a mortgage. No source on mortgage terms or on foreclosures in 2008 was opened for this dossier.
- **Old age.** Social Security and employer retirement accounts. Not opened for this dossier.
- **State income and debt.** Mostly taxes. General government debt is 124% of GDP (our `public_debt`, IMF). How the federal budget and the states react in a recession was not opened for this dossier.
- **Money.** The Federal Reserve has two statutory goals, maximum employment and stable prices. It targets 2% inflation, measured by the price index of personal consumption (Statement on Longer-Run Goals, 2025). The dollar floats.
- **Foreign workers.** No US source on immigrant workers was opened for this dossier, so `leave_on_job_loss` is not used.

## 3. Real shocks to test against

| Shock | What happened | Source |
| --- | --- | --- |
| 2020 COVID | Unemployment 14.7% in April; 18.1 million on temporary layoff; payrolls −20.5 million; leisure and hospitality −47% | BLS, April 2020 |
| 2023–25 layoffs (tech and others) | 3.3 million long-tenured workers displaced; 66.1% back at work by January 2026; 49% of those back full time earn as much as before | BLS, August 2026 |
| 2001, 2008 by occupation | Laid-off computer workers and office clerks compared | `docs/research/cohorts.md` (job-shock-research-3) |

## 4. What our data has wrong or guessed

- `benefit_coverage` was 50.5% for 2021, a year of pandemic programmes. Corrected to 27% for 2024 (NELP, from Department of Labor data); the 2021 value stays in the note. The same rule now holds for every country: a value of 2020 or 2021 is used only when there is none from 2022 on and none from 2017 to 2019.
- `mortgage_debt` and `consumer_debt` were split with the euro-area share of 76%. Corrected to the US share of 72.4% (New York Fed).
- `benefit_months` 6 is right for most states and too long for 13 of them.
- `informal_share` 4.4% is the median of rich countries; the US has published nothing since 2012.
- `savings_months` 2 is an estimate from the OECD wealth database.
- `office_vacancy` 22.5% comes from a property adviser (JLL via Allwork); it is a market survey, not official statistics.

## 5. Industries that work differently here

- **Leisure and hospitality** is the most cyclical: it lost 47% of its jobs in a month in 2020.
- **Technology** has its own busts (2001–03, 2023–25), and laid-off developers mostly stay in their field (`docs/research/cohorts.md`).
- **Health and teaching** rarely lay off: about half the average rate (our cohort facts, `displaced_per_year` 0.41 and 0.54).

## 6. Table for the code

| Block | Variant | Settings (facts) | Source, place | How sure | Our judgement? |
| --- | --- | --- | --- | --- | --- |
| housing | `mortgage_market` | `home_ownership_rate` 0.657; mortgage share of household debt 0.724 (check row) | Census HVS Q4 2025, p. 1; New York Fed, p. 2 | high | no |
| support | `state_insurance`, thin | `benefit_coverage` 0.27 (2024), `benefit_months` 6 | NELP 2025, pp. 1, 3 | medium (advocacy brief citing DOL) | no |
| support | new setting: health cover lost with the job | 0.632 of adults 19–64 insured through work | Census P60-288, p. 10 | high | whether the engine needs it is ours |
| labour | temporary layoffs that come back | 18.1 million on temporary layoff in April 2020 | BLS | high | the form is ours |
| state income | `tax` | `public_debt` 1.24 | IMF WEO | high | no |
| money | `float_inflation` | 2% target | Federal Reserve | high | no |

What we can't say yet: how much the 2020 and 2008 programmes paid (CBO and DOL refused us), and how immigrants react to job losses.
