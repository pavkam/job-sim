# The second look at lent hours and the full-time week

Run `node scripts/data/check_hours_fills.mjs --verify`. It needs these files in `data/raw/group8/hours`, as they were read for the records: `HOW_XEES_SEX_OC2_NB_A`, `EES_TEES_SEX_OC2_NB_A` and `EES_TEES_SEX_HOW_NB_A` of the ILO, each `.csv.gz`, and `lfsa_ewhuis.json` of Eurostat.

| Numbers | How many | Result |
| --- | --- | --- |
| Hours by occupation, lent from similar countries | 2,175 | all agree |
| Full-time week, asked by Eurostat | 36 | all agree |
| Full-time week, from bands of hours | 118 | all agree, and so does the correction of 0.937 |
| Full-time week, lent | 26 | 26 agree under the actual peer rule, 23 differ under the old wording |

## The 23
`m_hours_fill` says that the same region and income come first. For the occupations that was done. For the full-time week the script went straight to the same income, and it left out the countries that Eurostat asks. Worked out that way, all 26 agree. By the words of the method they are up to 4% off. We kept the 26 estimates and gave them a separate method, `m_full_time_hours_fill`. Take the median of the corrected band estimates for countries at the same income level. If fewer than four qualify, use all band estimates. A directly observed week can help correct the bands but never enters this median. The observations and estimates from the bands are unchanged.

Run `node scripts/data/hours_by_occupation.mjs --week` with the original files in `data/raw/hours_by_occupation` to reproduce the 180 weeks and apply the method labels. Run the independent comparison above with `--detail` to see both results and the number of peers for each of the 26 weeks. The comparisons shown on the records preserve the earlier definition.

## What this can't say
Lent numbers are guesses. That the method was followed says nothing about how long people work in those countries.
