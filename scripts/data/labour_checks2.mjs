// Researcher's own checks for data/facts/labour_more.csv: totals and ranges, and the plain statement that no second source was read.
// Run after labour_facts2.mjs. Writes data/checks/labour_researcher_more.csv.
import { quote } from './lib/csv.mjs';
import { readTable, save, writeFileSync } from './lib/tables.mjs';

const facts = readTable('data/facts/labour_more.csv');
const byKey = new Map();
for (const r of facts) {
  const k = r.iso3 + '|' + r.indicator;
  if (!byKey.has(k)) { byKey.set(k, []); }
  byKey.get(k).push(r);
}
const HEAD = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'];
const out = [];
const add = (iso3, indicator, check, result, second_value, difference_pct, note) => out.push({ iso3, indicator, category: '', check, second_source_id: '', second_value, difference_pct, result, checked_by: 'researcher-1', checked_on: '2026-12-28', note });
for (const [k, rows] of byKey) {
  const [iso, ind] = k.split('|');
  const vals = rows.map((r) => +r.value);
  const inRange = vals.every((v) => v >= 0 && v <= 1);
  add(iso, ind, 'range', inRange ? 'agrees' : 'differs_open', '', '', 'Every share lies between 0 and 1.');
  if (ind === 'employment_by_sector') {
    const sum = vals.reduce((a, b) => a + b, 0);
    add(iso, ind, 'total', Math.abs(sum - 1) < 0.0005 ? 'agrees' : 'differs_open', 1, ((sum - 1) * 100).toFixed(4), 'The 28 kinds of business add up to all workers.');
  }
  const est = rows.every((r) => r.quality === 'estimated');
  add(iso, ind, 'second_source', 'no_second_source', '', '', est ? 'Estimated by a stated method from other records, no second published source for this country.' : 'Read from one ILOSTAT series, no second source read for this country yet.');
}
writeFileSync('data/checks/labour_researcher_more.csv', HEAD.join(',') + '\n' + out.map((r) => HEAD.map((h) => quote(r[h])).join(',')).join('\n') + '\n');
console.warn('checks', out.length);
await save();
