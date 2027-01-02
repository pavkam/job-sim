// Separate the legal example from the measured country totals. Read just the
// clauses behind a number, never a table from a site with unclear reuse terms.
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { curl } from './download.mjs';
import { pdfText } from './pdf.mjs';

const origin = [
  [
    'usa_debt_increase_2025',
    'Public Law 119-21, section 72001. Increase in the public debt limit, 4 July 2025',
    'US Government Publishing Office',
    'https://www.govinfo.gov/content/pkg/PLAW-119publ21/html/PLAW-119publ21.htm',
    'public-law.html',
  ],
  [
    'usa_debt_limit',
    'Daily Treasury Statement for 8 July 2025, page 4. Statutory debt limit in dollars',
    'US Department of the Treasury',
    'https://fiscaldata.treasury.gov/static-data/published-reports/dts/DailyTreasuryStatement_20250708.pdf#page=4',
    'treasury.pdf',
  ],
  [
    'ecfr_214_1',
    '8 CFR 214.1(l)(2), 1 January 2025 edition. Maintaining status after employment ends',
    'US Government Publishing Office',
    'https://www.govinfo.gov/content/pkg/CFR-2025-title8-vol1/xhtml/CFR-2025-title8-vol1-sec214-1.html',
    'cfr.html',
  ],
  [
    'bhr_portal',
    'Decision 79 of 2009, articles 7 and 8. Transfer to another employer (Arabic)',
    'Legislation and Legal Opinion Commission of Bahrain',
    'https://www.lloc.gov.bh/Legislation/HTM/RLMKT7909',
    'bhr-decision.html',
  ],
  [
    'bhr_employer_76',
    'Decision 76 of 2008, article 12. New application by the employer',
    'Labour Market Regulatory Authority of Bahrain',
    'https://lmra.gov.bh/en/legal/show/14',
    'bhr-employer.html',
  ],
  [
    'chn_labour_contract_law',
    'Labour Contract Law, articles 38–41, 46–47 and 97–98 (Chinese text as amended in 2012)',
    'State Administration for Market Regulation of China',
    'https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2023/art_0abfdd261c03417b949df19d869add8d.html',
    'chn-contract.html',
  ],
  [
    'eu_permit_participation',
    'Single permit for residence and work. Participating countries and exclusions',
    'European Commission',
    'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/legal-migration-and-resettlement/work/single-permit-residence-and-work_en',
    'eu.html',
  ],
  [
    'eu_single_permit',
    'Recast Single Permit Directive, 2022/0131(COD), 13 March 2024, page 2. Unemployment and notice',
    'European Parliament',
    'https://oeil.europarl.europa.eu/oeil/en/procedure-document-summary/pdf?id=1780548#page=2',
    'single-permit.pdf',
  ],
  [
    'eu_permit_notice',
    'Infringement decisions INF/26/1380. Incomplete notification by the 21 May 2026 deadline',
    'European Commission',
    'https://ec.europa.eu/commission/presscorner/detail/lv/inf_26_1380',
    'notice.html',
  ],
  [
    'nld_search_period',
    'Highly skilled migrant. Looking for a new job after 22 May 2026',
    'Immigration and Naturalisation Service of the Netherlands',
    'https://ind.nl/en/residence-permits/work/highly-skilled-migrant',
    'ind.html',
  ],
  [
    'eu_retained_worker',
    'Residence rights when working abroad. Involuntary unemployment and registration',
    'European Union, Your Europe',
    'https://europa.eu/youreurope/citizens/residence/residence-rights/workers/index_en.htm',
    'workers.html',
  ],
  [
    'nld_ww_conditions',
    'Unemployment benefit (WW). Eligibility, loss of working hours and duration',
    'Employee Insurance Agency of the Netherlands',
    'https://www.uwv.nl/en/individuals/unemployment-benefit/about',
    'ww.html',
  ],
  [
    'bhr_amendment_15',
    'Law 15 of 2011. Amendment of article 25(a) of Law 19 of 2006 (Arabic)',
    'Legislation and Legal Opinion Commission of Bahrain',
    'https://www.lloc.gov.bh/PDF/K1511.pdf',
    'bhr-2011.pdf',
  ],
  [
    'bhr_market_19',
    'Law 19 of 2006, article 25. Transfer and exclusions (Arabic)',
    'Legislation and Legal Opinion Commission of Bahrain',
    'https://www.lloc.gov.bh/Legislation/HTM/K1906',
    'bhr-2006.html',
  ],
  [
    'bhr_employees_guide',
    'Foreign Employees’ Guide, version 5. Transfer after expiry or cancellation',
    'Labour Market Regulatory Authority of Bahrain',
    'https://www.lmra.gov.bh/files/cms/shared/employee-guide/lmra-expatriate-guide-english.pdf',
    'bhr-guide.pdf',
  ],
];
export const publications = origin.map(([source_id, title, publisher, url]) => ({
  source_id,
  title,
  publisher,
  url,
  accessed: '2027-01-02',
  licence: 'quoted for individual provisions or findings only. No table reproduced.',
}));
export const budgetSources = publications.filter(s => s.source_id.startsWith('usa_debt_'));
export const permitSources = publications.filter(
  s => !budgetSources.includes(s) && s.source_id !== 'chn_labour_contract_law',
);

function read(id, ...matches) {
  const [, , , url, file] = origin.find(([key]) => key === id);
  const base = 'data/raw/residence';
  const path = join(base, file);
  if (!existsSync(path)) {
    mkdirSync(base, { recursive: true });
    curl(['-sS', '-L', '--fail', '--max-time', '120', '-o', path, url.split('#')[0]]);
  }
  const content = file.endsWith('.pdf')
    ? pdfText(path)
    : readFileSync(path, 'utf8')
        .replace(/<(?:style|script)\b[^>]*>[\s\S]*?<\/(?:style|script)>/gi, ' ')
        .replace(/<[^>]*>/g, ' ')
        .replace(/&\w+;/g, ' ');
  const normalized = content.normalize('NFKC').replace(/\s+/gu, ' ');
  for (const re of matches) {
    if (!re.test(normalized)) {
      throw Error(file + ' needs a new reading for ' + re);
    }
  }
}

export function debtRule() {
  read(
    'usa_debt_increase_2025',
    /SEC\. 72001\..{0,360}increased by \$5,000,000,000,000/,
    /July 4, 2025/,
  );
  read(
    'usa_debt_limit',
    /July 8, 2025/i,
    /July 4, 2025 the debt limit was increased to \$41,103,995,660,231\.06/,
  );
  return [
    'USA',
    'no_number',
    2026,
    'usa_debt_limit',
    'Daily Treasury Statement, 8 July 2025, p. 4. Statutory debt limit of $41,103,995,660,231.06 from 4 July 2025.',
    'Section 72001 of Public Law 119-21 raised the ceiling by $5 trillion. The Treasury gives the resulting dollar amount. The rule sets no percentage of GDP.',
  ];
}

// Article 47, for service wholly under the current statute. The caller must
// establish the reason for termination, age of the service and both pay bases.
export function chinaCompensation({
  reason,
  months,
  averagePay,
  localAverage,
  earlierService = false,
}) {
  if (earlierService || !Number.isInteger(months) || months <= 0) {
    return undefined;
  }
  if (['misconduct', 'refused-equivalent-renewal', 'ordinary-resignation'].includes(reason)) {
    return 0;
  }
  if (
    ![
      'redundancy',
      'employer-agreement',
      'employer-breach',
      'non-fault',
      'qualifying-expiry',
    ].includes(reason)
  ) {
    return undefined;
  }
  if (![averagePay, localAverage].every(v => Number.isFinite(v) && v > 0)) {
    return undefined;
  }
  const years = Math.floor(months / 12) + (months % 12 === 0 ? 0 : months % 12 < 6 ? 0.5 : 1);
  return averagePay > 3 * localAverage
    ? 3 * localAverage * Math.min(12, years)
    : averagePay * years;
}
export function chinaRule() {
  read(
    'chn_labour_contract_law',
    /第三十八条/,
    /第三十九条/,
    /第四十条/,
    /第四十一条/,
    /第四十六条/,
    /维持或者提高劳动合同约定条件/,
    /每满一年支付一个月工资/,
    /六个月以上不满一年的/,
    /不满六个月的/,
    /上年度职工月平均工资三倍/,
    /最高不超过十二年/,
    /前十二个月的平均工资/,
    /第九十七条/,
    /第九十八条 本法自\s*2008\s*年\s*1\s*月\s*1\s*日起施行/,
  );
  return [
    'CHN',
    'severance_months_per_year',
    '',
    1,
    'months',
    2008,
    'chn_labour_contract_law',
    'Labour Contract Law, arts 38–41, 46–47 and 97–98, in effect from 1 January 2008. One month per full year.',
    'Applies to lawful redundancy, employer-proposed agreement, a qualifying employer breach or non-fault dismissal and qualifying fixed-term expiry. Excludes misconduct and refusing renewal on equivalent or better terms. A partial year pays half a month below six months, otherwise one. Use the previous 12 months’ average pay. Only above three times the local monthly average for the prior year are both pay and service capped, at that multiple and 12 years. Earlier service needs separate rules.',
  ];
}

// Commission INF/26/1380 is a dated list transcribed from the notice. The
// website also returns a JavaScript shell, which is not evidence of compliance.
export const incomplete =
  'AUT BEL BGR CYP FIN FRA DEU HUN LVA LTU LUX MLT NLD POL PRT SVN SWE'.split(' ');
export const singlePermits = [
  ...incomplete,
  ...'HRV CZE EST GRC ITA ROU SVK ESP'.split(' '),
].sort();
export const descriptionEU =
  'For eligible workers, the ordinary protection against withdrawal solely for unemployment lasts three months in total during a valid permit. It rises to six after more than two years holding the permit. Report the start and end under national procedures. Longer periods may apply, including three extra months for credible evidence of particularly exploitative conditions. Resources may be required after three months. Denmark and Ireland are outside this rule. Each country figure is an estimate.';
export function europeanLimit(iso) {
  if (!singlePermits.includes(iso)) {
    return undefined;
  }
  const status = incomplete.includes(iso)
    ? 'The Commission reported incomplete notification by 21 May 2026.'
    : 'We have no national confirmation on file.';
  const local =
    iso === 'NLD'
      ? ' The separate Dutch highly skilled route changed on 22 May 2026 and can allow six months at exactly two years.'
      : '';
  return [
    iso,
    3,
    2026,
    'eu_single_permit',
    'Directive (EU) 2024/1233, art. 11(4). European Parliament summary, p. 2. Commission notice INF/26/1380.',
    'estimated',
    'm_must_leave_eu',
    status +
      ' Estimated protection for eligible holders during permit validity. Count unemployment cumulatively, notify the authorities and allow six months after more than two years holding a permit. National protection may last longer. No departure is implied.' +
      local,
  ];
}
export function permitRules() {
  read(
    'ecfr_214_1',
    /E-1, E-2, E-3, H-1B, H-1B1, L-1, O-1 or TN/,
    /dependents/,
    /60 consecutive days/,
    /whichever is shorter, once during each authorized validity period/,
    /DHS may/,
  );
  read(
    'bhr_portal',
    /ثلاثين يوماً/,
    /خمسة أيام عمل/,
    /مهلة مقدارها ثلاثون يوماً/,
    /ويحظر عليه خلالها مزاولة أي عمل/,
    /مادة \(8\)/,
  );
  read('bhr_market_19', /مادة \(25\)/, /إذا فقد شرطاً/, /حكم جنائي نهائي/, /خالف شروط تصريح العمل/);
  read('bhr_amendment_15', /2011/, /\(25\)/, /عمله الحالي.{1,24}ميلادية/);
  read(
    'bhr_employer_76',
    /Article \(12\)/i,
    /new permit to employ the same employee.{0,70}30 days/,
  );
  read(
    'bhr_employees_guide',
    /one full year with the current employer/,
    /30 days period to transfer/,
    /not allowed to take up any form of employment/,
  );
  read('eu_permit_participation', /do not apply in Denmark and Ireland/i);
  read(
    'eu_single_permit',
    /total period of unemployment/,
    /three months/,
    /six months/,
    /two years/,
    /end of any period of unemployment/,
    /exploitative working conditions/,
  );
  read(
    'nld_search_period',
    /22 May 2026/,
    /6 months/,
    /3 months/,
    /labour exploitation/,
    /contract ends/,
    /may revoke/,
  );
  read('eu_retained_worker', /involuntarily unemployed/, /less than 1 year/, /at least 6 months/);
  read(
    'nld_ww_conditions',
    /at least 26 weeks in the last 36 weeks/,
    /at least 5 hours/,
    /at least half/,
    /available for work/,
  );
  return [
    [
      'USA',
      1.97,
      2025,
      'ecfr_214_1',
      '8 CFR 214.1(l)(2), 1 January 2025 edition. Up to 60 consecutive days once per authorised validity period.',
      'measured',
      'm_must_leave',
      'Applies to E-1, E-2, E-3, H-1B, H-1B1, L-1, O-1 and TN holders and their dependants when the qualifying employment ends. Remaining validity can shorten the period. DHS may shorten or deny it. Separate authority is needed to work.',
    ],
    [
      'BHR',
      0.99,
      2009,
      'bhr_portal',
      'Decision 79/2009, arts 7–8. Eligible transfers after expiry or employer cancellation. Law 19/2006, art. 25, amended in 2011.',
      'measured',
      'm_must_leave',
      'No work during the 30 days. Notify the authority at least 30 days before expiry or within five working days of notice of employer cancellation. Loss of permit conditions, a final conviction for a felony or offence against honour or honesty, or a permit violation excludes this route. Ordinary transfer without consent requires a year with the employer. The separate employer application in Decision 76/2008, art. 12, gives no worker entitlement.',
    ],
    ...singlePermits.map(europeanLimit),
  ];
}
export const asFact = ([
  iso3,
  indicator,
  category,
  value,
  unit,
  year,
  source_id,
  locator,
  quality,
  method_id,
  note,
]) => ({
  iso3,
  indicator,
  category,
  value: String(value),
  unit,
  year: String(year),
  source_id,
  locator,
  quality,
  method_id,
  note,
});
