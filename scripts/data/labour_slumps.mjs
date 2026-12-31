/**
 * How long a slump lasts in each country: years until it makes as much again as before, from its own past, today and before past crises.
 * World Bank, growth of GDP at constant prices, 1961 to the last full year. Where a country has none, the median of similar countries.
 * Writes data/{facts,checks,sources,methods}/labour_slumps.csv and data/episodes/{,checks/}labour_slumps.csv.
 * Run: node scripts/data/labour_slumps.mjs  (RESUME=1 reuses the download)
 */
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { donors, median } from './lib/fill.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const ME = 'researcher-1';
const today = new Date().toISOString().slice(0, 10);
const LAST = Number(today.slice(0, 4)) - 1;
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const URL = 'https://api.worldbank.org/v2/country/all/indicator/NY.GDP.MKTP.KD.ZG?format=json&per_page=20000&date=1960:' + LAST;
const PATH = 'data/raw/slumps/growth.json';
const ID = 'slump_months';
const OWN = 'labour_slumps.csv';
const SOURCE = 'wb_growth_history';
const WHAT = 'Months until a country makes as much again as before a slump, on average over its own past';
/** Fewer years than this say too little about the past. */
const LEAST_YEARS = 20;
mkdirSync('data/raw/slumps', { recursive: true });
if (!process.env.RESUME || !existsSync(PATH)) {
  curl(['-sSL', '--fail', '--retry', '3', '--max-time', '300', '-A', UA, '-o', PATH, URL]);
}
const [page, rows] = JSON.parse(readFileSync(PATH, 'utf8'));
if (page.pages !== 1) {
  throw new Error('more than one page');
}
const growth = new Map();
for (const { countryiso3code: iso3, date, value } of rows) {
  if (iso3 && value !== null) {
    growth.set(iso3, (growth.get(iso3) ?? new Map()).set(Number(date), value / 100));
  }
}
/** Slumps up to a year: how many there were, and in how many years the country made less than at its best before. */
const slumpsOf = (iso3, until) => {
  const own = growth.get(iso3);
  const years = [...(own?.keys() ?? [])].filter((year) => year <= until).sort((a, b) => a - b);
  let level = 1;
  let best = 1;
  let count = 0;
  let below = 0;
  let inside = false;
  years.forEach((year) => {
    level *= 1 + own.get(year);
    if (level < best) {
      count += inside ? 0 : 1;
      below += 1;
      inside = true;
    } else {
      best = level;
      inside = false;
    }
  });
  return { years, count, below, open: inside };
};
const monthsOf = ({ count, below }) => Number(((12 * below) / count).toPrecision(3));
const words = ({ years, count, below, open }) => 'NY.GDP.MKTP.KD.ZG, ' + years[0] + ' to ' + years.at(-1) + ': ' + count + (count === 1 ? ' slump, ' : ' slumps, ') + below + ' years in all below the best year before' + (open ? ', the last one not over' : '');

const countries = readTable('data/taxonomy/countries.csv');
const meta = new Map(countries.map((c) => [c.iso3, { region: c.region, income: c.income_level }]));
const facts = [];
const checks = [];
const own = new Map();
const check = (note) => ['range', '', '', '', 'agrees', ME, today, note];
for (const { iso3 } of countries.filter((c) => c.iso3 !== 'WLD')) {
  const found = slumpsOf(iso3, LAST);
  if (found.years.length < LEAST_YEARS || found.count === 0) {
    continue;
  }
  own.set(iso3, monthsOf(found));
  facts.push([iso3, ID, '', own.get(iso3), 'months', LAST, SOURCE, words(found), 'estimated', 'm_slump_months', WHAT]);
  checks.push([iso3, ID, '', ...check('12 months or more. Our own count, no second source')]);
}
for (const { iso3 } of [...countries.filter((c) => c.iso3 !== 'WLD' && !own.has(c.iso3)), { iso3: 'WLD' }]) {
  const { d, label } = iso3 === 'WLD' ? { d: [...own.values()].map((v) => ({ v })), label: 'all with a figure' } : donors(iso3, own, meta);
  facts.push([iso3, ID, '', Number(median(d.map(({ v }) => v)).toPrecision(3)), 'months', LAST, SOURCE, 'Median of ' + d.length + ' countries: ' + label, 'estimated', 'm_fill_median', WHAT]);
  checks.push([iso3, ID, '', ...check('12 months or more; estimated, so no second source')]);
}
// Before past crises, only to test the engine: what a company there could know from the past by then.
const then = [];
const thenChecks = [];
for (const [iso3, year] of [['GRC', 2008], ['ESP', 2007], ['DEU', 2008], ['USA', 2007], ['BRA', 2014], ['SAU', 2016], ['THA', 1996]]) {
  const found = slumpsOf(iso3, year);
  if (found.count === 0) {
    console.log('no slump before', iso3, year, words(found));
    continue;
  }
  then.push([iso3, ID, '', monthsOf(found), 'months', year, SOURCE, words(found), 'estimated', 'm_slump_months', WHAT]);
  thenChecks.push([iso3, ID, '', year, ...check('12 months or more; our own count, no second source')]);
}
const HEAD = 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note';
const CHECKS = 'check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note';
const table = (path, head, body) => writeFileSync(path, head + '\n' + body.map((r) => r.map(quote).join(',')).join('\n') + '\n');
table('data/facts/' + OWN, HEAD, facts);
table('data/checks/' + OWN, 'iso3,indicator,category,' + CHECKS, checks);
table('data/episodes/' + OWN, HEAD, then);
table('data/episodes/checks/' + OWN, 'iso3,indicator,category,year,' + CHECKS, thenChecks);
table('data/sources/' + OWN, 'source_id,title,publisher,url,accessed,licence', [[SOURCE, 'World Development Indicators: GDP growth since 1961', 'World Bank', 'https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG', today, 'CC BY 4.0']]);
table('data/methods/' + OWN, 'method_id,title,explanation,formula,inputs', [
  ['m_slump_months', 'How long a slump lasts in this country', 'We follow what the country made each year since 1961. A slump begins when it makes less than in its best year before, and ends when it makes as much again. We divide the years in slumps by the number of slumps. A slump that isn’t over counts with its years so far.\n\nWhat it is for\nA company with too little to do has to guess how long that will last. We take it that it knows the past of its own country, and nothing about the future.\n\nWhat it can’t say\nYears are coarse: a slump of three months counts as a year or not at all. Wars and the end of a state count like any other slump.', 'months = 12 x years below the best year before / number of slumps', ''],
]);
console.log(own.size, 'of their own,', facts.length - own.size, 'filled');
const show = (list) => list.map((r) => r[0] + ' ' + r[3]).join(', ');
console.log(show(facts.filter((r) => ['DEU', 'ESP', 'GRC', 'USA', 'BRA', 'IND', 'CHN', 'JPN', 'FRA', 'GBR', 'ITA', 'NGA', 'SAU', 'THA', 'TUR', 'ECU', 'WLD', 'UKR', 'EGY'].includes(r[0]))));
console.log(then.map((r) => r[0] + ' ' + r[5] + ' ' + r[3] + ' | ' + r[7]).join('\n'));
const sorted = facts.map((r) => r[3]).sort((a, b) => a - b);
console.log('lowest', sorted[0], 'middle', median(sorted), 'highest', sorted.slice(-5).join(' '));
await save();
