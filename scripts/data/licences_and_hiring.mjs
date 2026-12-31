// Which work the law closes to newcomers and how long its training takes (Europe, Brazil, China, India, the United States), and what part of care the state pays for in the United States.
// Run: node scripts/data/licences_and_hiring.mjs (RESUME=1 reuses the downloads in data/raw/licences_and_hiring)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { keep } from '../world/records.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-31';
const RAW = 'data/raw/licences_and_hiring/';
mkdirSync(RAW, { recursive: true });
const fetched = (name, url) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + name))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + name, url]);
  }
  return RAW + name;
};
const round = (x, n = 3) => Number(x.toPrecision(n));
const sum = (list) => list.reduce((a, b) => a + b, 0);
const difference = (ours, other) => round((100 * (ours - other)) / other, 2);

// ---- Work that the law closes ----

const LISTS = 'https://api.tech.ec.europa.eu/regprof20/prodmigration/regprofs?lang=EN&pagenum=1&maxrows=2000&id_profession=';
const ISO = {
  Austria: 'AUT', Belgium: 'BEL', Bulgaria: 'BGR', Croatia: 'HRV', Cyprus: 'CYP', 'Czech Republic': 'CZE', Denmark: 'DNK', Estonia: 'EST',
  Finland: 'FIN', France: 'FRA', Germany: 'DEU', Greece: 'GRC', Hungary: 'HUN', Iceland: 'ISL', Ireland: 'IRL', Italy: 'ITA', Latvia: 'LVA',
  Liechtenstein: 'LIE', Lithuania: 'LTU', Luxembourg: 'LUX', Malta: 'MLT', Netherlands: 'NLD', Norway: 'NOR', Poland: 'POL', Portugal: 'PRT',
  Romania: 'ROU', Slovakia: 'SVK', Slovenia: 'SVN', Spain: 'ESP', Sweden: 'SWE', Switzerland: 'CHE',
};
// The list keeps what the United Kingdom reported before it left. That is no longer the law there.
const LEFT = new Set(['United Kingdom (archived data)']);
/** The fewest years of training of each level of the list, by Article 11 of the directive. A certificate has none that the list names. */
const YEARS = [
  [/^Attestation of competence/, 0],
  [/^Certificate attesting the completion of a secondary course/, 0],
  [/^Diploma \(post-secondary education\)/, 1],
  [/^Diploma of post-secondary level \(3-4 years\)/, 3],
  [/^Diploma of post-secondary level \(exactly 4 years\)/, 4],
  [/^Diploma from post-secondary level \(more than 4 years\)/, 4],
];
const yearsOf = (level) => {
  if (!level || level === '-' || level === 'Not applicable') {
    return undefined;
  }
  const found = YEARS.find(([name]) => name.test(level));
  if (!found) {
    throw new Error('A level that we do not know: ' + level);
  }
  return found[1];
};
/** What a country lists for one kind of work: the shortest way in, in years. */
function listed(id, only = () => true) {
  const answer = JSON.parse(readFileSync(fetched('list_' + id + '.json', LISTS + id), 'utf8'));
  if (answer.count !== answer.list.length) {
    throw new Error(id + ' has ' + answer.count + ' entries and we got ' + answer.list.length);
  }
  const by = new Map();
  for (const entry of answer.list.filter(only)) {
    if (LEFT.has(entry.country)) {
      continue;
    }
    const iso3 = ISO[entry.country];
    if (!iso3) {
      throw new Error('A country that we do not know: ' + entry.country);
    }
    const own = by.get(iso3) ?? { names: 0, years: [] };
    own.names += 1;
    const years = yearsOf(entry.qualification_level);
    if (years !== undefined) {
      own.years.push(years);
    }
    by.set(iso3, own);
  }
  return by;
}
const facts = [];
const checks = [];
const law = (iso3, category, value, rest) => facts.push({ iso3, indicator: 'training_years_by_law', category, value, unit: 'years', year: 2026, quality: 'measured', method_id: 'm_training_by_law', note: '', ...rest });
const seen = (iso3, category, rest) => checks.push({ iso3, indicator: 'training_years_by_law', category, second_source_id: '', second_value: '', difference_pct: '', checked_by: 'researcher-2', checked_on: READ, note: '', ...rest });

// Doctors and nurses: one law says how long, and the list says who is under it.
const BY_DIRECTIVE = [
  ['doctors', '12401', (e) => /^Doctor in Basic/i.test(e.directive), 5, 'Article 24: at least five years and 5,500 hours'],
  ['nurses', '12402', (e) => e.directive === 'General care nurse', 3, 'Article 31: at least three years and 4,600 hours'],
];
for (const [category, id, only, years, locator] of BY_DIRECTIVE) {
  for (const [iso3, own] of listed(id, only)) {
    law(iso3, category, years, { source_id: 'eu_directive_2005_36', locator, note: category === 'doctors' ? 'Basic training. A family doctor needs three more years (Article 28), other specialists more' : '' });
    const level = own.years.length ? Math.min(...own.years) : undefined;
    seen(
      iso3,
      category,
      level === undefined
        ? { check: 'second_source', result: 'no_second_source', note: 'The country is on the list of the Commission for this work, but its entry names no level of training' }
        : {
            check: 'second_source',
            second_source_id: 'eu_regulated_professions',
            second_value: level,
            difference_pct: difference(years, level),
            result: level === years ? 'agrees' : 'differs_explained',
            note:
              level === years
                ? 'The level that the country reports to the Commission begins at the same number of years'
                : level < years
                  ? 'The highest level of the list begins at four years. It cannot say five'
                  : 'The country reports a level that begins at four years: it asks for more than the common law, or counts more in',
          },
    );
  }
}
// Other work: each country has its own law, and reports the level that it asks for.
const BY_LEVEL = [
  ['lawyers', ['2010'], 'Lawyer/Barrister/Solicitor', ''],
  ['primary_teach', ['3005'], 'Primary school teacher', 'Teachers of the early years are listed apart. Nine countries let them begin with less'],
  ['teachers', ['3005', '3010'], 'Primary school teacher; Secondary school teacher', 'The shorter of the two ways in. Teachers at universities are not in the list'],
  ['elec_trades', ['12099'], 'Electrician / Senior electrician / Specialised electrician', 'A few countries close only some work of electricians, such as signing off a new installation'],
];
for (const [category, ids, name, note] of BY_LEVEL) {
  const lists = ids.map((id) => listed(id));
  for (const iso3 of new Set(lists.flatMap((l) => [...l.keys()]))) {
    const years = lists.flatMap((l) => l.get(iso3)?.years ?? []);
    if (!years.length) {
      continue;
    }
    law(iso3, category, Math.min(...years), { source_id: 'eu_regulated_professions', locator: 'Search by profession: ' + name + '; column Qualification level', note });
    seen(iso3, category, { check: 'second_source', result: 'no_second_source', note: 'What the country itself reports to the Commission. No second list was found that we may read' });
  }
}

// Outside Europe: single laws, read one by one. Each number is typed from the page that its locator names.
const HOURS = 75 / (40 * 52);
const BY_LAW = [
  ['BRA', 'doctors', 6, 'bra_medicine_2014', 'Article 2, single paragraph: 7,200 hours and at least six years', ''],
  ['BRA', 'nurses', 5, 'bra_health_courses_2009', 'Annex: nursing 4,000 hours; Article 2 III d: at least five years for 3,600 to 4,000 hours', 'Nurses with a degree. Technicians of nursing do much of the work and train for less'],
  ['CHN', 'nurses', 3, 'chn_nurses_2008', 'Article 7 (2): a full-time course of three years or more', 'The course may begin after middle school'],
  ['IND', 'doctors', 5.5, 'ind_medicine_faq', 'Question 6: four and a half years, then one year of internship', ''],
  ['IND', 'nurses', 3, 'ind_nursing_faq', 'PDF page 3: the diploma takes three years since 2015', 'General nursing and midwifery, the shorter way in. A degree takes longer'],
  ['USA', 'care_personal', round(HOURS), 'usa_aides', '42 CFR 484.80 (b): at least 75 hours. The same for aides in nursing homes, 42 CFR 483.152 (a)', 'Aides of agencies and nursing homes that Medicare or Medicaid pays: 75 hours, about two weeks. Families may hire anybody. Some states ask for more. Child care has its own rules'],
];
for (const [iso3, category, value, source_id, locator, note] of BY_LAW) {
  law(iso3, category, value, { source_id, locator, note });
  seen(iso3, category, { check: 'second_source', result: 'no_second_source', note: 'Read in the law or in what the office in charge says of it. No second source was opened' });
}
// The United States leave doctors and nurses to each state, and the pages of most states refuse programs.
law('USA', 'nurses', 2, { source_id: 'usa_california_nurses', quality: 'estimated', method_id: 'm_training_stand_in', locator: '16 CCR 1426 (c): at least 58 semester units', note: 'California stands in for all states. 58 units are 1.9 years at 30 units a year and 2.4 at 24, the least of a full-time year (34 CFR 668.3)' });
law('USA', 'doctors', 5, { source_id: 'eu_directive_2005_36', quality: 'estimated', method_id: 'm_training_stand_in', locator: 'Article 24', note: 'The common law of Europe stands in. In life it takes longer: college first, then the school of medicine' });
for (const category of ['nurses', 'doctors']) {
  seen('USA', category, { check: 'second_source', result: 'no_second_source', note: 'Our stand-in. No list of all states was found that we may read' });
}

// ---- What the state pays of health and care, United States ----

const book = fetched('nhe.zip', 'https://www.cms.gov/files/zip/national-health-expenditures-type-service-source-funds-cy-1960-2025.zip');
const inside = execFileSync('unzip', ['-Z1', book], { encoding: 'utf8' }).split('\n').find((f) => /\.csv$/i.test(f));
const table = execFileSync('unzip', ['-p', book, inside], { encoding: 'latin1', maxBuffer: 2 ** 24 })
  .split(/\r?\n/)
  .map((line) => [...line.matchAll(/("([^"]*)"|[^,]*)(,|$)/g)].map((m) => (m[2] ?? m[1]).trim()));
const YEAR = 2024;
const at = table[1].indexOf(String(YEAR));
if (at < 1) {
  throw new Error('The table has no year ' + YEAR);
}
const BRANCHES = {
  health: ['Total Hospital Expenditures', 'Total Physician and Clinical Expenditures', 'Total Dental Services Expenditures', 'Total Other Professional Services Expenditures', 'Total Home Health Care Expenditures'],
  social_care: ['Total Nursing Care Facilities and Continuing Care Retirement Communities', 'Total Other Health, Residential, and Personal Care Expenditures'],
};
const STATE = ['Medicare', 'Medicaid (Title XIX)', 'CHIP (Title XIX and Title XXI)', 'Department of Defense', 'Department of Veterans Affairs', 'Indian Health Services', 'General Assistance', 'Maternal/Child Health', 'Vocational Rehabilitation', 'Other Federal Programs*', 'SAMHSA', 'Other State and Local Programs**', 'School Health'];
const OTHERS = ['Out of pocket', 'Private Health Insurance', 'Worksite Health Care', 'Other Private Revenues', "Workers' Compensation"];
const amount = (row) => Number(row[at].replace(/,/g, ''));
function paid(title) {
  const from = table.findIndex((row) => row[0] === title);
  if (from < 0) {
    throw new Error('The table has no ' + title);
  }
  const length = table.slice(from + 1).findIndex((row) => /^Total /.test(row[0]));
  const block = table.slice(from + 1, from + 1 + length);
  const line = (name) => {
    const row = block.find((r) => r[0] === name);
    if (!row) {
      throw new Error(title + ' has no line ' + name);
    }
    return amount(row);
  };
  const all = amount(table[from]);
  const state = sum(STATE.map(line));
  const parts = state + sum(OTHERS.map(line));
  if (Math.abs(parts - all) > 12) {
    throw new Error(title + ': the payers add up to ' + parts + ' and the total is ' + all);
  }
  return { all, state };
}
// The commission that advises Congress on Medicaid prints the same accounts, one edition before.
// Total, then Medicaid, the programme for children, Medicare, Defense and Veterans; what other payers give is a mix and left out.
const EARLIER = {
  home: [169366, 38189 + 83 + 55742 + 1610],
  nursing: [219903, 78939 + 15 + 47258 + 7021],
  other: [320469, 199841 + 2785 + 4569 + 1018],
};
for (const [kind, titles] of Object.entries(BRANCHES)) {
  const each = titles.map(paid);
  const value = sum(each.map((e) => e.state)) / sum(each.map((e) => e.all));
  console.log(kind, round(value), titles.map((t, i) => t.slice(6, 34) + ' ' + round(each[i].state / each[i].all)).join(' | '));
  facts.push({
    iso3: 'USA',
    indicator: 'state_pays_with_insurance',
    category: kind,
    value: round(value),
    unit: 'share',
    year: YEAR,
    source_id: 'cms_health_accounts',
    locator: 'Table by type of service and source of funds: ' + titles.map((t) => t.replace(/^Total | Expenditures$/g, '')).join('; '),
    quality: 'measured',
    method_id: 'm_state_pays_with_insurance',
    note: kind === 'health' ? 'Medicines and devices that people buy in shops are left out' : 'Care homes, homes for people with disabilities and care at home paid by Medicaid. Child care and social work are not in these accounts, and families pay most of child care themselves',
  });
  if (kind === 'social_care') {
    const [all, state] = [EARLIER.nursing[0] + EARLIER.other[0], EARLIER.nursing[1] + EARLIER.other[1]];
    checks.push({ iso3: 'USA', indicator: 'state_pays_with_insurance', category: kind, check: 'range', second_source_id: 'macpac_spending', second_value: round(state / all), difference_pct: difference(value, state / all), result: 'differs_explained', checked_by: 'researcher-2', checked_on: READ, second_year: 2024, compared_value: '', note: 'The same accounts, one edition before, printed by the commission that advises Congress. Not an independent source. It is lower because it mixes the smaller state programmes with private money, and we leave that mix out' });
  } else {
    checks.push({ iso3: 'USA', indicator: 'state_pays_with_insurance', category: kind, check: 'total', second_source_id: '', second_value: '', difference_pct: '', result: 'agrees', checked_by: 'researcher-2', checked_on: READ, note: 'All payers of each of the five branches add up to its total in the table' });
  }
}

const EU_FREE = 'European Commission reuse policy: CC BY 4.0, source named';
const LEGAL = 'quoted for single figures from a law or an official report';
const sources = [
  { source_id: 'eu_directive_2005_36', title: 'Directive 2005/36/EC on the recognition of professional qualifications', publisher: 'European Union, read at legislation.gov.uk', url: 'https://www.legislation.gov.uk/eudr/2005/36/title/III/chapter/III', accessed: READ, licence: LEGAL },
  { source_id: 'eu_regulated_professions', title: 'Regulated professions database', publisher: 'European Commission', url: 'https://ec.europa.eu/growth/tools-databases/regprof/index.cfm?action=homepage', accessed: READ, licence: EU_FREE },
  { source_id: 'bra_medicine_2014', title: 'Resolution 3 of 20 June 2014: national rules for courses in medicine', publisher: 'National Council of Education, Brazil', url: 'https://www.gov.br/mec/pt-br/cne/2014/rces003_14.pdf', accessed: READ, licence: LEGAL },
  { source_id: 'bra_health_courses_2009', title: 'Resolution 4 of 6 April 2009: least hours and years of courses in health', publisher: 'National Council of Education, Brazil', url: 'https://www.gov.br/mec/pt-br/cne/pdf/resolucoes-do-cne/ces/2009/rces004_09.pdf', accessed: READ, licence: LEGAL },
  { source_id: 'chn_nurses_2008', title: 'Regulations on Nurses, State Council Decree 517', publisher: 'State Council of China', url: 'https://www.gov.cn/zwgk/2008-02/04/content_882178.htm', accessed: READ, licence: LEGAL },
  { source_id: 'ind_medicine_faq', title: 'Questions and answers on the course in medicine, 2023', publisher: 'National Medical Commission, India', url: 'https://nmc.org.in/whats-new/download/546', accessed: READ, licence: LEGAL },
  { source_id: 'ind_nursing_faq', title: 'Questions and answers on courses in nursing', publisher: 'Indian Nursing Council', url: 'https://www.indiannursingcouncil.org/uploads/pdf/1776332073108329228369e0ad299177d.pdf', accessed: READ, licence: LEGAL },
  { source_id: 'usa_aides', title: 'Code of Federal Regulations, title 42, section 484.80: Home health aide services', publisher: 'U.S. Government Publishing Office', url: 'https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-484/subpart-C/section-484.80', accessed: READ, licence: 'Public domain (US government work)' },
  { source_id: 'usa_california_nurses', title: 'California Code of Regulations, title 16, section 1426: Required curriculum', publisher: 'State of California, read at the Legal Information Institute', url: 'https://www.law.cornell.edu/regulations/california/16-CCR-1426', accessed: READ, licence: LEGAL },
  { source_id: 'cms_health_accounts', title: 'National health expenditures by type of service and source of funds, 1960 to 2025', publisher: 'U.S. Centers for Medicare & Medicaid Services', url: 'https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/historical', accessed: READ, licence: 'Public domain (the agency calls its site "a public domain web site")' },
  { source_id: 'macpac_spending', title: 'National health expenditures by type and payer, 2024', publisher: 'Medicaid and CHIP Payment and Access Commission', url: 'https://www.macpac.gov/publication/national-health-expenditures-by-type-and-payer/', accessed: READ, licence: 'quoted for figures' },
  { source_id: 'aepli_2024', title: 'The Impact of Hiring Costs for Skilled Workers on Apprenticeship Training: A Comparative Study', publisher: 'IZA Institute of Labor Economics', url: 'https://docs.iza.org/dp16919.pdf', accessed: READ, licence: 'quoted for findings' },
  { source_id: 'blatter_2012', title: 'The costs of hiring skilled workers', publisher: 'European Economic Review', url: 'https://econpapers.repec.org/article/eeeeecrev/v_3a56_3ay_3a2012_3ai_3a1_3ap_3a20-35.htm', accessed: READ, licence: 'quoted for findings from the abstract' },
  { source_id: 'dube_2010', title: 'Employee Replacement Costs', publisher: 'Institute for Research on Labor and Employment, University of California, Berkeley', url: 'https://escholarship.org/content/qt7kc29981/qt7kc29981.pdf', accessed: READ, licence: 'quoted for findings' },
];
const methods = [
  { method_id: 'm_training_by_law', title: 'How long the law makes somebody train before they may do this work', explanation: 'In some work nobody may begin without a diploma or a licence that the law names. This number says how many years of training for the work itself that takes, at least.\n\nFor doctors and nurses one law of the European Union says how long. For other work in Europe each country has its own law and reports to the Commission which of six levels it asks for. We take the years at which that level begins: 1 for a shorter diploma after secondary school, 3 or 4 for a longer one. Where a country has several ways in, we take the shortest. Outside Europe we read the law of each country.\n\nA 0 means that the work is closed by a certificate or an exam, and the list does not say how long that takes. Where there is no number, the country did not list the work. It may still be closed under another name.', formula: 'years = the years at which the lowest level that the law accepts begins', inputs: '' },
  { method_id: 'm_training_stand_in', title: 'Years of training where we could not read the law of the country', explanation: 'Doctors and nurses need a licence there, too, but we could not open one list for the whole country. So a law that we could read stands in: the law of one large state, or the common law of the European Union. It is a guess for all the others.', formula: 'years = the years that the law standing in asks for', inputs: '' },
  { method_id: 'm_state_pays_with_insurance', title: 'What the state pays of health and care, its insurance included', explanation: 'Tables of who buys what count care as bought by households, even when a public insurance pays the bill. Here we count who pays.\n\nWe add up what Medicare, Medicaid, the insurance for children, the army, the office for veterans and smaller programmes of the state pay, and divide it by all that is spent. What people pay themselves, private insurance, employers and gifts are not the state.', formula: 'share = what all public programmes pay / all that is spent', inputs: '' },
];
const formulas = [
  { method_id: 'm_training_by_law', formula_tex: 'Y = \\min_{w} b(l_w)', where: 'Y: years of training at least; w: each way in that the law accepts; l: the level of that way; b: the years at which a level begins', numbers_tex: '', values: '' },
  { method_id: 'm_training_stand_in', formula_tex: 'Y = Y_s', where: 'Y: years of training at least; s: the state or the group of countries whose law stands in', numbers_tex: '', values: '' },
  { method_id: 'm_state_pays_with_insurance', formula_tex: 's = \\frac{\\sum_p P_p}{E}', where: 's: part that the state pays; P: what each public programme pays; E: all that is spent', numbers_tex: '', values: '' },
];
/** Eight large countries come from closed_work_large.mjs. */
const ELSEWHERE = new Set(['JPN', 'GBR', 'MEX', 'TUR', 'IDN', 'KEN', 'NGA', 'ETH']);
const mine = (row) => ['training_years_by_law', 'state_pays_with_insurance'].includes(row.indicator) && !ELSEWHERE.has(row.iso3);
for (const c of ['doctors', 'nurses', 'lawyers', 'primary_teach', 'teachers', 'elec_trades', 'care_personal']) {
  const own = facts.filter((f) => f.category === c);
  console.log(c, own.length, own.map((f) => f.iso3 + ' ' + f.value).join(', '));
}
await keep({ by: 'researcher-2', mine, facts, checks, sources, methods, formulas });

// ---- What it costs to hire somebody, from studies ----

const STUDY = { lag_months: 0, applies_to: 'HIC', cohort: '' };
await keep({
  topic: 'hiring_costs',
  effects: [
    { ...STUDY, effect_id: 'hiring_cost_trained', cause: 'hiring', outcome: 'company_costs', form: 'level', default: 3.6, low: 1.2, high: 5.5, unit: 'months of pay that it costs to fill one job for somebody with a trade or a diploma', source_ids: 'aepli_2024;blatter_2012;dube_2010', locator: 'Aepli and others 2024, tables 2 and 3 (total hiring costs, monthly gross wage); Blatter and others 2012, abstract; Dube and others 2010, page 2 and table 3', confidence: 'medium', note: 'Studies disagree by three times. Germany and Switzerland asked firms about all steps and count the output lost while somebody new learns: 8 averages of 2.9 to 4.3 months (our division of the total hiring costs by the monthly wage), 3.6 in the middle. Blatter and others: 10 to 17 weeks of wages, and up to 24 weeks for one more hire, which is our high. California asked managers for the cost of replacing one: for professionals and managers about 1.2 months, our low. That is our estimate: 9% of a year of average pay, their table by level, and our own facts on pay by occupation. Many people out of work make it cheaper' },
    { ...STUDY, effect_id: 'hiring_cost_simple', cause: 'hiring', outcome: 'company_costs', form: 'level', default: 0.7, low: 0.2, high: 2, unit: 'months of pay that it costs to fill one job that is learned on the spot', source_ids: 'dube_2010;aepli_2024', locator: 'Dube and others 2010, page 2, figure 4 and table 3', confidence: 'low', note: 'Our estimate from one survey in California in 2003 and 2008. Replacing a worker costs 9% of a year of average pay, and blue-collar workers cost 48% of the average in dollars while they earn 78% of it by our facts: 0.7 months. Low: the firm in the middle pays only a third of the average firm. High: three times the default, because the European method gives three times as much for trained work. Case studies of simple jobs in the USA name 16% of a year of pay (1.9 months), but they count lost sales too. No study of care homes was found that we could read' },
  ],
});
