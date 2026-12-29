# Spans: what the studies behind the effects saw

**What this is.** For each effect that drives a run: the values its input took in the study, so the app can say when a run goes beyond them.
- **Example.** Unemployment of 35% for an effect measured between 4% and 11%.
- **Files.** `data/spans/*.csv` hold `effect_id,input,low,high,unit,source_ids,locator,note`. Empty `low` and `high` mean the span is not stated.
- **Scripts.** `scripts/data/labour_spans.mjs` (studies), `labour_spending.mjs` and `labour_worry.mjs` (our own fits).

## How the spans were read

- **Our own fits.** The span is the smallest and largest input among the points behind each slope. Examples:
  - jobs per output: changes of output by kind of business, from −29% to +18% in one year;
  - precautionary saving ceiling: unemployment rises of 8 to 19 points;
  - worry: unemployment from 1.7% to 28.3%.
- **Studies that name their country and years.** The span is the input over those years in a public series:
  - US unemployment, monthly, from the OECD;
  - Brazil's unemployment and US prices, from the World Bank.
  The years are those the study itself states, with the page (`locator`).
- **Not stated.** A study that gives no span gets empty low and high:
  - Gruber's replacement rates, Stuckler's rises of unemployment, the wage curve, the unrest index;
  - and every rule of ours (`team_model`), which no study measured.

## What it shows

- **Most effects come from normal times.** US unemployment ran from 3.4% to 10.8% in 1966-2015, and spending after job loss was measured at 4.8% to 6.7% (2014-2016).
- **The Taylor rule was fitted to 3% to 5.4% inflation.**
- **Brazil's crime study covers 6.8% to 12.8% unemployment.**
- **A run at 20% or 35% unemployment is beyond all of them** except the European worry and saving data, which reach 28%.

## What it can't say

- **What the economy was, not what each person saw.** A span is how the economy stood while the study was measured. Within it, single households saw much more (a person's job loss is 100% of their pay).
- **Where a study pools many countries,** the span is not stated rather than guessed.
- **Not yet covered:** spending by kind of business (`spending_elasticity_*`), state spending, bank rescues, prices and the Phillips curve. Each owner can add a file `data/spans/<topic>.csv`.
