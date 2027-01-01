# Income tax and contributions outside the OECD

Outside the 38 OECD countries we have schedules for Romania and South Africa. Checked on 1 January 2027. The [Romanian calculation](../../scripts/data/tax_laws.mjs) and the [South African calculation](../../scripts/data/tax_south_africa.mjs) both express each threshold as a multiple of local annual pay.

## Romania

Income tax, over average pay: nothing up to 0.125, then 6.5%, 10.55% from 0.406 and 6.5% again from 0.607. The worker pays 35%, the company 2.25%, both without a ceiling. The steps count pay before contributions: the law taxes 10% of what is left after 35%, which is 6.5% of pay. The rate falls again because the law takes the free amount away between the minimum wage and 2,000 lei above it.

**Checked:** the steps give Eurostat's tax and contributions at 50, 67, 80, 100, 125 and 167% of average pay, to within 0.2% of pay. Eurostat's average worker is defined as in the OECD's table.

**Left out:** the 300 lei free of tax at exactly the minimum wage, and higher contributions of companies for dangerous work.

## South Africa

For a worker below 65, [Schedule I, p. 12](https://www.parliament.gov.za/storage/app/media/Acts/2026/Act_3_of_2026_Rates_and_Monetary_Amounts_and_Amendment_of_Revenue_Laws_Act.pdf) and the [May 2025 tax guide](https://www.treasury.gov.za/documents/National%20Budget/2025May/sars/Budget%202025%20Tax%20guide.pdf) give seven positive rates. The primary rebate of R17,235 cancels the 18% tax on the first R95,750. We leave out medical credits, retirement deductions and other income. The worker and employer each pay [1% for unemployment insurance](https://www.sars.gov.za/types-of-tax/unemployment-insurance-fund/) up to [R17,712 a month](https://archive.treasury.gov.za/comm_media/press/2021/Determination%20of%20limit%20on%20amount%20of%20remuneration%20for%20purposes%20of%20determination%20of%20contributions%20in%20terms%20of%20section%206%20of%20the%20Unemployment%20Insurance%20Contribution%20Act%2C%202002-Government%20Gazette%204461.pdf). Pay is spread evenly over the year. We assume the employer owes the extra [1% skills levy](https://www.sars.gov.za/types-of-tax/skills-development-levy/). Small payrolls up to R500,000 a year are exempt.

[Stats SA, P0277, table 10.1](https://www.statssa.gov.za/publications/P0277/P0277September2026.pdf) reports average monthly earnings of R28,322, R29,402, R29,650 and R29,738 in February, May, August and November 2025. Three months at each rate give R351,336, or $19,640 at the [World Bank annual exchange rate](https://api.worldbank.org/v2/country/ZAF/indicator/PA.NUS.FCRF?format=json&date=2025). This is our **estimate** of full-time pay. The survey includes part-time jobs, bonuses and overtime in the formal sector outside agriculture.

The [same tax rates](https://www.sars.gov.za/tax-rates/income-tax/rates-of-tax-for-individuals/) held throughout 2025. At the midpoint of one pay interval per positive band, the calculation is within one rand of the annual withholding tables for both [2025–26](https://www.sars.gov.za/wp-content/uploads/tables2025/PAYE-GEN-01-G01-A04-2026-Annual-Tax-Deduction-Tables-External-Annexure.pdf) and [2026–27](https://www.sars.gov.za/wp-content/uploads/Docs/PAYE/Tables/tables2026/PAYE-GEN-01-G01-A04-Annual-Tax-Deduction-Tables-2027-External-Annexure.pdf), using each year's own rules. The latter rebate is R17,820. That year still lacks a full year of earnings and exchange rates. The latest survey revised May 2026 to R30,614 and gave R30,858 for August. Run `node scripts/data/tax_south_africa.mjs --check` to check the published 2025 rows.

## Countries still missing a complete schedule

| Country | What the source settles | What still needs checking |
| --- | --- | --- |
| Indonesia | The [insured pay calculation](insured_pay.md#indonesia-in-2025) includes employer-paid premiums, job expenses and the separate insurance bases. | Match regional floors, the transition in the pension ceiling, risk relief and pay coverage. |
| Brazil | The [monthly and annual checks](tax_reductions.md#brazil-in-2026) give different reductions and deductions. | Match ordinary pay, employer risks and coverage before activation. |
| India | The [2025–26 salary calculation](tax_reductions.md#india-in-financial-year-202526) includes rebate relief and cess. The fund ceiling rises in September 2026. | Represent the short 104% interval, membership and eligible wages, and match a full-time pay denominator. |
| Nigeria | The [2026 law and covered payroll case](insured_pay.md#nigeria-from-1-january-2026) give the bands, reliefs and contribution shares. | Resolve the small-firm coverage gap and specify participation, employer costs and reference pay. |
| China | The [Shanghai example](insured_pay.md#china-with-shanghai-as-a-local-example) separates prior pay, social insurance and housing deposits. | Verify the earlier local ceiling and represent national differences explicitly. |

[The European pay checks](european_pay_checks.md) use six 2025 pay points each for Bulgaria, Croatia, Cyprus and Malta, after the 2024 break. They distinguish statutory rates, a local rate inferred from the figures, annualisation of contribution ceilings and a rebate tied to earlier earnings.
