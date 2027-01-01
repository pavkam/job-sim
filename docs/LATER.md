# What still needs work

These limitations apply to the build of 1 January 2027. The [model guide](MODEL.md#which-rules-am-i-seeing) explains which rules run in the app and which the engine can test separately.

## The model

1. **Jobs and earnings can part company.** A self-employed person can keep working and earn much less. The ordinary rules can count too many layoffs in countries with many people working for themselves. The `ownWork` experiment separates them from employees. Pairing it with `ownEarns` tests what happens to their income. Evidence on [when they stop](research/own_business.md) is thin.
2. **Some spending stays put.** National accounts include the rent owners would pay to live in their own homes. When a household cuts purchases, that rent should stay put. Treating it like other spending can shift the loss from shops to property. Household surveys also differ in [which rent they include](research/spending_bands.md).
3. **Interest depends on the contract.** The app models [exchange rates](model/exchange-rates.md), but a currency peg can break and a new government loan can cost much more than the average old loan. The [refinancing experiment](model/state.md#what-the-debt-costs-and-who-gets-it) follows expected rates. The extra cost of a loss of confidence in a borrower remains hard to measure.
4. **Banks can lose money in different ways.** Cash recovered, delay and who gets paid first all matter. The [bank experiment](model/lost-loans.md#when-it-reaches-a-bank) needs country evidence on lending and capital. In some countries [two estimates of company debt conflict](research/who_owes.md). A cut in credit during a financial crisis can start outside the labour market.
5. **Relative prices matter.** If the products of one business get cheaper, people may buy more of those and less of others. There is little evidence for how quickly buyers switch, especially when a firm has few competitors. A change in the overall price level cannot answer that question.
6. **A check against history is a limited test.** In the [two runs for each crisis](model/crises.md), <!-- n:crises-fit -->7 of 46 numbers fit, and 2 of those were used to set the model<!-- /n -->. A different check [draws uncertain inputs 200 times](model/bench/crises.md). Among the 43 figures kept separate from fitting, the nominal 95% ranges covered only 8. The model got the direction right for 38 of the 41 with a direction to score. Its ranges give too little room for error.

## The data

- **Checks by someone else.** Of 340,914 figures, 54,269 still lack a current check by a second agent. [The breakdown](research/second_checks.md) separates earlier checks of changed numbers from gaps in coverage. A second agent may have used the same publisher. The app shows unresolved disagreements.
- **Industry and occupation answer different questions.** The estimated factory group in Taiwan is 6.3% of workers in 2025. Compare this with the occupations inside each industry before relying on it. Some surveys combine wholesale and retail, leaving no employment in one category. [Pay by industry](research/pay_by_kind.md) has similar gaps.
- **Eligibility changes over time.** In Italy and Turkey the rules for a single adult of working age say little about support for families, older people or people with disabilities. In Korea unemployment spending in the 2022 record is 2.37% of GDP. A single year can be unusual.
- **Some estimates exceed a wider total.** In Haiti the 2025 estimate for welfare spending is 5.66% of GDP against 5.40% for all government spending. Check scope, year and units before using either figure. A similar problem can arise when filling home loans without regard to local credit. Compare a share of the country's own total with a direct estimate from peers, using countries with measurements to test both.
- **Pay by occupation.** Much of the distribution outside the United States is estimated. Candidate replacements for Australia are the weekly figures by occupation in [Employee Earnings and Hours](https://www.abs.gov.au/statistics/labour/earnings-and-working-conditions/employee-earnings-and-hours-australia/latest-release). For New Zealand, see earnings from the main job by occupation in [Aotearoa Data Explorer](https://explore.data.stats.govt.nz). Check access and reuse before collecting a table.
- **Spending by income.** Five US categories partly overlap. The [survey notes](research/spending_bands.md) describe the effect on shops and wholesale. Rechecking them needs an authorised copy of [BLS Table 1110 for 2023](https://www.bls.gov/cex/tables/calendar-year/mean-item-share-average-standard-error/cu-income-deciles-before-taxes-2023.xlsx). Where tax records give only fifths, the richest tenth is also hard to distinguish.
- **Country comparisons.** Review the source notes before using GDP in Yemen, trade in South Sudan, labour income in Venezuela or output by group in DR Congo and Laos as worked examples. Different years and definitions can dominate a comparison.

## The app

On a phone, open the menu while watching a country to choose **Compare with**. A link can also open a comparison directly. The [card tests](../tests/e2e/cards.spec.ts) cover selected pairs and sizes, including 1024 × 768. They cannot cover every combination of countries, months, font sizes and screen widths. Loading a large run and saving a picture can take time on a slower device.

## Where things are

The [country records](engine/countries.md) and source notes are in the repository. Original downloads stay in `data/raw/` outside Git. Keep permitted copies where access is limited and check the publisher's terms before requesting another file. [The data rules](../AGENTS.md#data-rules) apply to replacements too.
