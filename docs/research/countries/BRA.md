# Brazil: how a job shock moves

Every number below was read on 2026-12-29 in the source named next to it. Facts that code reads are made by `scripts/data/countries_ind_chn_bra.mjs` from the downloads and go to `data/facts/countries_ind_chn_bra.csv` once somebody else has checked them; sources in `data/sources/countries_ind_chn_bra.csv`, methods in `data/methods/countries_ind_chn_bra.csv`. Section 4 lists what could not be opened.

## 1. The channels, and what is weak here

1. **Two labour markets.** 38.1% of the employed worked informally in 2025, down from 39.0% in 2024. Unemployment was 5.6%, the lowest since the survey began in 2012 (IBGE, PNAD Contínua yearly review 2012-2025). By our reading of the laws below, the fund and the insurance are for workers with a formal contract.
2. **A dismissed formal worker gets a lump sum.** The employer pays 8% of pay into the worker's FGTS account every month, the 13th-month pay included (Law 8,036 of 1990, art. 15). On dismissal without just cause the employer adds 40% of all that was paid in (art. 18 § 1), and the worker may take out the account. Per year worked, that is about 1.04 months of pay saved plus 0.42 months of fine (our method `m_fgts_fine`). Notice is 30 days plus 3 days per year of service, up to 90 (Law 12,506 of 2011).
3. **Then a short benefit.** Unemployment insurance pays 3 to 5 monthly instalments (Law 7,998 of 1990, art. 4, as worded in 2015). A first claim needs 12 months of pay in the last 18 (art. 3).
4. **A large cash transfer.** Bolsa Família reached 19.02 million families and 48.8 million people in December 2026, on average R$ 782.99 a family (Agência Gov, Ministry of Social Development). How its rolls move when jobs are lost was not looked at.
5. **Most homes are owned, fewer each year.** 61.6% of homes were owned and paid for in 2024 and 6.0% owned and still being paid, 67.6% together; 23% were rented. In 2016, 66.8% were owned and paid for (IBGE, as reported by SBT News).

**Hardly there:** foreign workers and remittances (our `remittances_in_share_gdp` 0.2%).

## 2. How it works

- **Formal job loss:** a lump sum from the FGTS account and the fine, then up to five months of insurance. Our `unemployment_spending` is 0.69% of GDP (IMF, COFOG).
- **State income:** taxes are 33.7% of GDP (our `tax_revenue`, OECD). Oil royalties and the dividends of the state oil company were not looked at.
- **Money:** inflation targeting (our `monetary_regime`, IMF), with a policy rate of 13.75% (our `policy_rate`, BIS) and prices up 5.0% in 2025 (our `inflation`).

## 3. Real shocks to test against

- **2015-2018:** private employees with a signed work card fell from 37 million in 2014 in every year until 2018, and were 34.1 million in 2019 (IBGE yearly review). A run should show formal jobs lost and part of them coming back as informal work.

## 4. What our data has wrong or guessed, and what could not be opened

- Our `benefit_months` 9 and `benefit_replacement` 0.59 are fills; the law gives 3 to 5 months.
- IBGE's own news page refused scripts (403), so home tenure comes from a news report of IBGE's release.
- The yearly review gives no peak unemployment rate for 2015-2018 in its text, so the test above uses formal jobs.
- How many of the dismissed draw the insurance, and what the FGTS accounts hold, was not looked up.

## 5. Table for the code

Blocks and implementations are those of `src/engine/model/define.ts`.

| Block | Implementation | Settings (facts) | Source, place | How sure | Our judgement? |
| --- | --- | --- | --- | --- | --- |
| support | `savings_fund_and_transfer` (FGTS, then insurance and Bolsa Família) for formal workers, `family_informal` and the transfer for the rest | `severance_months_per_year` 0.42, `jobless_support_months` 5, `informal_share` | Laws 8,036 and 7,998; IBGE | high for the rules | yes: support takes one implementation, so a mix is needed |
| housing | `mortgage_market` | `home_ownership_rate` 0.676 | IBGE 2024 via SBT | medium | no |
| stateIncome | `tax` | `tax_revenue` 0.337 | OECD | high | oil was not looked at |
| stateSpending | `steady` | — | — | — | yes |
| money | `target` | `monetary_regime` | IMF | high | no |
| foreignWorkers | `stay` | none | — | high | no |
| industry | `standard` | — | — | — | not looked at |

**No block covers yet:**
- a **cash transfer to poor families** (19 million families). `savings_fund_and_transfer` names a transfer, but none of the implementations pays families by income rather than by job lost.
- **formal work turning informal**: jobs lost with a work card come back without one, and without the fund. That is a labour reaction, as in India and Thailand.
