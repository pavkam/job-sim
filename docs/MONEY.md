# Money: prices, interest rates and central banks

A design on paper, written on 2026-12-29 at commit 41ec528. Nothing here is built yet. Every source was opened on 2026-12-29. Where only a working paper or an abstract was opened, that is the version named. Numbers marked *ours* are our own arithmetic or judgement.

## 1. What is missing today, checked in the code

The first finding holds. No run reads `inflation`; it is only shown (`src/contract/indicators.ts`). `src/engine` has no price level, policy rate or exchange rate. All money is real, in US dollars of the data year (`src/contract/metrics.ts`, line 1), which is a sound base.

| Where | What the code does | Wrong in sign or size |
| --- | --- | --- |
| `run.ts` `makeAndSell`: `output = min(sales, capacity)` | What can be made beyond what is asked for is simply not made | **Size.** Above about 80% output kept GDP doesn't move (US −5.8% at 80% and 200%, MODEL.md). Part of the saving should make goods cheaper |
| same, `shortage` | When less can be made than is asked for, the goods are missing for every buyer in proportion | **Sign** of inflation: prices should rise and the rate with them, unemployment and inflation together |
| `run.ts` `keepTheBooks`: `interestCost += publicDebt(m−1) × interest_rate_debt` | New debt costs the average nominal rate on all old debt, in a model where everything else is real | **Sign and size.** The real cost is the rate on new borrowing minus inflation. Our facts, 2025: Brazil 10.3% against 5.0% inflation (twice too high); Egypt 11.3% / 14.1%, Nigeria 7.1% / 23.0%, Japan 0.1% / 3.2% (real cost below zero: new debt should shrink, not grow). Türkiye 16.0% / 34.9%, but new debt pays near the policy rate, 38% in December 2025 (CBRT release 2025-61), so its real cost may be above zero. The old average misleads both ways. **Mended on main** where `inflation_expected` is known: new debt costs (1 + rate) / (1 + inflation expected) − 1 |
| wage curve (`movePay`) | Pay falls freely when many look for work | **Size.** Money pay hardly falls, so where inflation is low real pay falls slower than here and fewer jobs come back |
| house prices, home loans, investment | Follow only the share without work | **Size.** An own central bank cuts in a slump and holds them up. Where it can't (euro member, peg, dollars) today's model is closer |
| state answers | Spending of $1 raises GDP by $1.54 in the United States (MODEL.md) | **Size, in part.** Away from the floor a central bank leans against extra demand |
| world run | One channel: exports lost | **Missing**: the US rate moves everybody, a peg imports its anchor's rate |
| household debts | Real, so prices can't change their weight | **Small** (2.4) |

## 2. Prices

**2.1 The rule in use: a Phillips curve with expectations.** Inflation = what people expect + slope × how far work is from normal + pushes from costs and the currency.
- **It is flat in rich countries.** Hazell, Herreño, Nakamura and Steinsson (QJE 2022; working paper read, Griswold Center WP 284, April 2021): "the slope of the Phillips curve is small and was small even during the early 1980s" (abstract). With state and time fixed effects κ is 0.0062 (p. 29, table, column 4). The simpler measure they quote fell from 0.67 (1960–1983) to 0.03 (2000–2019) (p. 1). IMF WEO April 2013, chapter 3: "considerably flatter today than in the past … inflation expectations are much better anchored" (p. 14), "remarkably consistent across countries" in 21 advanced economies (p. 7).
- **What differs between countries is mostly the anchor, not the slope.** Bems, Caselli, Grigoli, Gruss and Lian (IMF WP/18/241, abstract): in emerging markets "longer-term inflation expectations, linked to domestic factors, were the main determinant of inflation", with "significant cross-country heterogeneity". So all countries get the same slope, and high-inflation ones expectations that follow the past more than a target. Weakest part: the IMF's 2018 chapter on it couldn't be opened.

**2.2 The three pushes the user named.**
1. *People without income buy less*: the slope, on the share without work above the start, about −0.2 points of yearly inflation per point (*ours*, section 7).
2. *Companies make more without people*: a share `cost_pass_through` of the pay they save lowers prices; real incomes rise and people buy more (demand term `byPrices`), profits fall by as much. This mends the dead dial. 0.5 (0.2 to 1): on impact only about 0.2 reaches prices, because markups absorb most of a 1% labour-cost shock (Bobeica, Ciccarelli and Vansteenkiste, ECB WP 2235, pp. 22 and 24). In the long run prices follow wages fully (Bernanke and Blanchard, PIIE WP 23-4, table 3, p. 19). Pass-through is smaller for demand shocks in recessions (Hahn, ECB WP 2485, abstract), so the default leans low.
3. *Companies can't make what is asked for*: a shortage raises prices by `shortage_inflation`; real pay falls, the rate rises, the slump deepens. **Ours**, 0.5 (0.2 to 1). No study measures it in this unit. Bernanke and Blanchard (table 3, pp. 19–20) find shortages had "a strong but temporary effect on the price level". Comin, Johnson and Jones (FEDS 2023-075, abstract) find that binding capacity explains half of the rise in US inflation in 2021–22. That half is the check the value must meet.

**2.3 Pay that hardly falls in money terms.** Dickens and others, "How wages change" (JEP 2007; IZA DP 2487 read): "about 8 percent of workers receive nominal wage freezes" (p. 8). An "average of 28 percent of workers are covered by downward nominal rigidity", from 4% in Ireland to 58% in Portugal (ECB Working Paper 697, the same text, p. 21-22). Built as `pay_never_cut`: of a real pay cut the wage curve asks for, that share comes only as fast as inflation erodes pay. At 35% inflation it never binds, at 0% fully: slumps are worse where inflation is low.

**2.4 Debt deflation and waiting to buy: weak evidence, mostly left out.**
- *Debts grow heavier.* Atkeson and Kehoe (AER P&P 2004; Minneapolis Fed staff report read, abstract): in 17 countries over more than 100 years "there is virtually no evidence of such a link", except in the 1930s. Borio, Erdem, Filardo and Hofmann (BIS Quarterly Review, March 2015) agree for goods prices: the link "is weak and derives largely from the Great Depression". "The most damaging interaction appears to be between property price deflations and private debt" (abstract). The model has that channel already (homes, arrears, banks). **So** debts are divided by the price level, and no extra effect is added.
- *People wait for prices to fall.* Bachmann, Berg and Sims (AEJ: Policy 2015; working paper read): at the zero bound a point more expected inflation *lowers* readiness to spend by about 0.5 points, elsewhere "generally small". D'Acunto, Hoang and Weber (RFS 2022; BFI WP 2019-106, p. 20): an announced VAT rise made Germans 3.8 points more ready to buy durables. **Left out**: disputed and small.

## 3. The central bank

**3.1 The rule.** Taylor (1993, p. 202): rate = inflation + 0.5 × output gap + 0.5 × (inflation − 2) + 2. The Fed's page "Policy rules and how policymakers use them" (table, read in its source) adds the balanced approach (twice the weight on the gap), the ELB-adjusted rule (never below the lower bound, and kept low afterwards to make up) and the inertial rule (0.85 × last quarter + 0.15 × balanced). The Monetary Policy Report of February 2025, box 6, uses the unemployment gap: Taylor 1, balanced 2.

**Our rule:** the inertial, ELB-adjusted balanced rule, written as a change from the rate at the start, so that without a shock nothing moves and no neutral rate is needed:
`Δrate(m) = s × Δrate(m−1) + (1 − s) × [1.5 × Δinflation − 2 × Δwithout-work-share]`, rate = `policy_rate + Δrate`, at least `rate_floor`, `s = 0.85^(1/3)` a month. 1.5 is inflation itself plus 0.5. The weights are choices; their range is the published rules.

**3.2 The floor and bond buying.** The lowest rates set: ECB deposit rate −0.50% from 18 September 2019 (ECB key rates table), SNB −0.75% above a threshold (release of 15 January 2015). Below the floor, bond buying gives the shortfall through long rates only (homes, investment), up to `qe_points`. Bernanke (AER 2020, abstract): QE and forward guidance "can provide the equivalent of roughly 3 percentage points of policy space", if the neutral rate is 2–3%. The NY Fed's HLW workbook has r* at 1.09% (US) and 0.17% (euro area) in 2026Q3, so our default is 2. Disputed: Gagnon and others (NY Fed SR 441, p. 16) see 10-year yields fall 91 bp on announcement days, yet not on net since.

**3.3 What the rate moves, per point, sustained.**

| Channel | Size | Delay |
| --- | --- | --- |
| Bank lending rates | ~30% passes in a month, near 100% in the long run (De Bondt, ECB WP 136) | months |
| Home loans | floating at once, fixed only as renewed (`mortgage_rate_fixed_share`). Spending responds more where loans float (Calza and others, ECB WP 1069); payments down 50% → car purchases up 35% (Di Maggio and others, AER 2017) | 0 to years |
| GDP | −0.6% (*ours*, for a rate that fades: US −0.7% after two years, Iacoviello and Navarro p. 239; −0.6% to −0.7% in four of the studies in Ramey 2016, table 1; about −0.5% in the euro area, Peersman and Smets, graph 1). For a rate that stays up it is more, see [how the rate moved in these studies](research/rate_surprises.md) | peak after 3 to 5 quarters in the euro area (Peersman and Smets, ECB WP 91), about 18 months in the US (Ramey, 3.4) |
| Prices | "prices don't change for 22 months" (Romer and Romer, in Ramey table 3.1) | 2 years |
| Home prices | −6.3%, range −1.7% to −10.8% (Williams, FRBSF EL 2015-28, table 1) | 2 years |
| Share prices | +1% per 25 bp surprise cut (Bernanke and Kuttner, NY Fed SR 174) | at once |
| Currency → prices | 1% weaker → +0.13% rich, +0.39% emerging (IMF WP/16/240, p. 13) | 2 years |
| Rate → currency | **no source opened**, open | |
| State, savers | new debt at the new rate, real cost = rate − inflation; deposits follow loan rates | by maturity of the debt |

GDP's −0.6% already holds every channel, so home loans and savers only spread it between countries by the floating share and are never added on top.

## 4. Not every country has one

One mechanism, six variants, set per country in `CountryDefinition.money`, which holds a currency object that brings its rule (`src/engine/model/currency.ts`). IMF Annual Report 2025, appendix II.9 (AREAER, as of 30 April 2025), 195 members: no own legal tender 15, currency board 12, conventional peg 41, stabilized 25, crawling 3, crawl-like 25, band 1, other managed 12, floating 29, free floating 32. Frameworks: dollar anchor 38, euro 25, composite 8, other anchor 11, money aggregate 26, inflation targeting 45, other 42. The US and the euro area stand under "Other" though both aim at 2% (ECB strategy 2021, 3.1: "two per cent … over the medium term", "not … a ceiling"), so the variant can't come from that column alone.

| Variant | Examples (AREAER 2025) | In a slump it can … | Rule |
| --- | --- | --- | --- |
| `target` own rate, floating | Japan, US, UK, Ghana (IT, other managed), Türkiye (IT, crawl-like, dollar in note 5) | cut until the floor, then buy bonds; the currency falls and cushions | 3.1 |
| `union` one rate for many | 20 euro members; also the CFA franc and East Caribbean unions | nothing of its own; prices and pay must fall relative to the others | Country run: the union's rule on its own GDP-weighted gap, so Greece alone moves the ECB by its weight. World run: one rule on the sum of all members, as a channel |
| `peg` currency board or fixed rate | Saudi Arabia and UAE (dollar), Hong Kong (board), Denmark (euro), Bulgaria (board in April 2025; its entry into the euro has to be checked at the ECB) | import the anchor's rate. IMF GCC paper 2025, para 38: the peg "entails matching policy interest rate changes by the Fed" | Δrate = anchor's Δrate. 0 in a country run |
| `basket` rate steered by the currency | Singapore (crawl-like, composite). MAS FAQ 3.5: it "is unable to target both the exchange rate and the interest rate" | let the currency's path slope down | Same rule, working through the exchange rate and pass-through only |
| `dollarised` dollars as money | Ecuador, El Salvador, Panama | nothing: no rate, no currency | No rate of its own. The US rate in a world run |
| `none` no working anchor | money aggregate or other: Nigeria, Argentina (crawling peg, other) | little; a slump that drives money out raises prices | Δrate = 0. Expectations follow past inflation |

**High inflation is a condition, not a variant.** Ghana: rate 18% in November 2025 (BoG MPC release, p. 3), inflation down to 8.0% in October (p. 1). Türkiye: 38% and CPI 30.89% in December 2025 (CBRT). Expectations are weakly anchored there and a weaker currency feeds prices three times as much (0.39 / 0.13), so a slump brings less cheap money. A currency that falls *because of* a slump has no source yet: 0, open.

**Which of our 181 places has which** is the fact `monetary_regime`. It is read from the newer table of the same kind, IMF Annual Report 2026, appendix II.9, as of 30 April 2026 and preliminary by its note 1: target 52, union 41, peg 40, basket 6, dollarised 15, none 42. Since 2025, Egypt, Tanzania and Ukraine have moved to floating with an inflation target. Bulgaria is in the euro area from 1 January 2026 (ECB), though the table still lists its currency board. The second source is Ilzetzki, Reinhart and Rogoff (December 2025), which says only how a currency moves: 125 agree, 15 differ for a stated reason and 6 are open.

## 5. How it fits in

**In the month**: `people → work → money → finance → markets → … → demand → output → state → abroad`. `money` reads last month's gap from `output` (wanted minus capacity, shortage) and this month's share without work, and owns `inflation`, `priceLevel`, `policyRate`, `loanRate`, `mortgageRate`, `realRate`, `exchangeRate`. Readers: `labour` (pay floor, next month), `finance` (home prices, floating payments), `markets`, `demand` (rate term, `byPrices`), `state` (rate on new debt minus inflation, debt over the price level), `abroad`. The standard variant leaves every number as today (golden test).

**Loops.** Slump → lower inflation → lower rate → more demand: damps. Shortage → inflation → higher rate → less demand: damps. Floor → deflation → higher real rate → less demand: feeds itself, kept small by the flat slope, anchoring and bond buying. Smoothing stops swings. Tests: no shock, no movement; `none` with price effects at 0 gives today's numbers. Prices falling over 3% a year for two years (*ours*) sets `Run.beyond`.

**On screen money stays at today's prices** (of the data year). Prices are their own line. Debt over GDP uses money on both sides, so deflation raises it.

**A world run** needs one channel beside trade: the US rate and the dollar. Iacoviello and Navarro (JIMF 2019, p. 233): 100 bp higher "reduces GDP in advanced economies and in emerging economies by 0.5% and 0.8%, respectively, after three years". Pegs and dollar users take the US rate in full, euro members the union's; one month of lag.

**Real cases**, series read from the central banks when the tests are written; jobs drawn as they were, prices and rate left to the model: *Japan 1995–2012* (at the floor, slow deflation, no spiral); *euro area 2010–2015* (one rate, Greece and Spain falling against Germany); *US 2008* (fast cut to the floor, bond buying); *US 2021–2023* (shortage, inflation, rate rises); *Türkiye 2025* (cuts while inflation falls).

## 6. What people see

1. **"Prices"**: "things cost 1.2% less than without the shock", with its (i).
2. **"Central bank rate"** with the floor drawn, and in the country panel "Money: own central bank aiming at 2%" / "euro: one rate for 20 countries" / "tied to the US dollar" / "uses the US dollar".
3. **"What if the central bank did nothing?"** holds the rate still. In the US the gap is the bank's cushion; in Greece almost nothing changes, which teaches what the euro means.

## 7. Effects for `model/effects`

```csv
effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note
phillips_slope,people_without_work,inflation,slope,-0.2,-0.05,-0.6,points of yearly inflation per point without work above the start,0,WLD,hhns_2022|imf_weo_2013_c3,"HHNS WP 284 abstract, p.1 (0.67 in 1960-83, 0.03 in 2000-19), p.29 kappa 0.0062; WEO 2013 ch.3 pp.1,7,14",low,"Conversion to yearly points per point of the share without work is ours. Flat everywhere: countries differ in the anchor, not the slope."
inflation_anchoring,inflation_target,inflation_expected,share,0.8,0.5,0.95,share of expected inflation held at the target each year,0,target,imf_weo_2013_c3|bems_2018,"WEO 2013 ch.3 p.14; IMF WP/18/241 abstract",low,Ours from the direction found; 0.3 (0.1-0.6) where inflation is above 10% or there is no target.
nominal_wage_rigidity,pay_cut_wanted,pay,share,0.28,0.04,0.58,share of wanted real pay cuts that wait for inflation,0,WLD,dickens_2007,"IZA DP 2487 p.8 (8% freezes); section on rigidity measures: 28% average, Ireland 4%, Portugal 58%",medium,Page of the 28% to note; JEP text not opened.
cost_pass_through,pay_saved_by_companies,prices,share,0.5,0.2,1,share of pay saved on kept output that lowers prices,0,WLD,bobeica_2019|bernanke_blanchard_2023|hahn_2020,"Bobeica, Ciccarelli and Vansteenkiste 2019 (ECB WP 2235) PDF p. 22: pass-through from labour cost to prices about 0.4 in Germany, highest in France; PDF p. 24: after a 1% labour cost shock the price-cost markup falls by about 0.8% at once; abstract: lower when inflation is low. Bernanke and Blanchard 2023 (PIIE WP 23-4) Table 3, PDF p. 19: coefficients on wage growth sum to 0.665 within a year, with full pass-through in the long run imposed. Hahn 2020 (ECB WP 2485) abstract: much smaller wage-price pass-through for demand shocks in recessions",low,"Low 0.2 is what reaches prices at once (Bobeica p. 24); high 1 is the long run that Bernanke and Blanchard impose. Default 0.5 leans low because a slump with low inflation is when pass-through is smallest (Bobeica abstract, Hahn abstract). Euro area and US only."
shortage_inflation,demand_not_met,inflation,slope,0.5,0.2,1,points of yearly inflation per % of demand that can't be met,0,WLD,team_model|bernanke_blanchard_2023|comin_johnson_jones_2023,"docs/MONEY.md 2.2 (ours). Checks: Bernanke and Blanchard 2023 Table 3 and text, PDF pp. 19-20: shortages measured by Google searches, coefficients sum to 0.018 (not significant) but jointly significant, read as a strong but temporary effect on the price level; Comin, Johnson and Jones 2023 (FEDS 2023-075) abstract: binding capacity constraints explain half the rise in US inflation in 2021-22",low,"Ours: no study gives points of inflation per % of demand unmet, because shortages are measured by search indices or by a model. A run of 2021-22 should give about half of the rise in US inflation from this channel (Comin, Johnson and Jones); if it does not, the slope is wrong."
rate_rule_unemployment,people_without_work,policy_rate,slope,-2,-2,-1,points of rate per point of the unemployment gap,0,target,fed_policy_rules|fed_mpr_2025_02,"Fed page, table of rules; MPR Feb 2025 box 6",high,"A choice, not a finding: balanced (2), Taylor (1)."
rate_rule_inflation,inflation,policy_rate,slope,1.5,1.5,1.5,points of rate per point of inflation,0,target,taylor_1993|fed_policy_rules,"Taylor 1993 p.202 eq. 1",high,1 to match inflation plus 0.5 above it. A choice.
rate_smoothing,policy_rate,policy_rate,share,0.85,0.85,0.85,weight on last quarter's rate,0,target,fed_policy_rules,"Fed page, inertial rule",high,0.947 a month. A choice.
rate_floor,policy_rate,policy_rate,level,0,-0.005,0,lowest policy rate,0,WLD,ecb_key_rates|snb_2015_01,"ECB key rates table (DFR -0.50 from 2019-09-18); SNB release 15 Jan 2015 (-0.75% above threshold)",high,-0.005 where a bank has set rates below zero.
qe_points,rate_below_floor,long_rates,points,2,0.5,3,most points of rate cut bond buying can stand in for,0,target,bernanke_2020|gagnon_2010,"AER 110(4) abstract; NY Fed SR 441 p.16 and p.28 (term premium -38 to -82 bp)",low,"Disputed. 3 needs a neutral rate of 2-3%; HLW r* 2026Q3 is 1.09% US, 0.17% euro area."
loan_rate_pass_through,policy_rate,loan_rate,share,0.3,0.15,0.5,share of the gap to the policy rate closed each month; 100% in the long run,0,WLD,debondt_2002,"ECB WP 136 abstract",medium,
rate_on_gdp,policy_rate,gdp,semi_elasticity,-0.006,-0.003,-0.015,share of GDP per point of rate,18,WLD,ecb_eb_2023_3|iacoviello_navarro_2019|ramey_2016,"ECB EB 3/2023 box 6 (2 points of growth in each year of 2022-25, for a rate that stays up); JIMF 95 p.239 (US -0.7% after 2 years); Ramey Handbook table 1 p.99",medium,"Per point is ours, for a rate that fades. Spread to spending and investment by the floating share of home loans (Calza and others: direction only)."
rate_on_house_prices,policy_rate,house_prices,semi_elasticity,-0.063,-0.017,-0.108,share per point of rate,24,WLD,williams_2015|jst_2015,"FRBSF EL 2015-28 table 1",medium,
rate_on_share_prices,policy_rate,share_prices,semi_elasticity,-0.04,-0.02,-0.06,share per point of surprise,0,USA,bernanke_kuttner_2005,"NY Fed SR 174 abstract (+1% per 25 bp cut)",medium,Low and high are ours. For the share market.
exchange_rate_pass_through,exchange_rate,prices,elasticity,0.13,0.05,0.25,share of a currency fall in prices after two years,24,HIC,carriere_swallow_2016,"IMF WP/16/240 p.13",medium,Low and high are ours.
exchange_rate_pass_through,exchange_rate,prices,elasticity,0.39,0.2,0.5,same,24,EME,carriere_swallow_2016,"IMF WP/16/240 p.13 (emerging Europe about 0.5)",medium,
us_rate_abroad,us_policy_rate,gdp,semi_elasticity,-0.005,-0.003,-0.008,share of GDP per point of US rate,36,HIC,iacoviello_navarro_2019,"JIMF 95 p.233",medium,Range ours.
us_rate_abroad,us_policy_rate,gdp,semi_elasticity,-0.008,-0.005,-0.012,same,36,EME,iacoviello_navarro_2019,"JIMF 95 p.233",medium,Range ours.
```
`applies_to: target` stands for the regime and needs that key in the effects reader. Facts needed: `policy_rate`, `inflation_target`, `monetary_regime`, `anchor_currency`, `mortgage_rate_fixed_share`, `inflation_expected`, and `union_gdp_weight` for members.

## 8. Disputed, and left out

**Disputed:** how flat the slope is and whether it steepens when demand runs hot; how much QE does; whether state spending does more at the floor; the neutral rate; how far cheaper production reaches buyers.

**Left out:** waiting to buy and extra debt deflation (2.4), money supply and reserves, world energy and food prices, a currency modelled from scratch, a state that prints money to pay debt.

**Step 2, once step 1 was agreed**, one landing each: (1) the money mechanism with today's numbers; (2) facts; (3) real interest on state debt; (4) prices and the pay floor; (5) the rule and its channels; (6) US and union channels in the world run; (7) the screen.
