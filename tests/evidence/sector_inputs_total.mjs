// What a kind of business buys from all others, as a share of its own sales, must stay below 1 (the rest is pay and profit).
// Usage: node tests/evidence/sector_inputs_total.mjs   Writes data/checks/economy_review_sector_inputs.csv
import { readCsv, save, writeCsv } from './lib.mjs';
const today = new Date().toISOString().slice(0, 10);
const facts = ['economy_sector_inputs.csv', 'economy_wiod.csv', 'economy_sut.csv']
  .flatMap(file => readCsv('data/facts/' + file).map(f => ({ ...f, file })))
  .filter(f => f.indicator === 'sector_inputs');
const sums = {};
for (const f of facts) {
  // The category is buyer|seller: the contract says "bought from the second sector for each dollar the first one sells".
  const buyer = f.category.split('|')[0];
  const k = f.iso3 + '|' + buyer + '|' + f.file;
  sums[k] = (sums[k] ?? 0) + +f.value;
}
const rows = [];
for (const iso of [...new Set(facts.map(f => f.iso3))]) {
  const mine = Object.entries(sums)
    .filter(([k]) => k.startsWith(iso + '|'))
    .map(([k, v]) => [
      k.split('|')[1] + ' (' + k.split('|')[2].replace('economy_', '').replace('.csv', '') + ')',
      v,
    ]);
  const over = mine.filter(([, v]) => v > 1).sort((a, b) => b[1] - a[1]);
  const worst = Math.max(...mine.map(([, v]) => v));
  rows.push({
    iso3: iso,
    indicator: 'sector_inputs',
    category: '',
    check: 'total',
    second_source_id: '',
    second_value: 1,
    difference_pct: (worst - 1).toFixed(3),
    result: over.length === 0 ? 'agrees' : 'differs_open',
    checked_by: 'reviewer-1',
    checked_on: today,
    note:
      over.length === 0
        ? 'For every kind of business, what it buys from all others adds up to less than its sales.'
        : 'What a kind of business buys from all others should add up to less than its own sales, but does for these: ' +
          over.map(([b, v]) => b + ' ' + v.toFixed(2)).join(', ') +
          '.',
  });
}
writeCsv(
  'data/checks/economy_review_sector_inputs.csv',
  [
    'iso3',
    'indicator',
    'category',
    'check',
    'second_source_id',
    'second_value',
    'difference_pct',
    'result',
    'checked_by',
    'checked_on',
    'note',
  ],
  rows,
);
console.warn(rows.map(r => r.iso3 + ' ' + r.result + ' ' + r.difference_pct).join('\n'));
await save();
