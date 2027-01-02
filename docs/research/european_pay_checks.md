# Six pay levels in each of four European countries

Checked 1 January 2027 for the [pay schedules](tax_laws.md). Cyprus reconciles at all six levels. Bulgaria differs at the two highest levels, where pay passes a ceiling. Croatia matches with an inferred local rate. Malta's weekly ceiling and annual rebate explain much of the difference, but the two lowest net amounts still need separate explanations.

## Which figures to compare

[Eurostat's notes](https://ec.europa.eu/eurostat/cache/metadata/en/earn_net_esms.htm) identify a change from the OECD calculation through 2023 to the Commission's Joint Research Centre using EUROMOD from 2024. The year 2024 carries the break flag in all four series. Use 2025 throughout. The observations describe hypothetical workers. They are modelled by the publisher. They are neither tax returns nor legal thresholds.

I used annual [earn_nt_net in national currency](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/earn_nt_net?lang=en&freq=A&geo=BG&geo=HR&geo=CY&geo=MT&currency=NAC&sinceTimePeriod=2021&format=JSON) and checked [the euro version](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/earn_nt_net?lang=en&freq=A&geo=BG&geo=HR&geo=CY&geo=MT&currency=EUR&sinceTimePeriod=2021&format=JSON), updated 10 November 2026. A single full-time employee with no children earns 50%, 67%, 80%, 100%, 125% or 167% of the average worker's pay. The earnings reference is NACE Rev. 2 sections B–N. Use the actual GRS cells at each point, without reconstructing them from a rounded average. The two currency queries return the same 2025 gross pay in all four, including Bulgaria. Do not divide the Bulgarian pay by the lev conversion rate a second time.

**Amounts below are euros per year.** Tax is TAX, worker is SOC, employer is TOTAL less GRS. The latter is a comparison for labour costs and may omit charges outside Eurostat's definition. Each difference (Δ) is our calculation less the published amount. The last column independently subtracts gross minus tax minus worker plus FAM from published NET. Family allowances were zero throughout. A cent can be rounding. The European Commission is the source of the pay points. The differences and assumptions are ours.

| Country | Pay % | Gross | Tax | Worker | Employer | Δ tax | Δ worker | Δ employer | Δ net | Net residual |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| BG | 50 | 9310.77 | 802.77 | 1283.02 | 1789.53 | 0 | 0 | 0 | 0 | -0.01 |
| BG | 67 | 12476.43 | 1075.72 | 1719.25 | 2397.97 | 0 | 0 | 0 | 0 | 0.00 |
| BG | 80 | 14897.23 | 1284.44 | 2052.84 | 2863.25 | 0 | 0 | 0 | 0 | 0.00 |
| BG | 100 | 18621.54 | 1605.55 | 2566.05 | 3579.06 | 0 | 0 | 0 | 0 | 0.00 |
| BG | 125 | 23276.92 | 2006.94 | 3207.56 | 4473.82 | 0.92 | -9.26 | -12.91 | 8.34 | 0.00 |
| BG | 167 | 31097.97 | 2760.61 | 3491.85 | 4870.35 | 8.04 | -80.37 | -112.10 | 72.34 | -0.01 |
| HR | 50 | 12306.00 | 647.77 | 2214.15 | 2030.49 | 0 | 0 | 0 | 0 | 0.00 |
| HR | 67 | 16490.04 | 1342.22 | 3298.01 | 2720.86 | 0 | 0 | 0 | 0 | 0.01 |
| HR | 80 | 19689.60 | 1915.58 | 3937.92 | 3248.78 | 0 | 0 | 0 | 0 | 0.00 |
| HR | 100 | 24612.00 | 2797.67 | 4922.40 | 4060.98 | 0 | 0 | 0 | 0 | 0.00 |
| HR | 125 | 30765.00 | 3900.29 | 6153.00 | 5076.23 | 0 | 0 | 0 | 0 | 0.00 |
| HR | 167 | 41102.04 | 5752.69 | 8220.41 | 6781.84 | 0 | 0 | 0 | 0 | 0.01 |
| MT | 50 | 16434.00 | 613.50 | 1643.40 | 1643.40 | 95.00 | 0 | 0 | -2180.36 | 2085.36 |
| MT | 67 | 22021.56 | 2010.39 | 2202.16 | 2202.16 | 95.00 | 0 | 0 | -246.45 | 151.45 |
| MT | 80 | 26294.40 | 3078.60 | 2629.44 | 2629.44 | 95.00 | 0 | 0 | -95.00 | 0.00 |
| MT | 100 | 32868.00 | 4757.00 | 2838.14 | 2838.14 | 60.00 | 0 | 0 | -60.00 | 0.00 |
| MT | 125 | 41085.00 | 6811.25 | 2838.14 | 2838.14 | 60.00 | 0 | 0 | -60.00 | 0.00 |
| MT | 167 | 54889.56 | 10262.39 | 2838.14 | 2838.14 | 60.00 | 0 | 0 | -60.00 | 0.00 |
| CY | 50 | 17346.00 | 0.00 | 1986.12 | 2671.28 | 0 | 0 | 0 | 0 | 0.00 |
| CY | 67 | 23243.64 | 216.45 | 2661.40 | 3579.52 | 0 | 0 | 0 | 0 | 0.00 |
| CY | 80 | 27753.60 | 1015.16 | 3177.79 | 4274.05 | 0 | 0 | 0 | 0 | 0.00 |
| CY | 100 | 34692.00 | 2379.94 | 3972.23 | 5342.57 | 0 | 0 | 0 | 0 | -0.01 |
| CY | 125 | 43365.00 | 4404.91 | 4965.29 | 6678.21 | 0 | 0 | 0 | 0 | 0.00 |
| CY | 167 | 57935.64 | 8275.60 | 6633.63 | 8922.09 | 0 | 0 | 0 | 0 | 0.00 |

## Bulgaria

The [Ministry of Economy](https://www.mi.government.bg/en/general/vaznagrajdeniya-i-osigurovki/) gives a 13.78% employee rate, employer rates varying with risk, and 10% income tax after employee contributions. The 19.22% employer rate used here is inferred from the observations below the April ceiling, within the published range of 18.92% to 19.62%. It is a comparison assumption. Minimum insurable earnings also vary by occupation and activity.

The [revenue agency](https://nra.bg/wps/wcm/connect/nra.bg25863/bf946fec-c77d-469a-bf77-9b4a035c90c4/%D0%9F%D1%80%D0%B8%D0%BB%D0%BE%D0%B6%D0%B5%D0%BD%D0%B8%D0%B5_1_20-28-1_08.01.2024.pdf?MOD=AJPERES#page=15) gives monthly ceilings of 3,750 leva through March 2025 and 4,130 from April. At constant monthly pay, cap three months at the first and nine at the second. Convert the lev thresholds using [1.95583 per euro](https://ec.europa.eu/eurostat/cache/metadata/EN/ert_bil_conv_esms.htm). At 167% of pay this gives €3,411.48 in employee contributions. Eurostat gives €3,491.85. Keeping the April ceiling all year gives €3,491.80 and leaves less than eight cents difference on either contribution. Keeping January's ceiling throughout gives €3,170.52. The general metadata describes start-of-year parameters. Pay at 125% is BGN 3,793.81 a month, between the two ceilings. Three months there are capped too, so the law takes €9.26 less from the worker than Eurostat has. An earlier version of this table wrongly showed no difference. Both levels fit a calculation with the April ceiling for all twelve months, which would go against the convention in the metadata. We have no confirmation of that. Record the disagreement. Do not adjust the conversion rate to remove it.

[In code](../../scripts/data/lib/pay/bulgaria.ts) the lowest insured pay is the general one, BGN 933 and then 1,077. That of an occupation can be higher. The employer's accident charge has no default. PwC gives 0.5% for offices and services.

## Croatia

[The two pension pillars](https://investcroatia.gov.hr/zaposljavanje/place/) take 15% and 5%. The employer pays 16.5% for health in the ordinary case. Apply the [base reduction](https://sredisnjikatalogrh.gov.hr/wh/sdurdd-pprh/narodne-novine.nn.hr/clanci/sluzbeni/full/2023_10_114_1611.html) to the **first** pillar only. At monthly gross pay up to €700 it is €300, then half the difference between €1,300 and pay until it runs out. At the 50% point pay is €1,025.50 a month. The first-pillar base falls by €137.25 a month and annual employee contributions by €247.05. Using 20% of full pay here would also understate tax.

[Personal relief](https://www.gov.hr/hr/porez-na-dohodak/1466) is €600 per month. All six remaining bases fall in the lower local band. Dividing the 100% tax by pay after employee contributions and €7,200 of relief gives 22.4% to rounding. The other five points reproduce that rate. This is a consistency test of an implied assumption. [Local discretion](https://www.oecd.org/en/publications/tax-policy-reforms-2025_de648d27-en/full-report/tax-policy-reforms_c57e058c.html) rules out a single statutory rate for everyone. [Zagreb's budget guide](https://www.zagreb.hr/UserDocsImages/arhiva/financije/proracun%202025/Kratki%20vodi%C4%8D.pdf#page=4) describes a move from 23.6% to 23%. At 23% the 100% case costs €74.94 more. A national estimate needs explicit weights. These observations cannot fix the upper rate.

[In code](../../scripts/data/lib/pay/croatia.ts) the schedule is that of Zagreb, [23% and 33%](https://narodne-novine.nn.hr/clanci/sluzbeni/full/2025_02_28_291.html). [Law NN 152/2024, art. 14](https://narodne-novine.nn.hr/clanci/sluzbeni/full/2024_12_152_2505.html) applies such a decision to what is withheld from 1 March 2025, and to the settlement of the whole year. January and February were withheld at the old rates, and the settlement gives the difference back. Both pillars stop at [€10,788 a month](https://narodne-novine.nn.hr/clanci/sluzbeni/full/2024_11_137_2266.html).

## Cyprus

For 2025 use [the employee declaration](https://www.mof.gov.cy/mof/tax/taxdep.nsf/All/A737F4524AC80CEFC22587B1003D91C7/%24file/2025%20TD%2059v1.pdf?OpenElement=#page=1) and [the tax department's bands](https://www.gov.cy/mof-tax/en/documents/forologiki-dilosi-eisodimatos-atomoy/). After employee contributions the first €19,500 is free. Charge 20%, 25%, 30% and 35% on successive slices starting at €19,500, €28,000, €36,300 and €60,000. The example has no additional premiums or deductions.

[Social insurance](https://www.businessincyprus.gov.cy/social-insurance-registration-and-contributions/) takes 8.8% from each side. All six points fall below the [monthly cap of €5,551](https://www.mlsi.gov.cy/mlsi/sid/sidv2.nsf/All/733171310A337695C2258C0D002F344F?OpenDocument=&print=) if the pay is even. Employer redundancy, training and social cohesion charges together add 3.7 percentage points. [Health contributions](https://www.gesy.org.cy/sites/Sites?d=Desktop&locale=en_US&lookuphost=%2Fen-us%2F&lookuppage=hiofinancing) add 2.65% from the worker and 2.90% from the employer, with a different ceiling. Thus the comparison rates are 11.45% and 15.4%. At €34,692 the employee pays €3,972.23 and tax is €2,379.94. The employer comparison assumes no additional payment to the central holiday fund. The [schedule in the model](tax_laws.md#cyprus) adds the ceilings of each component and the deduction limit above the observed range. Do not use the 2026 bands for these observations.

## Malta

[The 2025 single schedule](https://mtca.gov.mt/personal-tax/tax-rates/tax-ratesindividuals/2025) exempts the first €12,000, taxes the next €4,000 at 15%, then charges 25% up to €60,000 and 35% above. Apply it to gross pay. [The ordinary Class 1 case](https://mtca.gov.mt/personal-tax/fss/social-security-contribution-rates/class-1---social-security-contribution-rates/2025) for someone born from 1962 charges 10% each side in the relevant band, with €54.43 per week at the ceiling. Multiplying the ceiling by 365/7 gives €2,838.14, matching the three capped points. Using 52 payments gives €2,830.36. That annualisation convention can differ from a calendar count of contributions. The separate employer maternity payment does not appear in the implied employer amount here. The [Social Security Department’s adult rates for 2025](https://socialsecurity.gov.mt/en/information-and-applications-for-benefits-and-services/social-security-contributions/social-security-contributions-class-1-2025/) put the earlier birth cohort’s weekly contribution ceiling at €45.19. In band B the employee can elect the lower payment with proportionate benefits. The employer’s amount stays fixed. The maternity fund is separate and has its own minimum and ceiling.

At all six pay points the ordinary tax exceeds the published figure by €95 below €30,000 in this sample and €60 above it. Those exact amounts are in the [government's one-off compensation schedule](https://www.servizz.gov.mt/en/Services/web-25894). Payment in 2025 depends on work and earnings in **2024**. A worker in the same income band the previous year would reconcile the tax numbers. Do not turn the compensation into permanent marginal rates or assume eligibility on current pay alone.

Even using Eurostat's own tax and contribution amounts, the published net exceeds the visible components by €2,085.36 at 50% and €151.45 at 67%. No family transfer is shown. Separate any unreported transfer or source correction from income tax. Keep both residuals open until a matching explanation is available.

[In code](../../scripts/data/lib/pay/malta.ts) the weeks are an input, the maternity payment has a separate calculation, and the compensation depends on the worker’s earlier employment, income, residence and tax record. The single schedule stops at €59,999. It leaves exactly €60,000 unresolved despite the broader wording in the eligibility note.
