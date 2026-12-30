# Germany: how a job shock moves

Every number below was read on 2026-12-29 in the source named next to it. Facts that code reads are in `data/facts/economy_countries.csv`, checks in `data/checks/economy_countries.csv`.

## 1. The channels, and what hardly exists here

1. **Short-time work instead of layoffs.** A firm in trouble cuts hours, and the employment agency pays 60% of the lost net pay, or 67% with a child (Kurzarbeitergeld, § 105 SGB III). In 2008–09 short-time work peaked at 1.4 million people. In March 2020, 2,023,000 people drew it, and in March and April 2020 firms notified short-time work for 10.66 million people, the upper limit of its use (Bundesagentur für Arbeit, short-time work report, May 2020). A shock first shows up as fewer hours, not as fewer jobs.
2. **Exports.** Germany sold goods worth €1,569.6 billion abroad in 2025 (Destatis, press release 042 of 6 February 2026). Exports of goods and services are 40% of GDP (our `exports`, World Bank). A fall in world demand hits factories first: in February 2020 short-time work was used mainly in metal and machinery (BA, May 2020).
3. **Unemployment insurance, then a basic income.** Unemployment benefit pays 60% of net pay, or 67% with a child (§ 149 SGB III). It lasts 12 months after two years of insured work, and longer with age: 15 months from 50, 18 from 55, 24 from 58 (§ 147). Then the means-tested basic income takes over.
4. **Most people rent.** Only 44.3% of lived-in homes are lived in by their owner, down from 45.9% in 2011 (census 2022, Destatis WISTA 2/2026, p. 3). The share is highest at ages 60 to 69, at 60.1%. For most households a job loss is a rent problem, not a mortgage problem.
5. **A debt brake with an emergency exit.** The federal budget may borrow at most 0.35% of GDP in structural terms (Basic Law, Art. 115 (2)). In an emergency more is allowed: €334.9 billion of emergency loans were taken and €10.2 billion repaid by 2025 (Ministry of Finance, Monthly Report September 2026).

**Hardly there:** severance as a right for every layoff (see section 2); an own central bank rate (Germany uses the euro); informal work (4%, our `informal_share`, ILO).

## 2. How it works

- **Losing work.** The protection against dismissal act (KSchG) governs layoffs. When the employer gives business reasons and the worker does not go to court, the worker can claim 0.5 months of pay for each year worked (§ 1a KSchG). Otherwise severance is negotiated or set by a court.
- **Short-time work** keeps the job and the employer. It also keeps people out of the unemployment figures. A run that turns every lost hour into a lost job overstates unemployment in Germany.
- **Housing.** Most renters keep their flat after a layoff. How the basic income covers rent was not opened for this dossier.
- **State income.** Mostly taxes and social contributions. Public debt is 62.7% of GDP (our `public_debt`, IMF). The debt brake limits normal borrowing, and the emergency clause was used from 2020.
- **Money.** The euro area's central bank sets the rate. Germany cannot devalue. No source on the European Central Bank was opened for this dossier.

## 3. Real shocks to test against

| Shock | What happened | Source |
| --- | --- | --- |
| 2008–09 | Short-time work peaked at 1.4 million; firms notified it for 3.3 million people in 2009 | BA, May 2020 |
| 2020 COVID | 2.02 million on short-time work in March; notified for up to 10.66 million in March and April | BA, May 2020 |
| 2020–22 | Emergency loans under the debt brake, €334.9 billion in all | Ministry of Finance, 2026 |

The 2020 test for the code: a large loss of work should mostly appear as short-time work paid by the agency, with unemployment rising little.

## 4. What our data has wrong or guessed

- `benefit_months` 12 and `benefit_replacement` 0.6 agree with the law for a worker under 50 without children. Older workers get up to 24 months.
- `benefit_coverage` 1.0 (ILO, 2022) probably counts the basic income too. The share of the unemployed who get unemployment insurance itself is lower, but no figure was opened. Open.
- `office_vacancy` 6.25% is a normal level from a study of US cities in the 1980s, not a German figure.
- `savings_months` 3.18 is an estimate from the OECD wealth database.
- There is no short-time work in our model: the biggest German channel is missing.

## 5. Industries that work differently here

- **Metal, machinery and cars** carry the exports and use short-time work first.
- **Tourism** is small: visitors spend 0.8% of GDP (our `tourism_receipts_share_gdp`, IMF).

## 6. Table for the code

| Block | Variant | Settings (facts) | Source, place | How sure | Our judgement? |
| --- | --- | --- | --- | --- | --- |
| housing | `mortgage_market`, but mostly renters | `home_ownership_rate` 0.443 | Destatis WISTA 2/2026, p. 3 | high | no |
| support | `state_insurance` | `jobless_support_months` 12 (24 from 58), `benefit_replacement` 0.6 / 0.67 | SGB III §§ 147, 149 | high | no |
| labour | new: `short_time_work` | 60% / 67% of lost net pay; take-up 2.02 million in March 2020, up to 10.66 million notified | SGB III § 105; BA May 2020 | high for the rule, medium for take-up | the form is ours, to set with the architect |
| layoffs | dismissal protection | `severance_months_per_year` 0.5, only in the case of § 1a | KSchG § 1a | high for the rule | its weight is ours |
| state income | `tax` with a debt brake | 0.35% of GDP structural limit; emergency clause | Basic Law Art. 115; Ministry of Finance | high | no |
| money | new: `currency_union` (no own rate, no devaluation) | none | not opened | medium | yes |

What we can't say yet: how many of the unemployed get the insurance benefit rather than the basic income, and how the basic income pays rent.
