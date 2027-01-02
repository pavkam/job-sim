// Compare the two bases only on a licensed, normalized August extract. No model writes.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { parseLine, toCsv } from './lib/csv.mjs';
import { ratesByPartner } from './lib/trade-updates.mjs';
import { monthlyRates, dollars } from './lib/dutiable.ts';

const raw = 'data/raw/trade_customs/';
const page = readFileSync(raw + 'usafacts.html', 'utf8');
assert(page.includes('(August 2026 and 2025)'));
const published = new Map([...ratesByPartner(page)].map(([name, { month }]) => [name, month]));
assert.equal(published.size, 199);
const blanks = [...published]
  .filter(([, rate]) => rate === undefined)
  .map(([name]) => name)
  .sort();
assert.equal(blanks.length, 4);
const fields = [
  'partner',
  'period',
  'edition',
  'basis',
  'unit',
  'calculatedDuties',
  'consumptionValue',
  'dutiableValue',
];
const file = raw + 'consumption-2026-08.csv';
const rows = [];
if (existsSync(file)) {
  const lines = readFileSync(file, 'utf8').trimEnd().split(/\r?\n/);
  assert.deepEqual(parseLine(lines.shift()), fields);
  for (const line of lines) {
    const cells = parseLine(line);
    assert.equal(cells.length, fields.length, line);
    rows.push(
      Object.fromEntries(
        fields.map((key, i) => [key, i < 5 ? cells[i].trim() : dollars(cells[i])]),
      ),
    );
  }
  assert(rows.length > 0, 'An empty monthly file is not a source');
}
const compared = monthlyRates(rows, published);
const counts = field =>
  Object.fromEntries(
    ['available', 'missing base', 'zero base', 'missing duties'].map(kind => [
      kind,
      compared.filter(r => r[field].state === kind).length,
    ]),
  );
console.error('August 2026. Blank USAFacts rates', blanks);
console.error(
  'Country totals read',
  rows.length,
  'all goods',
  counts('all'),
  'dutiable goods',
  counts('dutiable'),
);
if (process.argv.includes('--require-totals')) {
  assert(
    rows.length > 0 && compared.some(r => r.dutiable.state === 'available'),
    'No matched dutiable bases and duties',
  );
}
if (process.argv.includes('--csv')) {
  const output = compared.map(({ partner, reported, all, dutiable, differencePoints }) => ({
    partner,
    reported,
    all: all.value,
    allStatus: all.state,
    dutiable: dutiable.value,
    dutiableStatus: dutiable.state,
    differencePoints,
  }));
  process.stdout.write(toCsv(Object.keys(output[0]), output));
}
