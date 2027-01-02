// What other choices would give: the same years for both Japanese numbers, and a full-time week without surveys where most gave no hours.
// node scripts/data/compare_job_choices.mjs. It reads data/raw/g13 and changes nothing. See docs/research/job_choices.md.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { surveysOf } from './lib/hours-bands.mjs';
import { CARE_BEFORE, lentWeek, sameYears } from './lib/job-choices.mjs';
import { JAPAN } from './lib/places/open_places.ts';
import { japanReports } from './lib/places/japan_reports.mjs';
import { readTable } from './lib/tables.mjs';

const RAW = 'data/raw/g13/';
const care = [...CARE_BEFORE, ...JAPAN['health and care']];
const reports = japanReports(RAW + 'japan/');
assert.deepEqual(reports.care.map(({ open, started }) => [open, started]), care.map(({ open, started }) => [open, started]), 'The reports say something else');
console.log('Japan, months', 'all work', 'health and care');
for (const [from, to] of [[2021, 2025], [2017, 2025], [2017, 2020]]) {
  const { all, kind, gap } = sameYears(JAPAN.all, care, from, to);
  console.log(from + ' to ' + to, all.toFixed(3), kind.toFixed(3), gap.toFixed(3));
}

const [head, ...lines] = gunzipSync(readFileSync(RAW + 'hours_by_occupation/EES_TEES_SEX_HOW_NB_A.csv.gz')).toString('utf8').trim().split(/\r?\n/);
const names = parseLine(head);
const rows = lines.map(line => Object.fromEntries(parseLine(line).map((cell, i) => [names[i], cell]))).filter(r => r.sex === 'SEX_T' && r.obs_value !== '');
const surveys = surveysOf(rows);
const facts = (await records('facts')).filter(f => f.indicator === 'full_time_hours');
const income = new Map(readTable('data/taxonomy/countries.csv').map(r => [r.iso3, r.income_level]));
const banded = facts.filter(f => f.method_id === 'm_full_time_hours_by_bands');
const lent = facts.filter(f => f.method_id === 'm_full_time_hours_fill');
// The correction comes from countries that Eurostat asks. It stays as it is only while none of their surveys is left out.
const asked = facts.filter(f => f.method_id === 'm_full_time_hours').map(f => f.iso3);
const CORRECTION = 0.93672;
const weekOf = one => Math.max(1, one.ratio * CORRECTION);
for (const f of banded) {
  assert(Math.abs(weekOf(surveys.get(f.iso3)[0]) - Number(f.value)) < 0.00051, f.iso3 + ' comes out otherwise');
}
const weeks = pick => banded.flatMap(({ iso3 }) => {
  const one = pick(surveys.get(iso3));
  return one ? [{ iso3, income: income.get(iso3), week: weekOf(one) }] : [];
});
const now = weeks(([first]) => first);
for (const most of [0.5, 0.4]) {
  const known = one => one.unknown <= most;
  const out = banded.filter(({ iso3 }) => !known(surveys.get(iso3)[0])).map(f => f.iso3);
  const corrected = asked.filter(iso3 => surveys.get(iso3)?.[0] && !known(surveys.get(iso3)[0]));
  const without = weeks(([first]) => (known(first) ? first : undefined));
  const before = weeks(own => own.find(known));
  console.log('More than ' + 100 * most + '% unknown:', out.join(', '), '| among those behind the correction:', corrected.length);
  for (const level of [...new Set(lent.map(f => income.get(f.iso3)))]) {
    const show = list => { const { countries, week, all } = lentWeek(list, level); return countries + (all ? ' (all)' : '') + ': ' + week.toFixed(5); };
    console.log(' ', level, '| lent to', lent.filter(f => income.get(f.iso3) === level).map(f => f.iso3).join(' '), '| now', show(now), '| left out', show(without), '| older survey', show(before));
  }
}
