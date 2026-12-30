# A lasting fall of demand

2026-12-30. Experiment: [wayback.test.ts](../../src/engine/proofs/wayback.test.ts) and `Probe.stateCut`. Rules V1 to V6 in [equations](../model/equations.md#the-way-back-from-a-lasting-fall-of-demand). The studies below test the engine. They set none of its numbers.

## The question
Suppose the state buys 1% of GDP less a year, for good, with no AI story at all. Or other countries buy 1% of GDP less. What does GDP do over 18 years, and do jobs come back? Weak demand takes nothing from what an economy can make. So theory says jobs should come back in time, while GDP may stay somewhat lower, because machines that were never bought and skills that were lost are missing.

## What the model did (main of 2026-12-30)
GDP against the same run without the cut, % of the GDP of the start. Unemployment and the central bank's rate in points.

| | 1 year | 2 | 5 | 10 | 18 | jobless, year 18 | rate, year 18 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| United States | -1.53 | -1.29 | -1.01 | -0.99 | -0.98 | +0.26 | -1.00 |
| Germany (euro) | -1.19 | -1.22 | -1.16 | -1.07 | -1.04 | +0.35 | -0.30 |
| Spain (euro) | -1.23 | -1.22 | -1.19 | -1.10 | -1.08 | +0.42 | -0.12 |
| India | -1.90 | -1.57 | -1.02 | -1.02 | -1.01 | +0.04 | -1.01 |
| Brazil | -1.45 | -1.35 | -1.18 | -1.15 | -1.16 | +0.27 | -0.46 |
| Greece (euro) | -1.03 | -1.03 | -1.03 | -0.98 | -0.97 | +0.36 | -0.02 |
| Denmark (peg) | -1.01 | -1.02 | -0.99 | -0.93 | -0.91 | +0.38 | 0 |

A fall of exports gives nearly the same numbers. Only the first years' extra goes away: companies that waited to invest start again. After that, GDP settles at about the cut itself. Imports take part of it, from 0.14 points in the United States to 0.53 in Denmark. Less investment adds 0.15 to 0.25 points. Unemployment stays higher for 18 years everywhere but India. The US central bank cuts by one point and stays there. That is a rule that answers the gap only in proportion to its size, so it can never close the gap: if the gap closed, the reason for the lower rate would be gone. In a currency union or a peg the rate doesn't answer one country, and nothing else brings demand back. Pay and prices don't fall against other countries, and the state never spends again what it saved.

## What studies find
Per 1% of GDP of budget cuts, the change in GDP.
- **Jordà and Taylor**, "The time for austerity", FRBSF working paper 2013-25 (Tables 9 and 10, pp. 25-26; Economic Journal 2016). Years of budget cuts in rich countries, the average cut 0.97% of GDP, with the bias of choosing the time of the cut removed. All years: -0.17 after 1 year, -0.55 after 2, -0.61 after 3, -0.88 after 4. In a boom: -0.42 after 2 and -0.63 after 4. In a slump: -0.69 after 2, -0.89 after 3, -0.60 after 4. Their abstract's "4 percent over five years" is the sum over the years, not the level. They measure up to 4 years only, and their cuts aren't held for good.
- **Fatás and Summers**, "The permanent effects of fiscal consolidations", draft of June 2017 (Tables 6 to 8, pp. 19-22; Journal of International Economics 2018). The cuts in Europe in 2010-11, 22 countries. GDP fell by about 1.8 per point of cut (about 2 in the euro), and that loss didn't fade. Each point lost was 1.18 by 2015 and 2.06 by 2021, and capacity itself was 1.0 and 1.4 lower. So per point of cut, about -2.1 after five years and -3.7 after eleven. The authors themselves name the conditions: rates at zero or bound by the euro, and a very deep crisis.
- **Guajardo, Leigh and Pescatori**, IMF working paper 11/158 (Journal of the European Economic Association 2014). The abstract we opened says only that budget cuts reduce private demand and GDP. Its numbers are in the paper, which we haven't opened, so none is used here.

| Years | Least | Most |
| --- | --- | --- |
| 2 | -0.4 (Jordà-Taylor, boom) | -1.8 (Fatás-Summers) |
| 5 | -0.6 (Jordà-Taylor, 4 years) | -2.1 (Fatás-Summers) |
| 10 | 0 (theory; not measured) | -3.7 (Fatás-Summers, 11 years) |

## How they compare
The model's lasting loss of about 1% of GDP lies inside that range, so its size can be defended. Its path cannot. In Fatás and Summers the loss lasts because capacity is lost. In the model it lasts because demand never returns, and unemployment stays higher for good. Only India shows the pattern of the studies: jobs back, GDP lower.

## What was decided (lead, architect-2, the architect)
Something is missing: the way back for jobs, not for GDP.
1. **Own central bank**: the bank's idea of normal follows a lasting gap of GDP against capacity, so the rate keeps falling while the gap stays open, down to its floor. That gap leaves out jobs that companies no longer need, so jobs taken by machines are not brought back by it.
2. **Union and peg**: prices fall against partners while there is slack, so exports gain and imports lose. Slower.
3. **Capacity**: the lasting loss of GDP goes through capacity after a long gap ([What a long slump leaves behind](slump_scar.md)), kept apart from worry, aimed between the two studies at 10 years.
4. The way back closes only the gap of demand, never the AI shock itself (V4).

## What the numbers can't say
The studies measured cuts made in their own times: rich countries, mostly Europe, often with rates near zero. None measured a cut held for 18 years. India, Brazil and pegs outside Europe have no such study. The 0.1 points of V1 and the three quarters of V2 are our judgement of "back".
