// Whom the state employs in schools in China, India, Russia and South Africa, and in health in China and India, from their own statistics.
// None of them has a survey that says it (state_employs.mjs), nor accounts by purpose (state_employs_accounts.mjs).
// They count the staff of schools by who owns the school. Tutors, courses and some schools are missing there, so we get two ends:
// the state's staff over everybody at work in the industry (low), and over the staff that was counted (high). We take the middle.
// Run: node scripts/data/state_employs_own.mjs (DRY=1 only checks the numbers)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { pdfText } from './lib/pdf.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const INDICATOR = 'state_employed_by_isic';
const ENDS = 'm_state_staff_ends';
const STUDY = 'm_state_health_study';
const RAW = 'data/raw/state_staff/';
mkdirSync(RAW, { recursive: true });
const OWN = 'quoted for a few national figures; the publisher keeps all rights';
const YEARBOOK = 'https://www.stats.gov.cn/sj/ndsj/2025/';
const SOURCES = {
  nbs_yearbook_schools: ['National Bureau of Statistics of China', 'China Statistical Yearbook 2025, tables 21-1 and 21-3: schools and their staff in 2024, all and non-government', YEARBOOK + 'indexeh.htm', OWN],
  nbs_census_2023_services: ['National Bureau of Statistics of China', 'Communiqué of the Fifth National Economic Census (No. 5): education, health and social services', 'https://www.stats.gov.cn/english/PressRelease/202412/t20241226_1957896.html', OWN],
  nbs_census_2023_units: ['National Bureau of Statistics of China', 'Communiqué of the Fifth National Economic Census (No. 2): units and persons employed', 'https://www.stats.gov.cn/english/PressRelease/202412/t20241226_1957902.html', OWN],
  china_health_bulletin_2023: ['National Health Commission of China', 'Statistical bulletin on health in 2023 (in Chinese), table 1: institutions and beds', 'https://www.gov.cn/lianbo/bumen/202408/P020240829729470466631.pdf', OWN],
  udise_2024: ['Ministry of Education, India', 'UDISE+ 2024-25, tables 4.2, 4.3 and 4.20: teachers and other staff of schools by management', 'https://dashboard.udiseplus.gov.in/report-new-v.6-demo2025/static/media/UDISE%2B2024_25_Booklet_existing.118ba29d4773e6372f72.pdf', OWN],
  hse_education_2025: ['HSE University, Institute for Statistical Studies and Economics of Knowledge', 'Indicators of Education in the Russian Federation 2025 (in Russian), tables 8.1.1, 8.2.1, 8.3.1 and 8.4.1', 'https://issek.hse.ru/mirror/pubs/share/1023576805.pdf', 'quoted for a few national figures; reprint is allowed with a reference'],
  dbe_school_realities_2025: ['Department of Basic Education, South Africa', 'School Realities February 2025, table 2', 'https://www.education.gov.za/Portals/0/Documents/Publications/2026/School%20Realities%20February%202025.pdf', OWN],
  india_health_workers_2021: ['Human Resources for Health (BMC)', 'Size, composition and distribution of health workforce in India: why, and where to invest? Karan and others, 2021', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7983088', 'quoted for findings; CC BY 4.0'],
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
  nbs_census_2023_services: ['with a total of 26.770 million persons employed', 'total employment of 22.411 million people', 'with a total of 14.619 million persons employed', 'there were 11.108 million persons employed'],
  nbs_census_2023_units: ['Education 2677.0 1779.9 77.1 49.5', 'Health and Social Services 1461.9 1003.1 132.8 72.5'],
  china_health_bulletin_2023: ['5535788', '2468731', '10173727'],
  udise_2024: ['India 10122420 2368195', 'India 5149771 1763157', 'India 719247 273121'],
  hse_education_2025: ['Всего 1460.9 1427.6', 'Всего 2202.2 2169.9 2179.1 2173.7 2157.3 2144.5', 'Всего 2167.9 2136.8 2144.3 2138.3 2118.9 2103.6', 'Всего 376362 371918 369390 364876', 'Всего 362395 356838 353318 347427', 'Всего 576.3 563.0 560.7 560.6', 'Всего 549.6 536.6 533.9 531.7'],
  dbe_school_realities_2025: ['459 906', '411 203'],
  india_health_workers_2021: ['doctors (65%), dentists (89%), AYUSH (93%) and other health workers (67%)', 'nurses are almost equally distributed across public and private sector'],
};
for (const [source, words] of Object.entries(STANDS)) {
  const text = await textOf(source);
  const missing = words.filter((word) => !text.includes(word));
  if (missing.length > 0) {
    throw new Error(source + ' does not say: ' + missing.join(' | '));
  }
}
const sum = (list) => list.reduce((a, b) => a + b, 0);
/** The yearbook of China is a set of pictures. Its numbers are read by eye, so the parts have to add up to the totals beside them. */
const added = (total, parts) => {
  if (sum(parts) !== total) {
    throw new Error('These parts do not add up to ' + total);
  }
  return total;
};
const CHINA = {
  all: [added(3032454, [2042560, 57229, 907041, 25624]), added(4276951, [3417140, 859811]), added(11044433, [4886269, 6158164]), 94629, 5114140, 6622],
  notState: [added(611831, [362692, 25076, 224034, 29]), added(1056639, [876616, 180023]), added(794989, [584823, 210166]), 2532, 2379826, 815],
};

const known = await records('facts');
const atWork = (iso3, section) => Number(known.find((f) => f.iso3 === iso3 && f.indicator === 'employment_by_isic_section' && f.category === section).value);
const china = { all: sum(CHINA.all), state: sum(CHINA.all) - sum(CHINA.notState) };
const russia = { all: 2144500 + 364876 + 560600, state: 2103600 + 347427 + 531700 };
/** Nobody says which nurseries are private. Their staff is split like that of all other schools, and only in the low end. */
const nurseries = 1427600 * (russia.state / russia.all);
const census = { schools: 26770000 + 771000, health: 14619000 + 1328000 };
const privateBeds = 2468731 / 10173727;
const FOUND = [
  { iso3: 'CHN', section: 'P', year: 2024, source: 'nbs_yearbook_schools', state: china.state, counted: china.all, locator: 'Tables 21-1 and 21-3, educational personnel, sums of the six kinds of schools: ' + china.all + ' in all, ' + sum(CHINA.notState) + ' of them in non-government schools', note: 'Technical schools of the labour ministry and tutors are not in the count' },
  { iso3: 'IND', section: 'P', year: 2024, source: 'udise_2024', state: 5149771 + 273121, counted: 10122420 + 719247, locator: 'Table 4.2, 10122420 teachers; table 4.3, 5149771 in government schools; table 4.20, 719247 other staff, 273121 of them in government schools', note: 'Private schools that the state pays (7% of the teachers) count as private. Universities, colleges and tutors are not in the count' },
  { iso3: 'RUS', section: 'P', year: 2023, source: 'hse_education_2025', state: russia.state, counted: russia.all, besides: nurseries, locator: 'Tables 8.2.1, 8.3.1 and 8.4.1, all staff of schools, vocational schools and universities, start of the school year 2023/24: state and municipal over all. Table 8.1.1, 1427.6 thousand in nurseries', note: 'Nurseries aren’t split by owner in the source. We count them like the other schools, and only in the low end' },
  { iso3: 'ZAF', section: 'P', year: 2025, source: 'dbe_school_realities_2025', state: 411203, counted: 459906, locator: 'Table 2, educators in public schools, 411203 of 459906', note: 'Only teachers are counted, no other staff and no universities, so the low end is too low. Some teachers of public schools are paid by the school’s own board and not by the state' },
  { iso3: 'CHN', section: 'Q', year: 2023, source: 'nbs_census_2023_services', state: 11108000, counted: census.health, less: privateBeds * census.health, locator: 'Section V: 11.108 million people in government agencies, institutions and non-enterprise legal entities, of 14.619 million in all legal entities; and 1.328 million at self-employed units (No. 2 of the census)', note: 'Private hospitals that aren’t companies are among the 11.108 million. In the low end we take off as many people as go with the beds of all private hospitals, 24% of all beds' },
];
const facts = [];
const errors = [];
const checks = [];
const part = (x) => x.toFixed(2);
const pct = (x) => (100 * x).toFixed(0) + '%';
const look = (row, more) => checks.push({ iso3: row.iso3, indicator: INDICATOR, category: row.category, second_source_id: '', second_value: '', second_year: '', compared_value: '', difference_pct: '', checked_by: WHO, checked_on: READ, ...more });
for (const { iso3, section, year, source, state, counted, besides = 0, less = 0, locator, note } of FOUND) {
  const [low, high] = [(state + besides - less) / atWork(iso3, section), state / counted];
  if (!(low > 0 && low < high && high < 1)) {
    throw new Error(iso3 + section + ': the ends are not in order');
  }
  const row = { iso3, indicator: INDICATOR, category: section };
  facts.push({ ...row, value: part((low + high) / 2), unit: 'share', year, source_id: source, locator, quality: 'estimated', method_id: ENDS, note });
  errors.push({ ...row, low: part(low), high: part(high), covers: '', source_id: '', locator: 'The state’s staff over everybody at work in the industry, and over the staff that was counted' });
  if (iso3 === 'CHN' && section === 'P') {
    look(row, { check: 'range', result: 'no_second_source', note: 'The census of 2023 found 27.5 million people in education, fewer than the 34.2 million we divide by in the low end. Over them the same staff would be ' + pct(state / census.schools) + '. By the census alone it is at most 81%, since its 22.4 million in institutions include private schools. Table 4-5 of the yearbook has 19.5 million people in education with urban employers that aren’t private companies' });
  } else {
    look(row, { check: 'range', result: 'no_second_source', note: 'The numbers were found again in the text of the source. No second source says who employs these people' });
  }
}
// ---- India, health: a study of the survey of 2017 and 2018, by kind of work
const HEALTH = [['doctors', 0.8, 0.35], ['nurses and midwives', 1.4, 0.5], ['dentists', 0.18, 0.11], ['traditional medicine', 0.49, 0.07], ['pharmacists', 0.25, 0.33], ['other health workers', 0.75, 0.33]];
const [byState, workers] = [sum(HEALTH.map(([, n, s]) => n * s)), sum(HEALTH.map(([, n]) => n))];
const india = { iso3: 'IND', indicator: INDICATOR, category: 'Q' };
facts.push({ ...india, value: part(byState / workers), unit: 'share', year: 2018, source_id: 'india_health_workers_2021', locator: 'Table 2, people at work by kind (3.87 million); “proportions employed in the private sector: doctors (65%), dentists (89%), AYUSH (93%) and other health workers (67%)”; nurses “almost equally distributed”', quality: 'estimated', method_id: STUDY, note: 'We take one half for “almost equally”, and count pharmacists as other health workers. The study contradicts itself on traditional healers: 93% in private work, and elsewhere the state “seems to be sole employer”. If the second holds, it is 47%' });
errors.push({ ...india, low: part((byState * 1e6) / atWork('IND', 'Q')), high: '0.50', covers: '', source_id: '', locator: 'Low: nobody else in the industry works for the state. High: the part among nurses, the highest of all kinds' });
look(india, { check: 'range', result: 'no_second_source', note: 'The shares were found again in the text of the study. No second source read' });

console.log(facts.map((f, i) => f.iso3 + ' ' + f.category + ' ' + f.value + ' (' + errors[i].low + ' to ' + errors[i].high + ')').join(', '));
if (process.env.DRY !== '1') {
  await keep({
    by: WHO,
    mine: (row) => row.indicator === INDICATOR && facts.some((f) => f.iso3 === row.iso3 && f.category === (row.category ?? '')),
    facts,
    errors,
    checks,
    sources: Object.entries(SOURCES).map(([source_id, [publisher, title, url, licence]]) => ({ source_id, title, publisher, url, accessed: READ, licence })),
    methods: [
      {
        method_id: ENDS,
        title: 'Whom the state employs in schools and hospitals, between two ends',
        explanation:
          'No survey of this country says who employs its teachers and nurses. Its own statistics count the staff of schools or hospitals by who owns them. But they leave people out: tutors, courses, some kinds of schools.\n\nThe two ends\nThe low end takes everybody who wasn’t counted for private: the state’s staff over all people at work in the industry. The high end takes them to be split like those who were counted: the state’s staff over the counted staff. We take the middle of the two, and show both as the range.\n\nHow good it is\nIt is our estimate, and we have nothing to test it with. The two ends lie far apart, so read the range and not only the middle. In China the census of 2023 found fewer people in education than we divide by. With its number the state would employ 68%, close to our middle of 67%.',
        formula: 'share = (state staff / everybody at work in the industry + state staff / counted staff) / 2',
        inputs: 'employment_by_isic_section',
      },
      {
        method_id: STUDY,
        title: 'Whom the state employs in health in India, by kind of work',
        explanation: 'A study of the survey of 2017 and 2018 says how many doctors, nurses and others work in India, and which part of each works in private practices and hospitals. We take what is left as employed by the state, and add up the kinds of work.\n\nWhat to keep in mind\nThe survey is old. Cleaners, clerks and others without a health profession are missing, and so are carers.',
        formula: 'share = sum over kinds of work (people x (1 - private share)) / all people',
        inputs: '',
      },
    ],
    formulas: [
      { method_id: ENDS, formula_tex: String.raw`g = \tfrac{1}{2}\left(\frac{S}{E} + \frac{S}{C}\right)`, where: 'g: part of the people in the industry whom the state employs | S: the state’s staff | E: everybody at work in the industry | C: the staff that was counted', numbers_tex: '', values: '' },
      { method_id: STUDY, formula_tex: String.raw`g = \frac{\sum_k N_k\,(1 - p_k)}{\sum_k N_k}`, where: 'g: part of the people in health whom the state employs | N_k: people in kind of work k | p_k: part of them in private employment', numbers_tex: '', values: '' },
    ],
  });
}
