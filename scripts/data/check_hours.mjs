// The second look at the hours in each occupation (hours_by_occupation), by somebody who did not enter them. It reads the tables of the ILO anew,
// works every number out again from the survey that its record names, and holds it against the other surveys of the same country: a number that
// stands on few people jumps from year to year. How far apart is too far was set before anything was compared. Writes checks, no facts.
// Run: node scripts/data/check_hours.mjs (RESUME=1 reuses the downloads in data/raw/check_hours, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { keep, records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { median } from './lib/fill.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const RAW = 'data/raw/check_hours';
const FACT = 'hours_by_occupation';
/** The records have three decimals. */
const ROUNDED = 0.0011;
const APART = 0.1;
const FEWEST = 2;
const FIRST = 2012;
/** Closed places cut the hours in that year. */
const CLOSED = 2020;

mkdirSync(RAW, { recursive: true });
/** country|year|survey|code -> value, without those that the ILO calls unreliable. */
function table(id, prefix) {
  const path = `${RAW}/${id}.csv.gz`;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-sS', '-L', '--fail', '-m', '280', '-o', path, `https://rplumber.ilo.org/data/indicator/?id=${id}&lang=en&type=code&format=.csv.gz&channel=ilostat`]);
  }
  const [head, ...lines] = gunzipSync(readFileSync(path)).toString('utf8').split('\n').filter(Boolean);
  const names = parseLine(head);
  const [area, survey, sex, code, year, value, status] = ['ref_area', 'source', 'sex', 'classif1', 'time', 'obs_value', 'obs_status'].map(name => names.indexOf(name));
  const rows = lines.map(line => parseLine(line)).filter(row => row[sex] === 'SEX_T' && row[code].startsWith(prefix) && row[value] !== '' && row[status] !== 'U');
  return new Map(rows.map(row => [[row[area], row[year], row[survey], row[code].slice(prefix.length)].join('|'), Number(row[value])]));
}
const hours = { OC2: table('HOW_XEES_SEX_OC2_NB_A', 'OC2_ISCO08_'), OCU: table('HOW_XEES_SEX_OCU_NB_A', 'OCU_ISCO08_') };
const people = table('EES_TEES_SEX_OC2_NB_A', 'OC2_ISCO08_');
const surveys = Object.fromEntries(Object.entries(hours).map(([level, rows]) => [level, Map.groupBy(new Set([...rows.keys()].map(key => key.split('|').slice(0, 3).join('|'))), key => key.slice(0, 3))]));

/** The hours of a group, or of several weighted by their people, over those of all employees. */
function ratioOf(level, survey, codes) {
  const all = hours[level].get(`${survey}|TOTAL`);
  const parts = codes.filter(code => hours[level].has(`${survey}|${code}`)).map(code => [hours[level].get(`${survey}|${code}`), codes.length === 1 ? 1 : people.get(`${survey}|${code}`)]);
  if (!all || parts.length === 0 || parts.some(([, count]) => count === undefined)) {
    return undefined;
  }
  return parts.reduce((sum, [week, count]) => sum + week * count, 0) / parts.reduce((sum, [, count]) => sum + count, 0) / all;
}

const checks = [];
const seen = { others: 0, apart: 0 };
for (const { iso3, category, value, locator } of (await records('facts')).filter(({ indicator, method_id: method }) => indicator === FACT && method !== 'm_hours_fill')) {
  const [, level, year, survey, codes] = /^HOW_XEES_SEX_(OC2|OCU)_NB_A, \w{3}, (\d{4}), (.+), ISCO-08 (.+) over the total$/.exec(locator);
  const here = [iso3, year, survey].join('|');
  const again = ratioOf(level, here, codes.split(' and '));
  const isSame = again !== undefined && Math.abs(again - Number(value)) <= ROUNDED;
  const base = { iso3, indicator: FACT, category, second_source_id: '', checked_by: WHO, checked_on: READ };
  checks.push({
    ...base, check: 'recalculated', second_value: '', difference_pct: '', result: isSame ? 'agrees' : 'differs_open',
    note: isSame ? 'Read anew at the ILO and worked out again from the survey that the record names, with a script of its own' : `Read anew at the ILO, the survey that the record names gives ${again?.toFixed(3) ?? 'nothing'}`,
  });
  const others = surveys[level].get(iso3).filter(one => one !== here && Number(one.split('|')[1]) >= FIRST && Number(one.split('|')[1]) !== CLOSED).map(one => ratioOf(level, one, codes.split(' and '))).filter(one => one !== undefined);
  if (others.length < FEWEST) {
    continue;
  }
  seen.others++;
  const middle = median(others);
  if (Math.abs(Number(value) / middle - 1) > APART) {
    seen.apart++;
    checks.push({
      ...base, check: 'range', second_value: '', difference_pct: '', result: 'differs_open',
      note: `The middle of the ${others.length} other surveys of this country since ${FIRST} is ${middle.toFixed(2)}. So it may stand on few people, or something changed in the survey`,
    });
  }
}
console.log([...Map.groupBy(checks, one => `${one.check} ${one.result}`)].map(([kind, list]) => `${kind} ${list.length}`).join(', '), JSON.stringify(seen));
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks });
}
