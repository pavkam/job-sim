# Singapore (SGP): how a job shock moves through it

Read on 2026-12-29. Numbers in `data/facts/economy_countries.csv` (script `scripts/data/economy_countries.mjs`), sources in `data/sources/economy_countries.csv`. Where a source could not be opened, this says so.

## 1. What matters most
1. **Foreign workers carry most of the loss.** In 2020 total employment (without domestic workers) fell by 166,600. Non-residents fell by 181,500, all of it; residents rose by 14,900 (MOM, statement on 2H 2020, para. 4). Work Permit holders fell by 138,800, S Pass by 26,000, EP by 16,700 (para. 6). Foreigners are 40% of the workforce (35% without domestic workers), and 75% of them hold a Work Permit, which is tied to one employer (MOM foreign workforce numbers, Dec 2025; `foreign_worker_share`, `foreign_work_permit_share`). Our standard model keeps every lost job inside the country, so it shows far too much unemployment, support and crime here.
2. **Homes are public flats paid from a savings fund.** 75.7% of residents live in HDB flats, 72.7% in flats bought from HDB (HDB Key Statistics FY2025, p. 7). 91.2% of resident households own their home (GHS 2025, p. 1). Members pay their flats from the CPF Ordinary Account, filled by 37% of pay up to age 55 (17% employer, 20% worker; CPF rates from 1 January 2026). Loans run at most 30 years for HDB flats, and no more than 30% of gross income may go to the mortgage (MAS, rules for new housing loans). A lost job stops the contributions, so payments draw down the fund first. Walking away from a loan, as in the US, has no part here.
3. **The state answers from its reserves.** In 2020 four budgets put S$92.9 billion, 19.2% of GDP, into support; the deficit was 15.4% of GDP and the Fortitude Budget was paid from past reserves (MOF, ministerial statement of 26 May 2020, D2 to D4). In normal years returns on the reserves (the NIRC) are 17.4% of state revenue (MOF, Analysis of Revenue and Expenditure FY2026, section 1.6, p. 7). Tax alone (our `tax_revenue`, 13.4% of GDP) understates what the state can spend.
4. **Severance and a short payout, not insurance.** After 2 years' service the norm is two weeks to one month of pay per year of service; the median paid was one month (0.8 without a union), and about 90% of those eligible got it (MOM, written answer of 21 April 2023). Since April 2025 SkillsFuture Jobseeker Support pays up to S$6,000 over six months, tapering from S$1,500, only after involuntary job loss, for people who earned S$5,000 a month or less, with a job search, once in three years (MOM factsheet, Annex A).
5. **Trade.** Exports are 178% and imports 142% of GDP (World Bank, our `exports`, `imports`). A loss abroad reaches Singapore through sales more than through spending at home (household spending is 31% of GDP).

**Hardly there:** unemployment insurance (ILO coverage 0, `benefit_coverage`), informal work (our 4.4% is a fill), home-loan walk-away, falling rents that help the jobless (most own).

## 2. How it works
- **Housing.** HDB builds and sells new flats on 99-year leases at prices it sets, less CPF housing grants (Key Statistics, "Price range of flats offered", p. 14: a new 3-room flat in Bedok S$353,000 to S$448,000, S$248,000 to S$343,000 after grants). Resale flats are sold at market prices; they rose 9.7% in 2024 (IMF Article IV 2025, read through a helper in the markdown version, section "Housing and CRE"). Household debt was 1.1 times disposable income in 2025Q1, three quarters of it mortgages (same). What HDB does with owners in arrears: the MND written answers were found but could not be opened (the site refused the request). **Not known here: how many fall into arrears in a slump.**
- **Losing work.** Severance by contract or union agreement (MOM, responsible retrenchment). Jobseeker Support as above. The CPF balance is locked for housing, health and old age; it is no fund for the jobless.
- **Old age.** CPF; contribution rates fall with age (34% above 55, 12.5% above 70). In January 1999 the employer rate was cut by 10 points to lower wage costs (CPF at 70, ch. 4, p. 14).
- **Foreign workers.** Work Permit: one employer, the pass ends with the job. Whether and how fast workers leave: MOM's page on cancelling a work permit could not be opened (404). The 2020 fall is the evidence we have.
- **State income and reserves.** NIRC up to half of expected long-term real returns (IMF 2025, fiscal section, read through the helper). Public debt (our 166% of GDP, IMF WEO) is issued to invest and build, not to pay the budget; this is a reading of the NIRC rule and the SINGA note in MOF's analysis (section 1.7), not a measured fact.
- **Money.** MAS steers the exchange rate, not an interest rate: "a basket, band, and crawl (BBC) exchange rate framework managing the NEER" (IMF 2025, read through the helper). Inflation 0.9% in 2025 (World Bank).
- **Who owns companies.** Not researched yet.

## 3. Real shocks to test against
| Year | What happened | Source |
| --- | --- | --- |
| 1998 to 1999 | CPF employer rate cut by 10 points in January 1999 | CPF at 70, ch. 4, p. 14 |
| 2009 | Resident long-term unemployment 0.9%. Other 2009 numbers not opened | MOM 2H 2020, para. 7 |
| 2020 | Unemployment, annual: overall 2.3% to 3.0%, resident 3.1% to 4.1%; retrenchments 26,110 (10,690 in 2019); non-residents -181,500, residents +14,900; support 19.2% of GDP from reserves | MOM 2H 2020, paras. 4, 7, 8; MOM unemployment and retrenchment summary tables; MOF |
A test: in a 2020-like run the resident unemployment rate should rise by about 1 point and the jobs lost should leave the country, not sit on support.

## 4. What our data has wrong or guessed
- `benefit_months` 34.5 and `benefit_replacement` 0.395 are medians of AUS, NZL, KOR and JPN. With coverage 0 they do nothing today. Real: Jobseeker Support, 6 months, at most S$6,000 (US$4,589).
- `workforce` 3,518,830 (ILO modelled) against 4,092,100 by MOM (resident labour force mid-2025 plus foreign workforce Dec 2025), 16% more; 7% more without domestic workers. Recorded as `differs_open` in `data/checks/economy_countries.csv`.
- `savings_months` 3.4 is a fill; CPF balances are not in it and are mostly locked.
- `office_vacancy` 6.25% is a normal level from a study of US cities in the 1980s; Singapore publishes its own figure, which we have not yet read.
- `sector_value_added` is our split of the World Bank's three sectors; real estate at 15.9% of GDP looks high. Not checked against SingStat yet.
- Wealth, income sources, saving by tenth: all fills from other rich countries.
- Homes follow the US-shaped loan and price rule. They shouldn't (section 2).

## 5. For the code
| Block | Variant | Settings (fact or effect) | Source, place | How sure | Our judgement |
| --- | --- | --- | --- | --- | --- |
| housing | public_lease_fund | `public_housing_share` 0.757, `home_ownership_rate` 0.912, `pension_contribution_rate` 0.37 | hdb_keystats_2026 p. 7; singstat_ghs2025_hh p. 1; cpf_contribution_rates | high | That arrears follow fund balances, not prices; no default by walking away |
| jobless_support | savings_fund_and_transfer | `jobless_support_months` 6, `jobless_support_cap_usd` 4589, `jobless_support_income_cap_usd` 45890, `severance_months_per_year` 1, `severance_min_service_years` 2 | mom_jobseeker_support_factsheet pp. 1 to 2; mom_pq_retrenchment_benefit_2023 para. 3; mom_responsible_retrenchment | high for rules, low for take-up | Share of the jobless who qualify: unknown |
| foreign_workers | leave_on_job_loss | `foreign_worker_share` 0.40, `foreign_work_permit_share` 0.75; effect `leave_on_job_loss` | mom_foreign_workforce Dec 2025; mom_labour_2h2020 paras. 4 and 6 | high for shares | Effect not set yet: proposal 0.9 of permit holders within 1 month, 0.5 of S Pass and EP within 3; to be fitted to 2020 |
| state_income | fund_returns | `fund_returns_share_revenue` 0.174 | mof_fy2026_are s. 1.6 p. 7 | high | That reserves pay for crisis support without new debt (2020 shows it once) |
| money | peg_basket | none yet | imf_sgp_aiv_2025 (helper, no page) | medium | No exchange-rate channel in the engine today |
| industries | trade-heavy | exports 1.78 of GDP | wb_wdi_2 | high | Sector split still our fill |
