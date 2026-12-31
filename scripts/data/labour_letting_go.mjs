/**
 * What letting people go costs, where job_end.mjs and temporary_jobs.mjs have no number, and as it was before past crises.
 * World Bank, Employing Workers (rules of 2003 to 2019), and Eurostat, temporary employees.
 * Writes data/{facts,checks,methods}/labour_letting_go.csv and data/episodes/{,checks/}labour_letting_go.csv.
 * Run: node scripts/data/labour_letting_go.mjs  (RESUME=1 reuses the downloads)
 */
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { donors, median } from './lib/fill.mjs';
import { readXlsx } from './lib/office.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const ME = 'researcher-1';
const today = new Date().toISOString().slice(0, 10);
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const PANEL = 'https://www.worldbank.org/content/dam/misc/employing-workers/EW04-20_Panel_Dataset_Regulations-of-Employment_2003-2019.xlsx';
const TEMPORARY = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfsa_etpgan?format=JSON&unit=PC&sex=T&age=Y15-64&citizen=TOTAL&geo=EL&geo=ES&geo=DE&time=2007&time=2008';
const get = (path, url) => {
  mkdirSync(path.slice(0, path.lastIndexOf('/')), { recursive: true });
  if (!process.env.RESUME || !existsSync(path)) {
    curl(['-sSL', '--fail', '--retry', '3', '--max-time', '300', '-A', UA, '-o', path, url]);
  }
  return path;
};
const OWN = 'labour_letting_go.csv';
const TERMS = ['y1', 'y5', 'y10'];
const WORDS = {
  temporary_share: 'Share of all employees whose job has an end date',
  notice_months: 'Months between being told and the end of the job, as the law asks',
  severance_months: 'Months of pay that the law gives a worker in a layoff',
};
const table = (path, head, body) => writeFileSync(path, head + '\n' + body.map((r) => r.map(quote).join(',')).join('\n') + '\n');

// ---- countries without a number
const countries = readTable('data/taxonomy/countries.csv');
const meta = new Map(countries.map((c) => [c.iso3, { region: c.region, income: c.income_level }]));
const known = {};
const sourceOf = {};
for (const file of readdirSync('data/facts').filter((f) => f.endsWith('.csv') && f !== OWN)) {
  for (const r of readTable('data/facts/' + file)) {
    if (r.indicator in WORDS && r.iso3 !== 'WLD') {
      const key = r.indicator + (r.category ? ',' + r.category : '');
      (known[key] ??= new Map()).set(r.iso3, Number(r.value));
      (sourceOf[key] ??= {})[r.source_id] = (sourceOf[key][r.source_id] ?? 0) + 1;
    }
  }
}
/** There the law allowed no layoff for lack of work, so the survey has no number (job_end.mjs). */
const NOT_ALLOWED = new Set(['BOL', 'OMN', 'TON', 'VEN']);
const facts = [];
const checks = [];
for (const key of ['temporary_share', ...TERMS.map((t) => 'notice_months,' + t), ...TERMS.map((t) => 'severance_months,' + t)]) {
  const [id, term = ''] = key.split(',');
  const all = known[key];
  const source = Object.entries(sourceOf[key]).sort((a, b) => b[1] - a[1])[0][0];
  const unit = id === 'temporary_share' ? 'share' : 'months';
  const year = id === 'temporary_share' ? 2025 : 2019;
  for (const { iso3 } of [...countries.filter((c) => c.iso3 !== 'WLD' && !all.has(c.iso3)), { iso3: 'WLD' }]) {
    const { d, label } = iso3 === 'WLD' ? { d: [...all.values()].map((v) => ({ v })), label: 'all with a figure' } : donors(iso3, all, meta);
    const values = d.map(({ v }) => v);
    const strict = NOT_ALLOWED.has(iso3) && id !== 'temporary_share';
    const value = Number((strict ? Math.max(...values) : median(values)).toPrecision(4));
    facts.push([iso3, id, term, value, unit, year, source, (strict ? 'Highest' : 'Median') + ' of ' + d.length + ' countries: ' + label, 'estimated', strict ? 'm_highest_of_similar' : 'm_fill_median', WORDS[id] + (strict ? '. The law there allowed no layoff for lack of work, so there is no figure' : '')]);
    const top = id === 'temporary_share' ? 1 : 60;
    checks.push([iso3, id, term, 'range', '', '', '', value >= 0 && value <= top ? 'agrees' : 'differs_open', ME, today, (id === 'temporary_share' ? 'Between none and all' : 'From 0 to 60 months') + '; estimated, so no second source']);
  }
}

// ---- before past crises, only to test the engine
const CRISES = [['GRC', 2008], ['ESP', 2007], ['DEU', 2008], ['USA', 2007], ['BRA', 2014], ['SAU', 2016]];
const then = [];
const thenChecks = [];
const put = (iso3, id, term, value, unit, year, source, locator, method, checked) => {
  then.push([iso3, id, term, Number(value.toPrecision(4)), unit, year, source, locator, 'measured', method, WORDS[id]]);
  thenChecks.push([iso3, id, term, year, 'range', '', '', '', 'agrees', ME, today, checked + '; no second source for this year']);
};
const rows = readXlsx(get('data/raw/job_end/ew_panel.xlsx', PANEL), 'xl/worksheets/sheet2.xml');
const head = rows.findIndex((r) => r[0] === 'Economy' && r[1] === 'Economy Code');
const names = rows[head];
const yearColumn = names.indexOf('EW Year');
const column = (words, years) => {
  const at = names.findIndex((h) => h.startsWith(words) && h.includes('for a worker with ' + years + ' year'));
  if (at < 0) {
    throw new Error('no column: ' + words + ', ' + years);
  }
  return at;
};
for (const [iso3, year] of CRISES) {
  // The edition of a year has the rules of the year before.
  const row = rows.slice(head + 1).find((r) => r[1] === iso3 && Number(r[yearColumn]) === year + 1);
  if (!row) {
    throw new Error('no rules for ' + iso3 + ' in ' + year);
  }
  for (const [id, words] of [['notice_months', 'Notice period for redundancy dismissal'], ['severance_months', 'Severance pay for redundancy dismissal']]) {
    for (const term of TERMS) {
      const years = term.slice(1);
      const cell = row[column(words, years)];
      const weeks = Number(cell);
      if (cell === '' || cell === undefined || !(weeks >= 0 && weeks <= 260)) {
        throw new Error(iso3 + ' ' + id + ' ' + term + ': ' + cell);
      }
      put(iso3, id, term, weeks / (52 / 12), 'months', year, 'wb_employing_workers', 'Panel 2003-2019, EW' + (year + 1) + ', ' + row[0].trim() + ', ' + words + ', ' + years + (years === '1' ? ' year' : ' years') + ' of tenure: ' + Number(weeks.toFixed(2)) + ' weeks', 'm_weeks_to_months', 'From 0 to 60 months');
    }
  }
}
{
  const cube = JSON.parse(readFileSync(get('data/raw/job_end/temporary_then.json', TEMPORARY), 'utf8'));
  const place = (dimension, code) => cube.dimension[dimension].category.index[code];
  for (const [iso3, geo, year] of [['GRC', 'EL', 2008], ['ESP', 'ES', 2007], ['DEU', 'DE', 2008]]) {
    const times = cube.size[cube.id.indexOf('time')];
    if (cube.id.at(-1) !== 'time' || cube.id.at(-2) !== 'geo') {
      throw new Error('the order of the table has changed');
    }
    const value = cube.value[place('geo', geo) * times + place('time', String(year))];
    put(iso3, 'temporary_share', '', value / 100, 'share', year, 'eurostat_temporary', 'lfsa_etpgan, ' + geo + ', ' + year + ', 15 to 64 years, both sexes, all citizens, percent of employees', '', 'Between none and all');
  }
}

const HEAD = 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note';
const CHECKS = 'check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note';
table('data/facts/' + OWN, HEAD, facts);
table('data/checks/' + OWN, 'iso3,indicator,category,' + CHECKS, checks);
table('data/episodes/' + OWN, HEAD, then);
table('data/episodes/checks/' + OWN, 'iso3,indicator,category,year,' + CHECKS, thenChecks);
table('data/methods/' + OWN, 'method_id,title,explanation,formula,inputs', [
  ['m_highest_of_similar', 'Where the law allowed no layoff for lack of work', 'In a few countries a company was not allowed to let people go because it needs fewer of them, so the survey has no months of notice or severance pay. Letting go must then be dearer than where the law allows it and names a price. We take the highest figure among similar countries. What companies there really pay to part with people we do not know.', 'highest of similar countries', 'notice_months|severance_months'],
]);
console.log(facts.length, 'filled,', then.length, 'of past years');
console.log(then.map((r) => r.slice(0, 6).join(' ')).join('\n'));
console.log(facts.filter((r) => ['BRA', 'CHN', 'BOL', 'VEN', 'WLD', 'THA'].includes(r[0])).map((r) => r.slice(0, 4).join(' ') + ' | ' + r[7]).join('\n'));
await save();
