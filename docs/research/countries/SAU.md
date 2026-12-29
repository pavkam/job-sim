# Saudi Arabia: how a job shock moves

Every number below was read on 2026-12-29 in the source named next to it. Facts that code reads are made by `scripts/data/countries_sau_nga.mjs` from the downloads and go to `data/facts/countries_sau_nga.csv` once somebody else has checked them; sources in `data/sources/countries_sau_nga.csv`, methods in `data/methods/countries_sau_nga.csv`. Most pages of the ministries refuse scripts or have moved; section 4 lists what could not be opened.

## 1. The channels, and what hardly exists here

1. **Oil pays the state.** In 2025, 45.4% of the state's income did not come from oil, so oil brought 54.6%. Oil income fell 19.8% that year, and the deficit was SAR 276.6 billion, 5.8% of GDP (Saudi Central Bank, Financial Stability Report 2026, public finance). In the third quarter of 2026 oil was 45% of income: SAR 116.5 billion of 259.1 billion (Ministry of Finance, quarterly budget report). A fall in the oil price reaches jobs through state spending, not through layoffs at the oil company.
2. **Most workers are foreign.** In the third quarter of 2025 the registers counted 18,544,265 workers, of whom 14,399,069 were not Saudi: 77.7% (statistics authority, register data, as tabulated by the Gulf Labour Markets, Migration and Population programme). Domestic workers are counted: 3.97 million in 2024 (Saudi Gazette, January 2025, from an Okaz survey). Of the non-Saudis in social insurance (10,222,651), 2,992,847 work in construction, 29% (same programme).
3. **Two labour markets.** Unemployment was 3.4% for everyone and 7.5% for Saudis in the third quarter of 2025; 12.1% for Saudi women; 1.4% for non-Saudis (statistics authority, Labor Market Statistics Q3 2025, table of main indicators). Only 49.0% of Saudis aged 15 and over are in the labour force; 82.1% of non-Saudis. A foreigner who loses work mostly leaves the count, so the foreign rate stays low.
4. **Unemployment insurance for Saudis only.** It pays 60% of the average wage of the last 24 months for three months, then 50%, for at most 12 months a claim. Each month is capped at SAR 9,000, then SAR 7,500: at most SAR 94,500 in all, $25,200. It needs 12 months of work in the last 36, and it is not paid to someone who resigned (Social Insurance Law of 2024, Articles 45 to 48). Workers and employers each pay 1% of pay (Article 44); the decree set 1.5% in all at the start (clause Third, 6).
5. **Most Saudi households own their home.** 65.4% of Saudi households owned their home at the end of 2024 (Housing Program annual report 2024, via Saudi Gazette), over 66% at the end of 2025 (central bank, Box 2.1). Saudi families live in only 50.6% of lived-in homes (statistics authority housing survey 2024, via Saudi Gazette). Ownership of the other half, foreign households, was not found.

**Hardly there:** an own interest rate policy (the riyal is pegged to the dollar, see section 2); informal work among Saudis (our `informal_share` 4.4% is a fill from other countries, not Saudi data).

## 2. How it works

- **Losing work.** The employer pays an end-of-service award: half a month of the last wage for each of the first five years, a month for each year after. A worker who resigns gets none before two years, a third from two to five years, two thirds from five to ten (Ministry of Human Resources, end-of-service award regulations, 2020).- **Foreign workers.** They pay into no unemployment insurance and get none (Article 45 a). How long a foreigner may stay after the job ends, and how the work visa is tied to the employer, was not opened. The model should let a lost foreign job leave the country with its spending, and its money sent home stop.
- **Old age.** New workers pay 18% of pay into pensions, rising one point a year to 22%, half by the employer; those who paid in before the law took effect stay under the old laws (Social Insurance Law of 2024, decree, clauses Second and Third). Pay above SAR 45,000 a month is not counted (Article 8).
- **Housing.** Banks lent SAR 753.0 billion to households for homes at the end of 2025, 76.8% of all real estate loans; overdue home loans were 0.5% (central bank, Box 2.1). A Saudi homeowner who is laid off pays the mortgage from a benefit of 60%, then 50%, of former pay.
- **Support for families.** The Citizen Account pays Saudi families to make up for price reforms, extended to the end of 2027 (royal order, Saudi Gazette, 25 November 2026). How much it pays and to how many was not opened.
- **State income and reserves.** See channel 1. Public debt is 31.8% of GDP (our `public_debt`, IMF). Dividends of the oil company and the sovereign fund were not opened.
- **Money.** The riyal is pegged to the dollar at 3.75 (World Bank average rate, 3.75 in 2023, 2024 and 2025; our `monetary_regime` is a dollar peg, IMF). The policy rate is 4.5% (our `policy_rate`, BIS). The IMF calls the peg appropriate (press release of 29 July 2026, read with a web reader, as the site refuses scripts).

## 3. Real shocks to test against

| Shock | What happened | Source |
| --- | --- | --- |
| 2020 COVID | Firms could ask the social insurance to pay Saudi staff 60% of their wage for three months instead of letting them go, up to SAR 9,000 a month and SAR 9 billion in all | Ministry of Finance news, April 2020 |
| 2025 oil | Oil income fell 19.8%, the deficit rose to 5.8% of GDP, non-oil income rose 0.6% | Central bank, Financial Stability Report 2026 |

The 2020 test for the code: a lockdown should cut foreign jobs and Saudi hours, while Saudi unemployment rises little because the insurance paid wages.

## 4. What our data has wrong or guessed, and what could not be opened

- Our `benefit_months` 9 and `benefit_replacement` 0.59 are fills from other rich countries. The law gives 12 months and 60%, then 50%: about 52% over a whole year before the caps. `benefit_coverage` 3% (ILO, 2022) fits a scheme for Saudis only.
- `tax_revenue`, `welfare_spending` and `unemployment_spending` are fills from other rich countries; for a state paid by oil they are surely wrong. Open.
- The foreign share counts registers. Soldiers and security staff, and workers in no register, are missing.
- Home ownership is for Saudi households only.
- **Could not be opened:** the 2026 budget statement and the year-end 2025 budget report of the Ministry of Finance (moved, 404); the social insurance pages on unemployment insurance and contribution rates (empty to scripts); the central bank's page on the peg (404); the IMF staff report (refuses scripts); the tables of the statistics authority behind its labour statistics (only the PDF summary); the rules on the work visa and on Saudization quotas.

## 5. Table for the code

| Block | Variant | Settings (facts) | Source, place | How sure | Our judgement? |
| --- | --- | --- | --- | --- | --- |
| labour | two markets: nationals and foreigners | `foreign_worker_share` 0.777 | statistics authority register data, Q3 2025 | high | no |
| support | `state_insurance`, nationals only | `jobless_support_months` 12, `jobless_support_cap_usd` 25,200, 60% then 50% | Social Insurance Law 2024, Art. 45–48 | high | no |
| layoffs | end-of-service award | `severance_months_per_year` 0.5 (1 after five years) | Ministry of Human Resources, 2020 | high | no |
| housing | `mortgage_market` for nationals | `home_ownership_rate` 0.654 (Saudi households) | Housing Program 2024; central bank 2025 | medium: half the households are missing | no |
| state income | oil | `resource_share_revenue` 0.546 | central bank, Financial Stability Report 2026 | high for 2025, it moves with the oil price | no |
| money | `peg` to the dollar | 3.75 riyals a dollar | World Bank; IMF | high | no |
| migration | lost foreign jobs leave | none | not opened | low | yes |

What we can't say yet: how fast foreigners who lose work leave, how much they send home, and what the Citizen Account pays.
