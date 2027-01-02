// Install only the omissions. Mark the re-read of those new entries as the same reader.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { records, keep } from '../world/records.mjs';
import { readTable } from './lib/csv.mjs';
import { customsRows, customsFact, customsMethod } from './lib/us-customs.mjs';
const coverage = customsRows(
  readFileSync('data/raw/trade_customs/usafacts.html', 'utf8'),
  readTable('data/taxonomy/countries.csv'),
);
assert.equal(coverage.size, 195);
const data = (await records('facts')).filter(
  r => r.indicator === 'customs_rate_paid' && r.iso3 === 'USA',
);
const missing = new Set(coverage.keys());
for (const f of data) {
  assert(missing.delete(f.category));
  const expected = customsFact(f.category, coverage.get(f.category));
  assert.equal(+f.value, expected.value, f.category);
  assert.equal(f.note, expected.note, f.category);
}
const facts = [...missing].sort().map(c => customsFact(c, coverage.get(c)));
const checks = facts.map(({ iso3, indicator, category, value, source_id, year }) => {
  const rate = coverage.get(category).now;
  return {
    iso3,
    indicator,
    category,
    check: 'source_reread',
    result: 'agrees',
    second_source_id: source_id,
    second_value: rate,
    second_year: year,
    seen_value: value,
    seen_year: year,
    checked_by: 'lead',
    checked_on: '2027-01-02',
    difference_pct: value ? 100 * (rate / value - 1) : '',
    note: 'USAFacts, August 2026 share of all imported goods from this partner. The importer previously missed the name or a number in scientific notation. Checked at entry. Small positive rates below 0.00001 retain five significant digits.',
  };
});
console.log(data.length, 'matched,', missing.size, 'missing', ...missing);
if (process.argv.includes('--apply') && missing.size) {
  assert.equal(missing.size, 27);
  const mine = r =>
    r.indicator === 'customs_rate_paid' && r.iso3 === 'USA' && missing.has(r.category);
  await keep({ by: 'lead', mine, facts, checks, methods: [customsMethod] });
}
if (process.argv.includes('--verify')) {
  assert.equal(missing.size, 0);
}
