// The second look at how large companies and their places are in the countries of Eurostat, by somebody who did not enter it: people per place, the
// part of staff and sales in companies with 250 people or more, and how often companies of each size close. Reads the tables anew, works every
// number out again from the codes that its record names, and holds it against the year before. How far apart is too far was set before anything was
// compared. Writes checks, no facts. Run: node scripts/data/check_company_sizes.mjs (RESUME=1 reuses data/raw/check_sizes, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const RAW = 'data/raw/check_sizes';
const API = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
/** The records have three or four digits. */
const DIGITS = 0.0051;
/** Too far from the year before: a share by a tenth of the whole, people per place by a quarter. */
const APART = { share: 0.1, places: 0.25 };

mkdirSync(RAW, { recursive: true });
const loaded = new Map();
/** One table and year of Eurostat as a map from its codes, in the order that is asked for, to the number. */
function table(set, year, query, order) {
  const name = `${set}_${year}`;
  if (!loaded.has(name)) {
    const path = `${RAW}/${name}.json`;
    if (process.env.RESUME !== '1' || !existsSync(path)) {
      curl(['-g', '-sS', '-L', '--fail', '-m', '280', '-o', path, `${API}${set}?lang=en&time=${year}${query}`]);
    }
    const { id, size, dimension, value } = JSON.parse(readFileSync(path, 'utf8'));
    const codes = id.map(axis => Object.fromEntries(Object.entries(dimension[axis].category.index).map(([code, place]) => [place, code])));
    const numbers = new Map();
    for (const [cell, number] of Object.entries(value)) {
      let left = Number(cell);
      const own = {};
      for (const axis of [...id.keys()].reverse()) {
        own[id[axis]] = codes[axis][left % size[axis]];
        left = Math.floor(left / size[axis]);
      }
      numbers.set(order.map(axis => own[axis]).join('|'), number);
    }
    loaded.set(name, numbers);
  }
  return loaded.get(name);
}
const sum = (list, read) => list.reduce((all, code) => all + (read(code) ?? NaN), 0);
const PLACES = ['sbs_r_nuts2021', '&geoLevel=country&indic_sbs=LOC_NR&indic_sbs=EMP_LOC_NR', ['indic_sbs', 'nace_r2', 'geo']];
const LARGE = ['sbs_sc_ovw', '&indic_sbs=EMP_NR&indic_sbs=NETTUR_MEUR&size_emp=TOTAL&size_emp=GE250', ['indic_sbs', 'size_emp', 'nace_r2', 'geo']];
const CLOSE = ['bd_salge1_size', '&nace_r2=B-S_X_O_S94&age=TOTAL', ['indic_sbs', 'sizeclas', 'geo']];
const at = ([set, query, order], year) => table(set, year, query, order);

/** Each number as its record says that it was worked out, for any year. */
const WAYS = {
  people_per_place: ({ locator }) => {
    const [, , branches, place] = locator.split(', ');
    const all = (year, what) => sum(branches.split(' '), code => at(PLACES, year).get([what, code, place].join('|')));
    return year => all(year, 'EMP_LOC_NR') / all(year, 'LOC_NR');
  },
  large: ({ locator }) => {
    const [, place, what, branches] = locator.split(', ');
    const all = (year, size) => sum(branches.split(' '), code => at(LARGE, year).get([what, size, code, place].join('|')));
    return year => all(year, 'GE250') / all(year, 'TOTAL');
  },
};
const checks = [];
function look(fact, again, before, apart) {
  const { iso3, indicator, category } = fact;
  const value = Number(fact.value);
  const base = { iso3, indicator, category, second_source_id: '', second_value: '', difference_pct: '', checked_by: WHO, checked_on: READ };
  const isSame = Math.abs(again - value) <= DIGITS * value;
  checks.push({ ...base, check: 'recalculated', result: isSame ? 'agrees' : 'differs_open', note: isSame ? 'Read anew at Eurostat and worked out again, with a script of its own' : `Read anew at Eurostat: ${Number.isFinite(again) ? again.toPrecision(4) : 'the codes and years of the record give nothing'}` });
  if (Number.isFinite(before) && apart(value, before)) {
    checks.push({ ...base, check: 'range', result: 'differs_open', note: `${before.toPrecision(3)} the year before: a few large companies moved, or the survey changed` });
  }
}
const facts = (await records('facts')).filter(fact => fact.quality === 'measured');
for (const fact of facts.filter(one => one.indicator === 'people_per_place' && one.source_id === 'eurostat_sbs_places')) {
  const way = WAYS.people_per_place(fact);
  look(fact, way(fact.year), way(fact.year - 1), (now, then) => Math.abs(now / then - 1) > APART.places);
}
for (const fact of facts.filter(one => ['staff_in_large_companies', 'sales_of_large_companies'].includes(one.indicator) && one.source_id === 'eurostat_sbs_size')) {
  const way = WAYS.large(fact);
  look(fact, way(fact.year), way(fact.year - 1), (now, then) => Math.abs(now - then) > APART.share);
}
/** These records name the country by our code. Those on openings and closings have the one of Eurostat. */
const placeOf = new Map(facts.filter(one => /^(employers|businesses)_opening$/.test(one.indicator) && one.source_id.startsWith('eurostat')).map(one => [one.iso3, one.locator.split(', ')[2]]));
const PARTS = { employers_closing_by_size: ['ENT_SALGE1_DTH_NR', 'ENT_SALGE1_NR'], staff_in_closing_by_size: ['EMP_SALGE1_DTH_NR', 'EMP_SALGE1_NR'] };
for (const fact of facts.filter(one => one.indicator in PARTS && one.source_id === 'eurostat_bd_salge1_size')) {
  const [, , , size, ...years] = fact.locator.split(', ');
  const place = placeOf.get(fact.iso3);
  const [part, all] = PARTS[fact.indicator];
  const rates = years.map(year => at(CLOSE, Number(year)).get([part, size, place].join('|')) / at(CLOSE, Number(year)).get([all, size, place].join('|')));
  look(fact, rates.reduce((one, two) => one + two, 0) / rates.length, NaN, () => false);
}
console.log([...Map.groupBy(checks, one => `${one.indicator} ${one.check} ${one.result}`)].map(([kind, list]) => `${kind} ${list.length}`).join('\n'));
for (const one of checks.filter(({ result }) => result !== 'agrees').slice(0, 60)) {
  console.log(one.iso3, one.indicator, one.category, one.check, one.note);
}
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks });
}
