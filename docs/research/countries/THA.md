# Thailand: how a job shock moves

Every number below was read in the source named next to it, on 2026-12-29. Facts that code reads are in `data/facts/economy_countries.csv`, checks in `data/checks/economy_countries.csv`.

## 1. The channels, and what hardly exists here

1. **Back to the farm.** A worker who loses a job in town goes home to the family farm. That makes unemployment look tiny. Agriculture still holds 11.48 of 39.75 million employed people (29%, NSO Labour Force Survey Q4 2025, p. viii). In 2020 farming gained more than 700,000 jobs between the first and second quarter, while unemployment only went from 1.0% to 2.0% (World Bank, Thailand Economic Monitor Jan 2021). The World Bank writes that the same thing happened in 1997–98 and 2008–09.
2. **Informal work.** 20.9 of 39.9 million employed (52.4%) have no social security from their work (NSO Informal Employment Survey 2025, executive summary). Unemployment pay reaches only employees in the formal sector.
3. **Household debt.** 86.7% of GDP at end-2025, THB 16.44 trillion (SCB EIC, from Bank of Thailand data, p. 1). It is high for the country's income, much of it for consumption. When work stops, cooperatives and pawnshops fill the gap. SCB EIC says these grew fastest in 2025.
4. **Foreign visitors and export factories.** Visitors spend 7.8% of GDP (our `tourism_receipts_share_gdp`, IMF balance of payments 2025). In 2020 the World Bank and NESDC put about 8.3 million jobs at risk in tourism, trade and factories (Thailand Economic Monitor June 2020, p. 33).
5. **Migrant workers.** 3,021,143 documented migrant workers, mostly from Myanmar, Cambodia and Laos. That is 7.6% of a labour force of 39.6 million (ILO TRIANGLE note Q1 2024, p. 6). They work in fishing, farming, building, factories and homes. Many more have no papers.

**Hardly there:** a mortgage market for most families (most own a house outright, outside the towns); a long unemployment benefit; a pension for most old people (about 40% of the workforce relies only on the basic old-age allowance, IMF Article IV 2025).

## 2. How it works

- **Housing.** 78.9% of households own their home (2010 census, p. 50). Outside municipalities 91.2% own; inside, 65.1% own and 28.5% rent. The share has fallen: 87.4%, 82.4%, then 78.9% over three censuses. A job loss rarely costs the home in the village. In Bangkok it can cost a rented room.
- **Losing work.**
  - Severance (Labour Protection Act 1998, s. 118) rises in steps: 30 days of pay after 120 days of work, then 90 days after 1 year, 180 after 3, 240 after 6 and 300 after 10. A 2019 amendment, not opened, adds a step at 20 years.
  - Unemployment pay from the Social Security Fund, for employees under Section 33: since 28 June 2025, 60% of the wage for at most 180 days a year, with the wage counted only up to THB 15,000 a month, so at most THB 9,000 (Tilleke & Gibbins summary of the Ministerial Regulation).
  - In 2020 furloughed workers got 62% of their daily wage, up to 15,000 baht, for up to 90 days (World Bank 2021).
- **Help outside work.** In 2020 more than 15 million informal workers got 5,000 baht a month for three months, at a cost of 230 billion baht, 1.4% of GDP. About 7.6 million farmers got the same, costing 0.7% of GDP (World Bank 2021). The state reaches people through a welfare card and its own lists, not through unemployment insurance.
- **State income and debt.** Mostly taxes. Public debt was 64.8% of GDP in 2025. The law caps it at 70%, and the IMF projection rises to 69.6%, just under it (IMF Article IV 2025). The cap limits how much the state can give in the next shock.
- **Money.** The Bank of Thailand targets inflation of 1 to 3% and runs a managed float: the market sets the baht, and the bank steps in when it swings too much (Bank of Thailand; IMF). Policy rate 1.25% (IMF).
- **Who lends.** Of household loans, commercial banks hold 37%, state banks 28%, savings cooperatives 15%, and card, leasing and personal loan companies 12% (IMF Article IV 2025). In 2025 state banks kept lending, backed by government help, while private lenders shrank (SCB EIC), which damps a credit crunch.

## 3. Real shocks to test against

| Shock | What happened | Source |
| --- | --- | --- |
| 1997–98 Asian crisis | Migrants went back to farming | World Bank 2021 (citing Pholphirul 2012); no NSO numbers opened |
| 2008–09 | The same return to farming. Unemployment in 2020 was the highest since 2009 | World Bank 2021 |
| 2020 COVID | GDP fell 12.1% in Q2 against Q2 2019. Unemployment went from 1.0% to 2.0%; farming gained 700,000 jobs. Private wages fell 5.4% in farming and 1.9% elsewhere. About 1.5 million more people were poor | World Bank 2021 |

The 2020 test for the code: the jobs lost in towns should mostly reappear as low-paid farm work, not as unemployment.

## 4. What our data has wrong or guessed

- `benefit_months` 9 is a fill. The law gives at most 6 months (180 days) a year. `differs_open`; correcting it changes a run.
- `benefit_replacement` 0.59 is a fill. The law pays 60%, but only of a wage up to THB 15,000, so for well-paid workers the real rate is lower.
- `mortgage_debt` 66.1% and `consumer_debt` 20.6% of GDP add up to the right total (86.7%). But the split is the euro-area share of 76% in mortgages. In Thailand most debt is not mortgages. No measured split was opened; `differs_open`.
- `informal_share` 63.2% (ILO, 2024) against 52.4% (NSO 2025). The definitions differ: NSO counts workers with no social security from their work. Recorded as `differs_explained`.
- `unemployment_rate` 0.6% (ILO modelled) against 0.7% (NSO Q4 2025). They agree within rounding.
- `public_debt` 64.7% agrees with the IMF's 64.8%.
- `office_vacancy` is a normal level from a study of US cities in the 1980s. It says nothing about Bangkok.
- Our model has no farm to go back to. Unemployment and the loss of spending will be too high, and the fall in pay too small.

## 5. Industries that work differently here

- **Agriculture**: 29% of the employed (NSO Q4 2025), mostly family farms with low pay. It works as a reserve that takes workers in during shocks; it does not shed them.
- **Tourism**: visitors spend 7.8% of GDP. The industry stops at once when borders close and fills with informal and migrant workers.
- **Export factories** (cars, electronics, food) and **fishing and building** depend on migrant workers. No source with the mix of industries was opened for this dossier: the sector split comes from `data/facts` as it is.

## 6. Table for the code

| Block | Variant | Settings (facts) | Source, place | How sure | Our judgement? |
| --- | --- | --- | --- | --- | --- |
| housing | `family_self_built` outside towns, `mortgage_market` in Bangkok | `home_ownership_rate` 0.789 | NSO census 2010, p. 50 | medium (old) | the split by place is ours |
| support | `state_insurance` for Section 33 employees, `family_informal` for the rest | `jobless_support_months` 6, `severance_min_service_years` 0.33, `informal_share` | Tilleke 2025; LPA s. 118; NSO 2025 | high for the rules | the split into two groups is ours |
| labour | new: `return_to_farm` | share of the jobs lost in towns that reappear in farming within a quarter; test 2020: +700k farm jobs while unemployment rose by about 350k | World Bank TEM 2021 | medium | the effect form is ours, to be set with the architect |
| foreign workers | `leave_on_job_loss`, weaker than in Singapore | `foreign_worker_share` 0.076 | ILO TRIANGLE Q1 2024, p. 6 | medium | yes: many stay without papers; no measured outflow |
| state income | `tax` | `public_debt` 0.647, cap 0.70 | IMF Article IV 2025 | high | no |
| money | `float_inflation` (managed float, target 1–3%) | none | Bank of Thailand page | high | no |

What we can't say: how many of the 2020 farm jobs were paid; the Thai text of the 2025 regulation; household debt by kind; the 2020 census.
