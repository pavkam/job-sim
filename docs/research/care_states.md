# Did home health care grow faster in the slump?

**No in the combined sample.** For the same 23 states, home health care employment rose 29.3% in 2003–07 and 25.1% in 2007–11. It kept expanding in 22 states in the later period. Growth slowed in 14 of the 23. The national recession does not by itself explain those changes.

## Repeating the comparison

On 1 January 2027 we read the [US Census Bureau's Quarterly Workforce Indicators](https://lehd.ces.census.gov/data/qwi/latest_release/) for AL AZ CA CO FL GA IL IN LA MD MI MN MO NC NJ NY OH PA SC TN TX VA WA WI. Use each state's `qwi_<state>_sa_f_gs_n4_op_u.csv.gz`, [California for example](https://lehd.ces.census.gov/data/qwi/latest_release/ca/). Keep private employers (A05), all ages and both sexes together, unadjusted state totals. Average the four beginning-of-quarter employment counts (Emp) within each year. Add states before taking changes. These are jobs in an industry and include all its occupations.

All 17,664 matching state, industry and quarter rows for 2007, 2009, 2011 and 2013 agreed with the earlier extract on employment, new hires, separations and both earnings measures. It includes all of health and social assistance, retail, food services and the separate economy total for these years. Arizona has no 2003 observations here. Drop it from both growth periods. Minnesota's psychiatric hospital counts (6222) are withheld throughout 2011. For hospitals and work outside care, also drop Minnesota throughout the comparison.

| Private industry | States | 2003–07 | 2007–11 |
| --- | ---: | ---: | ---: |
| Home health (6216) | 23 | +29.3% | +25.1% |
| Individual and family services (6241) | 23 | +28.5% | +19.7% |
| Nursing facilities and residential care for older people (6231, 6233) | 23 | +6.4% | +7.8% |
| Child day care (6244) | 23 | +7.8% | +2.9% |
| Hospitals (6221–23) | 22 | +6.0% | +3.1% |
| Restaurants (7225) | 23 | +12.1% | +1.4% |
| All jobs outside the five care rows | 22 | +5.5% | −6.6% |

All percentages use unrounded counts. For home health they are about 590,604, 763,435 and 954,948 jobs across the three years. Excluding Minnesota from home health as well gives 29.0% and 24.8%. Nursing and residential facilities moved differently. One rule for every care job would miss that.

## Whose pay is in the table?

[QWI definitions, A.1.12](https://lehd.ces.census.gov/doc/QWI_101.pdf#page=14) count new hires who reached a full quarter of employment (HirNS) in that first full quarter. [A.1.19](https://lehd.ces.census.gov/doc/QWI_101.pdf#page=17) reports their monthly earnings (EarnHirNS). Weight by HirNS within each year. Weighting by all new hires (HirN) reproduces the earlier $1,640 to $1,697 for home health. Using the matching denominator gives $1,647 to $1,694. In child care that correction changes growth from about 7.4% to 6.1%. The old restaurant numbers match 7225 alone. All of 722 includes caterers and drinking places too.

## A check across states

Using 23 states with complete hospital data in 2007–11 (Arizona included, Minnesota excluded), regress each state's change in log earnings on its change in log jobs outside the five care rows, with an intercept and equal weight for each state. For a 1% fall in outside jobs, growth in monthly earnings was about 1.03% lower in home health (95% interval 0.02 to 2.03) and 0.53% lower in child care (0.13 to 0.93). For retail the estimate is 0.42% (−0.01 to 0.86). For restaurants it is 0.43% (0.10 to 0.76).

Replacing earnings with employment gives 0.03 for home health (−1.40 to 1.45) and 1.40 for child care (0.61 to 2.18). For 2009–13 the pay intervals for home health and child care both include zero. These ordinary least-squares intervals assume independent errors of equal variance. Several comparisons use the same states. Only those staying long enough appear in the pay data, and hours, local wages, occupation mix and public payments can all move. The comparison cannot tell how a particular displaced worker changed the wage on offer.

## Written again, and what is left for a test

On 2 January 2027 [one script](../../scripts/data/care_states.mjs) read the 24 files again with [this calculation](../../scripts/data/lib/care/states.ts). It gives every job count, change and pay level above, from [these totals](../../scripts/data/lib/care/states.json), and the same number of rows, 17,664. A [second calculation](../../scripts/data/compare_care_states.mjs) matched all 17,664 keys with the archived state files in `data/raw/care_pay`. All five fields agreed, including suppressed cells. The calculation repeated the regressions for both periods. In 2009–13 the estimates for pay were 0.72 (−1.02 to 2.46) in home health and 0.12 (−0.62 to 0.86) in child care. Neither distinguishes a change from zero.

The script drops all rows after 2013, and we opened no file of another state. A comparison with the model uses those: 2019 to 2023, or states outside the 24 with all cells of 2007 and 2011. It looks at jobs by row and at the pay of newcomers who stayed, first at the direction, then at the size. No number for pay is taken from 2007 to 2011.
