/**
 * How long a job with an end date lasts, today and before past crises.
 * Eurostat, temporary employees by duration of the contract (lfsa_etgadc). Elsewhere the median of similar countries.
 * Writes data/{facts,checks,sources,methods}/labour_contract_length.csv and data/episodes/{,checks/}labour_contract_length.csv.
 * Run: node scripts/data/labour_contract_length.mjs  (RESUME=1 reuses the download)
 */
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { donors, median } from './lib/fill.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const ME = 'researcher-1';
const today = new Date().toISOString().slice(0, 10);
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const URL = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfsa_etgadc?format=JSON&sex=T&age=Y15-64&time=2007&time=2008&time=2024&time=2025';
const PATH = 'data/raw/contract_length/lfsa_etgadc.json';
const ID = 'temporary_months';
const OWN = 'labour_contract_length.csv';
const WHAT = 'Months that a job with an end date lasts, from its first day to its last';
mkdirSync('data/raw/contract_length', { recursive: true });
if (!process.env.RESUME || !existsSync(PATH)) {
  curl(['-sSL', '--fail', '--retry', '3', '--max-time', '300', '-A', UA, '-o', PATH, URL]);
}
const cube = JSON.parse(readFileSync(PATH, 'utf8'));
if (cube.id.join() !== 'freq,unit,sex,age,duration,geo,time' || cube.size.slice(0, 4).some((n) => n !== 1)) {
  throw new Error('the order of the table has changed');
}
const at = (duration, geo, year) => {
  const place = (d, code) => cube.dimension[d].category.index[code];
  return cube.value[(place('duration', duration) * cube.size[5] + place('geo', geo)) * cube.size[6] + place('time', String(year))];
};
/** Middle of each group in months. Less than a month counts as one month, three years and more as four years. */
const NEW = { M_LT1: 1, 'M1-2': 2, 'M3-5': 4.5, 'M6-11': 9, 'M12-17': 15, 'M18-23': 21, 'M24-35': 30, M_GE36: 48 };
const OLD = { M_LT1: 1, 'M1-3': 2.5, 'M4-6': 5.5, 'M7-12': 10, 'M13-18': 16, 'M19-24': 22, 'M25-36': 31, M_GT36: 48 };
/** The contracts that end in a month are the sum of 1/length, so the typical length is the harmonic mean. */
const lengthOf = (geo, year) => {
  const groups = Object.entries(year < 2021 ? OLD : NEW).map(([code, months]) => [months, at(code, geo, year) ?? 0]);
  const known = groups.reduce((sum, [, people]) => sum + people, 0);
  const total = at('TOTAL', geo, year);
  if (!(total > 0) || known < 0.4 * total) {
    return null;
  }
  const ending = groups.reduce((sum, [months, people]) => sum + people / months, 0) / known;
  return { months: Number((1 / ending).toPrecision(3)), answered: known / total };
};
const GEO = { BEL: 'BE', BGR: 'BG', CZE: 'CZ', DNK: 'DK', DEU: 'DE', EST: 'EE', IRL: 'IE', GRC: 'EL', ESP: 'ES', FRA: 'FR', HRV: 'HR', ITA: 'IT', CYP: 'CY', LVA: 'LV', LTU: 'LT', LUX: 'LU', HUN: 'HU', MLT: 'MT', NLD: 'NL', AUT: 'AT', POL: 'PL', PRT: 'PT', ROU: 'RO', SVN: 'SI', SVK: 'SK', FIN: 'FI', SWE: 'SE', ISL: 'IS', NOR: 'NO', CHE: 'CH', BIH: 'BA', SRB: 'RS', TUR: 'TR' };
const SOURCE = 'eurostat_contract_length';
const words = (geo, year, answered) => 'lfsa_etgadc, ' + geo + ', ' + year + ', 15 to 64 years, both sexes; ' + Math.round(answered * 100) + '% of them said how long';
const facts = [];
const checks = [];
const own = new Map();
for (const [iso3, geo] of Object.entries(GEO)) {
  const year = [2025, 2024].find((y) => lengthOf(geo, y));
  if (!year) {
    console.log('no number for', iso3);
    continue;
  }
  const { months, answered } = lengthOf(geo, year);
  own.set(iso3, months);
  facts.push([iso3, ID, '', months, 'months', year, SOURCE, words(geo, year, answered), 'measured', 'm_contract_length', WHAT]);
  const before = year === 2025 ? lengthOf(geo, 2024) : null;
  const off = before ? Math.round((months / before.months - 1) * 1000) / 10 : 0;
  checks.push([iso3, ID, '', 'range', '', '', '', 'agrees', ME, today, 'From 1 to 48 months' + (before ? '; ' + Math.abs(off) + '% ' + (off < 0 ? 'shorter' : 'longer') + ' than the year before' : '') + '; no second source']);
}
const countries = readTable('data/taxonomy/countries.csv');
const meta = new Map(countries.map((c) => [c.iso3, { region: c.region, income: c.income_level }]));
for (const { iso3 } of [...countries.filter((c) => c.iso3 !== 'WLD' && !own.has(c.iso3)), { iso3: 'WLD' }]) {
  const { d, label } = iso3 === 'WLD' ? { d: [...own.values()].map((v) => ({ v })), label: 'all with a figure' } : donors(iso3, own, meta);
  facts.push([iso3, ID, '', Number(median(d.map(({ v }) => v)).toPrecision(3)), 'months', 2025, SOURCE, 'Median of ' + d.length + ' countries: ' + label, 'estimated', 'm_fill_median', WHAT]);
  checks.push([iso3, ID, '', 'range', '', '', '', 'agrees', ME, today, 'From 1 to 48 months; estimated, so no second source']);
}
const then = [];
const thenChecks = [];
for (const [iso3, year] of [['GRC', 2008], ['ESP', 2007], ['DEU', 2008]]) {
  const { months, answered } = lengthOf(GEO[iso3], year);
  then.push([iso3, ID, '', months, 'months', year, SOURCE, words(GEO[iso3], year, answered), 'measured', 'm_contract_length', WHAT]);
  thenChecks.push([iso3, ID, '', year, 'range', '', '', '', 'agrees', ME, today, 'From 1 to 48 months; no second source for this year']);
}
const HEAD = 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note';
const CHECKS = 'check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note';
const table = (path, head, body) => writeFileSync(path, head + '\n' + body.map((r) => r.map(quote).join(',')).join('\n') + '\n');
table('data/facts/' + OWN, HEAD, facts);
table('data/checks/' + OWN, 'iso3,indicator,category,' + CHECKS, checks);
table('data/episodes/' + OWN, HEAD, then);
table('data/episodes/checks/' + OWN, 'iso3,indicator,category,year,' + CHECKS, thenChecks);
table('data/sources/' + OWN, 'source_id,title,publisher,url,accessed,licence', [[SOURCE, 'Temporary employees by duration of the employment contract', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/lfsa_etgadc/default/table', today, 'Eurostat copyright notice and free re-use of data']]);
table('data/methods/' + OWN, 'method_id,title,explanation,formula,inputs', [
  ['m_contract_length', 'How long a job with an end date lasts', 'Eurostat counts these jobs in groups, such as 6 to 11 months. We take the middle of each group. Less than a month counts as one month, and three years or more as four years.\n\nWhy not a plain average\nWe want to know how many of these jobs end in a month when nobody renews them. Of jobs that last two months, half end each month. Of jobs that last two years, one in 24 does. So we add up what ends in each group and turn it round. Short jobs count for more that way.\n\nWhat it can’t say\nMany people don’t know how long their job will last, in Spain about half, in Sweden and Norway a third. They are left out. Jobs that are renewed again and again count as short.', 'months = 1 / sum(share of a group / its length)', ''],
]);
console.log(own.size, 'measured,', facts.length - own.size, 'filled');
console.log([...own].map(([c, v]) => c + ' ' + v).join(', '));
console.log(then.map((r) => r.slice(0, 6).join(' ')).join('\n'));
await save();
