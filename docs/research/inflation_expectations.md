# How much do people revise their expectations when prices surprise them?

A 1 percentage point change in inflation that lasts a year raises expected inflation in the model by **0.13 percentage points** by the end of that year if the goal stays fixed. The surveys establish that expectations move. They do not establish that particular amount.

## Two different IMF studies

The entry `bems2018` in `model/sources.ts` currently mixes two papers. The link, number, five authors and the result cited in `model/effects/money.ts` go with [Is Inflation Domestic or Global? Evidence from Emerging Markets, WP/18/241, abstract](https://www.imf.org/-/media/files/publications/wp/2018/wp18241.pdf). Its finding concerns what explains deviations from targets and variation in inflation. The title on the entry belongs to a different study.

[Expectations' Anchoring and Inflation Persistence, WP/18/280, sections 2.2–2.3](https://www.elibrary.imf.org/view/journals/001/2018/280/article-A001-en.xml) compares survey forecasts in 45 economies over 1989–2017. For each horizon it measures four things.

- How far forecasts are from the goal, using the root mean square distance.
- How much the consensus changes over time.
- How much forecasters disagree with each other.
- How much forecasts react to unexpected inflation.

The authors standardise each measure across countries and periods, take the mean of the four and reverse its sign. The main index uses forecasts three years ahead. A reading of zero is the sample centre. Negative values are possible and one is no ceiling. A country can move up the ranking because forecasters agree more closely without changing how they react to news.

The [World Bank, Inflation in Emerging and Developing Economies, p. 279](https://documents1.worldbank.org/curated/en/749181542305098752/pdf/Inflation-in-Emerging-and-Developing-Economies-Evolution-Drivers-and-Policies.pdf#page=279) finds a positive response in five-year forecasts to inflation shocks over 1990–2018 for advanced and developing economies alike. This is closer to the fourth measure. Professional forecasts five years out need not describe households' revisions over the next year.

## What the simulation assumes

In [the monthly rule](../../src/engine/model/money.ts), expectations close one twelfth of the gap to a weighted average each month. The assumed weight on the goal is 0.8, with a range of 0.50 to 0.95. Starting at the goal and holding inflation one point higher, the first month's revision is 0.2 / 12 points. After twelve months it is 0.2 × (1 − (11/12)¹²), or 0.1296 points. The range gives 0.0324 to 0.3240 points. Before a dated target, or under a goal inferred from observed prices, the model uses zero weight unless everyone believes the new announcement.

## What would justify separate country values?

Match a survey's revisions at a fixed horizon to the surprise since the last survey, keeping release dates, target changes and respondent group. Compare the observed revision with the model's revision over the same months. Fit on earlier episodes, then check whether the country estimate beats the common weight in later episodes. A one-month slope can be multiplied by twelve and subtracted from one only under the fixed-goal, unexpected one-month change used in the example. Neither a rank nor a five-year response supplies that slope. Past misses of the target can also reflect imported prices, tax changes or a new goal. Retain the common assumption with low confidence.
