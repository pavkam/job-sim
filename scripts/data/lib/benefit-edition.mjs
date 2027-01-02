import { describeSchedule, refreshedLaws } from './benefit-schedules.mjs';

export const readOn = '2027-01-02';
export const finnishUnemployed = 226000;
export const finnishCountSource =
  'Statistics Finland, Labour Force Survey, December 2024, aged 15–74, 226,000 unemployed, survey margin ±22,000';
export const links = [
  [
    'statfi_december_2024',
    'Labour Force Survey, December 2024',
    'Statistics Finland',
    'https://stat.fi/en/publication/cm0xjna1i7d8a07vwumbn4ap0',
    'CC BY 4.0',
  ],
  [
    'nelp_ui_2025',
    'Boosting Economic Resilience: Seven Ways States Can Support More Workers with Unemployment Insurance (July 2025)',
    'National Employment Law Project',
    'https://www.nelp.org/app/uploads/2025/07/Boosting-Economic-Resilience-UI-Brief-2025.pdf#page=1',
  ],
  [
    'oman_spf_2026',
    'Social protection in Oman, employment security, p. 72',
    'International Labour Organization and Oman Social Protection Fund',
    'https://www.ilo.org/sites/default/files/2026-06/20260602-Oman_summary-report-ILO-SPF-web.pdf#page=72',
  ],
  [
    'thai_sso_2026',
    'Unemployment insurance, p. 18',
    'Social Security Office of Thailand',
    'https://www.sso.go.th/wpr/assets/upload/files_storage/sso_th/b6b4812ec67d4c0d3237cb0f66c3e375.pdf#page=18',
  ],
  [
    'thai_ceiling_2026',
    'Contribution ceiling from January 2026',
    'Social Security Office of Thailand',
    'https://www.sso.go.th/wpr/assets/upload/files_storage/sso_th/fdee2cf5a334a37e16dc922821587b8a.pdf#page=1',
  ],
  [
    'thai_eligibility',
    'Unemployment insurance contribution period',
    'Social Security Office of Thailand',
    'https://www.sso.go.th/wpr/assets/upload/files_storage/sso_th/c16eed6b1ef6ee5fdd5f42c9a979d63c.pdf#page=32',
  ],
  [
    'thai_earnings_window',
    'Social Security Act section 57, calculation of daily wages',
    'Thai Financial Planners Association',
    'https://www.tfpa.or.th/upload/558b0d47-621f-49d1-aa59-114c3c9fdeb7.pdf#page=50',
  ],
  [
    'thai_pay_q2_2026',
    'Labour Force Survey Q2 2026, Table 18',
    'National Statistical Office of Thailand',
    'https://www.nso.go.th/nsoweb/storage/survey_detail/2026/20260819112824_18928.pdf#page=172',
  ],
  [
    'mintrud_2026',
    'Minimum and maximum unemployment payments from February 2026',
    'Ministry of Labour and Social Protection of the Russian Federation',
    'https://mintrud.gov.ru/reception/help',
  ],
  [
    'rosstat_pay_2026',
    'Average monthly accrued wages of employees, August 2026',
    'Rosstat',
    'https://eng.rosstat.gov.ru/folder/160366',
  ],
].map(
  ([
    source_id,
    title,
    publisher,
    url,
    licence = 'quoted for figures, rights retained by the publisher',
  ]) => ({ source_id, title, publisher, url, accessed: readOn, licence }),
);

export const methods = [
  {
    method_id: 'm_december_insurance',
    title: 'Insurance recipients at the end of December',
    explanation:
      'Kela and the unemployment funds count recipients at year-end. Divide earnings-related and basic allowance recipients by the number aged 15–74 looking for work in the December labour force survey. Exclude the labour market subsidy. Survey and administrative definitions differ. The bounds reflect sampling uncertainty in the denominator only.',
    formula: 'ratio = min(1, (earnings-related + basic) / December unemployed)',
    inputs: 'fin_unemployment_yearbook_2024|statfi_december_2024',
  },
  {
    method_id: 'm_insurance_schedule',
    title: 'Insurance payments through the last paid month',
    explanation:
      'For a first involuntary layoff after a long insured spell, calculate each payment from insured earnings and the applicable minimum and maximum. Measure a partial month using 365 / 12 days. The last month paying at least nine tenths of the second month’s rate measures how long the initial protection lasts. The last month with any payment can be later. Oman uses two years of pay and caps the minimum at prior pay. Thailand uses the three highest insured months in the preceding fifteen. Russia applies its district multiplier to both limits.',
    formula:
      'rate(m) = payment(m) / prior pay, threshold = last m with rate(m) >= 0.9 rate(2), paid = last m with rate(m) > 0',
    inputs:
      'oman_spf_2026|benefit_law_omn|thai_sso_2026|thai_ceiling_2026|thai_eligibility|thai_earnings_window|thai_pay_q2_2026|benefit_law_tha|mintrud_2026|rosstat_pay_2026',
  },
  {
    method_id: 'm_last_payment',
    title: 'Last payment of unemployment insurance',
    explanation:
      'Start with the complete monthly payment schedule of the reference worker in the law. Include the last month with any part paid, even if the payment has fallen below the threshold used for comparisons. Stop before the first full month with no payment.',
    formula: 'paid = last m with rate(m) > 0',
    inputs: 'benefit_steps',
  },
];
export const formulas = [
  {
    method_id: 'm_december_insurance',
    formula_tex: String.raw`c=\min\left(1,\frac{E+B}{U}\right)`,
    where:
      'c: insurance coverage|E: earnings-related recipients at year-end|B: basic allowance recipients at year-end|U: unemployed people in December',
  },
  {
    method_id: 'm_insurance_schedule',
    formula_tex: String.raw`r_m=\frac{P_m}{W},\quad n=\max\{m:r_m\geq0.9r_2\},\quad L=\max\{m:r_m>0\}`,
    where:
      'r_m: payment as a share of prior pay in month m|P_m: amount after floors, ceilings and partial months|W: prior pay|n: last month close to the initial rate|L: last month with a payment',
  },
  {
    method_id: 'm_last_payment',
    formula_tex: String.raw`L=\max\{m:r_m>0\}`,
    where: 'L: last paid month|r_m: rate from the schedule in month m [benefit_steps]',
  },
];
export function currentLawFacts(iso3) {
  const { source, locator, note, rates } = refreshedLaws[iso3];
  const { second, threshold, paid, steps } = describeSchedule(rates);
  const number = (indicator, category, value, unit) => ({
    iso3,
    indicator,
    category,
    value,
    unit,
    year: 2026,
    source_id: source,
    locator,
    quality: 'estimated',
    method_id: 'm_insurance_schedule',
    note,
  });
  return [
    number('benefit_replacement', '', second, 'share'),
    number('benefit_months', '', threshold, 'months'),
    number('benefit_paid_months', '', paid, 'months'),
    ...steps.map(([from, value]) => number('benefit_steps', 'm' + from, value, 'share')),
  ];
}
