# How many businesses closed?

**Keep the published measurements and show the discrepancy.** A change in the population of active firms cannot tell us how many businesses closed. Scaling every industry's closures until the totals balance would misstate the event that the model uses.

## Repeating the check

On 1 January 2027, all 791 populated cells for 2021–24 in Eurostat's [enterprise](https://ec.europa.eu/eurostat/databrowser/view/bd_size/default/table) and [employer](https://ec.europa.eu/eurostat/databrowser/view/bd_salge1_size/default/table) totals matched the earlier extracts. Use all ages and sizes in B-S_X_O_S94. For each year t compare reported deaths in t with firms active in t plus births in t+1 less firms active in t+1. Divide each by the number active in t and average the yearly rates. Skip unavailable inputs and breaks in either population or the births. Rates below are percentages. Gaps are the arithmetic result minus reported deaths, in firms, earliest first.

| Place | Firms | Death years | Reported | By subtraction | Gaps by year |
| --- | --- | --- | ---: | ---: | ---: |
| EU | All | 2021–23 | 7.96 | 7.99 | -90,760 / 142,467 / -24,894 |
| Belgium | All | 2021–23 | 4.17 | 5.33 | 2,658 / 21,611 / 6,730 |
| Estonia | All | 2022–23 | 10.06 | 9.12 | -1,424 / -1,581 |
| Greece | All | 2022–23 | 3.08 | 6.46 | 36,772 / 25,516 |
| Romania | All | 2021–23 | 6.54 | 9.08 | 10,023 / 19,853 / 46,177 |
| Albania | All | 2022–23 | 0.56 | 8.82 | 7,631 / 12,815 |
| Belgium | Employers | 2021–23 | 1.26 | 4.43 | 8,859 / 1,476 / 9,288 |
| Estonia | Employers | 2021–23 | 6.47 | 12.05 | 3,783 / 6,282 / 4,237 |
| Greece | Employers | 2022–23 | 1.78 | 3.57 | 5,529 / 7,174 |
| Romania | Employers | 2021–23 | 5.42 | 8.68 | -8,728 / 18,153 / 46,025 |

Belgium had 206,517 employers active in 2023 and 7,354 employer births in 2024. With 201,480 active in 2024 the calculation gives 12,391 against 3,103 reported. In Romania the gap even changes sign. Across the EU, discrepancies in different directions largely cancel.

## What counts as a death

[Eurostat](https://ec.europa.eu/eurostat/cache/metadata/EN/bd_sims.htm) counts enterprises active at any time during the year. A firm can pause and return within two years without a death or a birth. Mergers, restructuring and mere activity changes can move firms across a boundary without either event. An employer can lose its last employee while the business continues. An enterprise can also span several legal units.

A second cut of the same register by legal form, for [all enterprises](https://ec.europa.eu/eurostat/databrowser/view/bd_l_form/default/table) and [employers](https://ec.europa.eu/eurostat/databrowser/view/bd_salge1_l_form/default/table), agrees on all 779 comparable totals. Of 773 sums of three published parts, 770 match and three differ by one. Adding up the employer gaps by legal form, Greek sole proprietors contribute +9,790 and limited companies −2,720. The data cannot trace individual firms changing form or moving industries.

- [Belgium](https://ec.europa.eu/eurostat/cache/metadata/en/bd_simsbd21_be.htm) uses a further year's evidence to confirm deaths. [Statbel's updated table](https://bestat.statbel.fgov.be/bestat/crosstable.xhtml?view=23c619ef-c078-48d7-a68b-589b75c8b3ce) now agrees with Eurostat on all 12 counts, including the revised 2022 and 2023 deaths of 36,490 and 41,770. The earlier table showed 37,622 and 49,327.
- [Greece](https://ec.europa.eu/eurostat/cache/metadata/en/bd_simsbd21_el.htm) combines the register with structural business statistics. [ELSTAT, page 1](https://www.statistics.gr/documents/20181/aa2af3b3-c26f-7e80-71e5-df8a189cefdd#page=1) explicitly warns about reactivations and restructuring. Its initial 2023 death count was 31,628 against 30,210 in this vintage. The active population and births match. The 2021 break precludes the first comparison.
- [Estonia](https://ec.europa.eu/eurostat/cache/metadata/EN/bd_simsbd21_ee.htm) checks large apparent exits individually. Of 35 examined in 2023 only ten were confirmed deaths. The 2021 break affects the all-firm comparison. The employer series has no corresponding flag.
- [Romania](https://ec.europa.eu/eurostat/cache/metadata/EN/bd_simsbd21_ro.htm) uses financial statements, trade and tax records. It revises deaths for businesses restarting within two years. No source here assigns the full gap to a cause.
- [Albania, INSTAT page 2](https://www.instat.gov.al/media/s3zh0m0p/statistics-on-the-demographic-events-of-enterprises-2022-2024.pdf#page=2) differs from Eurostat by just one active enterprise and one death in 2023. It too shows very few deaths. Keep the existing exclusion and flag the uncertainty. The 8.82% calculation is no replacement. An employer series is absent here.

The original 1.5 times screen identifies the four employer series above and all firms in Greece and Albania. Preserve the open differences without claiming the register missed that many closures. No measured industry value changes in this review.
