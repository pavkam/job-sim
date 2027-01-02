# India: how a job shock moves

Every number below was read on 2026-12-29 in the source named next to it. Facts that code reads are made by `scripts/data/countries_ind_chn_bra.mjs` from the downloads and go to `data/facts/countries_ind_chn_bra.csv` once somebody else has checked them; sources in `data/sources/countries_ind_chn_bra.csv`, methods in `data/methods/countries_ind_chn_bra.csv`. Section 4 lists what could not be opened.

## 1. The channels, and what hardly exists here

1. **Few people have an employer.** In 2025, 56.2% of workers were self-employed, 23.6% had a regular wage or salary, and 20.2% were casual labourers. Agriculture still held 43.0% of workers. Unemployment was 3.1% (statistics office, PLFS annual report 2025, press note of 27 March 2026). Our `informal_share` is 0.87 (ILO). So a shock shows up mostly as fewer days of work and lower earnings, not as people on a register.
2. **Losing a job sends people home to the village.** In the 2020 lockdown, 1.04 crore (10.4 million) migrant workers went back to their home states, by the Ministry of Labour's count (as reported by The Federal). The village works as a reserve that takes workers in, as in Thailand.
3. **A legal right to rural work.** Since the law of December 2025 that replaced MGNREGA, every rural household may ask for 125 days of paid unskilled work a year. A state that offers no work within 15 days pays an unemployment allowance. States may pause the works for up to 60 days in the sowing and harvest seasons. The yearly cost is put at Rs 1,51,282 crore, of which the centre pays Rs 95,692 crore; the centre and most states share it 60:40 (PIB backgrounder, 22 December 2025; PRS bill summary). This is the main thing that catches a rural job loss, and it grows when work is scarce.
4. **Money from relatives abroad.** Remittances were US$118.7 billion in 2023-24 (RBI Bulletin, remittances survey). The US sent 27.7% and the six Gulf countries 38%. In the pandemic year the Gulf share fell because contract workers came home en masse (same article). Our `remittances_in_share_gdp` is 3.9% of GDP (World Bank).
5. **Homes are owned.** 96.0% of rural and 63.8% of urban households had their own dwelling in 2018 (NSS 76th round, press note). The [national survey, report 584, Statement 20](https://www.mospi.gov.in/sites/default/files/NSS7612dws/Report_584_final.pdf#page=69) records hired dwellings for 2.8% of rural households and 32.8% of urban households, 13.1% overall. The model uses this broader share as an upper bound for market rent. The income groups and spending total use it once, including any reduced rents. In the countryside a house is mostly built by the family, not bought with a mortgage.

**Hardly there:** unemployment insurance. ILO counts nobody unemployed as receiving a benefit (our `benefit_coverage` 0). Foreign workers in India are few; the movement runs the other way.

## 2. How it works

- **Losing a formal job.** A worker with at least one year of continuous service gets 15 days' average pay for each year worked: half a month a year (Industrial Relations Code 2020, s. 70). Since 21 November 2025 the employer also pays 15 days of last pay once into the worker re-skilling fund for that worker (PIB, 23 November 2025; Code s. 83). Firms with 300 or more workers need the state's permission to retrench (ss. 77 and 79). The four labour codes took effect on 21 November 2025 (PIB press release).
- **The provident fund pays first.** Members of the employees' provident fund may take 75% of their account as soon as they leave a job, and the rest after a year without work. The rule was set in October 2025; before, the full sum could be taken after two months (Ministry of Labour, as reported by Scroll, 16 October 2025). So the fund acts as savings paid out on job loss, not as insurance.
- **Money.** The Reserve Bank targets inflation (our `monetary_regime`, IMF). An agreement dated 20 February 2015 established the framework. The 25 March 2026 renewal kept the target at 4%, with limits of 2% and 6%, through March 2031. Prices rose 2.4% in 2025 (our `inflation`).
- **State income.** Mostly taxes. Our `tax_revenue` (12.9% of GDP) is a median of similar countries, not India's figure (section 4).

## 3. Real shocks to test against

- **2020 lockdown:** 10.4 million migrants went home. Rural guarantee work and a fall in Gulf remittances are both in the sources above. A run should show jobs lost in towns reappearing as rural work, not only as unemployment.
- **Gulf job losses:** a fall in Gulf work cuts remittances to Kerala and other states first (RBI table of states: Maharashtra 20.5%, Kerala 19.7% of remittances in 2023-24).

## 4. What our data has wrong or guessed, and what could not be opened

- `tax_revenue` 0.129 is a median fill (`ours_fill`), not India's figure. `office_vacancy` 0.093 comes from a report on European offices. `stock_market_cap_share_gdp` 2.70 looks too high for India, and its source line should be checked. `benefit_months` 9 and `benefit_replacement` 0.59 are fills for a benefit that hardly exists.
- No all-India home-ownership share was opened: the NSS press note gives rural and urban only, so no `home_ownership_rate` fact is made.
- The provident fund's own pages (epfindia.gov.in) refuse scripts, so the contribution rate and the withdrawal rule could not be read there. The withdrawal rule rests on a news report of the ministry's statement, and no `pension_contribution_rate` fact is made.
- How many rural households asked for work in a bad year, and how much was paid as unemployment allowance, was not looked up.

## 5. Table for the code

Blocks and implementations are those of `src/engine/model/define.ts`.

| Block | Implementation | Settings (facts) | Source, place | How sure | Our judgement? |
| --- | --- | --- | --- | --- | --- |
| support | `family_informal` for most, `savings_fund_and_transfer` for provident-fund members | `severance_months_per_year` 0.5, `severance_min_service_years` 1, `informal_share` 0.87 | IR Code 2020 s. 70; ILO | high for the rules | yes: support takes one implementation, so a mix by formal and informal work is needed |
| housing | `family_self_built` in villages, `mortgage_market` in towns | rural 96.0%, urban 63.8% own | NSS 76th round | medium (2018) | yes: housing takes one implementation; a mix by place is needed |
| stateIncome | `tax` | `tax_revenue` (a fill today) | section 4 | low | no |
| stateSpending | `steady`, except the rural work guarantee, which grows in a slump | Rs 1,51,282 crore a year | PIB backgrounder 2025 | medium | yes |
| money | `target` | `monetary_regime` | IMF | high | no |
| foreignWorkers | `stay` | none | — | high | no |
| industry | `standard` | — | — | — | farming may need its own reaction (below) |

**No block covers yet:**
- a **work guarantee**: public work on demand, up to 125 days a household, paused in the farm seasons, with an allowance when no work is offered. It is a support implementation of its own that also adds state spending.
- a **return to the village**: jobs lost in towns reappear as farm or family work (2020: 10.4 million went home). Thailand needs the same labour reaction.
- **emigrants abroad**: job losses in the Gulf cut remittances and bring workers home, the opposite side of `foreignWorkers` `leave_on_job_loss` in Saudi Arabia.
