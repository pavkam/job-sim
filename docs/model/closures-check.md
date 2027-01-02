# When two counts of closed firms don't fit

A firm that is there this year and not the next may have closed. It may also have merged, paused, changed what it does, or lost its last employee. So two ways to count closings give different numbers, and the model keeps both apart.

- **Recorded**: the closings that the statistics office counted. This is the number that the model uses.
- **By subtraction**: firms of this year, plus the new ones of the next, less those that are there in the next.

Where subtraction gives half as many again or more, the record carries an open mark:

| | Firms | Years | Recorded | By subtraction | Firms between the two, by year |
| --- | --- | --- | ---: | ---: | --- |
| Greece | all | 2022, 2023 | 3.1% | 6.5% | 36,772 / 25,516 |
| Belgium | employers | 2021 to 2023 | 1.3% | 4.4% | 8,859 / 1,476 / 9,288 |
| Estonia | employers | 2021 to 2023 | 6.5% | 12.0% | 3,783 / 6,282 / 4,237 |
| Greece | employers | 2022, 2023 | 1.8% | 3.6% | 5,529 / 7,174 |
| Romania | employers | 2021 to 2023 | 5.4% | 8.7% | −8,728 / 18,153 / 46,025 |

**This is no number of missed closings.** In Romania it even changes its sign. So no kind of business is scaled up by it. Greece has a break in 2021, and that year is left out.

- **Employers aren't firms.** An employer counts as gone with its last employee, and the firm may go on. A firm can also hold several legal units.
- **Albania is left out.** Its register records 0.6% of firms a year, and subtraction gives 8.8% (its number for 2023 is provisional). We can't say which is nearer, so how many close there is shown nowhere. The panel of sources gives this reason at Albania's openings. There is no table of its employers.

## How it was checked

All 791 totals of Eurostat for 2021 to 2024 were read again, with 779 of them also in its tables by legal form: all 779 are the same. Of 773 sums of the three legal forms 770 fit and three are off by one. That is another cut of the same register and no second witness. The [script](../../scripts/data/business_population.mjs) says how to read them, [populationGap.mjs](../../scripts/data/lib/populationGap.mjs) does the sums and writes the words, and the [research note](../research/closures_check.md) says what the offices themselves write about it.
