# Money between countries: remittances, and money that flees or comes home

Facts: `data/facts/flows.csv` (471 rows: 379 remittance shares, 6 reserve shares and 86 shares of debt held abroad), with first checks in `data/checks/flows.csv`. Sources, methods and effects are in `data/sources/flows.csv`, `data/methods/flows.csv` and `data/effects/flows.csv`. The script is `scripts/data/flows.mjs`. Nothing in the engine reads these yet, so no run changes.

## What landed

**`remittances_in_share_gdp` (188 countries) and `remittances_out_share_gdp` (191)**, mostly for 2025. Both come from the World Bank: `BX.TRF.PWKR.DT.GD.ZS`, and `BM.TRF.PWKR.CD.DT` over `NY.GDP.MKTP.CD` (method `m_remittances_out_share`). The script checks each code against the World Bank's own listing.
- **Receiving most:** Tajikistan 58% of GDP, Tonga 39%, Nepal 32%, Honduras 30%, El Salvador 28%.
- **Sending most:** Luxembourg 19% (its cross-border workers count here), then Kuwait, the UAE and Oman at 9 to 11%.

**Effects:**
- `remittance_host_income`: 0.9, range 0 to 1.5, confidence low. When the countries where migrants work lose 1% of income, the money sent home falls about 1%.
  - The default is ours (method `m_remittances_2009`). In 2009 the real GDP of high-income countries fell 3.4%, and remittances to low- and middle-income countries fell 3.1% in dollars.
  - Frankel 2009 finds about 60% per 1% in a 2005 cross-section (Table 1, PDF p. 19), which he calls "enormous". In his panel with income the effect does not show (footnote 23, PDF p. 10), so the low is 0.
  - The two disagree by a factor of sixty.
- `capital_retrenchment`: direction only, confidence high.
  - In crises, foreigners pull money out and residents bring theirs home, so gross flows shrink on both sides (Broner, Didier, Erce and Schmukler, abstract).
  - In 2008 bank flows were hit hardest. The retrenchment was shorter for emerging economies and larger where countries were more financially integrated (Milesi-Ferretti and Tille, abstract).

The opposite side, remittances rising when the home country is hit, is in the Remittances row of the trait table in `economies.md`. Frankel's abstract finds such smoothing. The World Bank's GEP 2015 shows remittances rising 6.6% in sudden stops, but De et al. 2016 find they don't move against the cycle. That side has no effect row yet.

## Reserves by currency

`reserve_currency_share` for the world, by currency, from IMF COFER for the end of 2026-Q3. These are shares of allocated reserves:
- US dollar 56.3%
- Euro 20.6%
- Yen 5.5%
- Pound 4.7%
- Renminbi 2.1%
- Everything else 10.8% (the Australian and Canadian dollars, the Swiss franc and the rest, added by method `m_reserve_other`)

Since 2025Q3 the IMF assigns every reserve to a currency, so the unallocated share is 0. Instead it publishes how much of the total it imputed itself: 10.89%. The six shares add up to 1, which is the only check. COFER keeps individual countries' reports confidential, so no second source exists.

## Debt held abroad

`public_debt_held_abroad` for 86 countries: the share of the state's gross debt owed to creditors abroad (method `m_debt_abroad_share`).
- **Sources:**
  - 74 come from the World Bank's Quarterly Public Sector Debt, mostly for 2026Q2. They use general government, or central government where that is all there is.
  - 12 European countries that the World Bank lacks come from Eurostat's debt by holder (2025), among them Germany, France, Poland, Belgium and Norway.
- **Examples:** China 6%, Switzerland 6%, Thailand 9%, Japan 12%, Brazil 12%, the UK 19%, the US 23%, Türkiye 24%, Mexico 25%, Italy 36%, Germany 51%, Greece 71%, Mongolia 94%.
- **Second source:** Eurostat, for 16 EU countries, compared at the end of 2025.
  - 7 agree within 3 points.
  - 9 differ, and Eurostat is mostly higher. Sweden 23% against 14%, Ireland 55% against 44%, the Netherlands 49% against 44%.
  - Eurostat counts holders at face value by sector; the World Bank counts creditors by residence at nominal value. That may explain part of the gap, but it is not traced, so the rows stay open.
- Countries without a figure include India, Egypt and Colombia.

## How it was checked

- **Range:** every share is between 0 and 60% of GDP. All 379 pass.
- **IMF balance of payments.** I rebuilt personal remittances from the IMF parts: personal transfers (D752_S1W) plus compensation of employees (D1). I compared them in the newest year both publish.
  - 330 agree within 5%; the median gap is 0.0%. The one difference is Sweden's receipts (+9%), not traced. 48 countries have no IMF figure.
  - **This is not an independent count.** The World Bank builds its series from these IMF data. The agreement shows nothing was lost, and that where the IMF has no figure, the World Bank number is its own estimate. That holds for the 48 rows marked `no_second_source`.
  - The IMF's own total, "personal remittances (supplementary item)" `R1_S1W`, comes back as zeros for most countries. So I didn't use it.

## Not delivered, and why

- **Portfolio holdings by country (IMF PIP, the old CPIS).** The dataflow `IMF.STA:PIP` is open in the IMF API. No contract indicator takes holdings by counterpart country yet. `equity_holdings_abroad` would need a row, by country, with a share of the holder's GDP. I'll propose it when the engine has a cross-border block.
- **Repatriation sizes.** The sources give direction and the kinds of flow most hit, not a number to put in a rule.

## How to repeat

Run `node scripts/data/flows.mjs`. It downloads the three World Bank series with their listings the IMF BOP and COFER queries, the World Bank's public sector debt and Eurostat's debt by holder into `data/raw/flows/`. `RESUME=1` reuses the copies. The 2009 numbers of the method come from WDI `BX.TRF.PWKR.CD.DT` for `LMY`, 2008 and 2009, and `NY.GDP.MKTP.KD.ZG` for `HIC`, 2009.
