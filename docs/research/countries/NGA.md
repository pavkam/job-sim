# Nigeria: how a job shock moves

Every number below was read on 2026-12-29 in the source named next to it. Facts that code reads are made by `scripts/data/countries_sau_nga.mjs` from the downloads and go to `data/facts/countries_sau_nga.csv` once somebody else has checked them; sources in `data/sources/countries_sau_nga.csv`, methods in `data/methods/countries_sau_nga.csv`. Section 4 lists what could not be opened.

## 1. The channels, and what hardly exists here

1. **Almost all work is informal.** 93.0% of the employed worked informally in the second quarter of 2024; unemployment was 4.3%, 5.2% in towns and 2.8% in the countryside (statistics bureau, Labour Force Statistics Q2 2024, pp. 9 to 12). So a shock will mostly show up as lower earnings, not as job losses on a register.
2. **Oil earns the dollars and much of the state's money.** Crude oil was 55.7% of goods sold abroad in 2025, N47.43 trillion of N85.13 trillion; goods other than oil and gas were only 15% (statistics bureau's foreign trade figures, as reported by Nairametrics). Oil brought 35.3% of the money paid into the federation account in 2025, from 29.5% to 40.2% a quarter (central bank, economic reports 2025; section 4 says how the year was added up). In 2023, of US$30.85 billion the state received from oil and gas, US$20.74 billion went into the federation account (NEITI, 2022–2023 report, section 5.2).
3. **The naira floats, and it fell.** A dollar cost 645 naira on average in 2023, 1,479 in 2024 and 1,518 in 2025 (World Bank, official exchange rate). Our `monetary_regime` (IMF) has no anchor, and prices rose 23.0% in 2025 (our `inflation`, World Bank). We expect an oil shock to reach families mostly through prices.
4. **Money from relatives abroad.** Personal remittances received were 7.8% of GDP in 2025 and 8.8% in 2024 (World Bank). They cushion a household's job loss.
5. **Most homes are owned, but towns rent.** 70.4% of households own their home: 80.1% in the countryside, 49.1% in towns (statistics bureau, General Household Survey panel wave 5, 2023/24). A survey of Lagos found 72% renting (EUAA country focus, January 2026, section 3.5). Under the [Lagos State Tenancy Law 2011, sections 1 and 4](https://lagosstatemoj.org/wp-content/uploads/2020/12/Tenancy-Law-2011.pdf#page=4), sitting monthly tenants can pay up to six months in advance. Sitting yearly tenants and new tenants can pay up to a year. The law excludes Apapa, Ikeja GRA, Ikoyi, Victoria Island and specific institutional and emergency housing. The 12 months in the record describe one local case.

**Hardly there:** unemployment insurance (none was found; our `benefit_coverage` from the ILO is 0); severance set by law (section 2).

## 2. How it works

- **Losing work.** The Labour Act sets only a procedure for redundancy: tell the union, last in first out, and the employer "shall use his best endeavours to negotiate redundancy payments" (Labour Act, section 20, as quoted by Mondaq). No amount is set.
- **Pension savings as a jobless fund.** Employers pay at least 10% of pay and workers at least 8% into the worker's own retirement savings account (Pension Reform Act 2014, section 4 (1)). Someone who loses a job and has not found another after four months may take out up to 25% of it (section 7 (2)). No other payment owed by law to a laid-off worker was found. How many workers have such an account was not opened.
- **Support for families.** Cash transfers to poor households were reported in the news; no figure from the government was opened, so none is given here.
- **State income.** Taxes were 9.7% of GDP (our `tax_revenue`, OECD); public debt is 36.1% of GDP (our `public_debt`, IMF). How the federation account is shared between the levels of government was not opened.
- **Money.** See channel 3. The central bank's policy rate is not in our data (no BIS figure).

## 3. Real shocks to test against

| Shock | What happened | Source |
| --- | --- | --- |
| 2023–24 naira | 645 naira a dollar in 2023, 1,479 in 2024 | World Bank |
| 2025 oil | Oil's share of the federation account between 29.5% and 40.2% a quarter; Q4 oil income N3.47 trillion | Central bank, economic reports 2025 |

The test for the code: a fall in the oil price should first cut the state's income and the naira, then raise prices; job losses should mostly appear as lost informal earnings.

## 4. What our data has wrong or guessed, and what could not be opened

- Our `benefit_months` 9 and `benefit_replacement` 0.59 are fills from other countries, but there is no unemployment insurance here. They should be 0, or read as the 25% pension withdrawal.
- Our `exports` and `imports` for Nigeria are from 1960: the World Bank has no newer value, and the newest one it has was taken. Told the owner.
- `informal_share` 0.928 (ILO) agrees with the statistics bureau's 93.0%.
- The federation account for 2025 adds four quarters. The third-quarter report could not be found, so its totals are worked back from the changes in the fourth-quarter report. All quarters are provisional.
- Home ownership counts households, so it is high because of the countryside.
- We checked the [2011 Lagos Tenancy Law and federal deficit rule](../stored_sources.md) on 2 January 2027. The federal deficit baseline under section 12(1) is 3% of estimated GDP. Parliament can set another sustainable percentage for the year. Finance Act 2020, section 61, allows specific exceptions including war, severe danger to public order and pandemics or disasters. We could not verify both assent and commencement of a replacement tenancy law. The Labour Act and the statistics bureau’s foreign trade report were available only in accounts of them. The IMF staff report, national cash transfer figures and the central bank’s third-quarter 2025 report remain unverified.

## 5. Table for the code

| Block | Variant | Settings (facts) | Source, place | How sure | Our judgement? |
| --- | --- | --- | --- | --- | --- |
| labour | mostly informal | `informal_share` 0.93 | statistics bureau LFS Q2 2024; ILO | high | no |
| support | none, but pension withdrawal | 25% of the pension account after four months | Pension Reform Act 2014, s. 7 (2) | high for the rule, low for how many have an account | the form is ours |
| pensions | personal accounts | `pension_contribution_rate` 0.18 | Pension Reform Act 2014, s. 4 (1) | high | no |
| housing | owners in the countryside, renters in towns | `home_ownership_rate` 0.704, `rent_advance_months_max` 12 (Lagos, 2011, sitting yearly or new tenant) | statistics bureau GHS wave 5; Lagos Tenancy Law | high; medium for rent | no |
| exports | oil | `goods_export_share` oil 0.557 | statistics bureau via Nairametrics | medium: a news report of the figure | no |
| state income | oil | `resource_share_revenue` 0.353 | central bank, economic reports 2025 | medium: provisional, one quarter worked back | no |
| money | float, high inflation | none | World Bank; IMF | high | no |
| households | remittances | 7.8% of GDP | World Bank | high | no |

What we can't say yet: how many workers have a pension account, how cash transfers reach families after a shock, and how the federation account is shared.
