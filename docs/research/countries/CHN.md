# China: how a job shock moves

Every number below was read on 2026-12-29 in the source named next to it. Facts that code reads are made by `scripts/data/countries_ind_chn_bra.mjs` from the downloads and go to `data/facts/countries_ind_chn_bra.csv` once somebody else has checked them; sources in `data/sources/countries_ind_chn_bra.csv`. Section 4 lists what could not be opened.

## 1. The channels, and what hardly exists here

1. **Migrant workers go home.** China counted 301.15 million migrant workers in 2025; 180.06 million of them worked away from their home town (statistics bureau, communiqué 2025). In early 2009 an estimated 20 million migrants had lost their jobs or gone home without work, of about 130 million then (Chen Xiwen, rural-work office, as quoted by the US Congressional-Executive Commission on China). Without a town household registration they are denied the welfare benefits of town residents (Human Rights Watch, quoted in the same report). So a shock in factories and building sites shows up partly in the villages, not in the town unemployment rate (5.2% on average in 2025, communiqué).
2. **Land sales pay for local government.** Local governments earned CNY 4.15 trillion (41,518 yi yuan) from selling land-use rights in 2025, 14.7% less than in 2024. That equals 19% of all general budget revenue (CNY 21.60 trillion) (Ministry of Finance figures of 30 January 2026, via China News Service). The income has more than halved since its peak of CNY 8.7 trillion in 2021 (Yicai, same figures). Spending tied to that income fell 7.6% in 2025 (Ministry of Finance). A fall in house prices therefore cuts state income and state spending directly.
3. **Insurance reaches a third of workers.** 249.18 million people paid into unemployment insurance at the end of 2025 (communiqué), against 729 million employed (our `employment`, ILO): 34%. In Guangdong province, 0.56 million drew the benefit at the end of 2024, 1.5% of 37.31 million insured; it paid CNY 1,922 a month on average (Guangdong human resources department, bulletin 2024, p. 6).
4. **Prices did not move.** Consumer prices were the same in 2025 as in 2024 (communiqué). Our `monetary_regime` (IMF) has no anchor.

**Hardly there:** foreign workers, and money from relatives abroad (our `remittances_in_share_gdp` 0.15%).

## 2. How it works

- **Losing a job with a contract.** The employer pays one month of pay for each full year worked; six months or more count as a year, less than six as half a month. For pay above three times the local average, the pay counted is capped at three times that average and at 12 years (Labour Contract Law 2007, art. 47, in force since 1 January 2008).
- **Insurance.** A worker who paid in for a year, lost the job against their will and registered as unemployed draws a benefit (Regulations on Unemployment Insurance 1999, art. 14). It lasts at most 12 months after 1 to 5 years of contributions, 18 after 5 to 10, and 24 after 10 or more (art. 17). It lies between the local minimum living allowance and the local minimum wage (art. 18).
- **State income** comes from taxes (CNY 17.64 trillion of the 21.60 trillion general budget in 2025) and, for local governments, from land sales (above).

## 3. Real shocks to test against

- **Winter 2008-09:** about 20 million migrants out of work or home (above). A run should send town job losses to the villages, with no rise in the town unemployment rate of the same size.
- **Housing since 2021:** land-sale income fell by more than half from 2021 to 2025 (Yicai), and spending tied to it fell 7.6% in 2025 alone. A run with falling house prices should cut local state income and spending.

## 4. What our data has wrong or guessed, and what could not be opened

- The ministry of human resources' own national bulletin could not be found as a full text; the national count of people drawing the benefit is therefore missing, and Guangdong stands in. Our `benefit_coverage` 0.241 is ILO's figure for 2019.
- Our `informal_share` 0.59 is `estimated`, and `benefit_months` 9 and `benefit_replacement` 0.59 are fills; the regulation gives 12 to 24 months at a level below the minimum wage.
- No source on how many households own their home was opened, so no `home_ownership_rate` fact is made. Nor was a source opened on the exchange-rate regime; a basket peg is our reading, not a source's.
- The 2009 count is one official's estimate from a village survey, quoted second hand.

## 5. Table for the code

Blocks and implementations are those of `src/engine/model/define.ts`.

| Block | Implementation | Settings (facts) | Source, place | How sure | Our judgement? |
| --- | --- | --- | --- | --- | --- |
| support | `state_insurance` for insured town workers, `family_informal` for migrants | `severance_months_per_year` 1, `jobless_support_months` 24 | Labour Contract Law art. 47; regulations 1999 art. 17 | high for the rules, low for take-up | yes: support takes one implementation, so a mix is needed |
| housing | `mortgage_market` in towns, `family_self_built` in villages | none (no ownership figure opened) | — | low | yes |
| stateIncome | `tax` and land sales | land 19% of general budget revenue | Ministry of Finance 2025 | high | land sales have no implementation (below) |
| stateSpending | `procyclical` for the part paid by land sales, `steady` for the rest | land-related spending -7.6% in 2025 | Ministry of Finance 2025 | medium | yes: the split is ours |
| money | `basket` | `monetary_regime` says none | IMF | low | yes |
| foreignWorkers | `stay` | none | — | high | no |
| industry | `standard` | — | — | — | not looked at |

**No block covers yet:**
- **land sales as state income**: local government income that follows house prices and building, not taxes. A `stateIncome` implementation of its own, next to `commodity`, whose price would be the price of land.
- **migrants who go home inside the country**: town jobs lost by people with a village registration, who leave the town and its spending for their village. It works like `foreignWorkers` `leave_on_job_loss`, but within one country, and needs the share of migrants among workers (301.15 million in 2025).
