# When workplace sizes are missing

The app labels workplaces as 1–9, 10–49 and 50 or more people. Its [workplace records](../../src/contract/indicators/work.ts) describe the distribution of **workers**, so a large workplace counts once for each person there. They are separate from the [number of staff per establishment](place_sizes.md) and from [closures of companies](company_sizes.md).

On 2 January 2027 I matched the [ILOSTAT employment table](https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_ECO_EST_NB_A&format=.csv&timefrom=2015) used by the [importer](../../scripts/data/workplaces.mjs) to the published country records, by survey, year and workplace size. The previous rule reproduced all 216 values and all 21 comparisons to four significant digits. The comparison uses the same edition. It checks the arithmetic, while the labels and coverage need separate checks.

| Role of the ILO series | Places | Values | What is being compared |
| --- | ---: | ---: | --- |
| Earlier primary, detailed sizes | 62 | 186 | Three shares marked measured |
| Earlier primary, broad sizes | 10 | 30 | Two estimated shares and one measured share per country |
| Second series | 7 | 21 | A comparison with company statistics |

After the correction, 61 primary surveys supply detailed sizes and 11 use the broad bands. Only Lesotho’s first two values change. The new entries have allocation limits, as do the other ten broad surveys. The 21 comparisons keep their values. Run `node scripts/data/verify_workplaces.mjs --detail` with the original ILO file and the built database to inspect the two layouts. The diagnostic totals below keep Lesotho’s incomplete detail in view. A missing row is separate from an explicit blank in the unknown group.

## Where is the 5–9 group?

For both sexes together, use the four activities MAN (manufacturing), CON (construction), MEL (mining and utilities) and MKT (market services). In a detailed table add the counts for 1, 2–4 and 5–9 people to obtain the first band. The second band needs both 10–19 and 20–49. Divide each band by the sum of all three, leaving unknown sizes out.

Of the 62 places using detailed sizes for their primary records, [Lesotho](place_sizes.md#lesotho-in-2024) lacks the 5–9 line in **all four** activities. The following six lack a number for one activity. Keep the rest of each survey intact.

| Country | Year and survey | Activity | Entry for 5–9 |
| --- | --- | --- | --- |
| Guinea-Bissau | 2018 BA:15635 | MEL | Blank, U |
| Liberia | 2017 BA:16 | CON | Blank, U |
| Maldives | 2025 BA:17293 | MEL | No row |
| Eswatini | 2025 BA:1672 | MEL | Blank, U |
| Togo | 2017 BA:14123 | MEL | Blank, U |
| Samoa | 2022 BA:1794 | MEL | Blank, U |

The label **U** means unreliable. [Togo’s table](https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_ECO_EST_NB_A&ref_area=TGO&sex=SEX_T&timefrom=2017&timeto=2017&lang=en&type=label&format=.csv) shows the flag without a value. [Lesotho’s table](https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_ECO_EST_NB_A&ref_area=LSO&sex=SEX_T&timefrom=2024&lang=en&type=label&format=.csv) also illustrates the flag beside two numbers for mining and utilities. Across the 62 primary detailed surveys, 39 have at least one size count with a value and a U flag. Keep the warning with each such count. Neither an absent row nor a blank establishes a zero.

## What the totals reveal

For each activity, subtract all reported size bands and any reported unknown count from the published total. The unit is a thousand people with three decimals. Allow up to four people for rounding eight displayed cells, or three for a broad table with five. A gap tells us that the displayed figures do not add up. It cannot identify the missing size.

- **Detailed series.** In 44 of 248 activities across 28 countries, more than four people remain. In 29 cases a size is blank, in 14 only the unknown group is blank, and in one both are blank. In 23 activities across 18 countries at least one broad band differs from its detailed parts by more than two people. The checks overlap.
- **Broad series.** Suriname in 2022 and Uganda in 2021 have residuals of 474 and 1,357 in mining and utilities. The unknown group is blank in both.
- **Comparisons.** Korea in 2019 has 4,257 left in mining and utilities, with 2–4 blank. Keep this limitation with the comparison.
- **Totals can still agree.** In Lesotho, two opposite one-person differences cancel when the detailed 10–49 counts are compared with the broad 5–49 counts. The totals alone cannot settle how the survey classified workplaces with 5–9 people.

## How the split works

For the broad tables, select each country’s latest detailed survey since 2015 in the importer’s year and source order. Keep positive counts for 5–9 and 10–49. The middle of 77 ratios of 5–9 to 5–49 comes from Tonga in 2023, survey BA:1712. It is 2,789 / (2,789 + 4,157), or **40.1526%**. Restricting the pool to the 68 surveys with a 5–9 value for all four activities gives the same result using the importer’s upper middle entry. This describes the method. It cannot establish the true split in another country.

Calculations by the project from ILOSTAT, International Labour Organization. See the [terms and attribution](../../src/sources/terms.ts) and [ILO data licence](https://www.ilo.org/rights-and-permissions).
