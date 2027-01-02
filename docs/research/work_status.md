# Who counts as an employee

Checked on 1 January 2027. A share of workers counts people. A share of value added counts money. They can differ even with the same definitions.

## Public administration

[Eurostat's annual accounts by industry](https://ec.europa.eu/eurostat/databrowser/view/nama_10_a64_e/default/table) count people working in the [domestic economy](https://ec.europa.eu/eurostat/cache/metadata/en/tipsna60_esms.htm). For NACE O, compare all people (EMP_DC) with employees (SAL_DC) and read SELF_DC separately, in thousands of people. The accounts cover public administration, defence and compulsory social security. A teacher at a state school belongs in education.

- **Austria, Italy and Portugal** report zero self-employed every year from 2019 to 2025. All people and employees agree in each of the 21 pairs. Their 2025 totals were 281,610, 1,220,700 and 323,950 respectively. Portugal's figures are provisional.
- **34 of 37** country series have both totals. Use 2025 except for Albania (2024). Twenty-six show an explicit zero, including provisional figures and an estimate for Albania. Four report a positive number of people working for themselves, Denmark 50, Ireland 1,660, Latvia 30 and Slovenia 80.
- **Four leave SELF_DC blank.** Subtraction gives about 40 people in Estonia and zero in Finland, Hungary and Lithuania at published precision. These are residuals. Liechtenstein, North Macedonia and Kosovo have no pair in this extract.

The [calculation from ILOSTAT](../../scripts/data/labour_kind_pay.mjs) combines ISIC O84 (public administration, defence and compulsory social security) with [U99, international organisations and similar bodies](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/en/27/9900) where available. To check the 17 shares over 5%, read EMP_TEMP_SEX_STE_EC2_NB_A for both sexes in each country's recorded year. Divide SLF by SLF plus EES, leaving unclassified people out. Where SLF is missing, the residual from the total is **at most** the number who could work for themselves.

In Austria, even O84 alone has 1,422 out of 290,385 in 2020, then 87,482 out of 305,769 in 2021 and 81,244 out of 334,823 in 2025. The jump coincides with the [2021 survey redesign](https://www.statistik.at/fileadmin/publications/Mikrozensus-Arbeitsmarkt-2021.pdf). The cause is uncertain. Use the national accounts to compare against public administration pay and keep the break visible.

**Six other countries.** The [model](../../model/kit/taxonomy/sectors.ts) groups O84 and U99 together. The [calculation of income by industry](../../src/engine/model/start.ts) uses that combined share. A national account for O84 alone has a different scope. I checked the following six surveys against the ILO series again on 2 January 2027.

| Country | Year and survey | Model, O84 + U99 | O84 alone, rounded |
| --- | --- | ---: | ---: |
| [Burkina Faso](https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_STE_EC2_NB_A&ref_area=BFA&sex=SEX_T&timefrom=2023&timeto=2023&lang=en&type=both&format=.csv) | 2023 BA:15678 | 54.36% | 7.50%, flagged unreliable |
| [Somalia](https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_STE_EC2_NB_A&ref_area=SOM&sex=SEX_T&timefrom=2019&timeto=2019&lang=en&type=both&format=.csv) | 2019 BA:15656 | 34.46% | Up to 0.47% |
| [Malawi](https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_STE_EC2_NB_A&ref_area=MWI&sex=SEX_T&timefrom=2024&timeto=2024&lang=en&type=both&format=.csv) | 2024 BA:1448 | 26.21% | Up to 1.42% |
| [Grenada](https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_STE_EC2_NB_A&ref_area=GRD&sex=SEX_T&timefrom=2023&timeto=2023&lang=en&type=both&format=.csv) | 2023 BA:1193 | 22.25% | Up to 3.25% |
| [Burundi](https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_STE_EC2_NB_A&ref_area=BDI&sex=SEX_T&timefrom=2020&timeto=2020&lang=en&type=both&format=.csv) | 2020 BB:7040 | 20.39% | Up to 0.82% |
| [Senegal](https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_STE_EC2_NB_A&ref_area=SEN&sex=SEX_T&timefrom=2025&timeto=2025&lang=en&type=both&format=.csv) | 2025 BA:13368 | 9.79% | Up to 1.49% |

In Burkina Faso the survey reports 3,112 self-employed people in O84 and 77,103 in U99. The first count carries the ILO flag U (unreliable). In the other five surveys the self-employed count for O84 is blank and flagged U. For those five the last column gives the maximum from the published cells, treating everyone outside the employee count as self-employed. For Somalia this is (15,905 − 15,830) / 15,905. Keep these limits separate from observations. A comparison with O84 pay should show the narrower employment figure or its bound alongside the combined series.

Ten other O84 shares remain above 5%. In decreasing order they are Timor-Leste 38.97%, Colombia 35.92%, Liberia 14.66%, Eswatini 10.70%, Mali 10.66%, Tajikistan 9.90%, Côte d'Ivoire 9.14%, Botswana 8.02%, Bangladesh 7.96% and Namibia 5.23%. Survey coding and how a contractor reports their workplace both merit checking. The aggregate cells cannot distinguish those explanations. No blanket zero is warranted.

## Day labour on Indian construction sites

[India's 2025 labour force report](https://mospi.gov.in/uploads/publications_reports/publications_reports1780040415321_0624fb13-fb47-40bc-b470-7c7e9635c3ef_PLFS_2025_F_REV_29052026.pdf), table 20 for all persons, rural and urban, gives **14.1% self-employed** in construction (NIC 41–43) in usual principal and subsidiary status. The other 85.9% consists of 5.8% with regular pay and 80.1% in casual labour. Definitions 2.12–2.14 place day labourers working for someone else in paid work. The same distinction explains [the farm comparison](farming.md).

The ILO extract for 2025 (source BA:14121, F41 through F43, both sexes) gives 49.826 million in SLF and 5.926 million in EES. Excluding about 459,000 unclassified people puts **89.37%** in SLF. The 75.27 percentage point discrepancy is close to the size of the casual workforce. The aggregates do not show where individual workers were coded. Subtracting all casual workers from the ILO percentage would give the wrong answer.

The [OECD use table](https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NASU@DF_USEVA_T1600/) for 2021 has 12.592 trillion rupees of employee compensation on 18.357 trillion of value added in construction, or 68.6%. That ratio measures different things in a different year. Keep it separate. The national survey's 14.1% is the appropriate comparison for an employment count that treats day labourers as hired. On 2 January 2027 the model switched to that single finding from the cited report. Subtracting both groups of hired workers from 100% gives the same answer. The ILO comparison and the earlier reading remain visible.

## Replaying the changes

Run `node scripts/data/labour_kind_pay.mjs --review-status --detail` with the original inputs saved under `data/raw/kind_pay`. This offline check requires the cited report as `plfs_2025.pdf` and the [Eurostat extract](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nama_10_a64_e?format=JSON&unit=THS_PER&nace_r2=O&nace_r2=U&na_item=EMP_DC&na_item=SAL_DC&na_item=SELF_DC&sinceTimePeriod=2019&untilTimePeriod=2025) as `public_workers.json`. The latter contains 237 usable annual pairs for O from 2019 to 2025. The check returns both activities and all three series, including blank cells and flags. The narrower write command `--apply-status` checks the existing country list, survey definitions and donor sets before updating these two industries.

- Pay and domestic headcounts match in 31 countries. We use the pay year, so Switzerland uses 2024 and its 60 self-employed workers even though the latest 2025 accounts report zero. In Poland the denominator includes 1,500 people working for international bodies.
- Albania, Belgium and Estonia include U in pay but lack those headcounts. Their survey shares remain in place. The O-only comparisons show what we can check. In Finland, Hungary and Lithuania subtraction yields zero at the available precision. All three are estimates.
- Each of the 16 surveys discussed above keeps its own scope. The five bound calculations stay separate from the published O84 counts. Including U99 produces an estimate when a missing status is obtained by subtraction.
- The calculation uses the 66 recorded sets of donor countries and their published shares. Seven medians change. Weighting industry shares by employment in the 180 countries with the necessary inputs changes the world construction share from 36.08% to 19.02% and administration from 0.8522% to 0.7835%. All 5,233 ratios of employee pay to value added stay the same.

## Effects in the examples

We compared six examples in 84 countries. In India, the largest difference in final GDP was an increase of 0.0400% of starting GDP in *The slow drain*. The largest change in final unemployment was a drop of 0.00289 percentage points in *Robots in the factories*. These are differences between model runs with the same assumptions.

A separate run used O84 alone for each of the six surveys where U99 accounts for much of the difference. The numbers below show the largest absolute change in final GDP across those examples, as a percentage of starting GDP. Where the self-employed count is blank we repeated the exercise at both limits. Neither run changes the published inputs.

| Survey | O84 count or upper limit | O84 lower limit |
| --- | ---: | ---: |
| Burkina Faso | 0.003705% | Reported, flagged U |
| Somalia | 0.000557% | 0.000586% |
| Malawi | 0.000365% | 0.000388% |
| Burundi | 0.000124% | 0.000129% |
| Senegal | 0.000260% | 0.000307% |

Grenada has a survey record and no country simulation. We compared its two shares directly.
