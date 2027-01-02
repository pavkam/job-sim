# Which wages are taxed or insured?

Checked 1 January 2027 for the [salary schedules](tax_laws.md). The following are research calculations for declared types of employees. The three countries still use the project's general pay response. No earnings distribution or population coverage can be inferred from these examples.

## Indonesia in 2025

**Taxed pay is larger than cash salary in an ordinary insured job.** Under [Finance Regulation 168, PDF page 9](https://jdih.kemenkeu.go.id/api/download/e60a82e0-b218-40f5-9d18-b924aa1e11ce/2023pmkeuangan168.pdf#page=9) include employer-paid work accident (JKK), death (JKM) and health insurance when forming gross employment income. The [tax office's worked guide](https://www.pajak.go.id/sites/default/files/2024-01/Buku%20Cermat%20Pemotongan%20PPh%20Pasal%2021_0.pdf#page=61) distinguishes them from employer old-age savings (JHT) and pension (JP). Under [art. 10](https://jdih.kemenkeu.go.id/api/download/e60a82e0-b218-40f5-9d18-b924aa1e11ce/2023pmkeuangan168.pdf#page=12), allow the job expense of 5% of gross, at most Rp500,000 per month or Rp6 million for a full year. Deduct eligible employee pension and old-age contributions made through the employer. Employee health premiums do not get the same deduction.

For [one unmarried employee without dependants](https://www.pajak.go.id/media/spt-tahunan-op-kertas-v20260205-1f522c00#page=12) allow Rp54 million per full year. Round taxable income [down to thousands of rupiah](https://www.pajak.go.id/id/peraturan/wj1rkowdL2-168-tahun-2023). [Article 17 rates](https://stats.pajak.go.id/berkas/peraturan/BG15zk0dVk/naskah#page=56) start at 5% and rise to 15%, 25%, 30% and 35% as annual taxable income passes Rp60 million, Rp250 million, Rp500 million and Rp5 billion. The [monthly effective withholding rate](https://www.pajak.go.id/media/pembuatan-bukti-pemotongan-pph-pasal-21-tahunan-a1-1-1cf6e1b5#page=8) is an advance. The final pay period reconciles the year. Applying that monthly rate indefinitely would give a different tax response.

**Contributions.** For a private employee with a fixed wage, [BPJS Ketenagakerjaan](https://www.bpjsketenagakerjaan.go.id/penerima-upah.html) gives employee and employer shares of 2% and 3.7% for JHT and 1% and 2% for JP. The JP wage ceiling of Rp10,547,400 per month is confirmed in the agency's table. A [reproduction of circular B/726/022025](https://www.ptgasi.co.id/wp-content/uploads/2025/05/B-726-022025-PERUBAHAN-BATASAN-UPAH-DAN-MANFAAT-JP-2025.pdf#page=1) dates it to 1 March 2025. Verify the earlier ceiling before calculating January and February for high pay. JKK runs from 0.24% to 1.74% by risk, and JKM is 0.3%, both paid by the employer. The [2025 reduction for eligible employers](https://www.bpjsketenagakerjaan.go.id/assets/uploads/peraturan/PP_Nomor_7_Tahun_2025.pdf#page=4) makes risk class alone insufficient for every job.

[Presidential Regulation 64, arts. 30 and 32](https://jdih.setneg.go.id/api/hukumproduk/pdf?f=Perpres+Nomor+64+Tahun+2020.pdf&fl=P18873&l=uploads#page=3) provides a separate health base, with 1% paid by the worker and 4% by the employer. Apply the relevant minimum wage and the Rp12 million monthly ceiling, independently of JP. For example, [Jakarta's provincial minimum in 2025](https://www.jakarta.go.id/siaran-pers/5142-SP-HMS-12-2024) was Rp5,396,761. A minimum insurable wage does not license a payroll below the applicable minimum.

### One check

Take twelve equal payments of Rp8 million, all fixed pay, one employer, the lowest ordinary accident rate and no discount, holiday payment or bonus. In a month the worker pays Rp160,000 JHT, Rp80,000 JP and Rp80,000 health. The employer pays Rp819,200 across those three schemes plus accident and death cover. Of that, Rp363,200 increases taxable gross. The annual calculation is as follows.

| Item | Rupiah |
|---|---:|
| Tax gross | 100,358,400 |
| Job expense | 5,017,920 |
| Employee JHT and JP | 2,880,000 |
| Personal allowance | 54,000,000 |
| Taxable after rounding | 38,460,000 |
| Income tax | 1,923,000 |

The same deductions applied to cash pay alone would give Rp1,716,000 tax. The difference is Rp207,000. Keep regional floors, the treatment of non-fixed pay, holiday pay, start and end months, risk relief and temporary employer incentives separate. A national implementation still needs a documented worker definition, payroll coverage and a full-time nominal pay denominator.

[In code](../../scripts/data/lib/pay/indonesia.ts) the pension ceiling is Rp10,042,300 in January and February, from the [letter of 2024](https://www.ramco.com/hubfs/B%201387%20022024%20Pemberitahuan%20Kenaikan%20Batasan%20Upah%20untuk%20Perhitungan%20Iuran%20Jaminan%20Pensiun%20Tahun%202024.pdf), which a payroll company passes on. The local minimum wage, the accident rate and its relief are inputs. Holiday pay is taxed without contributions. December settles what the eleven months before withheld. The table of monthly rates is not in there.

## China, with Shanghai as a local example

The [national schedule](https://shanghai.chinatax.gov.cn/zcfw/zcfgk/grsds/201809/t441789.html) applies to a resident's annual comprehensive income. [Shanghai's explanation](https://english.shanghai.gov.cn/en-Individuals-TaxandSocialSecurity-Individualincometax/20260805/20f3bf3f0da247b3b5dc7b27f88beebc.html) deducts RMB 60,000 for the year, eligible employee insurance and housing fund payments, and qualifying additional deductions. The rates on successive slices are 3%, 10%, 20%, 25%, 30%, 35% and 45%. The six transitions in taxable yuan are 36,000, 144,000, 300,000, 420,000, 660,000 and 960,000. The examples below exclude additional deductions, separately taxed bonuses and expatriate alternatives.

### Use the base for the right month

For a continuing employee, [the municipal human resources bureau](https://rsj.sh.gov.cn/tzxgzbldfqk_17405/20231121/t0035_1419612.html) describes a pension base built from the individual's average monthly wage in the preceding year with local bounds. A cut to this month's salary need not immediately cut that base. New hires and changes of employer require separate rules.

- [Shanghai's July 2025 update](https://rsj.sh.gov.cn/tgsgg_17341/20250918/t0035_1435637.html) gives RMB 7,460 and 37,302 as the lower and upper social bases per month. Its RMB 12,434 measure is the city's earnings benchmark. It cannot stand for a national full-time salary. An [earlier secondary account](https://www.forvismazars.com/cn/en/insights/our-publications/accounting-outsourcing-newsletters/august-2024-social-contribution-in-sh-and-bj) reports 7,384 and 36,921 for the prior contribution year. Confirm the January–June limits and any retrospective adjustment from the prior municipal notice before using them in payroll.
- [The worker](https://rsj.sh.gov.cn/tmsztc_17502/20240416/t0035_1423576.html) pays 8% pension, 2% medical and 0.5% unemployment. [The employer](https://rsj.sh.gov.cn/tdjjf_17554/20250120/t0035_1430072.html) pays 16%, 9% including maternity, and 0.5%, plus the [injury rate](https://www.shanghai.gov.cn/gwk/search/content/t0035_1429759) for its industry. The eight base risk classes range from 0.2% to 1.9% before firm adjustments. For an assessed wage of RMB 6,000, below the July floor, employee social charges use 7,460 and come to RMB 783.30. At the ceiling they come to RMB 3,916.71.
- [The housing fund reset](https://zjw.sh.gov.cn/bmtishi/20250704/7961083f6a9d4c648577e6576a596466.html) runs from July 2025 through June 2026. Its floor is RMB 2,690. The earlier ceiling applied temporarily until reassessment. The [fund's guide](https://www.shgjj.com/images/ywzlb.pdf#page=23) gives 5% to 7% each side for ordinary contributions. A [reproduction of the 2025 adjustment](https://hrlib.ciic-cloud.cn/news/info?id=01k5rb6nd7j4n3ntyfyzv4g1w4) gives 37,302 as the final upper base and 5,222 as the combined rounded monthly ceiling at 7%. Keep the housing account separate from social insurance, including any supplementary plan.

### One check

For RMB 10,000 a month in cash and as the prior wage, a 7% housing case costs the worker RMB 1,050 in social charges and RMB 700 in housing deposits. The employer's corresponding costs at the lowest unadjusted injury rate are RMB 2,570 and 700. Without other relief the tax base for twelve such months is RMB 39,000 and tax is RMB 1,380. That is a local example. [In code](../../scripts/data/lib/pay/shanghai.ts) pay of 2023 sets contributions until June 2025 and pay of 2024 from July. [Shanghai’s Changning District, 25 October 2024](https://www.shcn.gov.cn/col5865/20241025/1270226.html), gives the social limits of RMB 7,384 and 36,921 from 1 July 2024. [Municipal housing fund notice 5 of 2024, section one](https://zc.51shebao.com/detail/824005), sets the separate housing floor at 2,690 with the same ceiling. These are the limits for January through June 2025. A national implementation needs a location or weights, prior pay, formal coverage, applicable housing rate, alignment of the two resets and separate rules for uncovered workers.

## Nigeria from 1 January 2026

**Use the official legislation.** Section 3(b) of the [Copyright Act 2022](https://www.copyright.gov.ng/CopyrightAct/CopyrightAct2023FinalPublication1.pdf#page=8) excludes official legislative and administrative texts from copyright eligibility, with an exception for compilations. Use the enactments themselves with their citations. This finding does not cover a commercial tax table, commentary or a publisher's compilation.

The [Nigeria Tax Act 2025](https://www.nass.gov.ng/documents/download/11249#page=11) takes effect from 1 January 2026. [Section 58 and the Fourth Schedule](https://www.nass.gov.ng/documents/download/11249#page=156) apply to taxable income after reliefs. The first ₦800,000 is free. The next ₦2.2 million is taxed at 15%, the next ₦9 million at 18%, the next ₦13 million at 21% and the next ₦25 million at 23%. Above ₦50 million the rate is 25%. A separate [exemption for employment at or below the national minimum wage](https://www.nass.gov.ng/documents/download/11249#page=97) applies to gross employment income. The [₦70,000 monthly minimum](https://www.pencom.gov.ng/wp-content/uploads/2024/12/Circular-on-Implementation-of-Minimum-Wage.pdf#page=1) would be ₦840,000 for twelve months. Do not equate that gross test with the first taxable band.

[Section 30](https://www.nass.gov.ng/documents/download/11249#page=32) allows qualifying employee pension, housing fund and health insurance contributions among other deductions. Eligible rent relief is one fifth of annual rent paid, up to ₦500,000, with the required declaration. [The Joint Revenue Board](https://cms-api.jrb.gov.ng/api/news-document-assets/file/2026-pit-guidelines-TJG3n9-T%20%281%29.pdf#page=6) addresses evidence and shared payments. Use actual rent when known. A worker paying no rent gets no rent relief. The [Business Facilitation Act amendment](https://login.nipc.gov.ng/assets/resources/business-facilitation-miscellaneous-provisions-act-2022/business-facilitation-misc-provisions-act-2022.pdf#page=20) distinguishes voluntary private participation from compulsory public contributions to the housing fund. Do not deduct 2.5% from every private worker.

### Which employee

The project's `nga_pra_2014` source already gives a combined 18% minimum pension rate. I checked the [signed text, sections 2 and 4](https://www.pencom.gov.ng/wp-content/uploads/2018/01/PRA_2014.pdf#page=7), including the assent on PDF page 62. The ordinary split is at least 8% employee and 10% employer. The [pension commission's description](https://www.pencom.gov.ng/wp-content/uploads/2018/04/FAQ-CPS-reviewed.-17-Apr.-2018.pdf#page=6) includes basic salary, housing and transport allowances in the base. Use the contract definition with that minimum. Do not apply 18% as an extra charge on top of the parts. The separate `pension_coverage` series in the project measures pension receipt among older people. It cannot identify contributing employees.

Two distinctions matter here.

- Section 2 expressly covers private organisations with at least 15 employees and provides a participation route for those with fewer than three and for the self-employed. [A commission account](https://pencom.gov.ng/wp-content/uploads/2023/10/Nigerias-Pension-Reform-Journey-Aisha-Dahir-Umar.pdf#page=183) describes compulsory coverage from three. The [review committee](https://sec.gov.ng/wp-content/uploads/2016/12/Report-of-the-Committee-to-review-the-Pension-Reform-Act-Financial-Reporting-Council-of-Nigeria-Act-the-Warehouse-receipt-and-Other-Related-Matters-Bill.pdf#page=52) flags the drafting gap. Do not infer the treatment of 3–14 employees without the applicable binding rule. Retain the section 5 exceptions.
- If the employer assumes the whole contribution, section 4(4)(b) states a 20% minimum. The [older FAQ](https://www.pencom.gov.ng/wp-content/uploads/2018/04/FAQ-CPS-reviewed.-17-Apr.-2018.pdf#page=3) says 18% in this case. Use the signed provision for that distinct option, pending any later amendment. Section 4(5) also requires group life cover. Its insured amount is not a payroll premium.

### In code

[The Nigerian case](../../scripts/data/lib/pay/nigeria.ts) splits the 18% that the model already holds, and tests that the parts add up to it. Firms with 3 to 14 employees come back as unresolved.

### One check

Take a covered worker at a firm with at least 15 employees, ₦300,000 monthly cash pay all pensionable, no additional relief except the employee pension, and no voluntary housing deduction. Annual employee and employer pensions are ₦288,000 and ₦360,000. Taxable income is ₦3,312,000. Tax is ₦330,000 plus 18% of ₦312,000, or ₦386,160. With ₦1.2 million qualifying annual rent, a ₦240,000 deduction lowers tax to ₦342,960.

Keep the employer-only option, variable remuneration, benefits in kind, housing participation, health coverage, other employer levies and actual pension participation explicit. An employer's full labour cost and a national reference salary are still needed before the schedule can stand for the whole economy.
