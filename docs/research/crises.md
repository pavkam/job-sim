# Testing the country rules against past crises

The [seven comparisons](../../src/engine/crises.ts) cover Greece, Spain, the United States, Germany, Brazil, Thailand and Saudi Arabia. The five additional case histories below include Nigeria. Jobs grew in every observed Nigerian year, so that episode gives the job-loss rule no shock to follow. The original cases and industry breakdowns remain in [the historical records](../../model/past/).

The tables below record the original experiments. See [the latest comparison](../model/bench/latest.md) for the current model.

## What happened, by year

Units: jobs and GDP are the change from the year before in %; the rest are levels in % (of GDP where it says so). The state's **income** is the IMF's total revenue, oil included. It is shown here only, because the contract's `tax_revenue` counts taxes alone.

| | Jobs | Unemployed | GDP | Prices | Policy rate | Debt (GDP) | Spending (GDP) | Income (GDP) | Farm jobs | Informal |
|---|---|---|---|---|---|---|---|---|---|---|
| DEU 2008 | +1.3 | 7.5 | +0.9 | 2.6 | 2.50 | 65 | 44.4 | 44.2 | 1.6 | – |
| DEU 2009 | **−0.3** | 7.9 | **−5.6** | 0.3 | 1.00 | 72 | 48.3 | 45.1 | 1.6 | – |
| DEU 2010 | +1.0 | 7.0 | +4.1 | 1.1 | 1.00 | 81 | 48.1 | 43.7 | 1.6 | – |
| BRA 2014 | +1.3 | 6.8 | +0.5 | 6.3 | 11.75 | 62 | 41.4 | 35.2 | 9.3 | 40.7 |
| BRA 2015 | −0.2 | 8.5 | −3.5 | 9.0 | 14.25 | 72 | 46.2 | 36.9 | 9.3 | 40.4 |
| BRA 2016 | **−2.1** | 11.6 | −3.3 | 8.7 | 13.75 | 77 | 45.5 | 37.5 | 9.8 | 36.9* |
| BRA 2017 | +0.2 | 12.8 | +1.3 | 3.4 | 7.00 | 83 | 44.3 | 36.3 | 9.2 | 38.2 |
| THA 1997 | +1.6 | 0.9 | −2.8 | 5.6 | – | 40 | 21.6 | 20.0 | 45.3 | – |
| THA 1998 | **−1.8** | 3.4 | **−7.6** | 8.0 | – | 50 | 23.9 | 17.6 | 46.4 | – |
| THA 1999 | +1.4 | 3.0 | +4.6 | 0.3 | – | 57 | 26.5 | 17.5 | 44.3 | – |
| NGA 2015 | +2.5 | 4.1 | +2.7 | 9.0 | 11.00 | 15 | 7.8 | 5.1 | 44.8 | – |
| NGA 2016 | +2.6 | 4.5 | −1.6 | 15.7 | 14.00 | 17 | 6.9 | 3.6 | 44.8 | – |
| NGA 2017 | +2.6 | 4.8 | +0.8 | 16.5 | 14.00 | 18 | 8.5 | 4.7 | 44.6 | – |
| SAU 2015 | +3.9 | 5.6 | +4.7 | 1.2 | – | 5 | 38.5 | 23.6 | 4.4 | – |
| SAU 2016 | +4.5 | 5.6 | +1.7 | 2.9 | 2.00 | 12 | 33.3 | 20.1 | 4.2 | – |
| SAU 2017 | −0.5 | 5.9 | +1.2 | −0.9 | 2.00 | 16 | 30.9 | 22.4 | 3.9 | – |

\* Brazil's informal share changes survey in 2016 (PNAD, then PNAD Contínua). The drop from 40.4 to 36.9 is that break; from 2016 to 2018 it rises 1.8 points within one survey.

Sources:
- ILO modelled jobs and workforce (`ilostat_modelled_2026nov`) and farm jobs (method `m_agri_share_crises`).
- ILO informal employment from national surveys.
- World Bank GDP at constant prices and consumer prices.
- IMF WEO spending, revenue and debt.
- OECD Global Revenue Statistics for taxes.
- Brazil and Nigeria use IMF MFS policy rates. Germany uses the ECB rate at year end (`m_policy_rate_year_end`). Greece, Spain, the US and Saudi Arabia use the [December policy rates](rate_dates.md) published by the BIS.
- World Bank bad loans (FB.AST.NPER.ZS, nonperforming loans to gross loans) for Brazil, Nigeria and Saudi Arabia, checked only for range.
- Bad loans for Germany 2007-11 and Thailand 1998-2000 from the World Bank's Global Financial Development Database (GFDD.SI.02), because WDI has none.
  - Thailand peaks at 42.9% in 1998, then 38.6% and 17.7%. Kawai and Takayasu's monthly table gives 38.5% for December 1999 (agrees) and 44.0% for January 1999.
  - Thailand 1996 (11.5%, commercial banks) is from their text; nothing has 1997.
  - Germany (2.7% to 3.3%) is checked against the ECB's banking data, which runs 0.6 to 1.4 points lower because it divides by bonds as well as loans.
- Household consumption (share of GDP), pay and bad loans are in the records but not in the table.

**The job losses that start a run.** The comparison makes the model's jobs follow the real ones, so these are the inputs:
- Germany −0.3% in 2009, back the next year.
- Brazil −0.2% in 2015 and −2.1% in 2016.
- Thailand −1.8% in 1998.
- Saudi Arabia −0.5% in 2017 and −0.2% in 2018.
- **Nigeria none.** The ILO's modelled jobs grow 2.6% every year, and the ILO's survey-based series for Nigeria has only 7 years between 2011 and 2019. The IMF's rate for 2018 is 22.6%, against the ILO's 5.1%; that gap is not traced. Nigeria can test the state's income and prices, not the job rules.

## What the model should show if the rules are right (written before any run)

1. **Germany: short-time work.** In May 2009, 5.4% of workers were on short-time work, falling to 2.3% by April 2010 (Boeri and Brücker, IZA DP 5635, PDF p. 25). Their firm-level estimate is 435,000 jobs saved (p. 41). Boysen-Hogrefe and Groll (abstract) give more weight to wage restraint and flexible hours than to short-time work.
   - With jobs following the real −0.3%, unemployment should rise less than one point, as it did (7.5 to 7.9).
   - GDP fell 5.6%. A model that moves output only through lost jobs will show far less. If it does, the missing channel is hours, not a wrong rule.
   - The rich-country rule (state spending flat) should give spending roughly unchanged in real terms. The data: about +3%.
2. **Brazil: a developing country whose state did not cut.** `state_spending_elasticity_developing` (0.5) predicts real state spending falls by about half of GDP's fall in 2015-16, about −1.7% a year. The data say real spending rose about 8% in 2015. **Brazil should fail this rule**, That is a finding, not a reason to refit the rule. Why Brazil's spending rose was not looked up. Informal work: written before the rule changed. The model now sends `informal_absorption_share` (0.4) of formal job losses into informal work, scaled by `informal_share` (about 40% in Brazil), so it should show a rise. The survey shows +1.8 points from 2016 to 2018. Unemployment should rise about as fast as jobs fall (6.8 to 12.8 in the data).
3. **Thailand: the peg broke.** The model can't move exchange rates, so it should **understate** the 1998 price rise (8%) and the fall of output (−7.6% with jobs only −1.8%). Farm jobs rose from 45.3% to 46.4% in 1998 and fell back in 1999. That is the "back to the village", and a model with a farming fall-back should show a rise of about a point. Real state spending rose about 2%, against the developing rule's cut.
4. **Nigeria: oil income.** The state's income fell from 7.8% to 3.6% of GDP (2014-16) and spending from 9.5% to 6.9%: about −16% and −13% in real terms. The developing rule, fed GDP −1.6%, predicts only about −0.8%. If the commodity-exporter trait is right, the state's income should carry the cut, and prices (15.7% in 2016) should rise far more than pass-through alone gives.
5. **Saudi Arabia: oil and foreign workers.** Income fell from 35.2% to 20.1% of GDP and real spending about −12% in 2016. Jobs fell only in 2017-18. The model has no migrants who leave, so it should **overstate** unemployment among residents. Unemployment stayed between 5.6% and 6.0%.

## A second way to draw a past crisis

The app gives the model the jobs that were really lost, and sales follow. Then profits can't fall first, though in 2009 German profits fell by a tenth and hardly anybody lost a job. In a second form no lost jobs are given, only the demand that went missing by the national accounts (Eurostat for Europe, the OECD for the USA and Brazil): exports, what the state uses and invests, and homes built. The country starts with its kinds of business of the last year before. This form is for tests, the app doesn't show it (`followDemand` in `src/engine/compare.ts`, numbers from `scripts/data/labour_crisis_demand.mjs` and `labour_crisis_demand_oecd.mjs`). Both forms stay in the test bench. Average of the last year against the first, pay and profits over the prices of GDP:

| | | GDP | Jobs | Pay | Profits |
| --- | --- | --- | --- | --- | --- |
| Greece 2008 to 2013 | real | -27.0% | -23.6% | -24.8% | -29.0% |
| | lost jobs given | -20.3% | -21.7% | -28.5% | -10.2% |
| | lost jobs given, by kind of business | -18.5% | -21.7% | -28.8% | -5.8% |
| | missing demand given | -15.5% | -6.8% | -11.1% | -21.0% |
| Spain 2007 to 2013 | real | -7.7% | -16.4% | -10.4% | -3.9% |
| | lost jobs given | -14.6% | -15.5% | -21.2% | -4.0% |
| | lost jobs given, by kind of business | -16.7% | -15.5% | -20.4% | -10.7% |
| | missing demand given | -5.2% | -2.3% | -4.0% | -7.3% |
| Germany 2008 to 2009 | real | -5.6% | -0.3% | -1.4% | -10.7% |
| | lost jobs given | -0.2% | -0.2% | -0.2% | -0.1% |
| | lost jobs given, by kind of business | -0.7% | -0.2% | -0.2% | -1.5% |
| | missing demand given | -5.5% | -0.9% | -1.2% | -12.9% |
| USA 2007 to 2009 | real | -2.5% | -3.6% | -4.0% | -3.2% |
| | lost jobs given | -1.9% | -1.9% | -2.8% | -0.5% |
| | lost jobs given, by kind of business | -3.9% | -1.9% | -2.4% | -6.2% |
| | missing demand given | -2.0% | -0.5% | -0.7% | -4.5% |
| Brazil 2014 to 2016 | real | -6.7% | -2.3% | -4.2% | -8.4% |
| | lost jobs given | -1.4% | -1.3% | -1.9% | -0.7% |
| | lost jobs given, by kind of business | -2.4% | -1.3% | -1.4% | -3.8% |
| | missing demand given | -1.8% | -0.4% | -0.6% | -3.3% |

- **What it gets right:** profits fall before pay as soon as customers are missing, and Germany comes out close.
- **What it gets wrong is jobs.** Far too few are lost in Greece, Spain, the USA and Brazil, a little too many in Germany. In the model jobs follow sales at the same speed everywhere.
- **The USA and Brazil:** before the first run we expected GDP to fall by 2% to 4% in the USA, more than it really did, and jobs by about 1%. They fell by 2.0% and 0.5%, less than in reality. For Brazil we expected 1% to 3%, and got 1.8%. What companies stopped investing is no input of this form, the model works it out itself. Brazil publishes no prices for homes built, so those of all investment stand in.
- **Taxes and access to credit.** The ordinary comparison leaves these unchanged. A [separate test](../../src/engine/compare.ts) accepts annual changes relative to the starting tax rates on pay, profits, consumption and imports. It also accepts the share of firms' or households' desired spending that can get finance. A path for home credit replaces the observed building path, which already reflects credit conditions.
- **Read with care:** homes built are partly a result of the slump and not only its cause. Profits include what people earn who work for themselves. Jobs are those of the labour survey: by the national accounts, where pay and profits come from, Greece lost only 11.6%.

### What Greece's programme documents tell us

The [European Commission, March 2012, table 9](https://ec.europa.eu/economy_finance/publications/occasional_paper/2012/pdf/ocp94_en.pdf#page=33) estimated the combined impact of measures agreed in June and October 2011 at 3.1% of GDP in 2011 and projected 8.9% in 2012. The package includes spending cuts. Feeding either total into tax rates would also count some government purchases twice. Even the revenue estimates combine changes of rates, bases and collection. The second year includes effects of earlier decisions.

The [same report, p. 27](https://ec.europa.eu/economy_finance/publications/occasional_paper/2012/pdf/ocp94_en.pdf#page=27) records a 3.8% contraction in domestic private credit in 2011, with loans to households down 4.6% and those to firms down 2.8%. Balances also fall when borrowers repay loans or ask for fewer. The share of desired spending denied finance remains unknown. We left these paths unset.

[Greece from 2009 to 2013](greek_taxes_and_credit.md) separates measures from actual receipts and compares year-end loans with the transactions in each year.

There is a separate gap in [investment in homes](../../model/past/crisisHomesBuilt.ts) for the Thai and Saudi comparisons. The [Thai central bank's figure, p. 7](https://www.bot.or.th/content/dam/bot/documents/th/research-and-publications/seminars/symposium/2547/2004-02-paper.pdf#page=7) shows private residential construction through 1996–98 alongside permits. It lacks a complete set of annual amounts covering public building and major repairs at the same prices. [Saudi Arabia's national accounts, p. 35](https://www.stats.gov.sa/sites/default/files/nat-acc-2014%20%281%29.pdf#page=35) distinguish residential construction in an earlier edition. The [annual methodology](https://www.stats.gov.sa/documents/20117/2435133/Methodology%2Band%2BQuality%2BReport%2Bof%2BAnnual%2BNational%2BAccounts_EN.pdf/c3455728-fb1c-6e0f-48d5-4b69d4bf00a5?t=1746007224556#page=10) alone supplies no corresponding 2016–18 series. Keep both gaps visible. Rents imputed to existing owners and floor area permitted would answer different questions.

## Which businesses lost the jobs

The first form takes the same share of jobs from every kind of business. That isn't what happened: in Spain, building went from 13 to 6 of 100 jobs. So the test bench has a third line, which takes each year's lost jobs from the kinds of business that lost them (`lostByKind` in `src/engine/compare.ts`, the same accounts). How many jobs went in all is still from the labour survey, and what kinds of business won is drawn as new jobs.

- **It fits worse in Spain, Greece and the USA, better in Brazil and a little better in Germany, and we keep it.** What it is given is closer to what happened, and a test isn't chosen by how well it fits. GDP in Spain falls too far with both, and further with this one. In Greece it falls too little with both. In the USA it fell too little and now falls too far.
- **We expected this for Spain, but not for Greece.** Before the first run we wrote down that Greek GDP would fall by 20% to 23%. It fell by 18.5%. The reason: a job that went in Greece, often in shops, on farms or in clothing, had made 12% less than the average job. In Spain it had made 6% more, in Germany 46% more.
- **Profits move most, partly for a reason of ours.** The model takes the average pay of a group for each lost job, whatever the business. In Greece that is 3% more than those businesses paid, in Spain 3% less, and profits carry the difference.
- **What it simplifies:** within a business all groups lose the same share, and new jobs are spread over all businesses of a group. For Greece the accounts show half the fall in jobs that the survey shows, so the losses of every business are scaled up.
- **Not known:** Thailand's survey of 1997 and 1998 has only a few broad branches, and for Saudi Arabia from 2016 to 2018 we found no table by kind of business. Homes built in those years we found for neither, in any source that lets programs read it. So these two crises are only in the first form.

## Checked, and what could not be found

- **Checks:** a range check on every record. Second sources:
  - unemployment against the national surveys (ILO) or the IMF, within 1 point;
  - GDP growth against the IMF, within 0.7 points;
  - prices against the IMF, within 0.5 points.
- **Result:** 75 of 78 agree. The 3 that differ are all Nigeria's unemployment.
- **Not found** (printed by the script):
  - informal share for Germany, Thailand, Nigeria and Saudi Arabia, and for Brazil before 2013;
  - pay for Thailand 1996-99 and Nigeria;
  - taxes for Thailand before 2000 and for Saudi Arabia;
  - policy rate for Thailand (the IMF starts in 2001; the money market rate, 15.7% in 1997, is not used in its place). The earlier Saudi years before 2016 also lack a rate.
  - household consumption for Nigeria;
  - bad loans for Germany and Thailand: WDI has none, and the IMF's financial soundness table of today starts in 2022 for Germany;
  - poverty, which is also not a contract indicator. The World Bank's $2.15 line has Brazil (4.8% in 2014 to 7.0% in 2017) and Thailand 1998 (5.7%), but no survey for Nigeria in 2016-17 or for Saudi Arabia.
- The BIS policy-rate service did not answer on 2026-12-29.

## How to repeat

Run `node scripts/data/labour_crises.mjs`. It downloads the ILOSTAT, World Bank, IMF WEO and MFS, OECD and ECB series for the five countries into `data/raw/crises/`; `RESUME=1` reuses them. The real spending changes above are ours: the ratio of the spending shares times the growth of real GDP.
