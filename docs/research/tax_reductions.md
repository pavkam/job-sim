# Personal tax when a reduction runs out

Checked 1 January 2027 for the [pay schedules](tax_laws.md). These calculations test one salaried worker's legal liability and identify what would be needed for national coverage. Neither country has a schedule in the current model. The two examples use different legal years.

## Brazil in 2026

**Use annual liability for an annual pay model.** Keep monthly withholding as a separate test. The two reductions differ. This example assumes a single employee with one ordinary job, no dependants or deductions beyond those described here, twelve identical payments, no special regime and no other income. Amounts are in reais. It isolates ordinary pay before any separate year-end payment.

The [INSS employee schedule](https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal/) and [joint order 13 of 2026](https://www.in.gov.br/en/web/dou/-/portaria-interministerial-mps/mf-n-13-de-9-de-janeiro-de-2026-680382603) charge each slice of monthly pay in turn. The first R$1,621 bears 7.5%, the next slice to R$2,902.84 bears 9%, then 12% to R$4,354.27 and 14% to R$8,475.55. Contributions stop there. Apply the ceiling to each month and calculate thirteenth pay separately. Do not extrapolate these examples below minimum pay or to multiple jobs without their own rules.

[Receita's tables](https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026), [Law 9,250, arts. 3-A, 10 and 11-A](https://planalto.gov.br/ccivil_03/leis/l9250.htm) and [Law 15,270](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm) imply the following calculations.

- For monthly withholding, subtract the better of actual deductible contributions and R$607.20. The ordinary schedule for that base starts at zero and rises by 7.5, 7.5, 7.5 and 5 percentage points above R$2,428.80, R$2,826.65, R$3,751.05 and R$4,664.68. Use the published deductions at the active rate when matching cents.
- Calculate the reduction from income **before** those deductions. Up to R$5,000 reduce tax by at most R$312.89. Through R$7,350 use `978.62 − 0.133145 × monthly income`. Above that pay the ordinary amount. Never reduce below zero. The reduction also applies to the separate withholding calculation for thirteenth pay.
- For the 2026 annual adjustment, compare legal deductions with 20% of qualifying income capped at R$17,640. Apply the annual rate schedule to that reduced base. Thresholds are twelve times the monthly ones. Use the annual offsets to avoid cent differences. The maximum reduction through R$60,000 is R$2,694.15. Then use `8,429.73 − 0.095575 × annual income` through R$88,200, after which the reduction ends. Keep separately taxed amounts out of that adjustment.

### Checks near the change of rate

The following are calculations with unrounded intermediates. Each displayed result is rounded at the end. Actual payroll withholding can differ by cents.

| Monthly gross | Employee INSS | Monthly tax | Twelve withholdings | Annual tax |
|---:|---:|---:|---:|---:|
| 4999.00 | 501.37 | 0.00 | 0.00 | 0.00 |
| 5000.00 | 501.51 | 0.00 | 0.00 | 0.00 |
| 5001.00 | 501.65 | 0.35 | 4.24 | 2.23 |
| 6000.00 | 641.51 | 385.10 | 4621.24 | 3387.01 |
| 7349.00 | 830.37 | 883.75 | 10605.06 | 8495.54 |
| 7350.00 | 830.51 | 884.12 | 10609.49 | 8499.33 |
| 7351.00 | 830.65 | 884.37 | 10612.38 | 8502.64 |
| 8475.55 | 988.09 | 1150.32 | 13803.85 | 12213.65 |

At R$5,000 the simplified deduction makes the ordinary tax R$312.89, all removed. Immediately above that point the monthly marginal income tax is about 35.8145% (22.5% plus the withdrawal of the reduction). At R$5,271.88 the base reaches the highest band, taking the marginal rate to 40.8145%. At about R$5,754.90 INSS overtakes the simplified deduction. The rate falls to 36.9645% (27.5% of 86% plus 13.3145%). Above R$7,350 it is 23.65%, then 27.5% above the contribution ceiling. Add 14 percentage points for the employee contribution only while that last contribution band is active. The printed taper leaves a fraction of a cent at the endpoint.

[Receita's example 4](https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/exemplos-de-aplicacao-da-lei-15-270-2025) assumes a deductible contribution of R$649.60 at R$6,000. With **that input** the tax is R$382.88. The 2026 INSS slices instead give about R$641.51, so tax is about R$385.10. This explains the discrepancy without changing the statutory reduction. Twelve such months with the annual simplified deduction give R$3,387.01 of annual tax. Multiplying the monthly tax by twelve overstates it by about R$1,234.23. The annual marginal tax just above R$60,000 is 27.5575% while the 20% deduction and 22.5% bracket both apply. In the 27.5% bracket the marginal tax becomes 31.5575% until the reduction and simplified deduction limit meet at R$88,200, then 27.5% while the fixed limit binds.

### Employer costs and coverage

The ordinary employer charge under [Law 8,212, art. 22](https://anttlegis.antt.gov.br/action/ActionDatalegis.php?acao=detalharAto&cod_menu=7145&cod_modulo=420&desItem=&desItemFim=&nomeTitulo=codigos&numeroAto=00008212&orgao=NI&seqAto=000&tipo=LEI&valorAno=1991) is 20% of covered remuneration without the worker's ceiling. The [risk charge](https://www.scge.pe.gov.br/wp-content/uploads/2020/05/2010_Informativo-004-%E2%80%93-Fator-acident%C3%A1rio-de-preven%C3%A7%C3%A3o.pdf#page=1) adds 1%, 2% or 3% times an experience factor from 0.5 to 2. At R$6,000 that puts the two together at R$1,230–1,560. A 2% risk rate and factor one give R$1,320 as an illustration. The [FGTS deposit](https://www.fgts.gov.br/Paginas/Trabalhador/saque.aspx) generally adds R$480 at that pay, credited to the worker. Keep that separate from state receipts. Apprentices have a different deposit rate.

That illustration omits third-party levies, sector additions, vacation supplements, domestic and public service employment, and special contracts. [Simples Nacional](https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/cobrancas-e-intimacoes/contribuicao-previdenciaria-anexo-iv-do-simples-nacional) treats Annex IV differently from activities with the charge in the unified payment. [eSocial's transition note](https://www.gov.br/esocial/pt-br/documentacao-tecnica/manuais/nota-orientativa-s-1-3-01-2024-revisada.pdf/%40%40download/file#page=2) gives a 10% payroll component in 2026 for qualifying firms in the transition from turnover taxation and special treatment of thirteenth pay. Applying 20% to them would overstate payroll cost.

A national average must identify ordinary full-time earnings for the same year, the payment count and the employer regime weights. [IBGE's rolling all-jobs real earnings](https://ftp.ibge.gov.br/Trabalho_e_Rendimento/Pesquisa_Nacional_por_Amostra_de_Domicilios_continua/Mensal/Fasciculos_Indicadores_IBGE/pnadc_202611_Publicacao.pdf#page=9) include other workers and a price adjustment. They cannot directly set nominal annual thresholds. The example salaries are checks only.

### In code

[The Brazilian case](../../scripts/data/lib/pay/brazil.ts) gives every row of the table above. It settles thirteenth pay apart and returns the worker's FGTS deposit apart from what the state gets. Third-party levies have no default, and a firm whose charge is inside the unified Simples payment gets no charge on pay.

[Receita Federal, question 332, notes 1 and 2](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf#page=170) confirms that the employer takes the more favourable deduction on the thirteenth payment alone. The monthly reduction follows under Law 9,250, art. 3-A § 3. At R$5,000 the R$607.20 deduction leaves no tax. At R$6,000 the actual contribution of R$641.51 is higher and the tax is R$385.10.

**Reference pay remains open.** IBGE gives the earnings of private employees with a signed card in prices of the latest quarter, part-time jobs included. Nominal full-time pay for all of 2026 and the exchange rate of that year aren't published yet.

## India in financial year 2025–26

Use **April 2025 through March 2026**, assessed in 2026–27. Consider a resident individual with one salary, no special-rate income and the default regime. The [income tax portal](https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1), [salary deductions](https://wm.incometaxindia.gov.in/w/various-deductions-under-the-income-tax-act) and [section 87A guidance](https://wm.incometaxindia.gov.in/w/resident-benefits-allowable) give the following checks, before rounding to filing units.

- Deduct up to ₹75,000 of salary. A ₹1,275,000 salary therefore gives ₹1,200,000 taxable income. Employee provident-fund savings do not generate a second deduction in this example.
- The first ₹400,000 is free. Each next ₹400,000 raises the rate by five percentage points, reaching 30% above ₹2,400,000. The first three slices produce at most ₹60,000 at ₹1,200,000, fully covered by the resident rebate. A taxpayer with special-rate gains can have a different result.
- Immediately above ₹1,200,000 the relief limits basic tax to the excess over that threshold while the ordinary tax would be higher. The crossover solves `60,000 + 0.15 × excess = excess`, giving ₹70,588.24 of excess. Apply the 4% health and education cess to the tax left after relief. In this short interval every additional ₹100 of pay therefore costs ₹104 in tax. Cess is applied after any surcharge as well.
- At taxable income above ₹5 million, ₹10 million and ₹20 million the new regime's ordinary surcharge rates are 10%, 15% and 25% of tax, subject to marginal relief at each transition. A schedule for higher pay must calculate that relief independently.

| Gross salary | Taxable | Ordinary tax | Tax after rebate or relief | With cess |
|---:|---:|---:|---:|---:|
| 1,275,000 | 1,200,000 | 60,000 | 0 | 0 |
| 1,285,000 | 1,210,000 | 61,500 | 10,000 | 10,400 |
| 1,345,000 | 1,270,000 | 70,500 | 70,000 | 72,800 |
| 1,346,000 | 1,271,000 | 70,650 | 70,650 | 73,476 |
| 1,375,000 | 1,300,000 | 75,000 | 75,000 | 78,000 |

The [tax department's worked example](https://www.incometaxindia.gov.in/documents/20117/15766092/FAQs-Budget-2026.pdf#page=66) also gives the ₹61,500 versus ₹10,000 comparison. The [current step reader](../../src/engine/model/payTax.ts) rejects a marginal rate above one. Truncating 1.04 to one loses the cess on the relief interval. A calculation that represents the levy separately needs to feed the same result to both individual and grouped pay calculations.

### Who contributes

[EPFO's account of coverage and rates](https://pmvbry-cdn.epfindia.gov.in/wp-content/uploads/2025/08/Annual_Report_2023-24.pdf#page=34) covers establishments in scope, generally with at least 20 employees. During the selected year the ordinary compulsory entry ceiling was ₹15,000 a month in eligible wages. Coverage depends on previous membership. [An EPFO decision](https://eproceedings.epfindia.gov.in/uploads/judgement/243510000462024-1.pdf#page=24) illustrates the distinction for a new entrant already over the ceiling with no previous membership. A pay rise alone does not remove a member. Voluntary higher-wage contributions require their own case.

Use each scheme's definition of eligible wages. Basic wages, dearness allowance and any retaining allowance matter. [The labour ministry's transition guidance](https://www.labour.gov.in/static/uploads/2026/11/da640b1558a315e81e22ce5ac12f463f.pdf#page=25) dates the new wage definition for PF and ESI to 21 November 2025. From that date test the statutory add-back of excluded allowances beyond the permitted share of remuneration. The [ministry's examples](https://www.labour.gov.in/static/uploads/2026/03/a4ccf4c6d97c4f1f36a6d83f8c64213d.pdf?v=20261121165703#page=1) explain what enters the 50% test. A fixed half of gross cash pay will not reproduce it for all contracts.

At the ordinary capped rate both worker and employer pay 12%. With ₹15,000 of covered wages that is ₹1,800 each. When pension membership applies, 8.33 percentage points of the employer share go towards EPS and the balance towards EPF. Do not add EPS on top of 12%. Keep the [deposit-linked insurance charge](https://eproceedings.epfindia.gov.in/uploads/judgement/339910000132022-1.pdf#page=2) of 0.5% separate from the [administrative charge](https://eproceedings.epfindia.gov.in/uploads/judgement/339910001652024-1.pdf#page=2) of 0.5%, which has an establishment minimum. Certain establishments use 10% contributions. Do not give the standard employee the minimum charge for an entire establishment.

For a covered employee [ESI](https://esic.gov.in/attachments/citizens_charter/485c7209dc413fcd841d4f59191e05a4.pdf#page=30) uses 0.75% for the employee and 3.25% for the employer. The ordinary eligibility limit is [₹21,000 per month](https://www.labour.gov.in/static/uploads/2025/09/d41796103a2224508f023b23c6842c5a.pdf#page=1). The [low daily wage exemption](https://dcdelhi.esic.gov.in/attachments/publicationfile/6f673bcd3d6110170f790d2909767b4f.pdf#page=8) through ₹176 applies to the employee share. At ₹15,000 of eligible monthly wages with no exemption the two amounts are ₹112.50 and ₹487.50 before rounding. A reliable calculation also needs the establishment, contribution period, days paid, continuing membership and disability exceptions. State professional taxes cannot be inferred from these national rates.

### The later change is real

[Order 2702(E) of 29 May 2026](https://www.labour.gov.in/static/uploads/2026/06/1dbfa6f5ef9510c30fa6c32008d1f816.pdf#page=2) still used ₹15,000. [EPFO's announcement identifying S.O. 5109(E)](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2313829&lang=2&reg=3) confirms a new ceiling of ₹25,000 effective **17 September 2026**. [The ministry explains](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2314111&lang=1&reg=3) the resulting eligibility and increased contribution base for previously capped workers, including EPS when applicable. At an unchanged ordinary 12% rate the monthly ceiling on each main contribution rises from ₹1,800 to ₹3,000. This later change cannot be applied to 2025–26.

### In code

[The Indian case](../../scripts/data/lib/pay/india.ts) covers tax, funds and health insurance for dates from April 2025 to March 2026 and refuses others. Its twelve steps hold the tax before cess, so none takes more than a whole rupee of the next. The engine adds the 4% to the bill of a person and of a group alike. Where the same amount is left at several salaries, the lowest counts.

- **Wages by day.** The definition changes on 21 November 2025. A payroll for that month has to say how it splits it.
- **ESI.** A worker covered at the start of a period stays so to its end and pays on all wages. The regulation wasn't open to programs, so this rests on [a commentary](https://taxguru.in/corporate-law/esi-contribution-salary-exceeds-rs-21-000-social-security-code.html). That falling wages bring somebody in at once is our reading.

### Pay denominator

[PLFS 2025, statement 11](https://mospi.gov.in/uploads/publications_reports/publications_reports1780040415321_0624fb13-fb47-40bc-b470-7c7e9635c3ef_PLFS_2025_F_REV_29052026.pdf#page=52) reports ₹22,699 a month across regular wage and salaried employees in current weekly status, rural and urban together. Twelve times that is ₹272,388. It is an illustration of scale only. The survey asks about the preceding month. It does not isolate a full-time private employee, statutory contribution wages, or a full year on one payroll. The table covers a calendar year. Use an aligned denominator or label any proxy explicitly, with a separate assumption about formal coverage.
