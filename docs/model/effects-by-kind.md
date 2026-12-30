# Where each number comes from: every effect by kind

## In plain words

The engine should calculate from theory and accounting, sized by each country's own facts ([the decision](../decisions/theory-first.md)). This page lists every effect a run reads by how much it moves GDP and jobs, and says what kind it is. It shows which fitted lines go first, what replaces them, and which country facts ought to matter but don't yet. It is kept true with every landing that replaces a row.

How measured: each of the 233 effects a run reads (EVIDENCE_ONLY left out), moved alone from its low to its high. USA, DEU and IND, all groups lose 5% of jobs a year in 2027–28, 80% of output kept, month 60. The figure is the larger swing of the three countries, in points of GDP and of jobs. Defaults give GDP −7.4 / −5.4 / −5.1 and jobs −10.6 / −9.7 / −3.0. 92 effects move either by more than 0.005 points; the other 141 move neither (most are only in the (i), or show only unrest, health or crime).

Kinds: **a** accounting or a rule written down (law, a central bank's rule); **b** theory sized by the country's own facts; **c** a behaviour number with a meaning of its own (one number, a range, a study); **d** a line fitted to old data, or our own guess at one.

## The 45 that move most

| Effect | GDP | jobs | Kind | What it is |
|---|---|---|---|---|
| `jobs_per_output_years` | 3.2 | 4.4 | **d** | Okun-type elasticity of jobs to output, 5 years |
| `credit_tightening` | 5.2 | 1.9 | **d** (ours) | investment falls per point of bad loans above a threshold |
| `rate_on_gdp` | 4.7 | 2.2 | **d** | GDP per point of real rate, from VARs |
| `labour_demand_elasticity` | 2.5 | 4.2 | c | jobs per 1% lower pay (Lichter meta) |
| mortgage_arrears_without_work | 4.7 | 1.7 | **d** (ours) | share of home loans of the jobless that fall behind |
| `wage_curve` | 4.4 | 1.9 | c | pay against local unemployment (high confidence) |
| automation_cost_share_ai | 3.7 | 0.3 | c | what AI costs per dollar of pay it replaces: a story setting |
| house_price_unemployment | 2.6 | 1.0 | **d** (ours) | house prices per point of unemployment |
| `mpc_by_band` | 2.3 | 1.0 | c, ought to be b | spent of a lost dollar, by income tenth; the same in every country |
| `phillips_slope` | 2.4 | 0.9 | **d** | inflation per point of unemployment |
| price_fall_alone | 2.2 | 0.8 | c | borrowers in work who default on price alone |
| jobs_per_output_years_building | 1.0 | 1.8 | **d** | as jobs_per_output_years, building |
| mortgage_default_unemployment | 1.9 | 0.7 | c | the equity fall that equals losing a job (double trigger) |
| informal_still_looking | 2.0 | 0.0 | c (ours) | informal workers who hold pay down |
| support_counts_from | 0.8 | 1.2 | c (ours) | support below this counts as no income |
| jobs_per_output_years_industry | 0.7 | 1.2 | **d** | as above, industry |
| precautionary_saving_rise_later | 1.1 | 0.5 | **d** | saving per point of unemployment, years 1–5 |
| profit_payout_households | 1.1 | 0.5 | c, ought to be a | share of profits reaching households: one EU number, though sector accounts give it per country |
| lasting_pay_loss | 1.4 | 0.2 | c | earnings lost years after a layoff (high) |
| inflation_anchoring | 1.1 | 0.4 | c | |
| credit_threshold | 1.1 | 0.4 | **d** (ours) | with credit_tightening |
| phillips_kink | 1.0 | 0.4 | **d** (ours) | where prices stop falling |
| qe_points | 0.9 | 0.4 | c | |
| fisher_consumption_elasticity | 0.9 | 0.4 | c, ought to be b | debt deflation; by theory from each country's household debts |
| loan_default_unemployment | 0.8 | 0.3 | **d** (ours) | other loans failing per point of unemployment |
| rate_rule_output_gap | 1.0 | 0.1 | a | the bank's rule |
| pay_adjust_months / jobs_adjust_months | 0.2 / 0.2 | 0.9 / 0.2 | c (ours) | speeds |
| informal_pay_crowding | 0.6 | 0.3 | c | |
| spending_cut_* (24) | 0.6 at most | 0.2 | c | budgets by tenth are country facts (b); the elasticities are pooled |
| jobs_per_output_first_year | 0.5 | 0.2 | **d** | |
| construction_cut_homes_* (4) | 0.5 at most | 0.2 | **d** | building fitted to income |
| return_to_workforce, exit_workforce | 0.2 | 0.4 | c | flows; ought to be b from participation_rate |
| rate_floor | 0.3 | 0.1 | a | |
| cost_price_pass_through | 0.3 | 0.1 | c | |
| mpc_dividends | 0.2 | 0.1 | c | |
| office_loan_default_vacancy, office_vacancy_jobs | 0.3 | 0.0 | **d** (ours) | |

Below these, nothing moves GDP or jobs by more than 0.2 points, tiers, health, unrest and crime included.

## The ten largest of kind d, and what replaces them

| d | Replaced by (theory) | Country facts it needs | Have |
|---|---|---|---|
| 1. jobs_per_output_* (4 rows) | Labour demand from the production function: with capital fixed in the short run, jobs follow output by 1/(labour share); over years capital adjusts (row 9). Firms keep some people (hoarding) at a cost: one speed (c). | labour_share, capital_output_ratio, depreciation_rate, sector_value_added | labour_share read; **capital_output_ratio and depreciation_rate held, unread** |
| 2. credit_tightening + credit_threshold | Banks lend up to capital over the required ratio; losses = bad loans × loss given default come out of capital; lending shrinks to fit. One speed (c). | bank capital ratio, banks' share of company debt, NPL | NPL read; **bank capital to read** (WB GFDD / IMF FSI) |
| 3. rate_on_gdp | The rate works through what it moves: debt service of households (cash), the user cost of capital in investment (row 9), homes (row 8), and the exchange rate. No reduced form on top. | household_debt_service_ratio, company_debt_service_ratio, capital_output_ratio, government_bond_yield_10y | **all four held, unread** |
| 4. mortgage_arrears_without_work, loan_default_unemployment | A household falls behind when income after needs is below debt service and its liquid savings are used up; companies fail when profits no longer cover debt service, Φ((ln s − ln π)/σ). σ is the one behaviour number. | liquid_savings_months, mortgage_share, homeowner_share (all by group), household_debt_service_ratio, company_debt, company_debt_service_ratio, benefits | **all held, unread**, except company_debt (read) |
| 5. house_price_unemployment | Price = rent ÷ (rate − growth + upkeep) (user cost): prices follow rents, which follow incomes, and the long rate. | government_bond_yield_10y, rent share of budgets, home_ownership_rate | **bond yield and ownership held, unread**; rents in budgets (read) |
| 6. phillips_slope + phillips_kink | Prices follow unit labour costs: pay (wage_curve, c) over output per worker, times a markup; cost_price_pass_through and inflation_anchoring stay as c. The kink goes: downward rigidity is already in the wage curve's floor. | labour_share, import share of consumption | read |
| 7. precautionary_saving_rise_later | Buffer stock: households rebuild liquid savings towards a target number of months of income, the target rising with the chance of losing a job. | liquid_savings_months by group, job_finding_rate, unemployment_rate | **liquid savings held, unread**; the others read |
| 8. investment_response_wait / _long | **Done.** Capital of each kind of business follows the sales it expects, and what it invests closes the gap. The old numbers are tests. | capital_per_value_added, business_capital_to_gdp, state_investment_share_gdp | **read** |
| 9. construction_cut_homes_* | Stock of dwellings: new building = δ_H·H + (H* − H)/T_H, H* from households and incomes . | dwellings stock and its wear | **to read** (Eurostat N111N, BEA) |
| 10. office_loan_default_vacancy, office_vacancy_jobs | Folded into 4 (company debt service against rents). | as 4 | as 4 |

Done: what companies invest followed GDP by `investment_response_long` and `investment_response_wait`, a line drawn through 37 European countries. It follows now from the capital that sales need ([Investment](companies.md#investment)), with two behaviour numbers (c): `sales_expected_months` and `capital_gap_months`.

Done: how many take informal work was `informal_absorption_share`, 0.4 in every country, the largest effect of all (7.8 points of GDP, 11.9 of jobs). It is a test now. Who takes informal work follows from the country's own informal share, how fast people find work, its benefits and what informal work still pays ([People take what leaves them more](work.md#people-take-what-leaves-them-more)). One behaviour number is left, `nonwork_time_value` (c).

Kind c that ought to be b, by influence: **mpc_by_band** (from liquid_savings_months and income_share_by_band: a household with no buffer spends what it loses), profit_payout_households (sector accounts per country), fisher (household debts), the workforce flows (participation_rate, pension_age).

## Country facts that ought to matter by theory and move nothing now

| Fact | Should matter because | Why it doesn't now | Fixed by |
|---|---|---|---|
| government_balance, public_debt | A state deep in debt cuts sooner (fiscal rule), and pays more to borrow | No fiscal rule; the rate on new debt doesn't depend on debt | A fiscal rule, and a risk premium on debt held abroad (public_debt_held_abroad, held, unread) |
| government_spending (level) | Bigger states have bigger automatic stabilisers | Only changes matter; benefits scale with the run, the size of the state isn't read for stabilisers | taxes by band (tax_share_by_band, held, unread) give the stabiliser |
| gini (at the start) | Unequal countries spend a smaller share of a lost dollar on average | Spending reads income_share_by_band, not Gini; Gini is only in unrest | it is right that Gini itself isn't read twice; mpc_by_band from savings (above) is the fix |
| long_term_unemployed_share | Long queues find work more slowly | Job finding doesn't depend on time out at the start | job_finding by duration, sized by this fact |
| liquid_savings_months, mortgage_share, homeowner_share, equity_holding_share (by group) | Who can bear a lost job | Held, unread | rows 4 and 7 |
| household_debt_service_ratio, company_debt_service_ratio | Failures and the rate's force | Held, unread | rows 3 and 4 |
| capital_output_ratio, depreciation_rate, sector_investment_share | Investment and capacity | Held, unread | rows 1 and 8 |
| wealth_by_asset, wealth_share_by_band, equity_share_by_band, stock_market_cap_share_gdp, equity_price_per_profit | Spending from wealth; losses of owners | Held, unread (the wealth effect waits for housing_wealth_to_gdp) | wealth, in the plan for claims across borders |
| government_bond_yield_10y | Long rate for homes and the state's interest | Held, unread | rows 3 and 5 |
| public_debt_held_abroad, remittances_in/out_share_gdp | Interest and money leaving or arriving | Held, unread | the claims plan; workers from abroad |
| net_fuel/metal/food_exports_gdp, resource_rents_share_gdp, tourism_receipts_share_gdp | How exports and the state's income move | Held, unread | the world run's prices; funds (Norway) |
| self_employed_share, participation_rate, population_by_age | Who can fall into informal work, leave or come back | Held, unread | informal absorption; workforce flows |
| tax_share_by_band, consumption_share_by_band, income_source_by_band | Taxes and spending by tenth | Held, unread | the household rows (step 3) |

## Order of the work
1. Done: informal work from the country's own informal share and what it still earns when many crowd in; who takes it follows from what else they have (benefit, informal work, a job from the state).
2. Household cash flow (rows 4 and 7, and spending from savings instead of one share spent by tenth).
3. One capital stock: investment (row 8, done), then what companies can make bound by people and by capital, then jobs (row 1).
4. Banks by capital (row 2) and company failures, with the rescues.
5. Wealth and profits, then the rate through its channels (row 3) and prices from unit labour costs (row 6).
6. Homes (rows 5 and 9).
Each piece replaces its old rows completely, and the old number goes to the tests held apart, never refitted. No rule counts the same thing twice while old and new stand side by side: each landing says what it switched off.
