// Cases checked on 2 January 2027. Keep the date of the rule apart from
// the date of the report and the date of our comparison.
import assert from 'node:assert/strict';
export const cells = ({ source_id, title, publisher, url, accessed, licence }) => [
  source_id,
  title,
  publisher,
  url,
  accessed,
  licence,
];
const cited = 'quoted for an individual finding. The publisher retains rights to the publication.';
const law =
  'quoted for provisions of the law. This reference includes no commentary or compilation.';
function entry(source_id, title, publisher, url, licence = cited) {
  return { source_id, title, publisher, url, accessed: '2027-01-02', licence };
}

export const nigeria = {
  deficit: entry(
    'nga_fra_2007',
    'Fiscal Responsibility Act 2007, section 12(1). Annual report 2021, printed page 37',
    'Fiscal Responsibility Commission, Nigeria',
    'https://fiscalresponsibility.ng/wp-content/uploads/2023/04/Updated-FRC-2021-Annual-Report.pdf#page=53',
  ),
  exception: entry(
    'nga_finance_2020',
    'Finance Act 2020, section 61. Substitution of section 12(2) of the Fiscal Responsibility Act',
    'National Assembly of Nigeria',
    'https://nigerialawcheck.com/laws/finance-act-2020-official-gazette/61',
    law,
  ),
  lagos: entry(
    'lagos_tenancy_2011',
    'Lagos State Tenancy Law 2011, sections 1 and 4',
    'Lagos State Ministry of Justice',
    'https://lagosstatemoj.org/wp-content/uploads/2020/12/Tenancy-Law-2011.pdf#page=4',
    law,
  ),
  budgetAt:
    'Fiscal Responsibility Act 2007, section 12(1). Commission annual report 2021, page 37. Finance Act 2020, section 61, replacing section 12(2).',
  budgetNote:
    'The federal baseline is 3% of estimated GDP. The National Assembly can set another sustainable percentage for the year. Since the 2020 amendment, exceptions include war or invasion risk, a serious threat to public order, a pandemic, disaster or other danger to the federation. They require the specified presidential or legislative action.',
  rentAt:
    'Lagos State Tenancy Law 2011, sections 1 and 4(1)–(4). Sitting yearly tenant or new tenant in covered premises.',
  rentNote:
    'Local example only. Advance rent in Lagos under the 2011 law is limited to six months for sitting monthly tenants and a year for sitting yearly tenants and new tenants. It exempts Apapa, Ikeja GRA, Ikoyi, Victoria Island and specified staff and student housing, emergency, care, hospital and treatment premises. We could not verify assent and commencement of a replacement by 2 January 2027.',
};
export function lagosAdvance(covered, tenant) {
  if (covered !== true) {
    return undefined;
  }
  if (tenant === 'sitting monthly') {
    return 6;
  }
  if (['sitting yearly', 'new'].includes(tenant)) {
    return 12;
  }
  return undefined;
}

export const laws = {
  VNM: {
    source: entry(
      'benefit_law_vnm',
      'Employment Law 74/2025/QH15, articles 38–39. Effective 1 January 2026',
      'National Assembly of Viet Nam',
      'https://congbao.chinhphu.vn/tai-ve-van-ban-so-74-2025-qh15-45562-57700?format=pdf#page=20',
      law,
    ),
    account: entry(
      'vnm_employment_2026',
      'Unemployment benefit conditions from 2026, 16 January 2026',
      'Government of Viet Nam',
      'https://baochinhphu.vn/bon-dieu-kien-huong-tro-cap-that-nghiep-tu-2026-102260116155112955.htm',
    ),
    year: 2026,
    rate: 0.6,
    months: 12,
    contributions: 144,
    locator:
      'Employment Law 74/2025/QH15, articles 38–39, effective 1 January 2026. Eligible claimant with 144 contribution months. Government explanation of 16 January 2026.',
    note: '60% of the average of the last six contribution months, capped at five times the regional monthly minimum. The example uses 2024 pay and minimum wage as a check on the cap. Ordinarily 12 contributions in 24 months are required, or in 36 for contracts of one to under twelve months. After 12 to 36 contributions the benefit lasts three months, then one more per full year up to 12. Five years gives five months.',
  },
  IRN: {
    source: entry(
      'benefit_law_irn',
      'Iran, unemployment insurance. Country profile, page 16, October 2025 edition',
      'International Social Security Association',
      'https://www.issa.int/sites/default/files/documents/2025-10/Iran%20%28Islamic%20Republic%20of%29_0.pdf#page=16',
    ),
    year: 1990,
    rate: 0.55,
    months: 36,
    contributions: 241,
    locator:
      'Unemployment Insurance Law of 1990, article 7. ISSA country profile, page 16, October 2025 file. Single claimant under 55, at least 241 insured months.',
    note: 'An eligible registered worker needs six insured months. The rate is 55% of average covered daily earnings over the preceding 90 days. The unskilled minimum wage is a floor and 80% of reference pay a ceiling. We cannot test the floor at average pay. A single worker with five years gets up to 12 months. Dependants can raise the payment and maximum duration. At 55 or older, payment can extend to retirement.',
  },
  ITA: {
    source: entry(
      'company_losses_ita',
      'Income tax code (TUIR), article 84(1) and (2), as reproduced in the legislation of 28 December 2018',
      'Italian Republic, Normattiva',
      'https://www.normattiva.it/atto/caricaDettaglioAtto?atto.codiceRedazionale=18G00168&atto.dataPubblicazioneGazzetta=2018-12-28&bloccoAggiornamentoBreadCrumb=true&classica=true&dataVigenza=&generaTabId=true&qId=&tabID=&tipoDettaglio=multivigenza&title=lbl.dettaglioAtto',
      law,
    ),
    account: entry(
      'ita_loss_2011',
      '2011 change to the treatment of tax losses, Decree Law 98/2011, article 23(9)',
      'Chamber of Deputies, Italy',
      'https://documenti.camera.it/leg16/dossier/Testi/d11098.htm',
    ),
    locator:
      'TUIR article 84(1)–(2). 2011 reform, Decree Law 98/2011 article 23(9). Text reproduced in the legislation published on 28 December 2018.',
    note: 'The 2011 reform removed the five-year limit. Ordinary losses can offset up to 80% of taxable income in each later period. Losses of a new productive activity in the first three tax periods from incorporation may offset the full taxable income of a later period.',
  },
};
export function duration(iso, contributions) {
  assert(Number.isInteger(contributions) && contributions >= 0);
  if (iso === 'VNM') {
    return contributions < 12 ? 0 : Math.min(12, Math.max(3, Math.floor(contributions / 12)));
  }
  assert.equal(iso, 'IRN');
  return contributions < 6
    ? 0
    : contributions <= 24
      ? 6
      : contributions <= 120
        ? 12
        : contributions <= 180
          ? 18
          : contributions <= 240
            ? 26
            : 36;
}
export function lawFacts(iso3) {
  const { year, rate, months, contributions, locator, note, source } = laws[iso3];
  assert.equal(duration(iso3, contributions), months);
  const row = (indicator, category, value, unit, paid = false) => ({
    iso3,
    indicator,
    category,
    value,
    unit,
    year,
    source_id: source.source_id,
    locator: locator + ' First payment in month 1. Zero from month ' + (months + 1) + '.',
    quality: paid ? 'estimated' : 'measured',
    method_id: paid ? 'm_last_payment' : 'm_benefit_laws',
    note,
  });
  return [
    row('benefit_replacement', '', rate, 'share'),
    row('benefit_months', '', months, 'months'),
    row('benefit_steps', 'm1', rate, 'share'),
    row('benefit_steps', 'm' + (months + 1), 0, 'share'),
    row('benefit_paid_months', '', months, 'months', true),
  ];
}

export const nationalRent = {
  source: entry(
    'nss76_report_584',
    'Drinking Water, Sanitation, Hygiene and Housing Condition in India. NSS 76th round, report 584, Statement 20',
    'National Statistical Office, Ministry of Statistics and Programme Implementation, India',
    'https://www.mospi.gov.in/sites/default/files/NSS7612dws/Report_584_final.pdf#page=69',
  ),
  locator:
    'NSS 76th round, July–December 2018, report 584, Statement 20, file page 69. Hired dwellings among households, 2.8% rural, 32.8% urban and 13.1% nationally.',
  note: 'We use all hired dwellings as a proxy for market rent. This includes any reduced rents. The survey gives no separate market share.',
  trace:
    'Based on the 2018 national share of hired dwellings (13.1%, NSS report 584, Statement 20), including any reduced rents. Counted once.',
  method: {
    method_id: 'm_ind_hired',
    title: 'Hired dwellings in India as a proxy for market rent',
    explanation:
      'The national survey reports hired dwellings without separating market and reduced rents. We count those households once among tenants. The fraction paying market rent could be smaller.',
    formula: 'Market proxy = hired dwellings per hundred households / 100',
    inputs: '',
  },
  formula: {
    method_id: 'm_ind_hired',
    formula_tex: 'r=h/100',
    where:
      'r: proxy for the share at market rent|h: hired dwellings per hundred households in Statement 20',
  },
  error: {
    iso3: 'IND',
    indicator: 'home_tenure_share',
    category: 'rent_market',
    low: 0,
    high: 0.131,
    locator:
      'Definition bounds. None to all of the 13.1% in hired dwellings might pay market rent. The survey does not separate reduced rents.',
  },
};
export function traceRent(iso, indicator, note = '') {
  if (
    iso !== 'IND' ||
    !['actual_rent_share', 'actual_rent_share_by_income', 'home_tenure_by_income'].includes(
      indicator,
    ) ||
    note.includes(nationalRent.trace)
  ) {
    return note;
  }
  return (note + ' ' + nationalRent.trace).trim();
}
// Dollar amounts and national accounts share the same currency and year.
// Press and ratings reports are cross-references, never new measurements.
export const fundCases = {
  AUS: {
    cited: entry(
      'aus_portfolio_news',
      'Future Fund returns for the year to September 2026, 6 November 2026',
      'InvestorDaily',
      'https://www.investordaily.com.au/future-fund-return-adds-28-7bn-over-year/',
    ),
    amount: 289900000000,
    denominator: 2994326857000,
    code: 'NGDP',
    year: 2026,
    locator:
      'Future Fund portfolio update, 30 September 2026, A$289.9 billion. IMF WEO, Australia, NGDP, 2026 forecast, A$2,994,326,857,000.',
    note: 'We divided the value on 30 September by forecast GDP for the whole year. InvestorDaily reported the same fund value on 6 November 2026.',
  },
  KOR: {
    cited: entry(
      'kor_kic_news',
      'Korea Investment Corporation assets, 20 October 2026',
      'Aju Press',
      'https://m.ajupress.com/view/20261020123445255',
    ),
    amount: 232000000000,
    denominator: 1881747653000,
    code: 'NGDPD',
    year: 2025,
    locator:
      'Korea Investment Corporation, assets at end-2025, about US$232 billion. IMF WEO, Korea, NGDPD, 2025, US$1,881,747,653,000.',
    note: 'We divided the year-end value by annual GDP in US dollars. The corporation also manages central bank assets, so adding its whole value to reserves could count some assets twice. Aju Press distinguished the 2025 value from August 2026.',
  },
  SGP: {
    cited: entry(
      'sgp_nirc_news',
      'Budget 2026, revised FY2025 contribution, 12 February 2026',
      'The Straits Times',
      'https://www.straitstimes.com/singapore/budget-2026-govt-expects-to-end-fy2025-with-a-surplus-of-15-1b-more-than-double-estimated',
    ),
    year: 2025,
    locator:
      'Ministry of Finance, Analysis of Revenue and Expenditure FY2026, section 1.6, page 7. Revised FY2025 Net Investment Returns Contribution, S$27.53 billion or 17.4% of total revenue.',
    note: 'The ministry published this share in the revision for fiscal year 2025. It is separate from the initial estimate, the FY2026 forecast and the permitted share of long-term returns.',
  },
  NOR: {
    cited: entry(
      'nor_budget_commentary',
      'Norway credit opinion, 2026 budget assumptions, page 6',
      'Moody’s Ratings, via Norges Bank',
      'https://www.norges-bank.no/contentassets/65ed68bc853049f7bb671568e77a1489/moodys-2026.pdf?v=29042026102746#page=6',
    ),
    amount: 452.2,
    denominator: 521.3,
    year: 2026,
    locator:
      'Norwegian Ministry of Finance, original National Budget 2026, chapter 3.1, table 3.5. Planned transfer from the Government Pension Fund Global of NOK 452.2 billion divided by net petroleum cash flow of NOK 521.3 billion.',
    note: 'We calculated this ratio from the original budget. A later forecast of oil and gas receipts and the final accounts answer different questions.',
  },
};
export function fundValue(iso, gdp) {
  const f = fundCases[iso];
  assert(f, 'No dated fund case for ' + iso);
  if (iso === 'SGP') {
    return 0.174;
  }
  if (f.code) {
    assert.equal(gdp, f.denominator, 'Check the WEO edition and GDP currency for ' + iso);
  }
  return Number((f.amount / f.denominator).toPrecision(4));
}
