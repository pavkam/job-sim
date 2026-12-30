# Ghana (GHA): how a job shock moves through it

Read on 2026-12-29. Numbers in `data/facts/economy_countries.csv` (script `scripts/data/economy_countries.mjs`), sources in `data/sources/economy_countries.csv`. Where a source could not be opened, this says so.

## 1. What matters most
1. **Informal work and the family absorb lost jobs.** 90% of work is informal and 72% of workers are self-employed (ILOSTAT, our `informal_share`, `self_employed_share`). Nobody gets unemployment benefits (ILO, `benefit_coverage` 0). About 2.1 million people pay into SSNIT, about 15% of everyone at work (`pension_active_share`). So a lost formal job mostly becomes lower informal income, not unemployment on support. Our rule for informal work already does part of this.
2. **Prices and the cedi hit harder than layoffs.** In 2022 inflation reached 54% (IMF, fifth ECF review, read through a helper) and about 850,000 people fell into poverty because of rising prices (World Bank, Seventh Ghana Economic Update, p. 14). In the 2020 lockdown, firms cut the pay of about 770,000 workers but laid off about 42,000 (World Bank press release on the GSS business tracker, 3 August 2020). The cedi fell 19.2% in 2024 and rose 40.7% in 2025 (Bank of Ghana Annual Report 2025, p. 9). Our engine has no prices and no exchange rate, so it misses the main way Ghanaians lost income in 2022.
3. **Gold, cocoa and oil earn what is sold abroad.** In 2025 gold was 67% of goods exports (US$20.98 of 31.25 billion), cocoa 13%, oil 8% (BoG AR 2025, section 3.9, p. 19). Prices of these goods, not demand from the rest of the world, decide export income. About 31% of gold comes from artisanal and small-scale mining, which holds 60% of mining workers, mostly without a licence (GHEITI ASM report, p. 2). Another source gives 30% for 2016 in another source (Delve 2019, in `docs/research/industries.md`), which agrees.
4. **The state's debt runs through the banks.** Public debt rose from 63% of GDP in 2019 to 92.7% at end-2022; domestic debt was restructured in 2023 and Eurobonds in October 2024 (IMF fifth review). Banks hold 25.1% of domestic public debt (BoG AR 2025, p. 18), so a state in trouble becomes banks in trouble. Bad loans are 18.9% (World Bank, our `bad_loans`); BoG requires 10% by end-2026 (p. 22).
5. **Rent is paid ahead, homes are owned outright.** 48.4% of households own their home, 34.6% rent (46.0% in towns), 14.8% live rent-free, mostly in family property (2021 census, Volume 3K, Tables 5.6 and 5.7). By the Rent Act 1963, s. 25(5), landlords may ask at most six months ahead for longer tenancies (Graphic Online, 23 November 2026; the Act itself was not opened). Bank credit of all kinds to the private sector is only 7.5% of GDP (BoG AR 2025, p. 17, our calculation), so home loans are tiny.

**Hardly there:** unemployment benefits, home-loan defaults driven by house prices, office loans, the wealth of shareholders (the stock market was not looked at here; see the research on markets).

## 2. How it works
- **Housing.** Owned homes are mostly built by families over time; estate developers own 0.3% of homes lived in (Table 5.7). A renter who loses work does not fall behind each month; the risk comes when the next advance is due. How landlords really behave is not measured in what we opened.
- **Losing work.** Redundancy pay is negotiated between employer and workers or their union; disputes go to the National Labour Commission (Labour Act 2003, Act 651, s. 65(4) and (5)). The law sets no amount. LEAP, the cash transfer, reached about 346,019 households by end-2022, 4% of households (MOFEP strategy paper, p. 3). It pays GH¢64 to GH¢106 a month since 2023 (Table 1), for poor households with orphans, disability, people over 65 or young children, not for job losers.
- **Old age.** SSNIT, 18.5% of basic pay in all: 13.5% to SSNIT (of which it keeps 11%), 5% to a second tier (SSNIT Omnibus, p. 1; GNA, 31 October 2025).
- **Foreign workers.** Not researched; money sent home by Ghanaians abroad is part of "inward private transfers", which BoG names as a cause of the 2025 surplus (p. 19).
- **State income.** Revenue and grants were 16.1% of GDP in 2025, spending 16.7%, debt 44.7% at end-2025 (BoG AR 2025, p. 18). The IMF programme of US$3 billion was approved in May 2023 (IMF press release 25/429).
- **Money.** Inflation target 8 ± 2%; headline 5.4% and policy rate 18% at end-2025 (BoG AR 2025, p. 2). Reserves 5.7 months of imports (p. 9).
- **Who owns companies.** Not researched yet.

## 3. Real shocks to test against
| Year | What happened | Source |
| --- | --- | --- |
| 2020 | Wage cuts for ~770,000 workers, ~42,000 layoffs, May to June 2020 | World Bank press release on the GSS business tracker |
| 2022 to 2023 | Inflation 54% (Dec 2022); debt 92.7% of GDP; debt exchange 2023; ~850,000 pushed into poverty by prices in 2022; poverty at US$2.15 25.5% in 2022, projected 26.6% in 2025 | IMF fifth review (helper, verbatim parts); World Bank 7th update p. 14 |
| 2024 to 2025 | Cedi -19.2% then +40.7%; inflation 23.8% to 5.4%; gold exports US$10.3 to 21.0 billion | BoG AR 2025, pp. 9, 19 |
A test: a job shock in Ghana should move informal work and income much more than the unemployment rate.

## 4. What our data has wrong or guessed
- `mortgage_debt` 3.6% of GDP is a fill from other countries; all bank credit to the private sector is 7.5%, so home loans would be half of it. Low and lower-middle income countries that publish both have a median of 0.25 of bank credit in household loans, so the fill is about twice too high; no figure for Ghana's home loans was found. `differs_open` in `data/checks/economy_countries.csv`; a corrected estimate lands with GHA.ts.
- `welfare_spending` 5.7% of GDP is a fill, a third of the 16.7% of GDP the state spent on everything in 2025 (BoG). Published low and lower-middle income peers spend a median of 0.15 of state spending on it, so about twice too high; no figure for Ghana opened. A corrected estimate lands with GHA.ts.
- `benefit_months` 9 and `benefit_replacement` 0.59 are fills. With coverage 0 they do nothing. Real: none.
- `unemployment_rate` 3.2% (ILO modelled). Ghana's own quarterly survey (AHIES) publishes a rate of its own, which counts by GSS's definitions, not the ILO model's; the GSS PDFs could not be opened (404), so no GSS number is recorded or compared here.
- `sector_value_added`: mining 4.4% of GDP is our split of the World Bank's industry total. Gold exports alone were about 18% of GDP in 2025 (US$20.98 billion over GDP of about US$114 billion at 12.56 cedis a dollar, World Bank rate). Value added is smaller than sales, but mining may be too low. Not checked against GSS GDP tables.
- `office_vacancy` 6.25% is a normal level from a study of US cities in the 1980s, not about Ghana.
- Wealth, income sources, saving by tenth, police and prison spending, `consumer_debt`: fills.

## 5. For the code
| Block | Variant | Settings (fact or effect) | Source, place | How sure | Our judgement |
| --- | --- | --- | --- | --- | --- |
| housing | family_self_built | `home_ownership_rate` 0.484, `rent_advance_months_max` 6, `private_credit_share_gdp` 0.075 | gss_phc2021_vol3k Tables 5.6, 5.7; graphic_rent_act_2026; bog_ar_2025 p. 17 | high for tenure, medium for the law | No home-loan default channel; a renter's risk comes at renewal |
| jobless_support | family_informal | `benefit_coverage` 0, `cash_transfer_households` 346,019 (4% of households), `pension_active_share` 0.15; redundancy pay negotiated | ilo_siq; mofep_leap_indexing_2023 p. 3; gna_ssnit_2025; gha_labour_act_2003 s. 65 | high | How much the family shares: not measured |
| state_income | commodity | `goods_export_share` gold 0.67, cocoa 0.13, oil 0.08 | bog_ar_2025 p. 19 | high | That state income follows gold and cocoa prices: not measured here |
| money | float_inflation | none yet (cedi and inflation as history) | bog_ar_2025 pp. 2, 9; imf_gha_ecf5_2025 | high for history | The engine has no prices; this is the largest gap for Ghana |
| industries | artisanal_mining | `artisanal_gold_share` 0.31, `artisanal_mining_labour_share` 0.60 | eiti_gha_asm_2020 p. 2 | medium (publisher estimate) | That large mines and hand digging react differently to a shock |
