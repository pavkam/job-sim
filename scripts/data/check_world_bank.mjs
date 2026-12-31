// A second look at four things that rest on tables of the World Bank, and in 40 countries of the OECD: how long slumps last, what wears out in a year besides homes, what companies
// owe to banks where only the loans of banks to everybody are published, and who is short of money where only income per person is known. The tables were read again, by somebody who had not entered the numbers, and the
// numbers worked out from the words of their methods. It is the same publisher, so this checks our reading and our sums.
// Run: node scripts/data/check_world_bank.mjs (RESUME=1 reuses the downloads in data/raw/check_world_bank, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const WHO = 'researcher-2';
const READ = '2026-12-31';
const RAW = 'data/raw/check_world_bank/';
mkdirSync(RAW, { recursive: true });
function fetched(name, url) {
  if (!(process.env.RESUME === '1' && existsSync(RAW + name))) {
    curl(['-g', '-sS', '-L', '--fail', '--retry', '3', '--max-time', '400', '-o', RAW + name, url]);
  }
  return readFileSync(RAW + name, 'utf8');
}
/** place/year -> number of one series */
function series(code) {
  const [{ pages }, rows] = JSON.parse(fetched(code + '.json', 'https://api.worldbank.org/v2/country/all/indicator/' + code + '?format=json&per_page=20000'));
  if (pages !== 1) {
    throw new Error(code + ' has more than one page');
  }
  return new Map(rows.filter(({ value }) => value !== null).map((row) => [row.countryiso3code + '/' + row.date, row.value]));
}
const facts = await records('facts');
const at = new Map(facts.filter((f) => f.category === '').map((f) => [f.iso3 + '/' + f.indicator, f]));
const read = (iso3, indicator) => (at.has(iso3 + '/' + indicator) ? Number(at.get(iso3 + '/' + indicator).value) : undefined);
const middle = (values) => {
  const sorted = values.toSorted((a, b) => a - b);
  return (sorted[Math.floor((sorted.length - 1) / 2)] + sorted[Math.ceil((sorted.length - 1) / 2)]) / 2;
};

// 1. Slumps: years below the best year before, over the number of slumps
const growth = series('NY.GDP.MKTP.KD.ZG');
function slumpMonths({ iso3 }) {
  const years = [...growth].filter(([id]) => id.startsWith(iso3 + '/')).toSorted(([a], [b]) => (a < b ? -1 : 1));
  let [made, best, below, slumps, isIn] = [1, 1, 0, 0, false];
  for (const [, percent] of years) {
    made *= 1 + percent / 100;
    slumps += made < best && !isIn ? 1 : 0;
    isIn = made < best;
    below += isIn ? 1 : 0;
    best = Math.max(best, made);
  }
  return slumps > 0 ? (12 * below) / slumps : undefined;
}

// 2. Everything that wears out, as a part of national income, turned into a part of GDP, less what wears out of homes
const [wear, income, product] = ['NY.ADJ.DKAP.GN.ZS', 'NY.GNP.MKTP.CN', 'NY.GDP.MKTP.CN'].map(series);
const isOwn = (iso3, indicator) => at.has(iso3 + '/' + indicator) && at.get(iso3 + '/' + indicator).quality !== 'estimated';
const homes = (iso3) => read(iso3, 'dwellings_stock') * read(iso3, 'dwellings_wear');
const total = (iso3, year) => ((wear.get(iso3 + '/' + year) / 100) * income.get(iso3 + '/' + year)) / product.get(iso3 + '/' + year);
/** The same at the OECD, whose tables come first: consumption of fixed capital (P51C) over GDP (B1GQ), both in money of the year. */
const accounts = new Map();
{
  const [head, ...lines] = fetched('oecd_table2.csv', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NAMAIN10@DF_TABLE2,/all?startPeriod=2021&dimensionAtObservation=AllDimensions&format=csvfile').trim().split(/\r?\n/).map(parseLine);
  for (const cells of lines) {
    const row = Object.fromEntries(head.map((name, i) => [name.replace(/^\uFEFF/, ''), cells[i]]));
    if (row.SECTOR === 'S1' && row.UNIT_MEASURE === 'XDC' && row.PRICE_BASE === 'V' && ['P51C', 'B1GQ'].includes(row.TRANSACTION) && row.OBS_VALUE !== '') {
      accounts.set([row.REF_AREA, row.TIME_PERIOD, row.TRANSACTION].join('/'), Number(row.OBS_VALUE) * 10 ** Number(row.UNIT_MULT || 0));
    }
  }
}
const atOecd = (iso3, year) => accounts.get(iso3 + '/' + year + '/P51C') / accounts.get(iso3 + '/' + year + '/B1GQ');
const HOMES_USUAL = 0.16;
function wearWithoutHomes({ iso3, year, source_id: source }) {
  const all = (source === 'wb_wear' ? total : atOecd)(iso3, year);
  return isOwn(iso3, 'dwellings_stock') && isOwn(iso3, 'dwellings_wear') ? all - homes(iso3) : all * (1 - HOMES_USUAL);
}

// 3. What banks lend to people and companies, times the part that companies owe in the middle country that publishes it
const credit = series('FD.AST.PRVT.GD.ZS');
const LOANS = 'bank_loans_companies';
const parts = facts.filter((f) => f.indicator === LOANS && f.quality === 'measured').map((f) => ({ iso3: f.iso3, part: (100 * Number(f.value)) / [0, 1, 2, 3, 4, 5].map((back) => credit.get(f.iso3 + '/' + (Number(f.year) - back))).find(Number.isFinite) })).filter(({ part }) => part > 0);
console.log('companies owe', middle(parts.map(({ part }) => part)).toFixed(4), 'of what banks lend in the middle of', parts.length, 'countries');
const OWED = Number(/times (0\.\d+)/.exec(facts.find((f) => f.method_id === 'm_bank_loans_companies_credit').locator)[1]);
const companyLoans = ({ iso3, year }) => (credit.get(iso3 + '/' + year) / 100) * OWED;

// 4. Who is short of money, where only income per person is known: on the straight line through the countries that were asked, on the scale of the normal curve
const perPerson = series('NY.GDP.PCAP.PP.CD');
/** The part of a normal curve left of a point, by a sum of thin slices, and the point for a part. */
const leftOf = (point) => {
  const slice = point / 1000;
  return 0.5 + Array.from({ length: 1000 }, (_, i) => Math.exp(-(((i + 0.5) * slice) ** 2) / 2)).reduce((all, one) => all + one, 0) * (slice / Math.sqrt(2 * Math.PI));
};
const pointOf = (part) => {
  let [low, high] = [-6, 6];
  while (high - low > 1e-7) {
    const half = (low + high) / 2;
    [low, high] = leftOf(half) < part ? [half, high] : [low, half];
  }
  return low;
};
const incomeOf = (iso3) => Math.log([2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018].map((year) => perPerson.get(iso3 + '/' + year)).find(Number.isFinite));
const asked = facts.filter((f) => f.indicator === 'households_short_of_money' && (f.quality === 'measured' || f.source_id === 'oecd_wealth') && Number.isFinite(incomeOf(f.iso3))).map((f) => ({ x: incomeOf(f.iso3), y: pointOf(Number(f.value)) }));
const mean = (values) => values.reduce((all, one) => all + one, 0) / values.length;
const [midX, midY] = [mean(asked.map(({ x }) => x)), mean(asked.map(({ y }) => y))];
const slope = mean(asked.map(({ x, y }) => (x - midX) * (y - midY))) / mean(asked.map(({ x }) => (x - midX) ** 2));
const shortOfMoney = ({ iso3, source_id: source }) => (source === 'wb_gdp_person_ppp' ? leftOf(midY + slope * (incomeOf(iso3) - midX)) : undefined);

const RULES = { m_short_of_money_link: shortOfMoney, m_slump_months: slumpMonths, m_wear_without_homes: wearWithoutHomes, m_bank_loans_companies_credit: companyLoans };
const checks = [];
const tally = {};
for (const f of facts.filter(({ method_id: method }) => method in RULES)) {
  const again = RULES[f.method_id](f);
  const count = (tally[f.method_id] ??= { same: 0, without: [], apart: [] });
  if (!Number.isFinite(again)) {
    count.without.push(f.iso3 + ' ' + f.value);
    continue;
  }
  const value = Number(f.value);
  const agrees = Math.abs(again - value) <= Math.max(0.0006, 0.01 * Math.abs(value));
  if (agrees) {
    count.same += 1;
  } else {
    count.apart.push(f.iso3 + ' ' + value + ' again ' + Number(again.toPrecision(4)));
  }
  checks.push({
    iso3: f.iso3, indicator: f.indicator, category: f.category, check: 'recalculated', second_source_id: f.source_id, second_value: String(Number(again.toPrecision(4))), second_year: '', compared_value: '',
    difference_pct: value === 0 ? '' : ((100 * (again - value)) / value).toFixed(1), result: agrees ? 'agrees' : 'differs_open', checked_by: WHO, checked_on: READ,
    note: agrees ? 'The table of its source read again, and worked out from the words of its method with other code' : 'The table of its source read again gives another number, and we did not find out why',
  });
}
for (const [name, { same, without, apart }] of Object.entries(tally)) {
  console.log(name + ': ' + same + ' the same; ' + apart.length + ' apart: ' + apart.slice(0, 12).join(', ') + '; not in the tables: ' + without.join(', '));
}
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks });
}
