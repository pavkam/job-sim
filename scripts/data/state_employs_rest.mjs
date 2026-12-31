// Whom the state employs in schools and in health, for the countries that no survey (state_employs.mjs), no accounts by purpose
// (state_employs_accounts.mjs) and no count of schools (state_employs_own.mjs) says it for.
// Own statistics: New Zealand, Taiwan, Uzbekistan (schools), Kazakhstan, Hong Kong (health). All others: the middle of similar countries.
// Open on purpose: Cuba, where the state employs far more than in any similar country, and the schools of Hong Kong and Macao, which
// the state pays but mostly doesn't own.
// Run: node scripts/data/state_employs_rest.mjs (DRY=1 only checks the numbers)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { donors, median } from './lib/fill.mjs';
import { pdfText } from './lib/pdf.mjs';
import { readTable } from './lib/tables.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const INDICATOR = 'state_employed_by_isic';
const ENDS = 'm_state_staff_ends';
const COUNT = 'm_state_staff_all';
const WORK = 'm_state_staff_by_work';
const FILL = 'm_fill_median';
const RAW = 'data/raw/state_staff/';
mkdirSync(RAW, { recursive: true });
const OWN = 'quoted for a few national figures; the publisher keeps all rights';
const KAZ = 'https://stat.gov.kz/ru/industries/social-statistics/';
const SOURCES = {
  nz_workforce_by_sector: ['Public Service Commission, New Zealand', 'Workforce data: New Zealand workforce by sector, from the business demography of Stats NZ (file of the September quarter 2026)', 'https://www.publicservice.govt.nz/assets/Census/Workforce-Data-CSV-files-2026/September-Quarterly/NZ-Workforce-by-sector.csv'],
  taiwan_education_2024: ['Ministry of Education, Taiwan', 'Education Statistics 2024, table B1-1: schools, full-time teachers and staff, by public and private', 'https://stats.moe.gov.tw/files/ebook/Education_Statistics/113/113edu.pdf'],
  taiwan_health_2023: ['Ministry of Health and Welfare, Taiwan', 'Report of Medical Care Institution Utilization 2023, table 30: health professionals in hospitals and clinics by ownership', 'https://www.mohw.gov.tw/dl-92573-ae75aae6-abc2-4277-ae3f-07670a395bb8.html'],
  uzstat_teachers: ['National Statistics Committee of Uzbekistan', 'Number of teachers in educational institutions, total (code 2.04.02.0021)', 'https://siat.stat.uz/data/724/?lang=en'],
  uzstat_teachers_private_women: ['National Statistics Committee of Uzbekistan', 'Number of teachers of non-state educational institutions, women (code 2.04.02.0112)', 'https://siat.stat.uz/data/2741/?lang=en'],
  uzstat_teachers_private_men: ['National Statistics Committee of Uzbekistan', 'Number of teachers in non-state educational institutions, men (code 2.04.02.0113)', 'https://siat.stat.uz/data/2740/?lang=en'],
  kazstat_education_q4_2025: ['Bureau of National Statistics of Kazakhstan', 'Services of organisations of education, fourth quarter of 2025 (in Russian)', KAZ + 'stat-edu-science-inno/publications/281238/'],
  kazstat_education_q1_2025: ['Bureau of National Statistics of Kazakhstan', 'Services of organisations of education, first quarter of 2025 (in Russian)', KAZ + 'stat-edu-science-inno/publications/386469/'],
  kazstat_health_q1_2026: ['Bureau of National Statistics of Kazakhstan', 'Services in health and social care, first quarter of 2026 (in Russian)', KAZ + 'stat-medicine/publications/490367/'],
  kazstat_health_q2_2026: ['Bureau of National Statistics of Kazakhstan', 'Services in health and social care, second quarter of 2026 (in Russian)', KAZ + 'stat-medicine/publications/513256/'],
  kazstat_health_q3_2026: ['Bureau of National Statistics of Kazakhstan', 'Services in health and social care, third quarter of 2026 (in Russian)', KAZ + 'stat-medicine/publications/521888/'],
  hk_hospital_authority_plan: ['Hospital Authority, Hong Kong', 'Annual Plan 2024-25, manpower estimates', 'https://www.ha.org.hk/haho/ho/ap/AP2425Eng.pdf'],
  hk_doctors_2023: ['Department of Health, Hong Kong', 'Health Manpower Survey 2023: key findings on doctors', 'https://www.dh.gov.hk/english/statistics/statistics_hms/files/2023/dr/keyfinding_dr23.pdf'],
};
/** The text of a source, with its spaces made one. */
async function textOf(source) {
  const path = RAW + source;
  if (!existsSync(path)) {
    curl(['-o', path, SOURCES[source][2]]);
  }
  const isPdf = readFileSync(path).subarray(0, 4).toString() === '%PDF';
  const text = isPdf ? [await pdfText(path)].flat().join(' ') : readFileSync(path, 'utf8').replace(/<[^>]*>/g, ' ');
  return text.replace(/&nbsp;|&#160;/g, ' ').replace(/\s+/g, ' ');
}
/** Each of these stands word for word in its source. Else the script stops. */
const STANDS = {
  nz_workforce_by_sector: ['2025,All,Education Sector,152100', '2025,All,Health Sector,100500'],
  taiwan_education_2024: ['11,123 6,251 4,872 303,963 219,802 84,161 79,123 43,148 35,975'],
  taiwan_health_2023: ['23,896 286,823 53,966', '503 65,232 11,649'],
  uzstat_teachers: ['596729,0'],
  uzstat_teachers_private_women: ['11296,0'],
  uzstat_teachers_private_men: ['4784,0'],
  kazstat_education_q4_2025: ['73,9% объема оказанных услуг по основному виду деятельности предоставлены организациями государственной собственности'],
  kazstat_education_q1_2025: ['75,3% объема оказанных услуг по основному виду деятельности предоставлены организациями государственной собственности'],
  kazstat_health_q1_2026: ['60,9% объема оказанных услуг по основному виду деятельности предоставлены организациями государственной собственности'],
  kazstat_health_q2_2026: ['58,4% объема оказанных услуг по основному виду деятельности предоставлены организациями государственной собственности'],
  kazstat_health_q3_2026: ['57,9% объема оказанных услуг по основному виду деятельности предоставлены организациями государственной собственности'],
  hk_hospital_authority_plan: ['more than 91 000 full-time equivalents'],
  hk_doctors_2023: ['1 710 (36.9%) in the Hospital Authority, 224 (4.8%) in the Government'],
};
for (const [source, words] of Object.entries(STANDS)) {
  const text = await textOf(source);
  const missing = words.filter((word) => !text.includes(word));
  if (missing.length > 0) {
    throw new Error(source + ' does not say: ' + missing.join(' | '));
  }
}

const known = await records('facts');
const atWork = (iso3, section) => Number(known.find((f) => f.iso3 === iso3 && f.indicator === 'employment_by_isic_section' && f.category === section).value);
const facts = [];
const errors = [];
const checks = [];
const four = (x) => x.toFixed(4);
const two = (x) => x.toFixed(2);
function enter(iso3, category, year, source_id, method_id, value, [low, high, where], locator, note, look) {
  if (!(low > 0 && low < value && value < high && high <= 1)) {
    throw new Error(iso3 + category + ': the range is not in order');
  }
  const row = { iso3, indicator: INDICATOR, category };
  facts.push({ ...row, value: method_id === FILL ? four(value) : two(value), unit: 'share', year, source_id, locator, quality: 'estimated', method_id, note });
  errors.push({ ...row, low: two(low), high: two(high), covers: '', source_id: '', locator: where });
  checks.push({ ...row, check: 'range', second_source_id: '', second_value: '', second_year: '', compared_value: '', difference_pct: '', result: 'no_second_source', checked_by: WHO, checked_on: READ, note: look });
}
const FOUND_AGAIN = 'The numbers were found again in the text of the source. No second source says who employs these people';

// ---- Counted by who owns the place
const ends = (iso3, section, year, source, state, counted, locator, note) => {
  const [low, high] = [state / atWork(iso3, section), state / counted];
  enter(iso3, section, year, source, ENDS, (low + high) / 2, [low, high, 'The state’s staff over everybody at work in the industry, and over the staff that was counted'], locator, note, FOUND_AGAIN);
};
ends('TWN', 'P', 2023, 'taiwan_education_2024', 219802 + 43148, 303963 + 79123, 'Table B1-1, school year 2023/24: 219,802 of 303,963 full-time teachers and 43,148 of 79,123 other staff in public schools', 'Cram schools, of which Taiwan has many, are not in the count');
ends('TWN', 'Q', 2023, 'taiwan_health_2023', 65232, 286823, 'Table 30, end of 2023: 65,232 of 286,823 health professionals in public hospitals and clinics', 'Clerks, cleaners and carers in homes are not in the count');
ends('UZB', 'P', 2025, 'uzstat_teachers', 596729 - 11296 - 4784, 596729, 'School year 2025/26: 596,729 teachers, of whom 11,296 women and 4,784 men in non-state schools', 'Only teachers of schools are counted. Most nurseries are run by families, and nobody says how many people work in them');
const doctors = 0.369 + 0.048;
const hospitals = 91000 / atWork('HKG', 'Q');
enter('HKG', 'Q', 2024, 'hk_hospital_authority_plan', ENDS, (hospitals + doctors) / 2, [hospitals, doctors, 'Low: the staff of the public hospitals over everybody at work in the industry. High: the part of the doctors who work for these hospitals or the government'], 'Annual Plan 2024-25, manpower estimates: more than 91,000 full-time equivalents; and 36.9% of the doctors at the Hospital Authority, 4.8% in the government (Health Manpower Survey 2023)', 'The staff of the Department of Health is missing in the low end. The Hospital Authority is a public body that the government pays for', FOUND_AGAIN);

// ---- New Zealand: all of the state's staff is counted
for (const [section, staff, name] of [['P', 152100, 'Education Sector'], ['Q', 100500, 'Health Sector']]) {
  const value = staff / atWork('NZL', section);
  enter('NZL', section, 2025, 'nz_workforce_by_sector', COUNT, value, [0.9 * value, 1.05 * value, 'What we think possible. Lower: the state’s staff is counted by job, and people with two jobs count once among those at work. Higher: some of those at work may name another industry'], '2025, All, ' + name + ': ' + staff + ' employees', 'Schools, universities and polytechnics of the state, or its health service', FOUND_AGAIN);
}

// ---- Kazakhstan: by what is made there. The ranges are those of a like way, tried where a survey has the answer (state_employs_accounts.mjs).
for (const [section, parts, source, year, off] of [['P', [0.753, 0.739], 'kazstat_education_q4_2025', 2025, 0.18], ['Q', [0.609, 0.584, 0.579], 'kazstat_health_q3_2026', 2026, 0.25]]) {
  const value = parts.reduce((a, b) => a + b, 0) / parts.length;
  enter('KAZ', section, year, source, WORK, value, [value - off, Math.min(1, value + off), 'As far as our estimate from what the state pays its staff is off in eight of ten countries that have a survey too'], 'Part of the services made by organisations that the state owns: ' + parts.map((x) => (100 * x).toFixed(1) + '%').join(', ') + (section === 'P' ? ' (first and fourth quarter of 2025)' : ' (first, second and third quarter of 2026)'), 'It says who makes the services, not who employs the people', FOUND_AGAIN);
}

// ---- All others: similar countries
const OPEN = new Set(['CUB P', 'CUB Q', 'HKG P', 'MAC P']);
const meta = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, { region: c.region, income: c.income_level }]));
const running = known.filter((f) => f.indicator === 'employment' && !f.category && f.iso3 !== 'WLD').map(({ iso3 }) => iso3).sort();
for (const section of ['P', 'Q']) {
  const mine = facts.filter((f) => f.category === section).map((f) => [f.iso3, Number(f.value)]);
  const own = new Map([...known.filter((f) => f.indicator === INDICATOR && f.category === section && f.method_id !== FILL).map((f) => [f.iso3, Number(f.value)]), ...mine]);
  const similar = (iso3) => {
    const { d, label } = donors(iso3, own, meta);
    return { value: median(d.map(({ v }) => v)), label: 'Median of ' + d.length + ' countries: ' + label };
  };
  const off = [...own].map(([iso3, is]) => Math.abs(similar(iso3).value - is)).sort((a, b) => a - b);
  const mean = off.reduce((a, b) => a + b, 0) / off.length;
  const most = off[Math.floor(0.8 * off.length)];
  console.log(section, 'similar countries: off by', two(mean), 'on average, eight in ten by at most', two(most), 'in', off.length);
  for (const iso3 of running.filter((id) => !own.has(id) && !OPEN.has(id + ' ' + section))) {
    const { value, label } = similar(iso3);
    enter(iso3, section, 2025, 'ilostat_state_employs', FILL, value, [Math.max(0.01, value - most), Math.min(1, value + most), 'In eight of ten countries whose number is known, this way comes that close to it'], label, 'No survey, no accounts and no count of this country says it, or its site refuses programs', 'We guessed ' + off.length + ' known countries in the same way, each as if it weren’t known. The guesses were off by ' + (100 * mean).toFixed(0) + ' points on average');
  }
}
console.log(facts.map((f, i) => f.iso3 + ' ' + f.category + ' ' + Number(f.value).toFixed(2) + ' (' + errors[i].low + '-' + errors[i].high + ')').join(', '));
if (process.env.DRY !== '1') {
  await keep({
    by: WHO,
    mine: (row) => row.indicator === INDICATOR && facts.some((f) => f.iso3 === row.iso3 && f.category === (row.category ?? '')),
    facts,
    errors,
    checks,
    sources: Object.entries(SOURCES).map(([source_id, [publisher, title, url]]) => ({ source_id, title, publisher, url, accessed: READ, licence: OWN })),
    methods: [
      { method_id: COUNT, title: 'Whom the state employs, its staff over everybody at work', explanation: 'The country counts all people whom the state employs in its schools, or in its health service. We divide them by all people at work in the industry.\n\nWhat to keep in mind\nThe state’s staff is counted by job. Those at work are people, and somebody with two jobs is one of them. So the number is rather too high.', formula: 'share = state staff / everybody at work in the industry', inputs: 'employment_by_isic_section' },
      { method_id: WORK, title: 'Whom the state employs, from who makes the services', explanation: 'The country says which part of all services of schools, or of hospitals and care, is made by organisations that the state owns. We take the same part of the people at work.\n\nHow good it is\nWe can’t test it for this country. In others we tried a like way, by what the state pays its staff. There it was off by 12 to 13 points on average, and that sets the range.', formula: 'share = mean over the quarters (services made by the state’s organisations / all services)', inputs: '' },
    ],
    formulas: [
      { method_id: COUNT, formula_tex: String.raw`g = \frac{S}{E}`, where: 'g: part of the people in the industry whom the state employs | S: the state’s staff | E: everybody at work in the industry', numbers_tex: '', values: '' },
      { method_id: WORK, formula_tex: String.raw`g = \frac{1}{n} \sum_q \frac{Y^s_q}{Y_q}`, where: 'g: part of the people in the industry whom the state employs | Y^s_q: services made by the state’s organisations in quarter q | Y_q: all services | n: quarters', numbers_tex: '', values: '' },
    ],
  });
}
