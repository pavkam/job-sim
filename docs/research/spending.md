# Saving by people in work, jobs per lost sale, and profits that reach households

Three rules decide how far a loss of jobs spreads into shops, building and care. Until now two of them were our own guesses:
- `jobs_per_sales` 0.6
- `profit_payout` 0.5

The third, extra saving by people who keep their job, was missing. This file gives the evidence. It is in `data/effects/labour_spending.csv`, made by `scripts/data/labour_spending.mjs` from Eurostat and the papers below. The engine doesn't read these rows yet.

## People in work save more when unemployment rises

- **Carroll, Slacalek and Sommer** (NBER w26131, PDF p. 18): "a 1 percentage point increase in expected unemployment rate increases the saving rate by roughly 0.2–0.6 percentage points". This is the US saving rate of all households, with the loss of wealth and of credit held apart. In the Great Recession, the collapse in wealth was the largest cause of the rise in saving and fear of unemployment the next (p. 4).
- **Carroll, Dynan and Krane** (abstract): households with middle and higher incomes hold precautionary wealth; those with low permanent incomes don't.
- **Basten, Fagereng and Telle** (abstract, Norway): households save more in the years before a job loss and use the savings after it.

**Effect `precautionary_saving`:** 0.20 points of income per point of unemployment, low 0.03, high 0.35. These are the coefficients of expected unemployment in the study's Table 3 (PDF p. 32): 0.20 in the baseline with wealth and credit, 0.03 with government saving beside it, 0.35 with a time trend. Unemployment alone gives 0.55, but it also carries lost wealth and credit, which the model has as causes of their own.

**So that nothing is counted twice:**
- It applies only to people still in work, at all levels of pay. People with low pay don't save more; they put off large purchases as much as the rest (see `worry.md`). What job losers cut is already in `consumption_drop_benefits` and `consumption_drop_no_income`.
- Lost home values are in `housing_wealth_effect`. Carroll and others hold wealth apart, so their 0.2–0.6 doesn't contain it.
- It works on unemployment people expect, so it moves with the rate, not with each job lost.

**The ceiling, from the six countries where unemployment rose by 8 to 19 points** (Eurostat household saving rate, 2007 against 2008-2016):

| | Unemployment 2007 | Most saving above 2007 | Unemployment then | Saving back below 2007 | At the worst unemployment |
|---|---|---|---|---|---|
| Greece | 8.4 | +2.2 (2009) | 9.6 | 2010 | 27.5%: saving −5.2% of income |
| Spain | 8.2 | +5.7 (2009) | 17.9 | not by 2016 | 26.1%: 8.5% |
| Ireland | 5.0 | +7.9 (2009) | 12.6 | not by 2016 | 15.5%: 14.8% |
| Portugal | 8.1 | +4.2 (2009) | 9.6 | 2014 | 16.5%: 9.0% |
| Latvia | 6.1 | +13.5 (2009) | 17.5 | 2012 | 19.5%: 6.4% |
| Lithuania | 4.3 | +12.3 (2010) | 17.8 | not by 2016 | 17.8%: 5.5% |

- People saved more everywhere, almost all of it in the first year or two, when unemployment had risen by 1 to 10 points. Saving did not rise further as unemployment kept climbing.
- Where real income kept falling (Greece, by 12% a year in 2010-12), saving fell below where it began. Where income held (Spain, Ireland), saving stayed raised for seven years.
- Latvia and Lithuania start from a credit boom with saving near or below zero, so their 12-13 points are mostly the end of borrowing.
- These rises also hold lost wealth and credit, so they are an upper end for fear of unemployment alone.

**Rule for the engine (ours, built on these numbers):** extra saving of people in work = 0.20 × the rise in the unemployment they expect, at most `precautionary_saving_ceiling` 5 points of income (low 2, Greece; high 8, Ireland). The 0.20 is the study's baseline with wealth and credit held apart, because the model has falling home and share prices and tighter credit as causes of their own. The model drives it by the worry index (`worry.md`, `docs/model/spending.md`). The extra saving goes when worry falls. The fall of saving in Greece comes from people who lost income spending all they had left. The model already makes that through its spending rules, so the rule should not fade by itself.

## The level or the rise of unemployment?

**Our calculation:** household saving rate (nasa_10_ki) on unemployment (une_rt_a), within each country. It covers 31 European countries, 1996-2024 without 2020-21, with real income growth held apart. Errors are clustered by country.

| Model | Rise over 12 months | Level against the country's usual |
|---|---|---|
| Country means out (406 country years) | 0.77 (s.e. 0.11) | -0.22 (0.07) |
| Country and year means out | **0.68** (0.13) | 0.00 (0.08) |

How long a rise lasts, with 8 years of unemployment before (189 country years, country and year means out; country means only in brackets):

| Rise of unemployment | Points more saving per point |
|---|---|
| in the last year | 0.36 (0.97) |
| 1-3 years before | 0.08 (0.13) |
| 3-5 years before | 0.13 (0.25) |
| 5-8 years before | -0.02 (-0.08) |

- **Saving follows the rise, not the level.** Once the rise is in, a high level against the country's usual adds nothing, or even less saving: those who lost income spend what they have.
- **It fades within a few years.** After the first year about a fifth or less is left, after five years nothing. A sudden rise brings much extra saving, a slow rise of the same size little.
- **Effects:**
  - `precautionary_saving_rise` 0.68 (low 0.36, high 0.97), per point of rise over the last 12 months.
  - `precautionary_saving_rise_later` 0.10 (low 0, high 0.25), per point of rise 1-5 years before.
- **The default takes out common years.** The 2009 credit crunch hit all countries at once, and the model has credit and wealth as causes of their own.
- **All households:** this is the saving rate of everyone. It holds those who lost their job as well as the fear of those in work.
- **Against Carroll, Slacalek and Sommer:** their 0.20 is per point of the unemployment people expect, in one country over 45 years. Within European countries, the expectation moves with the rise.

## Jobs per lost sale, after one year and after five

**Our calculation:** log change of jobs on log change of real value added. The panel is six kinds of business that sell to customers, in Germany, Spain, Greece, Italy, Portugal and France, 2007-2016 (Eurostat national accounts, 360 yearly and 216 five-year changes).

| Kind of business | 1 year | 5 years |
|---|---|---|
| Industry (B-E) | 0.28 | 0.61 |
| Building (F) | 0.41 | 0.57 |
| Shops, transport, hotels and food (G-I) | 0.36 | 0.26 |
| Information (J) | 0.15 | 0.17 |
| Professional and office services (M-N) | 0.26 | 0.02 |
| Culture and other services (R-U) | 0.12 | 0.31 |
| Six kinds together | **0.36** | **0.49** |

**Other studies:**
- Ball, Leigh and Loungani (PDF p. 13): US employment on output 0.54, yearly.
- Mian and Sufi (PDF p. 32): jobs in local shops and services on local spending 0.39, 2007-09.

**The eight real episodes**, GDP from its peak to its low, against jobs by then. These are raw changes, without the trend each country would have had:

| Episode | GDP | Jobs | Jobs per 1% |
|---|---|---|---|
| Spain 2008-13 | −8.4 | −15.9 | 1.90 |
| Greece 2008-13 | −27.0 | −23.6 | 0.87 |
| US 2008-09 | −2.6 | −3.5 | 1.37 |
| Germany 2008-09 | −5.6 | −0.3 | 0.06 |
| Brazil 2014-16 | −6.7 | −2.3 | 0.34 |
| Thailand 1996-98 | −10.2 | −0.3 | 0.03 |

Nigeria and Saudi Arabia had no fall of GDP over a whole year.

**Effects:**
- `jobs_per_output_first_year`: 0.36 (low 0.1, high 0.54).
- `jobs_per_output_years`: 0.49 (low 0.25, high 1.0).

**What this means:**
- Today's 0.6 is too high for the first year and a little high for the long run on average. Raising it to 0.9 fits Spain and the US, not Europe as a whole, and not Germany, Brazil or Thailand.
- The answer differs more between countries than between years. Spain and the US cut more jobs than output fell. Germany kept people through short-time work. In Brazil and Thailand people took any work and stayed counted as employed.
- **By kind of business, the sample carries only industry and building.** Their five-year slopes, industry 0.61 (single countries 0.08 to 1.40) and building 0.57 (0.17 to 1.29), fit well (R² 0.6 and 0.5). They are in the effects `jobs_per_output_years_industry` and `jobs_per_output_years_building`.
- **Shops 0.26 and office services 0.02 are not carried.** They come from between countries: German, French and Italian shops kept their staff while Spanish and Portuguese ones cut more than output fell (1.27 and 1.55). Greek office services lost 46% of output with 5% more jobs. Each country's own slope for office services is 0.4 to 0.9 outside Germany and Greece. These kinds should use the all-kinds 0.49.
- Information, culture and other services have R² below 0.35. They too should use 0.49.

## How much of a change in profits reaches households, and is spent

**Our calculation:** 12 EU countries, 2005-2024 (Eurostat sector accounts, 228 country years). It compares the change in dividends with the change in non-financial companies' gross operating surplus.

| | Same year | Within two years |
|---|---|---|
| Dividends households receive | 0.13 | **0.20** |
| All dividends paid (also to pension funds, the state, owners abroad) | | 0.59 |

The rest is kept, pays for worn machines, or goes as interest and tax.

- **Effect `profit_payout_households`:** 0.20 (low 0.13, high 0.59).
- **Effect `mpc_dividends`:** households spend about 35% of a change in dividends, for every level of wealth (Di Maggio, Kermani and Majlesi, PDF p. 7). Baker, Nagel and Wurgler (PDF p. 15, note 19) find about 16 cents of each dollar before tax, more of the after-tax dividend.

**Together:** the model now spends 0.5 × 0.5 = 25% of a change in profits. The evidence gives 0.20 × 0.35 = 7%, from 0.13 × 0.16 = 2% to 0.59 × 0.35 = 21%.

On one run of ours we measured US household spending −10.4% with `profit_payout` at 0.5 and −14.5% without it. So the evidence points to roughly −13%, more of it in shops, building and care. That is our arithmetic, not a run.

**What it can't say:** the data are European. Where more firms are family-owned, more may reach households. The engine's "profits" are everything that isn't pay: GDP less labour income, including what the self-employed earn. That is wider than company surplus.

## What still needs the engine

- Use the first-year and five-year rules over time, in place of one `jobs_per_sales`.
- Use `profit_payout_households` and `mpc_dividends` in place of `profit_payout` and the top tenth's MPC.
- Use the industry and building five-year values, and 0.49 for the other kinds.
- Compare against the episodes before and after.
