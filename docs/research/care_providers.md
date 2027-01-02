# Child day care, long-term care and who pays

We compared employers, businesses without employees and public payments on 1 January 2027. Jobs, sales and payments belong in separate calculations. [A care occupation](care_occupations.md) can occur in more than one industry. The [population aged 80 and over](care_at_eighty.md) also includes people who buy no care at all.

## The United States

Use NAICS 6244 as a part of 623 plus 624. With [2023 payroll jobs](https://www2.census.gov/programs-surveys/cbp/datasets/2023/cbp23us.zip) we get 1,045,052 of 7,021,580. [Businesses without employees](https://www2.census.gov/programs-surveys/nonemployer-statistics/data/2023/NS2300NONEMP.zip) add 533,596 of 877,106. Counting one person for each such business reproduces **19.99%** for jobs and **33.80%** working alone within child care. A side business can belong to someone who also appears on a payroll. The result is a job proxy.

The [2024 employer survey](https://www2.census.gov/programs-surveys/aies/data/2024/AIES00BASIC.zip) gives March employment and annual revenue. Select national totals and all establishments for both type of operation and tax status. The [2024 nonemployer file](https://www2.census.gov/programs-surveys/nonemployer-statistics/data/2024/NS00NONEMP.zip) uses all legal forms and receipt sizes. Revenue is in thousands of dollars in both. The employer file uses [2017 NAICS](https://www.census.gov/naics/?details=624&input=624&year=2017) and the other file [2022 NAICS](https://www.census.gov/naics/?chart=2022&details=624&input=62). Match the activities before using their codes.

| 2024 | Child day care | Residential care and social assistance | Child share |
| --- | ---: | ---: | ---: |
| Employees | 1,089,087 | 7,327,285 | 14.86% |
| Nonemployer businesses | 537,849 | 889,802 | 60.45% |
| Job proxy | 1,626,936 | 8,217,087 | 19.80% |
| Revenue including nonemployers, $ billions | 77.245 | 673.633 | 11.47% |

Within child day care, 33.06% of the job proxy comes from nonemployer businesses. Employer revenue is $65.547 billion and nonemployer receipts $11.698 billion. [The employer source changed](https://www.census.gov/newsroom/press-releases/2026/2024-aies-data-release.html), so the small difference from 2023 is a poor measure of growth. The existing [23.3% public share](child_care.md) uses [2021 spending on childcare](https://webfs.oecd.org/Els-com/Family_Database/PF3_1_Public_spending_on_childcare_and_early_education.pdf#page=1) and revenue in that same year. Retain the joint year and the separate Head Start sensitivity. Changing only the denominator to 2024 would create an artificial fall.

The model still has the jobs of 2023 and the sales of 2022. On 2 January 2027 the census site refused programs. The files that the project had fetched before confirm the counts of 2023 and the businesses without employees in 2024. The survey of employers of 2024 (AIES00BASIC.zip) with its flags is still missing. [The parts](../../scripts/data/lib/care/us_providers.ts) are worked out and wait.

### Does public insurance pay for much of the rest?

Yes. From [CMS national health expenditures by payer and service, 1960–2025](https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/historical) we repeated the [existing definition](../../scripts/data/care_funding.mjs), which the model now uses with the year 2025. Sum the 13 public funding lines once. Medicaid and CHIP each include their federal and state components. Independently subtract the five remaining payers from the total. The largest difference across the seven service lines was $2 million in 2024 and $1 million in 2025, within rounding.

| Selected services | 2024 public share | 2025 public / total, $ millions | 2025 public share |
| --- | ---: | ---: | ---: |
| Five health services, including home health | 46.71% | 1,668,751 / 3,585,391 | 46.54% |
| Of which, home health | 57.92% | 102,758 / 183,275 | 56.07% |
| Nursing facilities and continuing care | 59.66% | 140,225 / 234,460 | 59.81% |
| Other health, residential and personal care | 78.35% | 277,229 / 353,786 | 78.36% |
| Last two combined | 70.80% | 417,454 / 588,246 | 70.97% |

Restrict the combined row to Medicare, Medicaid, CHIP, Defense and Veterans and the 2025 share falls to 63.00%. [CMS definitions](https://www.cms.gov/files/document/quick-definitions-national-health-expenditures-accounts-nhea-categories.pdf#page=1) include community services, schools and Medicaid waiver programmes in the mixed row. Adding home health to both groups would count it twice. None of these figures identifies spending solely on older people.

The [2024 employer survey by payer](https://www2.census.gov/programs-surveys/aies/data/2024/AIES62TYPEPAYER.zip) puts the directly reported Medicare, Medicaid and other government lines at 53.29% of revenue for 623, 66.99% for 6231 and 16.13% for 6233. It classifies [some managed care payments with private insurers](https://www2.census.gov/programs-surveys/aies/information-respondents/2023/aies_instruction_manual.pdf#page=31). Workers' compensation is suppressed in the total and the survey lacks an equivalent childcare row. Keep this comparison separate from ultimate funding.

## What Europe can supply

The [numbers of 38 places](../../scripts/data/lib/care/europe.json) were read again on 2 January 2027 and kept [with their limits](../../scripts/data/lib/care/europe.ts). No fact of the model uses them, as none is the part that a state buys.

For 2024 the [business survey](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/sbs_ovw_act?lang=en&freq=A&time=2023&time=2024&indic_sbs=EMP_NR&indic_sbs=NETTUR_MEUR&nace_r2=Q87&nace_r2=Q88&nace_r2=Q881&nace_r2=Q8891&nace_r2=Q8899) gives 33 country shares for Q8891 within Q87 plus Q88, for both employment and net turnover. In 32 cases [the labour force survey](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfsa_egan22d?lang=en&freq=A&time=2023&time=2024&time=2025&unit=THS_PER&age=Y15-74&sex=T&nace_r2=Q87&nace_r2=Q88) also gives both parent industries. Ukraine lacks the comparison. In 30 of those 32, business employment is below 90% of the labour survey total. Market producers cover a different population and the labour survey cannot isolate child day care.

| 2024 | Child share of market jobs | Child share of market turnover | Business jobs / labour survey employment |
| --- | ---: | ---: | ---: |
| Germany | 2.18% | 1.53% | 80.3% |
| Spain | 1.93% | 1.33% | 59.2% |
| France | 20.77% | 15.76% | 20.7% |
| Netherlands | 14.89% | 12.20% | 102.0% |
| Sweden | 1.19% | 1.05% | 43.3% |

The labour survey flags a different definition for Spain and France and a series break for France. Ratios above 100% are possible when people and jobs differ. Avoid treating the unobserved part as public employment.

### What compulsory financing covers

From Eurostat's [accounts by function](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/hlth_sha11_hchf?lang=en&freq=A&time=2023&time=2024&unit=MIO_EUR&icha11_hc=HC3&icha11_hc=HCR1&icha11_hc=HC34) and [by provider](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/hlth_sha11_hphf?lang=en&freq=A&time=2023&time=2024&unit=MIO_EUR&icha11_hp=HP2), divide government and compulsory schemes (HF1) by total financing (TOT_HF) in the same year, country and category. For 2024 there are 117 such ratios. Government and compulsory contributions can also be added separately for 105. All 105 agree within €1 million. Twenty ratios have a definition or provisional flag.

| Shares in 2024 | Health component HC3 | Of which, at home HC34 | Social assistance HCR1 | Residential providers HP2 |
| --- | ---: | ---: | ---: | ---: |
| Countries with data | 32 | 31 | 22 | 32 |
| Belgium | 82.3% | 92.5% | 8.5% | 75.1% |
| Germany | 72.7%¹ | 82.0% | — | 61.4% |
| France | 73.4% | 94.6% | 83.9% | 67.1% |
| Netherlands | 93.9% | 98.4% | 97.0% | 93.7% |
| Finland | 87.1%² | 86.8%² | 96.4%² | 87.8%² |

¹ Definition differs. ² Provisional. A dash means no usable pair. Only 22 countries supply all four comparisons, against 23 in 2023. [The definitions](https://economy-finance.ec.europa.eu/document/download/ea60b7c2-1b91-4e28-b651-2385d589e8c4_en?filename=ip257_en_1.pdf&prefLang=mt#page=161) distinguish health needs from help with everyday activities. A residential provider can deliver both. Adding the columns would double count. Compulsory financing can include private schemes and some benefits are paid to households. These ratios cannot replace the government's share of purchases for the entire social care industry.
