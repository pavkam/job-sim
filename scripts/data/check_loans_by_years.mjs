// The second look at which part of people's loans follows the bank (household_loans_moving_rate by m_loans_follow_by_years), by somebody who
// did not enter it. It counts each month by the money that was lent, where the first sum counts all months the same, and shares no code with it.
// Writes checks, no facts.
// Run: node scripts/data/check_loans_by_years.mjs (RESUME=1 reuses the downloads in data/raw/check_loans, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/check_loans/';
const FACT = 'household_loans_moving_rate';
const METHOD = 'm_loans_follow_by_years';
const YEARS = 20;
/** The range that the method gives with each number: nine in ten of its misses are smaller. */
const RANGE = 0.19;
/** Fixed for good when these two joined the euro. */
const PER_EURO = { BGN: 1.95583, HRK: 7.5345 };
const ISO3 = { AT: 'AUT', BE: 'BEL', BG: 'BGR', CY: 'CYP', CZ: 'CZE', DE: 'DEU', DK: 'DNK', EE: 'EST', ES: 'ESP', FI: 'FIN', FR: 'FRA', GR: 'GRC', HR: 'HRV', HU: 'HUN', IE: 'IRL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', MT: 'MLT', NL: 'NLD', PL: 'POL', PT: 'PRT', RO: 'ROU', SE: 'SWE', SI: 'SVN', SK: 'SVK' };
mkdirSync(RAW, { recursive: true });
function table(name, query) {
  const file = RAW + name + '.csv';
  if (!(process.env.RESUME === '1' && existsSync(file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '240', '-o', file, 'https://data-api.ecb.europa.eu/service/data/' + query + '?startPeriod=2003-01&detail=dataonly&format=csvdata']);
  }
  const [names, ...rows] = readFileSync(file, 'utf8').trim().split(/\r?\n/).map(parseLine);
  return rows.map((row) => Object.fromEntries(names.map((name, i) => [name, row[i]]))).filter((row) => ISO3[row.REF_AREA] && row.OBS_VALUE !== '');
}
/** country|month -> part of the new home loans whose rate moves; and the money lent, all and with such a rate. */
const moves = new Map(table('share', 'RAI/M..SVLHPHH.EUR+U1.MIR.Z').map((row) => [row.REF_AREA + '|' + row.TIME_PERIOD, Number(row.OBS_VALUE) / 100]));
const lent = new Map();
for (const row of table('amounts', 'MIR/M..B.A2C.A+F.B.A.2250..N')) {
  const id = [row.REF_AREA, row.TIME_PERIOD, row.MATURITY_NOT_IRATE].join('|');
  lent.set(id, (lent.get(id) ?? 0) + Number(row.OBS_VALUE) / (PER_EURO[row.CURRENCY_TRANS] ?? 1));
}
const count = (month) => 12 * Number(month.slice(0, 4)) + Number(month.slice(5));
const last = Math.max(...[...moves.keys()].map((id) => count(id.split('|')[1])));
/** Where all the money lent isn't published, it follows from the part that moves and its share. */
const money = (id) => lent.get(id + '|A') ?? (moves.get(id) > 0.02 ? lent.get(id + '|F') / moves.get(id) : undefined);
function owed(area) {
  let [moving, all, months] = [0, 0, 0];
  for (const [id, share] of moves) {
    const [where, month] = id.split('|');
    const left = 1 - (last - count(month)) / (12 * YEARS);
    const sum = money(id);
    if (where === area && left > 0 && sum > 0) {
      moving += share * left * sum;
      all += left * sum;
      months += 1;
    }
  }
  return { value: moving / all, months };
}
const facts = new Map((await records('facts')).filter((f) => f.indicator === FACT).map((f) => [f.iso3, f]));
const both = Object.entries(ISO3).filter(([, iso3]) => facts.has(iso3)).map(([area, iso3]) => ({ iso3, fact: facts.get(iso3), ...owed(area) }));
const known = both.filter(({ fact }) => fact.method_id !== METHOD);
const mean = (list) => list.reduce((sum, x) => sum + x, 0) / list.length;
const [size, side] = [mean(known.map(({ value, fact }) => Math.abs(value - fact.value))), mean(known.map(({ value, fact }) => value - fact.value))];
const pct = (x) => (100 * x).toFixed(0);
console.log(known.length, 'known countries, off by', (100 * size).toFixed(1), 'points, to one side', (100 * side).toFixed(1));
const checks = both.filter(({ fact }) => fact.method_id === METHOD).map(({ iso3, value, months, fact }) => {
  const gap = value - Number(fact.value);
  const inside = Math.abs(gap) <= RANGE;
  const how = 'Worked out again with each month counted by the money lent in it (MIR, new home loans, ' + months + ' months), where our sum counts all months the same. On ' + known.length + ' countries that publish the part this way is off by ' + pct(size) + ' points on average, like ours';
  return { iso3, indicator: FACT, category: '', check: 'second_source', result: inside ? (Math.abs(gap) <= 0.05 ? 'agrees' : 'differs_explained') : 'differs_open', second_source_id: 'ecb_mir', second_value: value.toFixed(3), second_year: fact.year, compared_value: '', difference_pct: (100 * (value / Number(fact.value) - 1)).toFixed(1), checked_by: WHO, checked_on: READ, note: how + (inside ? '' : '. Here the two are ' + pct(Math.abs(gap)) + ' points apart, more than the range of either') };
});
checks.forEach((c) => console.log(c.iso3, facts.get(c.iso3).value, c.second_value, c.result));
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks });
}
