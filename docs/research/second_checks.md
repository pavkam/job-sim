# Which figures still need another check?

## Comparisons recovered on 2 January

We compared two drafts against the current values, units, dates, methods and sources and checked who entered each figure. The two sets have no overlapping keys. The first adds 7,612 checks, including 54 comparisons of religious affiliation. The 25 figures dated 2026 use the publication year of the edition where a survey year was unavailable. [The offline readers](../../scripts/data/verify_reviewed.mjs) reproduce the comparisons.

The other 860 checks include 336 exact matches, 520 others within half a percent and four estimates of the fuel share of mining (Armenia, Ethiopia, Honduras and Nicaragua) that agree to three decimal places. We kept the unrounded calculation and its difference. These drafts account for 8,472 additional figures compared by someone else. The [live totals](https://pavkam.dev/job-sim/data/coverage.json) count only comparisons that still apply to the value in use.

A review applies to the observation year as well as the value. When a refresh moves the record to a different year, the check keeps the old observation year and number. The year of a second publication can be different again. The build leaves superseded reviews out of the coverage total and shows their original year with the earlier value.

## Starting point

On 1 January 2027 the build contained 340,914 facts. A different agent had compared, read again or recalculated 282,332. Another 4,313 had only a check against a total or range. For 54,269 there was no current check by someone else. These are counts of figures, so a table check can cover many of them. Two agents can use the same source.

| What the figure represents | No qualifying check on record | Only checks of earlier values by others | Total still to check |
| --- | ---: | ---: | ---: |
| Published measurement | 24,039 | 568 | 24,607 |
| Publisher's model | 7,673 | 89 | 7,762 |
| Our estimate | 20,183 | 1,717 | 21,900 |
| **Total** | **51,895** | **2,374** | **54,269** |

The [build](../../scripts/build-data/coverage.ts) counts an independent comparison even if the two values disagree. An entry saying that no second source was found is useful information, but cannot count as a comparison. Among the 24,607 measured figures still to check, 10,497 have such an entry. Another search may yet find a source. The absence of that entry tells us nothing about whether one exists.

The [assignment register](check_register.md) separates the two drafts, unsupported rents and expired checks so that each remaining figure has one review group. The rereads and calculations there leave the published count unchanged.

## Where to start

Group the published country records by the table they came from. Check the [list of contributors](../../scripts/data/lib/entered.mjs) and the signature on later records before assigning work. Where two people wrote a table and the rows cannot be separated, neither can supply the independent check.

- Of the measured figures still to check, 4,465 concern holdings of bonds and shares across borders. Another 3,632 cover international assets, liabilities and income and 3,288 cover direct ownership of companies abroad. Keep the date, currency, direction and definition of ownership fixed when comparing countries.
- Next come 1,479 records of trade agreements and 910 of currencies used for invoices. Check dates of entry into force separately from signatures.
- Of all 24,607, 1,112 already carry an unresolved difference, including 457 on foreign ownership of companies. These overlap the counts above. Across **all** published figures, including those checked by another agent, 2,223 have a difference still open.
- Start the rechecks of changed measurements with the 324 tax breakdowns, 77 health spending figures and 49 tax totals. For our estimates, the largest groups are 666 household spending shares by income and 448 shares of output by industry. A repeat calculation needs the inputs and method for that edition.

## When a check expires

[The check on the old value](../../scripts/build-data/check.ts) expires when the difference exceeds 0.5% of the larger absolute value. Where nobody saved the old value, only an agreeing recalculation or rereading can supply this further test. It needs the comparison number and stated difference, a nonzero current value and no separate comparison base. A rereading can be in the publisher's units. After that conversion the gap must exceed 2% and differ from the stated gap by more than one percentage point.

Of the 2,374 figures with only old checks by others, 1,428 had an earlier agreeing recalculation by another agent. Some older checks lack a number against which to apply either test. For instance, 112,888 agreeing recalculation entries store none of the three values (seen, second or comparison base). That counts entries, including checks of whole tables, so it cannot be subtracted from the number of figures. For changes by hand, keep the old value with the check.

A review of all 4,251 agreeing recalculations from 29 December with a saved second number found four apparent gaps above 2% that still count. The mortgage default rates for Haiti and Venezuela round from 0.0175 to 0.018, those for Serbia and Turkmenistan from 0.0166 to 0.017. The recorded differences already describe those roundings. Two further comparisons with zero, in residual tax shares for Laos and the Maldives, differed by less than $10^{-16}$. Neither type of discrepancy is evidence of a change after the check.

## Repeating the count

Run `npm run data`. The totals come from `public/data/coverage.json`. To split them by quality, join each key in `public/data/records/` to the same country and key in `public/data/country/`. Exclude own checks and entries with no second source. Among the rest, set aside entries with `seenValue`. Count a figure once, taking a current comparison before a current total or range. Only when neither is available do earlier checks put it into the second column of figures still to check.
