# Income taxes with no identified payer

Checked 1 January 2027 against the figures in this project. Keep the published amount in other taxes until a source identifies the payer. Show how much of that line is income tax. The split between the people and companies we can identify gives a useful test of the size of the uncertainty. It gives little evidence about who paid the rest.

## Which amount is known

The [OECD guide](https://www.oecd.org/en/publications/revenue-statistics-2026_a8a96038-en/full-report/the-oecd-classification-of-taxes-and-interpretative-guide_45f83967.html) puts income, profits and capital gains of individuals under 1100 and companies under 1200. When a withholding agent pays in one amount for both, for example, the part that cannot be assigned goes under 1300. A deduction at source can apply to interest or dividends as well as wages. The person sending money to the tax office need not be the taxpayer.

[IMF WoRLD](https://www.elibrary.imf.org/view/journals/005/2025/004/article-A001-en.xml) includes unincorporated self-employment with personal tax and includes extractive companies in corporate tax. Its other income taxes can include unassigned gains or withholding. [The 2026 update](https://www.elibrary.imf.org/view/journals/005/2026/005/article-A001-en.xml) also explains why refunds can give negative residuals. In the [project's import](../../scripts/data/state_taxes.mjs), G111 is the income group and G1111 and G1112 are the personal and corporate parts. The remainder of **all** taxes after six named kinds is broader than the remaining income tax. It cannot stand in for 1300.

I matched the government and year in each of the 138 OECD tax records to [Global Revenue Statistics](https://sdmx.oecd.org/public/rest/data/OECD.CTP.TPS,DSD_REV_COMP_GLOBAL@DF_RSGLOBAL/) as read on 29 December 2026. Use TAX_REV in national currency (XDC), the same sector and the total for the other breakdown. Check 1000 against 1100 + 1200 + 1300 before dividing. A blank percentage is sometimes filled in the currency column.

- **62** have a positive 1300 and both other parts. Of these, **14** exceed 5% of all taxes. Ten of the eleven places in the original question still qualify. Costa Rica, Panama, Liberia and El Salvador also qualify in the government coverage used now.
- **3** give all income taxes together. [Botswana, Nauru and Pakistan](../../scripts/data/undivided_taxes.mjs) already use an estimate from peers. They have no ratio of their own.
- **68** report zero, including Cuba. Romania has a small negative adjustment. For Colombia, Guinea and Tunisia the income group reconciles to the two parts within rounding without a 1300 row. Vanuatu reports zero for the whole income group. Keep absent rows distinct from reported zeros.

## What changes under the proposed split

G means general government (S13) and C means central (S1311). OECD and IMF are **2024 taxes including social contributions as a percentage of GDP**. These are checks on the scale of the total. The IMF figures are the second-source comparisons saved with the project, rounded here. A dagger marks a contribution amount calculated as revenue less taxes, grants and other revenue because the separate series was unavailable. The comparison uses the nearest government coverage and does not establish that the two series have identical boundaries. The gap relative to the IMF exceeds 10% in eight rows. It is especially large for Panama.

In the app the (i) of other taxes names the amount, year, state and money of heading 1300 for the 62, and says so where there is no row or only a correction. [A script](../../scripts/data/unassigned_income_tax.mjs) writes these words and changes no amount.

**U%** is 1300 as a percentage of all taxes. **People %** is 1100 as a percentage of 1100 + 1200. The remaining columns are **percentage points of 2025 GDP**, after the project scales the tax total to the state's income. The move out of other taxes is `tax_revenue × 1300 / total`, expressed in points. Split this amount using People % and its complement. The last column is the extra revenue lost if profits alone fall 10%, keeping all other bases fixed. Columns are rounded independently.

| Country | State | OECD | IMF | U% | People % | Move | To people | To companies | Extra loss |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ECU | G | 21.69 | 18.49 | 12.24 | 7.9 | 2.566 | 0.203 | 2.363 | 0.236 |
| ZMB | C | 17.93 | 17.25† | 10.71 | 55.4 | 2.245 | 1.244 | 1.001 | 0.100 |
| SLB | C | 23.97 | 21.36† | 9.59 | 61.1 | 2.681 | 1.637 | 1.044 | 0.104 |
| TLS | C | 10.02 | 9.09† | 9.20 | 33.0 | 0.854 | 0.281 | 0.572 | 0.057 |
| KEN | C | 15.27 | 12.94† | 8.84 | 67.2 | 1.406 | 0.945 | 0.461 | 0.046 |
| CRI | C | 14.81 | 14.37 | 7.97 | 39.0 | 1.145 | 0.447 | 0.698 | 0.070 |
| PAN | C | 6.35 | 11.01 | 7.62 | 55.0 | 0.531 | 0.292 | 0.239 | 0.024 |
| LBR | C | 11.85 | 11.62† | 7.25 | 75.0 | 0.925 | 0.693 | 0.231 | 0.023 |
| NIC | G | 27.61 | 26.71 | 7.11 | 24.4 | 1.975 | 0.482 | 1.493 | 0.149 |
| DOM | C | 14.59 | 14.61 | 6.46 | 37.8 | 0.907 | 0.343 | 0.564 | 0.056 |
| CMR | G | 14.39 | 12.91 | 6.30 | 25.7 | 0.839 | 0.215 | 0.623 | 0.062 |
| BRA | G | 33.68 | 33.00 | 6.24 | 46.7 | 2.109 | 0.985 | 1.124 | 0.112 |
| KGZ | G | 21.85 | 26.62 | 6.20 | 45.4 | 1.466 | 0.665 | 0.801 | 0.080 |
| SLV | C | 20.74 | 24.30 | 5.34 | 48.1 | 1.039 | 0.500 | 0.539 | 0.054 |

The [starting accounts](../../src/engine/model/start.ts) normalise the seven kinds to the same total. Moving tax within them leaves the total at the start unchanged. The [profit calculation](../../src/engine/model/taxation.ts) loses one tenth of the additional company amount under the stated test. Leaving the amount in other taxes, or assigning it all to people, gives zero extra loss on that channel. Assigning it all to companies gives one tenth of **Move**. Pay, interest and owners' incomes can change separately. The [pay calculation](../../src/engine/model/payTax.ts) uses caps and the available tax rules. A whole run would include those effects. [Four ways to assign it](../../src/engine/model/unassignedTax.ts) can be tried in the engine: kept, all from people, all from companies, or as the known part. Each moves no more than other taxes hold and reports the rest. In Ecuador, Zambia and Brazil the taxes, balance, GDP and profits at the start stay the same, and owners keep less by what companies are taken to pay. These are suppositions. The app uses none of them.

The OECD currency proportions reproduce the project's personal, corporate and other amounts for the 14 within 0.0002 points of GDP. This checks the arithmetic only. The existing `measured` label describes the category as recorded. It cannot establish the incidence of unallocated tax. Do not mark the proposed parts, the residual contributions or the adjustment to the model year as separate observations by the publisher.

## Checks against national reports and returns

**Ecuador.** The 2024 currency observations in millions of US dollars are 303.218 personal, 3,526.107 corporate and 3,309.615 unallocated. Together they make 7,138.940, to rounding. The [regional table 4.13](https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/05/revenue-statistics-in-latin-america-and-the-caribbean-2026_436209c8/2f21f131-en.pdf#page=111) prints missing values for some headings and shows 3,310 in withholding. Advances, refunds and local lines also appear there. Adding those again to the three reconciled headings would double count. The [SRI annual bulletin](https://www.sri.gob.ec/o/sri-portlet-biblioteca-alfresco-internet/descargar/e457ce16-cd39-4ee6-8b78-75dbaa00b463/Bolet%C3%ADn%20T%C3%A9cnico%20Anual_2024.pdf#page=5) gives 6,639 of income tax and discusses new self-withholding for large companies. The [IMF country report's nonfinancial public sector statement](https://www.elibrary.imf.org/downloadpdf/view/journals/002/2026/084/002.2026.issue-084-en.pdf#page=39) gives 5,382 for 2024. This covers a different public sector and uses a different revenue presentation from WoRLD. The differences in coverage, prepayments and refunds need a bridge before these series can be combined.

Only 7.9% of the identified subtotal came from people. Applying that ratio to the remaining 46.4% of income taxes would raise the model's personal amount from 0.235 to 0.438 points of GDP and its company amount from 2.734 to 5.096. The direct profit loss could increase by anywhere from zero to 0.257 points under the test. The negative 6000 adjustment already leaves **other** 0.00042 points smaller than the amount to move. The same issue arises in Chile. Keep the signed adjustment visible and limit any trial transfer to what the account can fund. The table shows the full exposure before this limit.

**Lebanon.** The current input is WoRLD mixed central government (S1311MIXED), 10.28% of GDP in 2024 including contributions derived by subtraction. There is no matching 1300 amount. After scaling, other is 6.19% of taxes and personal tax is only 0.19%. The [Ministry of Finance's 2024 review](https://finance.gov.lb/en-us/Finance/Rep-Pub/DRI-MOF/PFR/Public%20Finance%20Monitor/Annual%202024.pdf#page=3) assigns 4.1% to wages alone. Wages are 35.3% of the ministry's combined wage and profit taxes, compared with 2.5% personal in the model's personal and corporate subtotal. Check coverage, units, timing and mapping first. A wage line cannot directly replace all personal income, and even moving the entire other line would include unrelated taxes. On 2 January 2027 the ministry's profits came to 7.4% of its taxes, the same as here, and its taxes to 10.0% of GDP against 10.28%. So the totals are close and the gap sits in the income of people. Its other income lines (gains, dividends and interest) add 2.2%. Wages and these together make about as much as our other taxes, which hints at the mapping and proves nothing. The IMF's return is closed to programs until its terms are settled, so the units and headings behind our record aren't traced. The gap is an open check at the record.

**Other countries.** The national checks below test particular lines or expose where the boundaries differ. They do not identify a split by taxpayer.

- The [African tables](https://www.oecd.org/en/publications/2026/11/revenue-statistics-in-africa-2026_a52a8a2a/full-report/country-tables-1995-2024-tax-revenues_00718a8c.html) put Zambia's rent, interest and royalty withholding together with other withholding. The [revenue authority](https://www.zra.org.zm/wp-content/uploads/2026/05/Annual-Report-2024.pdf#page=34) reports about 13,873 million kwacha in its withholding category against 12,721 million in 1300. Kenya combines withholding with capital gains. The [Treasury](https://treasury.go.ke/sites/default/files/Estimates/Estimates%20of%20Revenue%2C%20Grants%20and%20Loans%20for%20the%20FY%202026-27%20Budget.pdf#page=10) reports fiscal-year receipts, so match the year end and refunds before comparing. Cameroon includes money sent abroad, movable capital income and municipal surcharges. Liberia already assigns labour and company withholding in the two known headings. The OECD also excludes community levies that the [Liberian classification](https://www.oecd.org/en/publications/revenue-statistics-in-africa-2026_16257e2b-en/full-report/country-tables-1995-2024-tax-revenues_00718a8c.html) includes.
- In the [Asia and Pacific tables](https://www.oecd.org/en/publications/revenue-statistics-in-asia-and-the-pacific-2026_065aa566-en/full-report/country-tables-tax-revenues-2000-2024_b895f288.html), Solomon Islands separates dividend, resident and non-resident withholding. Its [fiscal assessment](https://solomons.gov.sb/wp-content/uploads/2026/12/PEFA-Solomon-Islands-Report-for-publication.pdf#page=182) gives 307.9 million Solomon Islands dollars actually collected, agreeing to rounding. Timor-Leste includes petroleum and domestic withholding. Its [finance ministry report](https://contentcms.mof.gov.tl/uploads/Final_Final_Relatorio_ENG_786393448a.pdf#page=111) groups income into wage and non-wage taxes. The latter is wider than corporate tax. In Kyrgyzstan the 21,462 million som are almost entirely unified tax (20,155 million), with the rest from the patent regime. The [national statistics committee](https://stat.gov.kg/media/publicationarchive/271bfd29-a088-4a61-9c2c-7852762be366.pdf#page=35) reports 20,155.1 million in unified tax. The regular tax mix need not describe those taxpayers.
- The [Latin American tables](https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/05/revenue-statistics-in-latin-america-and-the-caribbean-2026_436209c8/2f21f131-en.pdf#page=111) distinguish several bases. Brazil combines remittances abroad, capital income and other withholding. The [federal analysis](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/relatorios/arrecadacao-federal/2024/analise-mensal-dez-2024.pdf#page=10) puts capital withholding at 146,539 million reais, close to the OECD's 147,042 million. The [Dominican tax authority](https://www.dgii.gov.do/estadisticas/informeRecaudacionMensual/Documents/2024/Informe%20Preliminar%20diciembre%202024.pdf#page=71) gives 69,804.2 million pesos without a distinction by payer in its preliminary annual comparison, close to 69,809.5 million. Neither check identifies the recipient.
- Panama groups dividend and complementary taxes with capital gains. El Salvador nets refunds against withholding. [Costa Rica's finance ministry](https://www.hacienda.go.cr/docs/CP09-Cifras_Fiscales_a_Diciembre_2024.pdf#page=44) reports 732,267 million colones from individuals against 717,535 million under OECD central government 1100. The comparison gives no basis to assign the rest. In Nicaragua the aggregate 1300 row gives no further breakdown. The [central bank's annual account](https://bcn.gob.ni/sites/default/files/documentos/Informe_Anual_2024.pdf#page=68) discusses central government receipts, while this model uses general government. No independent match at payer level was established for these four.

## Smaller exposures

The same calculation for the other 48 partial splits follows. The year is that of the source mix. A displayed zero can be a rounded positive amount. The first table's checks on totals should not be inferred for this list.

| Country | State | Year | U% | People % | Move | To people | To companies | Extra loss |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| ARG | G | 2024 | 1.05 | 35.0 | 0.3065 | 0.1072 | 0.1993 | 0.0199 |
| AUT | G | 2024 | 1.11 | 76.0 | 0.4763 | 0.3622 | 0.1141 | 0.0114 |
| BEL | G | 2024 | 0.05 | 73.2 | 0.0198 | 0.0145 | 0.0053 | 0.0005 |
| BFA | C | 2024 | 0.44 | 32.1 | 0.0824 | 0.0265 | 0.0559 | 0.0056 |
| BGR | G | 2024 | 0.05 | 54.3 | 0.0086 | 0.0047 | 0.0039 | 0.0004 |
| BLZ | C | 2024 | 1.00 | 37.6 | 0.2269 | 0.0853 | 0.1416 | 0.0142 |
| BRB | C | 2024 | 2.38 | 31.2 | 0.5838 | 0.1823 | 0.4015 | 0.0402 |
| CAN | G | 2024 | 1.35 | 73.6 | 0.4618 | 0.3400 | 0.1218 | 0.0122 |
| CHE | G | 2024 | 4.71 | 70.8 | 1.3168 | 0.9320 | 0.3847 | 0.0385 |
| CHL | G | 2024 | 4.55 | 34.7 | 0.9331 | 0.3234 | 0.6097 | 0.0610 |
| CHN | G | 2024 | 1.85 | 26.2 | 0.3526 | 0.0924 | 0.2602 | 0.0260 |
| CIV | C | 2024 | 0.39 | 2.4 | 0.0494 | 0.0012 | 0.0482 | 0.0048 |
| COD | G | 2024 | 0.01 | 22.8 | 0.0007 | 0.0002 | 0.0006 | 0.0001 |
| DNK | G | 2024 | 3.27 | 86.7 | 1.4004 | 1.2146 | 0.1858 | 0.0186 |
| EGY | C | 2024 | 0.73 | 33.8 | 0.0944 | 0.0319 | 0.0625 | 0.0063 |
| GAB | C | 2024 | 4.28 | 19.5 | 0.5394 | 0.1050 | 0.4344 | 0.0434 |
| GHA | C | 2024 | 1.71 | 35.5 | 0.2156 | 0.0765 | 0.1392 | 0.0139 |
| GNQ | C | 2024 | 0.01 | 16.6 | 0.0008 | 0.0001 | 0.0007 | 0.0001 |
| GRC | G | 2024 | 1.13 | 69.1 | 0.4606 | 0.3182 | 0.1423 | 0.0142 |
| GUY | C | 2024 | 0.46 | 33.4 | 0.0459 | 0.0153 | 0.0306 | 0.0031 |
| HRV | G | 2024 | <0.005 | 56.4 | 0.0001 | 0.0001 | 0.0000 | 0.0000 |
| ISL | G | 2024 | 4.66 | 81.1 | 1.6962 | 1.3764 | 0.3198 | 0.0320 |
| ISR | G | 2024 | 2.89 | 64.5 | 0.9510 | 0.6133 | 0.3378 | 0.0338 |
| ITA | G | 2024 | 1.36 | 81.5 | 0.5940 | 0.4842 | 0.1098 | 0.0110 |
| JAM | C | 2024 | 4.77 | 60.3 | 1.3045 | 0.7861 | 0.5184 | 0.0518 |
| LCA | C | 2024 | 1.94 | 50.5 | 0.3849 | 0.1945 | 0.1904 | 0.0190 |
| LIE | G | 2023 | 2.38 | 52.3 | 0.6628 | 0.3468 | 0.3160 | 0.0316 |
| LKA | C | 2024 | 4.42 | 32.4 | 0.6706 | 0.2172 | 0.4534 | 0.0453 |
| LSO | G | 2024 | 0.38 | 80.4 | 0.0759 | 0.0610 | 0.0148 | 0.0015 |
| MDG | C | 2024 | 2.96 | 43.6 | 0.2502 | 0.1091 | 0.1410 | 0.0141 |
| MEX | C | 2024 | 1.77 | 51.2 | 0.2880 | 0.1474 | 0.1407 | 0.0141 |
| MLI | C | 2024 | 4.99 | 31.4 | 0.5367 | 0.1686 | 0.3681 | 0.0368 |
| MUS | G | 2024 | 2.47 | 31.1 | 0.5727 | 0.1778 | 0.3948 | 0.0395 |
| MYS | C | 2024 | 2.69 | 26.5 | 0.4039 | 0.1070 | 0.2969 | 0.0297 |
| NZL | G | 2024 | 3.62 | 76.2 | 1.1683 | 0.8898 | 0.2785 | 0.0279 |
| PER | G | 2024 | 2.04 | 32.1 | 0.3377 | 0.1083 | 0.2295 | 0.0229 |
| PHL | G | 2024 | 1.61 | 52.3 | 0.2764 | 0.1446 | 0.1319 | 0.0132 |
| SEN | C | 2024 | 0.24 | 48.1 | 0.0469 | 0.0225 | 0.0243 | 0.0024 |
| SGP | C | 2024 | 2.28 | 37.6 | 0.3134 | 0.1180 | 0.1954 | 0.0195 |
| SOM | C | 2024 | 2.58 | 85.4 | 0.0514 | 0.0439 | 0.0075 | 0.0007 |
| SUR | C | 2024 | 3.37 | 38.2 | 0.7095 | 0.2708 | 0.4387 | 0.0439 |
| SVK | G | 2024 | 1.13 | 48.4 | 0.4327 | 0.2095 | 0.2232 | 0.0223 |
| SVN | G | 2024 | 0.01 | 66.6 | 0.0049 | 0.0033 | 0.0016 | 0.0002 |
| TON | G | 2024 | 4.78 | 47.3 | 0.8298 | 0.3923 | 0.4374 | 0.0437 |
| TTO | C | 2024 | 3.02 | 30.3 | 0.6879 | 0.2083 | 0.4796 | 0.0480 |
| UGA | C | 2024 | 0.67 | 78.0 | 0.0883 | 0.0688 | 0.0194 | 0.0019 |
| URY | G | 2024 | 1.56 | 59.5 | 0.3322 | 0.1976 | 0.1345 | 0.0135 |
| ZAF | G | 2024 | 1.87 | 69.4 | 0.5201 | 0.3611 | 0.1590 | 0.0159 |

Calculations use the [project's tax accounts](state_taxes.md), OECD Global Revenue Statistics with attribution under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and the IMF [WoRLD](https://data.imf.org/en/Datasets/WORLD) comparisons under [IMF terms](https://www.imf.org/en/about/copyright-and-terms). The ratios, allocations and hypothetical losses are our calculations. No national schedule or survey microdata were imported.
