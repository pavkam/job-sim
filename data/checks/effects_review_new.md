# Effects reread by Review: the new rows for the six answers and the effects that move results most (task 222, 2026-12-29)

Method: for 50 rows (the 31 rows added since my 12-28 review, plus the ten effects the model architect named, with their duplicates), four independent readers opened every cited source themselves (publisher, IDEAS, NBER, IZA, OECD and Eurostat APIs) and compared each number in default, low, high and locator, the sign, the unit and any derived arithmetic. Raw reports: kept by Review. Result: no sign is wrong and every quoted sentence exists. 3 rows are fully right (labour_demand_elasticity, almp_displacement_rate, almp_employment_short). The rest are right on the quote but have a unit, page or "is this number in the source" problem, listed here.

## Must fix (the number or its unit does not say what the source says)
1. hiring_credit_jobs: 0.16 is extra HIRES per subsidised hire (84% would have come anyway). Jobs per subsidised hire in the same paper are 5,173/48,992 = 0.11 (fn. 26, 28). High 0.64 multiplies by the per-budget ratio 4 of a different, net-job credit; the body says 4.4, which gives 0.70. Say which, or take 0.11 as default.
2. hiring_credit_anyway: 0.36 (= 1 - 4 x 0.16) assumes the same subsidised hires; with 4.4 it is 0.30. 0.97 (Sweden) is a share of employed young people, not of hires: another unit.
3. almp_employment_short/medium/long: the paper gives effect sizes in standard deviations of the employment rate; "x0.5" turns them into percentage points only if employment is 50%, the largest possible deviation. So 0.02/0.06/0.09 are an upper-end conversion. Say so in the locator. For medium term, job search alone is 4.4 (about 0.022), below the row's low 0.03.
4. public_jobs_after: the numbers are in Table 9 (PDF p. 46), not Table 7. Table 5 has smaller values (from -0.081) that the range ignores. Same x0.5 as above.
5. stw_jobs_saved: 0.21 (share of average wage, OECD) over 0.45 (share of labour costs, Cahuc et al.) are different bases; 0.47 is overstated by the employer charges.
6. profit_tax_investment: the 11% investment rise covers all provisions of the 2017 law incl. expensing; the rate cuts alone give about half (capital +3.4% against 5.9%). -0.008 per point overstates a pure rate change.
7. profit_tax_collected: 36% is the share of multinational profits shifted to havens (about 5% of all corporate profits), not a share of a new tax that is lost. 0.64 is not "really collected".
8. exit_workforce (two rows): the older row (0.01, 0.004-0.02, no source) still exists next to the Eurostat row (0.074). Delete the old one. For the Eurostat row: 31 countries not 32, high is 0.113 not 0.111.
9. mpc_by_band (10 rows): both papers rank households by liquid assets/cash-on-hand, not income tenth; Jappelli-Pistaferri find about 65% at the bottom and only 11 points difference across income quintiles. The ten values (0.9 down) and the 50-point spread are our mapping, not found. The row says so, but the spread is far larger than the evidence for income groups.
10. mortality_after_job_loss_long: the note says the flat 1.12 overstates; 10-15% is the year-20 level, so a flat 1.12 understates years 3-20. Wrong direction in the note.
11. almp_displacement: default 0.5 is not in any source and the note does not say it is a judgement. The paper's own estimate is 48/36 = 1.33 (imprecise), above our high of 1.
12. public_jobs_crowding_out (Muralidharan): the paper body gives about 1.1 private days gained per programme day, i.e. -1.1, outside our low of -0.5.

## Should fix (locator, page, honesty)
- crime_entry_duration: 48 months is where the data end, not a measured duration; 60 not found; samples are Brazilian men and young Norwegian men.
- consumption_drop_no_income: cite printed p. 17, 22.2% (not 3 x 7%); Ganong & Noel is listed but unused.
- mortality_after_job_loss: 1.75 is an unstated midpoint; main study is high-seniority men only.
- lasting_pay_loss: say 1.4 years is for unemployment below 6% (2.8 above 8%), 15-20% is for recessions (10% in expansions), 0.35 high is high-seniority workers.
- cash_transfer_employment: the paper's own 95% interval is -0.030 to 0.033; our -0.01 to 0 is narrower and excludes a rise. Cite it.
- hiring_credit_after: Cahuc quote starts PDF p. 36; Saez quote is p. 4, not 13. Later evidence exists (Saez et al., NBER w26391: three years after the repeal employment "remains elevated").
- hiring_credit_slump: page is PDF p. 36 not 37.
- price_fall_alone: 6% is a share of underwater defaults, not of borrowers with work; the non-US 0.77 compares all borrowers across recourse laws, not working with others. The European paper gives 0.6 percent (p. 13), not only "small".
- mortgage_default_unemployment: low 0.25 not found (judgement, say so); 56% is on the loan-to-value ratio (p. 12).
- mortgage_default_unemployment_recourse: 30% is a gap in default probability, not equity sensitivity; 0.45 is an assumption.
- benefit_level_search: default 0.5 is our pick between 0.35 and 0.65-0.9; say so.
- benefit_duration_search: locator says "the business cycle"; the sentence says "robust across specifications".
- almp_cost_per_place: median is 0.23-0.24 (not 0.25), high 0.33-0.34; public_jobs_cost_per_place: low 0.15-0.16 (not 0.14), outliers Croatia 3.39 and Canada 2.08; stw_cost_per_place: not reproduced exactly, give year and exclusion rule.
- wage_curve: doubling at -0.1/-0.07 gives -4.7% to -6.7%, not 7-10%.
- fertility_after_job_loss: working paper has 4 per 100 after 11 years; sign wording is a double negative.
- alcohol_deaths_after_job_loss: an interval exists (Browning & Heinesen, Table 6.2: 1.62, 1.09-2.41) which could replace 1.5-2.5.
- stw_after_end: high 12 may be too low (French gain still measured after 2.5 years); JEEA quote not in the linked paper.
- crime_benefit_offset: add that the Brazil effect is only marginally significant (p 8.2%).

## Right as written
labour_demand_elasticity (mean and median are on PDF p. 7), almp_displacement_rate, wage_curve numbers, mortality_after_job_loss numbers, consumption_drop_benefits default.
