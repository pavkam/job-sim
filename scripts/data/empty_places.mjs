// How many months a place stays empty until somebody starts there, by country, and by kind of business where it is published.
// By accounting: open places at one moment, divided by the people who start in a month.
// Europe: Eurostat, open places and people who started in the last three months. United States: a study on what employers told the
// statistics office. England's elder care: its own survey. See docs/research/empty_places.md.
// Run: node scripts/data/empty_places.mjs. Deterministic once the two tables are there.
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep } from '../world/records.mjs';
import { curl } from './lib/download.mjs';

const ME = 'researcher-1';
/** The day the sources were read. */
const READ = '2026-12-31';
const ALL = 'place_empty_months';
const KIND = 'sector_place_empty_months';
const COUNTED = 'm_places_over_starts';
const STUDY = 'm_place_empty_days';
const RAW = 'data/raw/empty_places';
const FROM = 2015;
/** People are asked whether they started in the last three months. */
const ASKED = 3;
/** Fewer years don't show a whole up and down. A year counts with half of its quarters. */
const YEARS = 3;
const QUARTERS = 2;
/** Eurostat's codes, and the widest group of businesses that a country may publish, in the order in which we take them. */
const EUROPE = { AT: 'AUT', BE: 'BEL', BG: 'BGR', CH: 'CHE', CY: 'CYP', CZ: 'CZE', DE: 'DEU', DK: 'DNK', EE: 'EST', EL: 'GRC', ES: 'ESP', FI: 'FIN', FR: 'FRA', HR: 'HRV', HU: 'HUN', IE: 'IRL', IS: 'ISL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', ME: 'MNE', MK: 'MKD', MT: 'MLT', NL: 'NLD', NO: 'NOR', PL: 'POL', PT: 'PRT', RO: 'ROU', RS: 'SRB', SE: 'SWE', SI: 'SVN', SK: 'SVK', TR: 'TUR' };
/** They count what is on the list of the employment office, where a filled place may stay. The others ask employers (metadata of jvs, 18.1). */
const REGISTER = new Set(['CZE', 'HRV', 'LUX']);
const WIDEST = { 'A-T': 'all kinds of business', 'B-T': 'all kinds of business but farms' };

const mean = numbers => numbers.reduce((all, one) => all + one, 0) / numbers.length;
const round = number => Number(number.toPrecision(3));
const text = number => String(round(number));

mkdirSync(RAW, { recursive: true });
/** One table of Eurostat as [codes of its dimensions, value]. */
function table(name, query) {
  const path = `${RAW}/${name}.json`;
  if (!existsSync(path)) {
    curl(['-sS', '--fail', '-m', '200', '-o', path, `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/${name}?format=JSON&lang=EN&sinceTimePeriod=${FROM}-Q1&${query}`]);
  }
  const { id, size, dimension, value } = JSON.parse(readFileSync(path, 'utf8'));
  const codes = id.map(one => Object.entries(dimension[one].category.index).sort(([, a], [, b]) => a - b).map(([code]) => code));
  return Object.entries(value).map(([place, number]) => {
    const row = {};
    let left = Number(place);
    for (let at = id.length - 1; at >= 0; at--) {
      row[id[at]] = codes[at][left % size[at]];
      left = Math.floor(left / size[at]);
    }
    return { ...row, number };
  });
}
const open = new Map(table('jvs_q_r21', 's_adj=NSA&sizeclas=TOTAL').filter(({ nace_r2_1: group }) => group in WIDEST).map(row => [[row.geo, row.nace_r2_1, row.indic_em, row.time].join(), row.number]));
const started = new Map(table('lfsi_sta_q', 'sex=T').filter(({ age, s_adj: adjusted }) => age === 'Y15-74' && adjusted === 'NSA').map(row => [[row.geo, row.unit, row.time].join(), row.number]));
const times = [...new Set([...started.keys()].map(key => key.split(',')[2]))].sort();

const facts = [];
const checks = [];
const left = [];
for (const [geo, iso3] of Object.entries(EUROPE)) {
  const group = Object.keys(WIDEST).find(one => times.some(time => open.has([geo, one, 'JOBVAC', time].join())));
  const years = Map.groupBy(
    times.flatMap(time => {
      const places = open.get([geo, group, 'JOBVAC', time].join());
      const people = started.get([geo, 'THS', time].join()) * 1000;
      const rate = open.get([geo, group, 'JVR', time].join()) / 100;
      const part = started.get([geo, 'PC_EMP', time].join()) / 100;
      return places > 0 && people > 0 ? [{ year: time.slice(0, 4), months: places / (people / ASKED), other: rate / (1 - rate) / (part / ASKED) }] : [];
    }),
    ({ year }) => year,
  );
  const whole = [...years].filter(([, quarters]) => quarters.length >= QUARTERS).map(([year, quarters]) => ({ year, months: mean(quarters.map(({ months }) => months)) }));
  if (whole.length < YEARS) {
    left.push(iso3);
    continue;
  }
  const quarters = [...years.values()].flat();
  const value = mean(quarters.map(({ months }) => months));
  const [least, most] = [...whole].sort((a, b) => a.months - b.months).filter((_, at, { length }) => at === 0 || at === length - 1);
  const others = quarters.map(({ other }) => other).filter(Number.isFinite);
  const from = whole[0].year;
  const to = whole.at(-1).year;
  facts.push({
    iso3, indicator: ALL, category: '', value: text(value), unit: 'months', year: to, source_id: 'eurostat_open_places',
    locator: `jvs_q_r21, JOBVAC, NACE ${group}, NSA, over lfsi_sta_q, THS, Y15-74, NSA, divided by ${ASKED}; mean of ${quarters.length} quarters, ${from} to ${to}`,
    quality: 'measured', method_id: COUNTED,
    note: `${text(least.months)} months in ${least.year}, the shortest year, and ${text(most.months)} in ${most.year}, the longest. Open places in ${WIDEST[group]}.${REGISTER.has(iso3) ? ' They come from the list of the employment office, where a filled place may stay, so this may be too long.' : ''}`,
  });
  checks.push({
    iso3, indicator: ALL, category: '', check: 'second_source',
    second_source_id: '',
    second_value: '',
    difference_pct: '', result: 'no_second_source', checked_by: ME, checked_on: READ,
    note: `${others.length > 0 ? `From the published rates in place of the numbers it would be ${text(mean(others))} months. ` : ''}No second publisher counts both for this country as far as we know.`,
  });
}

/**
 * Canada, by kind of business: Statistics Canada, people in their job for 1 to 3 months (14-10-0054) and open places (14-10-0372), as the
 * numbers of its series. Farms and power stations are left out: the tables draw their borders differently, or count too few people.
 */
const CANADA = [
  { name: 'All industries', started: 2085318, open: [1212389466], kinds: [''] },
  { name: 'Construction', started: 2085345, open: [1212389415], kinds: ['construction'] },
  { name: 'Manufacturing', started: 2085354, open: [1212389418], kinds: ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh'] },
  { name: 'Wholesale and retail trade', started: 2085372, open: [1212389421, 1212389424], kinds: ['wholesale', 'retail'] },
  { name: 'Transportation and warehousing', started: 2085381, open: [1212389427], kinds: ['transport', 'logistics'] },
  { name: 'Finance, insurance, real estate, rental and leasing', started: 2085390, open: [1212389433, 1212389436], kinds: ['banking', 'insurance', 'real_estate'] },
  { name: 'Professional, scientific and technical services', started: 2085471, open: [1212389439], kinds: ['legal_account', 'prof_other'] },
  { name: 'Business, building and other support services', started: 2085399, open: [1212389442, 1212389445], kinds: ['admin_support'] },
  { name: 'Educational services', started: 2085408, open: [1212389448], kinds: ['education'] },
  { name: 'Health care and social assistance', started: 2085417, open: [1212389451], kinds: ['health', 'social_care'] },
  { name: 'Information, culture and recreation', started: 2085426, open: [1212389430, 1212389454], kinds: ['info_comms', 'arts_sport'] },
  { name: 'Accommodation and food services', started: 2085435, open: [1212389457], kinds: ['hotels', 'food_service'] },
  { name: 'Other services (except public administration)', started: 2085444, open: [1212389460], kinds: ['personal_household'] },
  { name: 'Public administration', started: 2085480, open: [1212389463], kinds: ['public_admin'] },
];
const canadian = `${RAW}/canada.json`;
if (!existsSync(canadian)) {
  const series = CANADA.flatMap(({ started: people, open: places }) => [people, ...places]).map(one => `%22${one}%22`).join(',');
  curl(['-sS', '--fail', '-m', '200', '-o', canadian, `https://www150.statcan.gc.ca/t1/wds/rest/getDataFromVectorByReferencePeriodRange?vectorIds=${series}&startRefPeriod=${FROM}-01-01&endReferencePeriod=2026-12-01`]);
}
const THOUSAND = 3;
/** By series and month, in single people or places. */
const ofCanada = new Map(
  JSON.parse(readFileSync(canadian, 'utf8')).map(({ object }) => [
    object.vectorId,
    new Map(object.vectorDataPoint.filter(({ value }) => value !== null).map(({ refPer: day, value, scalarFactorCode: scale }) => [day.slice(0, 7), scale === THOUSAND ? value * 1000 : value])),
  ]),
);
for (const { name, started: people, open: places, kinds } of CANADA) {
  const months = [...ofCanada.get(people)].flatMap(([month, count]) => {
    const vacant = places.map(one => ofCanada.get(one).get(month));
    return vacant.every(Number.isFinite) && count > 0 ? [{ year: month.slice(0, 4), months: vacant.reduce((all, one) => all + one, 0) / (count / ASKED) }] : [];
  });
  const years = [...Map.groupBy(months, ({ year }) => year)].map(([year, list]) => ({ year, months: mean(list.map(one => one.months)) })).sort((a, b) => a.months - b.months);
  for (const category of kinds) {
    const indicator = category ? KIND : ALL;
    facts.push({
      iso3: 'CAN', indicator, category, value: text(mean(months.map(one => one.months))), unit: 'months', year: months.at(-1).year, source_id: 'statcan_open_places',
      locator: `${name}: table 14-10-0372, series ${places.map(one => `v${one}`).join(' + ')}, over a third of table 14-10-0054, series v${people}; mean of ${months.length} months, ${months[0].year} to ${months.at(-1).year}`,
      quality: 'measured', method_id: COUNTED,
      note: `${text(years[0].months)} months in ${years[0].year}, the shortest year, and ${text(years.at(-1).months)} in ${years.at(-1).year}, the longest.${kinds.length > 1 ? ` Published for ${name.toLowerCase()} together.` : ''}`,
    });
    checks.push({ iso3: 'CAN', indicator, category, check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: ME, checked_on: READ, note: 'Nobody else counts both for Canada as far as we know.' });
  }
}

/** Japan, in thousands: places not filled at the end of June, and people who started in the year. Health and care only since 2021 in both reports. */
const JAPAN = [
  {
    category: '', name: 'all industries',
    years: [[2017, 1207.8, 7881.5], [2018, 1357.5, 7667.2], [2019, 1379.4, 8435.4], [2020, 934.5, 7103.4], [2021, 929.3, 7200.6], [2022, 1330.2, 7798], [2023, 1489.4, 8501.2], [2024, 1481.5, 7473.7]],
  },
  ...['health', 'social_care'].map(category => ({ category, name: 'health and care together', years: [[2021, 121.1, 1120.8], [2022, 228.2, 1138.1], [2023, 221.6, 1266.5], [2024, 269.5, 1158.6]] })),
];
for (const { category, name, years } of JAPAN) {
  const each = years.map(([year, empty, start]) => ({ year, months: empty / (start / 12) }));
  const [least, most] = [...each].sort((a, b) => a.months - b.months).filter((_, at, { length }) => at === 0 || at === length - 1);
  const indicator = category ? KIND : ALL;
  facts.push({
    iso3: 'JPN', indicator, category, value: text(mean(each.map(({ months }) => months))), unit: 'months', year: String(years.at(-1)[0]), source_id: 'mhlw_employment_trends',
    locator: `Reports of each year, ${name}: places not filled at the end of June (half-year report) over a twelfth of the people who started in the year (yearly report), ${years[0][0]} to ${years.at(-1)[0]}`,
    quality: 'measured', method_id: COUNTED,
    note: `${text(least.months)} months in ${least.year}, the shortest year, and ${text(most.months)} in ${most.year}, the longest. Workplaces with five or more regular employees.${category ? ' Published for health and care together.' : ''}`,
  });
  checks.push({ iso3: 'JPN', indicator, category, check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: ME, checked_on: READ, note: 'Nobody else counts both for Japan as far as we know.' });
}

/** Working days in a month, as the study counts them: Monday to Saturday. */
const WORKING_DAYS = 26;
const american = [
  { indicator: ALL, category: '', days: 20, row: 'Nonfarm Employment', note: 'The same table 1 gives it another way: 2.5% of places open and 3.4% of the staff hired in a month make 0.75 months. By month from 2001 to 2011 it went from 14 to 25 working days, 0.54 to 0.96 months.' },
  ...['health', 'social_care', 'education'].map(category => ({ indicator: KIND, category, days: 35.4, row: 'Health & Education', note: 'Published for health, care and education together.' })),
];
for (const { indicator, category, days, row, note } of american) {
  facts.push({
    iso3: 'USA', indicator, category, value: text(days / WORKING_DAYS), unit: 'months', year: '2006', source_id: 'nber_16265',
    locator: `Table 3, ${row}: ${days} working days, 2001 to 2006, over ${WORKING_DAYS} in a month`,
    quality: 'modelled', method_id: STUDY, note: `${note} The figures are from 2001 to 2006. Newer ones exist that we couldn’t read by program.`,
  });
  checks.push(
    category === 'social_care'
      ? { iso3: 'USA', indicator, category, check: 'second_source', second_source_id: 'texas_care_homes_2019', second_value: text(36 / 30.4), difference_pct: String(Math.round((36 / 30.4 / (days / WORKING_DAYS) - 1) * 100)), result: 'differs_explained', checked_by: ME, checked_on: READ, second_year: '2019', compared_value: text(days / WORKING_DAYS), note: 'Care homes in Texas said that it takes 36 days on average to fill a place for a nursing assistant, and 44 for a registered nurse. 314 of 1,205 homes answered. It is one state and only care homes, the study has all of health, care and education.' }
      : { iso3: 'USA', indicator, category, check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: ME, checked_on: READ, note: 'The statistics office doesn’t let programs read its tables.' },
  );
}

/** England, by year from April: empty places in % of all places in elder and other adult care, and who started in % of the staff in a year. */
const ENGLAND = [
  { year: 2019, empty: 7.1, start: 37.5 }, { year: 2020, empty: 6.8, start: 35.1 }, { year: 2021, empty: 10.4, start: 32.1 }, { year: 2022, empty: 9.7, start: 33.6 },
  { year: 2023, empty: 8.2, start: 31.4 }, { year: 2024, empty: 7, start: 28.2 }, { year: 2025, empty: 6.2, start: 26.4 },
];
const care = ENGLAND.map(({ year, empty, start }) => ({ year, months: empty / (100 - empty) / (start / 100 / 12) }));
const inOrder = care.map(({ months }) => months).sort((a, b) => a - b);
facts.push({
  iso3: 'GBR', indicator: KIND, category: 'social_care', value: text(mean(inOrder)), unit: 'months', year: '2025', source_id: 'skills_for_care_2026',
  locator: 'Chart 3, vacancy rate, and chart 6, starter rate, 2019/20 to 2025/26: empty / filled places over a twelfth of the starters of a year, mean of seven years',
  quality: 'modelled', method_id: COUNTED,
  note: `England only. ${text(inOrder[0])} months in the shortest year and ${text(inOrder.at(-1))} in the longest, 2021/22. In the last year ${text(care.at(-1).months)}. Starters are those of private and charity employers, empty places those of all.`,
});
checks.push({ iso3: 'GBR', indicator: KIND, category: 'social_care', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: ME, checked_on: READ, note: 'Nobody else counts both for elder care in England.' });

await keep({
  by: ME,
  mine: ({ indicator }) => indicator === ALL || indicator === KIND,
  facts,
  checks,
  sources: [
    { source_id: 'eurostat_open_places', title: 'Job vacancy statistics by NACE Rev. 2.1 activity (jvs_q_r21) and recent job starters (lfsi_sta_q), quarterly', publisher: 'Eurostat', url: 'https://ec.europa.eu/eurostat/databrowser/view/jvs_q_r21/default/table', accessed: READ, licence: 'Eurostat copyright notice and free re-use of data' },
    { source_id: 'statcan_open_places', title: 'Job vacancies by industry sector, monthly (14-10-0372) and job tenure by industry, monthly (14-10-0054)', publisher: 'Statistics Canada', url: 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1410037201', accessed: READ, licence: 'Statistics Canada Open Licence' },
    { source_id: 'mhlw_employment_trends', title: 'Survey on Employment Trends, reports of each half-year and year, 2017 to 2024 (in Japanese)', publisher: 'Ministry of Health, Labour and Welfare, Japan', url: 'https://www.mhlw.go.jp/toukei/list/9-23-1.html', accessed: READ, licence: 'quoted for figures' },
    { source_id: 'nber_16265', title: 'The Establishment-Level Behavior of Vacancies and Hiring. S. J. Davis, R. J. Faberman and J. Haltiwanger, working paper 16265', publisher: 'National Bureau of Economic Research', url: 'https://www.nber.org/papers/w16265.pdf', accessed: READ, licence: 'quoted for findings; the authors keep all rights' },
    { source_id: 'texas_care_homes_2019', title: 'Long Term Care Nurse Staffing Study 2019: recruitment and retention, table 2', publisher: 'Texas Department of State Health Services', url: 'https://www.dshs.texas.gov/sites/default/files/chs/cnws/LTCNSS/2019/2019-LTCNSS-Recruitment-and-Retention.pdf', accessed: READ, licence: 'quoted for two figures; no terms found' },
    { source_id: 'skills_for_care_2026', title: 'The size and structure of the adult social care sector and workforce in England, 2025/26', publisher: 'Skills for Care', url: 'https://www.skillsforcare.org.uk/Adult-Social-Care-Workforce-Data/workforceintelligence/resources/Reports/National/The-size-and-structure-of-the-adult-social-care-sector-and-workforce-in-England-2026.pdf', accessed: READ, licence: 'quoted for the rates of seven years; no terms found' },
  ],
  methods: [
    {
      method_id: COUNTED,
      title: 'How long a place stays empty, from open places and new people',
      explanation:
        'If 100 places are open at any moment and 50 people start in a month, a place stays empty for two months on average. So we divide the open places by the people who start in a month.\n\nEurope\nThe statistics offices ask employers how many places are open, and people whether they started their job in the last three months. A third of those are the people of one month. We take the mean of every quarter since 2015, good years and bad ones.\n\nCanada and Japan\nIn Canada both are counted every month, also by kind of business. In Japan one survey of workplaces asks for both, the open places at the end of June and the new people of the year.\n\nElder care in England\nIts own survey gives the part of places that are empty and the part of the staff who started within a year. We take the mean of seven years.\n\nWhat it can’t say\nSome people start and leave again before they are asked. That makes the time too long. Some places are filled without ever being open, and some employers don’t tell of every open place. That makes it too short. Countries ask employers in different ways, so small differences between them mean little.',
      formula: 'months = open places / (people who started in the last 3 months / 3)',
      inputs: '',
    },
    {
      method_id: STUDY,
      title: 'How long a place stays empty, from what employers told',
      explanation:
        'A study followed what American employers told the statistics office from 2001 to 2006: how many places were open at the end of a month and how many people they hired in it. From both it worked out how many working days a place stays open, also counting places that open and are filled within the same month.\n\nWe divide by 26 working days in a month, as the study counts them.',
      formula: 'months = working days / 26',
      inputs: '',
    },
  ],
  formulas: [
    { method_id: COUNTED, formula_tex: String.raw`T = \dfrac{V}{S_3 / 3}`, where: 'T: months that a place stays empty | V: places open at one moment | S_3: people who started in the last three months', numbers_tex: '', values: '' },
    { method_id: STUDY, formula_tex: String.raw`T = \dfrac{d}{26}`, where: 'T: months that a place stays empty | d: working days that a place stays open', numbers_tex: '', values: '' },
  ],
});
console.log(facts.map(({ iso3, category, value, note }) => `${iso3} ${category || 'all'} ${value} | ${note.slice(0, 95)}`).join('\n'));
console.log('left out:', left.join(', '));
