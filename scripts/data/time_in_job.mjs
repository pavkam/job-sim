// How long people have been in their job so far, where the OECD publishes no average (job_end.mjs has the 34 that it does).
// USA: counted from the survey of the Census Bureau of January 2024, person by person.
// Eight more: the OECD says how many have been there for under 1, 1 to 2, 3 to 4, 5 to 9, and 10 years or more. Times the usual years in each of these.
// All others that can run: the middle of similar countries. Each way is tried on the countries whose average is known.
// Run: node scripts/data/time_in_job.mjs (RESUME=1 reuses the downloads in data/raw/tenure, DRY=1 only shows the numbers)
import { createReadStream, existsSync, mkdirSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { keep, records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { donors, median } from './lib/fill.mjs';
import { readTable } from './lib/tables.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const ID = 'job_tenure_years';
const BANDS = 'm_tenure_bands';
const COUNTED = 'm_tenure_counted';
const FILL = 'm_fill_median';
const RAW = 'data/raw/tenure/';
mkdirSync(RAW, { recursive: true });
const OECD = 'https://sdmx.oecd.org/public/rest/data/OECD.ELS.SAE,DSD_TENURE@DF_TENURE_';
const QUERY = ',1.0/all?startPeriod=2018&dimensionAtObservation=AllDimensions&format=csvfile';
const CENSUS = 'https://www2.census.gov/programs-surveys/cps/datasets/2024/supp/jan24pub.csv';
function fetched(name, url, more = []) {
  if (!(process.env.RESUME === '1' && existsSync(RAW + name))) {
    curl([...more, '-sS', '-L', '--fail', '-o', RAW + name, url]);
  }
  return RAW + name;
}
/** Line by line: these files are large. */
async function eachRow(path, use) {
  let head;
  for await (const line of createInterface({ input: createReadStream(path, 'utf8') })) {
    const cells = parseLine(line.replace(/^\uFEFF/, '').trim());
    if (head) {
      use((column) => cells[head.get(column)]);
    } else {
      head = new Map(cells.map((name, i) => [name.toUpperCase(), i]));
    }
  }
}
const sum = (list) => list.reduce((a, b) => a + b, 0);

// ---- The OECD: averages, and people by how long they have been there. Employees, and everybody at work.
const EMPLOYEES = 'TENURE_EMP_DEP';
const EVERYBODY = 'TENURE_EMP';
const LONG = ['Y_1T2', 'Y_3T4', 'Y_5T9', 'Y_GE10'];
const STEPS = ['M_LT12', ...LONG];
/** country, who, year -> length of time -> number. The OECD writes 0 where it has nothing. */
async function table(name) {
  const found = new Map();
  await eachRow(fetched(name + '.csv', OECD + name + QUERY), (at) => {
    if (at('SEX') === '_T' && at('AGE') === '_T' && Number(at('OBS_VALUE')) > 0 && at('REF_AREA').length === 3) {
      const key = [at('REF_AREA'), at('MEASURE'), at('TIME_PERIOD')].join(' ');
      found.set(key, { ...found.get(key), [at('TENURE')]: Number(at('OBS_VALUE')) });
    }
  });
  return found;
}
const [average, people] = [await table('AVE'), await table('DIS')];
const newest = (map, iso3, who, fits) => [...map.keys()].filter((key) => key.startsWith(iso3 + ' ' + who + ' ') && fits(key)).sort().at(-1);
const split = (key) => {
  const row = people.get(key);
  const all = sum(STEPS.map((step) => row[step]));
  return Object.fromEntries(STEPS.map((step) => [step, row[step] / all]));
};
const whole = (key) => STEPS.every((step) => people.get(key)?.[step] > 0);
/** Years in the job within each length of time, in a country that publishes both. Under a year it is put together from three shorter ones. */
function within(key) {
  const [row, by] = [average.get(key), people.get(key)];
  const under = sum([['M_LT1', 0.04], ['M_1T5', 0.25], ['M_6T11', 0.7]].map(([step, usual]) => (by[step] ?? 0) * (row[step] ?? usual))) / by.M_LT12;
  return { M_LT12: under, ...Object.fromEntries(LONG.map((step) => [step, row[step]])) };
}
const known = [...new Set([...average.keys()].map((key) => key.slice(0, 3)))].flatMap((iso3) => {
  const key = newest(average, iso3, EMPLOYEES, (k) => whole(k) && ['_T', ...LONG].every((step) => average.get(k)[step] > 0));
  return key ? [{ iso3, key, years: within(key), is: average.get(key)._T }] : [];
});
const usual = (list) => Object.fromEntries(STEPS.map((step) => [step, median(list.map(({ years }) => years[step]))]));
const fromBands = (key, years) => sum(STEPS.map((step) => split(key)[step] * years[step]));
/** How far off, as a part of the answer: on average, and in nine of ten countries at most. */
const missed = (pairs) => {
  const off = pairs.map(([guess, is]) => Math.abs(guess / is - 1)).sort((a, b) => a - b);
  return { mean: sum(off) / off.length, most: off[Math.floor(0.9 * off.length)], n: off.length };
};
const bandsMiss = missed(known.map(({ iso3, key, is }) => [fromBands(key, usual(known.filter((k) => k.iso3 !== iso3))), is]));
const pct = (x) => (100 * x).toFixed(0) + '%';
console.log('from the lengths of time: off by', pct(bandsMiss.mean), 'and in nine of ten by at most', pct(bandsMiss.most), 'in', bandsMiss.n);

const facts = [];
const errors = [];
const checks = [];
const enter = (row, off, where, look) => {
  const base = { iso3: row.iso3, indicator: ID, category: '' };
  facts.push({ ...base, unit: 'years', ...row, value: row.value.toFixed(2) });
  if (off) {
    errors.push({ ...base, low: (row.value * (1 - off)).toFixed(1), high: (row.value * (1 + off)).toFixed(1), covers: '', source_id: '', locator: where });
  }
  checks.push({ ...base, second_source_id: '', second_value: '', second_year: '', compared_value: '', difference_pct: '', checked_by: WHO, checked_on: READ, ...look });
};
const years = usual(known);
const NEW = ['JPN', 'MEX', 'AUS', 'CAN', 'CHL', 'COL', 'CRI', 'NZL'];
const bandsOf = (iso3) => {
  const who = iso3 === 'JPN' ? EVERYBODY : EMPLOYEES;
  return newest(people, iso3, who, whole);
};
const ORDINARY = 12.7;
for (const iso3 of NEW) {
  const key = bandsOf(iso3);
  const [, who, year] = key.split(' ');
  const value = fromBands(key, years);
  const japan = iso3 === 'JPN';
  enter(
    { iso3, value, year, source_id: 'oecd_tenure_bands', locator: 'DSD_TENURE@DF_TENURE_DIS, ' + iso3 + ', ' + who + ', all ages, both sexes, ' + year + ': ' + STEPS.map((step) => step + ' ' + pct(split(key)[step])).join(', '), quality: 'estimated', method_id: BANDS, note: japan ? 'For Japan the OECD has only everybody at work, people with a business of their own among them. They tend to stay longer than employees' : 'Employees' },
    bandsMiss.most,
    'In nine of ten countries whose average is known, this way comes that close to it',
    japan
      ? { check: 'second_source', second_source_id: 'mhlw_wage_structure_2025', second_value: String(ORDINARY), second_year: '2025', compared_value: value.toFixed(2), difference_pct: (100 * (ORDINARY / value - 1)).toFixed(1), result: 'differs_explained', note: 'The ministry’s survey has 12.7 years for ordinary employees and 6.5 for those with short hours, in companies with ten employees or more' }
      : { check: 'range', result: 'no_second_source', note: 'This way was tried on ' + bandsMiss.n + ' countries, not on this one' },
  );
}

// ---- USA, person by person
const usa = { people: 0, years: 0, asked: 0 };
const half = [];
await eachRow(fetched('jan24pub.csv', CENSUS, ['--max', '200']), (at) => {
  const [hundredths, weight, kind] = ['PTST1TN', 'PWTENWGT', 'PEIO1COW'].map((column) => Number(at(column)));
  // Years are written without their point: 725 is 7.25.
  const time = hundredths / 100;
  // Employees of the state, of companies and of charities. Who works for a company of their own is left out.
  if (time >= 0 && weight > 0 && kind >= 1 && kind <= 5) {
    usa.people += weight;
    usa.years += weight * time;
    usa.asked += 1;
    half.push([time, weight]);
  }
});
half.sort(([a], [b]) => a - b);
let upTo = 0;
const middle = half.find(([, weight]) => (upTo += weight) >= usa.people / 2)[0];
const americans = usa.years / usa.people;
const byBands = fromBands(newest(people, 'USA', EMPLOYEES, whole), years);
enter(
  { iso3: 'USA', value: americans, year: '2024', source_id: 'census_cps_tenure_2024', locator: 'jan24pub.csv, PTST1TN weighted with PWTENWGT, PEIO1COW 1 to 5, ' + usa.asked + ' employees', quality: 'measured', method_id: COUNTED, note: 'Half of them have been there for ' + middle.toFixed(1) + ' years or less. Times above 31 years count as 31' },
  0,
  '',
  { check: 'second_source', second_source_id: 'oecd_tenure_bands', second_value: byBands.toFixed(2), second_year: '2024', compared_value: americans.toFixed(2), difference_pct: (100 * (byBands / americans - 1)).toFixed(1), result: 'differs_explained', note: 'Worked out from the OECD’s lengths of time, with the usual years in each of other countries. The OECD counts more people under one year. Both rest on the same survey' },
);

// ---- Everybody else: similar countries
const all = await records('facts');
const mine = new Set(facts.map(({ iso3 }) => iso3));
const own = new Map([...all.filter((f) => f.indicator === ID && f.method_id !== FILL && !mine.has(f.iso3)).map((f) => [f.iso3, Number(f.value)]), ...facts.map((f) => [f.iso3, Number(f.value)])]);
const meta = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, { region: c.region, income: c.income_level }]));
const similar = (iso3) => {
  const { d, label } = donors(iso3, own, meta);
  return { value: median(d.map(({ v }) => v)), label: 'Median of ' + d.length + ' countries: ' + label };
};
const similarMiss = missed([...own].map(([iso3, is]) => [similar(iso3).value, is]));
console.log('from similar countries: off by', pct(similarMiss.mean), 'and in nine of ten by at most', pct(similarMiss.most), 'in', similarMiss.n);
/** Averages that the World Bank shows for its own surveys: people in towns, those with a business of their own among them, months. */
const STEP = { GHA: [87.4, 2181, 2013, 2015, 'V5153'], KEN: [54.39, 2419, 2013, 2226, 'V2466'], LKA: [125.54, 1657, 2012, 2017, 'V7615'], VNM: [114.03, 2385, 2012, 2018, 'V2403'] };
const beside = (iso3, value) => {
  const [months, asked, year, study, variable] = STEP[iso3];
  const second = months / 12;
  const outside = Math.abs(second / value - 1) > similarMiss.most;
  return {
    check: 'second_source',
    second_source_id: 'wb_step_households',
    second_value: second.toFixed(2),
    second_year: String(year),
    compared_value: value.toFixed(2),
    difference_pct: (100 * (second / value - 1)).toFixed(1),
    result: outside ? 'differs_open' : 'differs_explained',
    note: 'Catalog ' + study + ', variable ' + variable + ': ' + months + ' months, the plain average of ' + asked + ' answers. It asks people in towns only, and also those with a business of their own, who tend to stay longer' + (outside ? '. That alone need not explain so much: our guess may be too low' : ''),
  };
};
const running = all.filter((f) => f.indicator === 'employment' && !f.category && f.iso3 !== 'WLD').map(({ iso3 }) => iso3);
for (const iso3 of running.filter((id) => !own.has(id)).sort()) {
  const { value, label } = similar(iso3);
  enter({ iso3, value, year: '2025', source_id: 'oecd_job_tenure', locator: label, quality: 'estimated', method_id: FILL, note: STEP[iso3] ? 'The World Bank has an average for towns only, see the check' : 'We found nobody who publishes it for this country' }, similarMiss.most, 'In nine of ten countries whose average is known, this way comes that close to it', STEP[iso3] ? beside(iso3, value) : { check: 'range', result: 'no_second_source', note: 'We guessed ' + similarMiss.n + ' known countries in the same way, each as if it weren’t known. The guesses were off by ' + pct(similarMiss.mean) + ' on average. Hardly any of the known countries is poor' });
}
console.log('USA', americans.toFixed(2), 'middle', middle, 'by lengths of time', byBands.toFixed(2), '|', facts.slice(0, NEW.length).map((f) => f.iso3 + ' ' + f.value).join(' '), '|', facts.length, 'countries');
if (process.env.DRY !== '1') {
  await keep({
    by: WHO,
    mine: (row) => row.indicator === ID && facts.some(({ iso3 }) => iso3 === row.iso3),
    facts,
    errors,
    checks,
    sources: [
      { source_id: 'oecd_tenure_bands', title: 'Employment by job tenure intervals: people by how long they have been in their job', publisher: 'OECD', url: 'https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_TENURE%40DF_TENURE_DIS&df[ag]=OECD.ELS.SAE', accessed: READ, licence: 'OECD terms and conditions' },
      { source_id: 'census_cps_tenure_2024', title: 'Current Population Survey, January 2024: supplement on displaced workers, employee tenure and occupational mobility, public use file', publisher: 'U.S. Census Bureau', url: 'https://www2.census.gov/programs-surveys/cps/datasets/2024/supp/', accessed: READ, licence: 'Public domain (US government work)' },
      { source_id: 'wb_step_households', title: 'STEP Skills Measurement, household surveys 2012 and 2013: number of months in current job, average of each survey', publisher: 'World Bank, Microdata Library', url: 'https://microdata.worldbank.org/collections/step', accessed: READ, licence: 'quoted for four averages; the answers themselves may not be passed on' },
      { source_id: 'mhlw_wage_structure_2025', title: 'Basic Survey on Wage Structure 2025, summary (in Japanese), tables 1 and 10', publisher: 'Ministry of Health, Labour and Welfare, Japan', url: 'https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/dl/14.pdf', accessed: READ, licence: 'quoted for two national figures; the ministry keeps all rights' },
    ],
    methods: [
      {
        method_id: BANDS,
        title: 'Years in the job, from how many have been there how long',
        explanation: 'For this country the OECD says how many people have been in their job for less than a year, for 1 to 2, 3 to 4 and 5 to 9 years, and for 10 years or more, but no average. We multiply each part with the years that people in it usually have, the middle value of ' + known.length + ' countries that publish both.\n\nHow good it is\nTried on those ' + known.length + ' countries, each as if it weren’t known, it is off by ' + pct(bandsMiss.mean) + ' on average and by at most ' + pct(bandsMiss.most) + ' in nine of ten.',
        formula: 'years = sum over lengths of time (part of the people x usual years in it)',
        inputs: '',
      },
      {
        method_id: COUNTED,
        title: 'Years in the job, counted person by person',
        explanation: 'The Census Bureau asked people in January 2024 how long they have worked for their employer. We take the average of all employees who answered. Each answer counts for as many people as it stands for in the survey.\n\nWhat to keep in mind\nIt is the time so far, not how long the job will last. Few people with a very long time pull the average up: half of all have been there for much less.',
        formula: 'years = sum over employees (weight x years so far) / sum of weights',
        inputs: '',
      },
    ],
    formulas: [
      { method_id: BANDS, formula_tex: String.raw`T = \sum_k n_k\, t_k`, where: 'T: years in the job so far, on average | n_k: part of the people in length of time k | t_k: their usual years', numbers_tex: '', values: '' },
      { method_id: COUNTED, formula_tex: String.raw`T = \frac{\sum_i w_i\, t_i}{\sum_i w_i}`, where: 'T: years in the job so far, on average | t_i: years of person i | w_i: how many people the answer stands for', numbers_tex: '', values: '' },
    ],
  });
}
