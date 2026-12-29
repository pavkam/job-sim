# Effects review (job-shock-review, 2026-12-28)

Method: for each of the 32 rows of data/effects/effects.csv I read the abstract of every cited source from OpenAlex, Crossref or Europe PMC by DOI (own fetch code in tests/evidence/effects_fetch*.mjs, not the researcher's), and compared every number in the locator with it. 82 of 94 numbers appear in the cited abstracts. The other 12 are explained below. Then I read each claim, default, low and high against the abstract text.

## Must fix
1. crime_entry, low = 1.14. Neither cited abstract has 14 percent (Britto: +23%, Rege: +20%). Give its source or say it is our judgement.
2. job_multiplier, high = 1.59. The Moretti (2010) abstract holds no number. The locator leans on an "Oxford ORA replication abstract" that is not in data/sources/effects.csv and was not opened. Add the source with its page, or remove the number and mark the high as our judgement.
3. lasting_pay_loss: I could not open two of its four sources. frenette_2007: the URL in the sources file returns 404 (the paper is Statistics Canada Research Paper 291, 2007; its page returned 403 to me). california_2003: the PSC server fails the TLS handshake from here. So 17-25% (California) and 18-35% / 24-35% (Frenette) are unverified by me. Give a working URL and the quoted sentence.

## Should fix
4. mental_illness_unemployment: default -0.25 SD is the upper bound that Cygan-Rehm rule out ("effects larger than a quarter of a standard deviation are ruled out for Germany"). A bound is not an estimate; a default at the bound overstates. Use a value inside the interval or write plainly that it is a ceiling.
5. unrest_output: default = high = -0.01 (event, 1 pp after six quarters) but low = -0.002 is the effect of a one-standard-deviation rise in the unrest index, a different shock. The range mixes two definitions.
6. mortality_after_job_loss: low 1.44 is Eliason & Storrie's four-year cumulative figure for men, the row is the first year. mortality_after_job_loss_long applies 1.12 flat to years 2-20, but Sullivan & von Wachter say 10-15% is the value twenty years later and that the effect "declines sharply"; a flat 1.12 overstates years 2-10.
7. mpc_by_band: only two published points (about 1.0 for low-liquidity small-prize winners, 0.48 on average, slightly below 0.5 for high-liquidity winners). The ladder 0.9 down to 0.4 over deciles is our mapping, disclosed in the note; confidence should be low, not medium.
8. tax_elasticity 1.85: from one Spanish microsimulation of a homogeneous 1% income rise with no indexation, applied to HIC job loss that is not homogeneous. Say so, or set confidence low.
9. kuhn_2009 (inside mental_illness_unemployment): the abstract says antidepressant and hospital-stay effects are for men only and "economically rather small"; the locator leaves both out.

## Fine
Numbers and wording agree with the abstracts for: mortality_after_job_loss (default 1.75 = middle of 50-100%), suicide_unemployment (RR 1.70, CI 1.22-2.18), suicide_unemployment_population and crime_violent_unemployment (Stuckler: 0.79% for suicides under 65 and 0.79% for homicides; the same number twice is correct, CI 0.16-1.42 and 0.06-1.52), alcohol_deaths, overdose_unemployment (Hollingsworth 0.19 deaths, 3.6%), illness_after_job_loss (Biro & Elek, Rege 24%), crime_entry default, lasting_pay_loss_high_unemployment (1.4 and 2.8 years), wage_curve, consumption_drop_* (Gruber 7%, 2.7%, "over three times"), fiscal_multiplier (Ramey 0.6-1), mortgage_default_unemployment (35% equity, 1.3 million foreclosures), fertility (3 per 100), reemployment_duration_decay (eight months). Autor & Duggan (not retrievable by DOI) matches the indexed abstract "roughly doubled the rate at which displaced high school dropouts left the labour force after 1984".

## Info
- Five sources are cited by no effect: ponticelli_voth_2020, bellemare_2015, algan_2017, chen_2010, saadi_sedik_xu_2020 (unrest, food price, trust, religion rows still to come?).
- The check table of the build ties every check to a fact row (iso3/indicator/category), so effects cannot carry a second check there. The (i) panel promises "second check" for effects: needs a place (model/dev to decide).
