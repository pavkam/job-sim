# Rechecking the employment estimates

On 1 January 2027 we reproduced 386 entries whose earlier checks had expired. The [world averages](checking_amounts.md) are counted separately. The comparisons below test the stated transformations. Using other countries' jobs to divide a national total remains an estimate.

## Which source sets the total?

For **70 shares** in Canada, Chile, China, Kazakhstan, Malaysia, New Zealand, Russia, Saudi Arabia, South Africa and Taiwan, use employment from the ILO series in the edition before the split. Keep each country's total in manufacturing and in transport and storage. Divide those totals into five manufacturing and two transport industries using [OECD Trade in Employment](https://data-explorer.oecd.org/vis?df%5Bag%5D=OECD.STI.PIE&df%5Bds%5D=dsDisseminateFinalDMZ&df%5Bid%5D=DSD_TIM_2025%40DF_TIM_2025&df%5Bvs%5D=1.0&fc=Topic&fs%5B0%5D=Topic%2C0%7CTransport%23TRA%23&lc=en&pg=0&snb=14), 2025 edition, EMPN, 2022, world counterpart. All 70 results agree at five significant digits. The explanation attached to `m_tim_split` reverses the two sources. Its formula should be

> ILO employment share of section × OECD workers in industry / OECD workers in section.

The other **90 shares** are country-specific.

- For Luxembourg use [Eurostat domestic employment](https://ec.europa.eu/eurostat/databrowser/view/nama_10_a64_e/default/table), EMP_DC, thousands of persons, 2025. Divide manufacturing, trade, transport, and hotels and restaurants by the earlier survey within each section. All 28 agree.
- For Singapore, [SingStat M182841](https://tablebuilder.singstat.gov.sg/table/TS/M182841) gives a four-branch sum of 4,116.9 thousand in 2025. [The ministry](https://stats.mom.gov.sg/statistics/employment/) reports 4,117.0 thousand overall and 3,800.1 thousand excluding migrant domestic workers. Reserve the difference of 316.9 thousand for households before splitting the rest of community services. All 28 agree with the table denominator. Using the ministry's rounded total throughout changes the result.
- Japan's [2021 census, table 9-2](https://www.e-stat.go.jp/en/stat-search/file-download?statInfId=000040067886&fileKind=0) reproduced six shares. Use I1 less 542 over I plus 89, the sum of 671–673 over J, and 721, 72J, 723 and 724 over L. Preserve each pair's original sum.
- DR Congo's ten [2024 survey branches](congo_workers.md) and the medians of 14 comparable countries' within-branch shares reproduce its 28 industries after normalising within each branch.

## Which workers are counted?

- **96 occupation shares.** We reread 128 named ILO surveys in EMP_TEMP_SEX_OC2_NB_A. Within each labour group we normalised the occupational medians of peers in the same income group and region, widening the pool when fewer than three were available. Using the rounded labour group totals changed the last decimal for business professionals in Korea and Taiwan and teachers in Taiwan. Reconstructing the groups from the 2025 EMP_2EMP_SEX_OCU_NB_A major occupations before rounding reproduced all 96.
- **37 detailed jobs.** We mapped [US occupational employment](https://www.bls.gov/oes/oes_emp.htm) in May 2025 through the two occupation crosswalks. The ratio of detail to parent times local parent employment reproduced all 37.
- **21 nursing estimates.** Multiply [nursing personnel](https://data.worldbank.org/indicator/SH.MED.NUMW.P3) and [physicians](https://data.worldbank.org/indicator/SH.MED.PHYS.ZS) per thousand by same-year population in thousands. The US conversion to professional nurses is 0.84194. The combined 90% limit on the parent occupation binds in every case here. Scale both professions together to retain their ratio.
- **18 pay ratios.** The median of OECD-reported pay relative to the local health professional group in the same income class, applied to each recipient group's pay, reproduces 17 nursing ratios and one physician ratio at four decimals.
- **Four Bhutanese care shares.** We combined BA:625, 2024, in the two-digit occupation survey and the occupation by division table. Assign care workers in major groups 2, 3 and 5 first to the four social industries in proportion to places in those industries. The four results agree. The ordering is assumed.
- **16 self-employment shares.** In [ILOSTAT](https://ilostat.ilo.org/databases/lfs/description/), EMP_TEMP_SEX_STE_EC2_NB_A or its section equivalent, take the total less unknown status and the reported status. Sum divisions before dividing by everyone with known status. All agree at four significant digits. A suppressed cell can leave a small positive residual.
- **34 public employment shares.** Nineteen use OECD national accounts in persons, normally S13 over all employed, adding public enterprises where supplied. Bhutan in 2024 and Montenegro in 2020 use 84.574 / 370.275 and 68.308 / 219.349 respectively from the ILO. The 14 remaining medians match when the national accounts are excluded from the survey donor pool.
