# From theory: failures, banks, investment, homes

A plan for the lead and the architect. Each rule comes from accounting or theory. Its size comes from the country's own facts. Behaviour numbers are few and carry a range. Studies and the crises are kept apart as tests.

## 1. Companies that fail
- Rule: a company fails when what it earns no longer covers what it owes in a year. Coverage $c = \pi / s$, with $\pi$ its operating profit and $s$ its interest plus repayments.
- Companies differ, so $\ln c$ is spread with width $\sigma$ around the country's mean. The share of company debt in failure is $\Phi\big((\ln s_t - \ln \pi_t)/\sigma\big)$, with profits $\pi_t$ falling as in the run and $s_t$ moving with the lending rate.
- Facts:
  - company debt (have, IMF GDD).
  - the companies' debt service ratio (have for 17 countries, BIS; elsewhere debt × lending rate + debt ÷ maturity, marked).
  - the profit share, 1 − labour_share (have, ILO, modelled).
  - the lending rate (World Bank FR.INR.LEND, to read).
  - the share of company debt owed to banks (ECB MFI loans to companies, or BIS; to read).
- Behaviour, one number with a range: $\sigma$, from the share of company debt at coverage below 1 in normal years (ECB/OECD firm data, to open).

## 2. Households that fail
- Rule: a household fails when income after what it must spend falls below its debt service and its savings are used up.
- In work: income falls with pay. Out of work: benefit, then nothing. Savings run out after savings_months (have, 219 countries).
- Facts:
  - mortgage and consumer debt (have).
  - household debt service ratio (have for 17, BIS; elsewhere from debt, rate and maturity, marked).
  - savings_months and liquid_savings_months (have).
  - replacement rates of benefits (have, in the welfare files).
- Behaviour: the share who stop paying although they could (price_fall_alone, have).

## 3. Banks that lend less
- Rule: loans ≤ capital ÷ required ratio. Losses = bad loans × loss given default (bank_loss_given_default, have) and come out of capital. Once capital is below the required ratio plus buffer, lending shrinks to fit, apart from what banks raise or the state puts in (rescues, have).
- Facts:
  - bank capital to assets or regulatory capital to risk-weighted assets (World Bank GFDD, IMF FSI; to read).
  - the required minimum and buffers (Basel III, 8% + 2.5%; a rule, by country where the regulator publishes more).
- Behaviour: the months banks take to close a gap, and the part closed by fewer loans rather than new capital (range from bank studies).
- This replaces credit_tightening and credit_threshold.

## 4. Investment of companies
- Rule (stock adjustment): wanted capital $K^* = v\,\hat Y$, with $v$ = capital_output_ratio (have, PWT 11.0, 180 countries) and $\hat Y$ the sales companies expect. Investment $I = \delta K + (K^* - K)/T$, with $\delta$ = depreciation_rate (have, PWT, 180).
- When sales fall for good, investment first falls by much more than sales (the gap), then settles at $\delta K^*$, 1% per 1%. The first drop and the later calm come by themselves.
- Facts: as above, and the business share of investment (have).
- Behaviour: how fast expectations follow sales ($\hat Y$ as a slow average, months) and $T$, the years to close the gap; ranges from studies. The 1.20 and 1.11 become a test.
- Caution: with $v$ = 3.2 and $T$ = 2 years, a 1% lasting fall in sales cuts investment by about 8% in the first year. Slow expectations damp that, so the test against 2.5 matters.

## 5. Homes
- Rule: a stock of dwellings $H$ wears out at $\delta_H$. Wanted $H^*$ follows households and what they can pay. New building $= \delta_H H + (H^* - H)/T_H$, repairs $\approx \delta_H H$.
- Facts:
  - the dwellings stock, % of GDP (Eurostat nama_10_nfa_bs N111N, BEA for the US; to read; also needed for housing wealth).
  - wear of dwellings (consumption of fixed capital on dwellings ÷ stock, Eurostat; to read).
  - households (have, in population).
- Behaviour: how wanted space follows income (income elasticity, range from studies) and $T_H$.

## Not in it
Facts that differ by country and that the rules read through these facts, such as Norway's fund: what the state can spend without borrowing is in its budget rule, not here.
