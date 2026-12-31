import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { parseCsv } from '../../../src/engine/csv';
import { CE, COICOP, notWhole } from './buying.mjs';

const businesses = new Set(
  parseCsv(readFileSync('data/taxonomy/sectors.csv', 'utf8')).map(row => Object.values(row)[0]),
);

test.each([
  ['Europe', COICOP],
  ['the United States', CE],
])('%s: every kind of purchase goes to businesses in full, no more and no less', (_, purchases) => {
  expect(notWhole(purchases)).toEqual([]);
  const strangers = Object.values(purchases)
    .flatMap(parts => Object.keys(parts))
    .filter(business => !businesses.has(business));
  expect(strangers).toEqual([]);
});

test('running a car: half goes to repairs, which shops do, and shops keep their part of the fuel too', () => {
  const { retail, wholesale, mfg_process } = COICOP.CP072 ?? {};
  expect(retail).toBeCloseTo(0.5 + 0.5 * 0.3);
  expect(wholesale).toBeCloseTo(0.5 * 0.1);
  expect(mfg_process).toBeCloseTo(0.5 * 0.6);
});

test('a table that loses or doubles a part is named', () => {
  expect(notWhole({ fuel: { retail: 0.3, wholesale: 0.1, mfg_process: 0.3 } })).toHaveLength(1);
  expect(notWhole({ hair: { personal_household: 0.5, retail: 0.3, wholesale: 0.1, mfg_process: 0.3 } })).toHaveLength(1);
});

test('what the engine reads: the parts of every kind of spending add up to 1', () => {
  const sums = new Map<string, number>();
  for (const { kind = '', share = '' } of parseCsv(readFileSync('data/taxonomy/spending_kinds.csv', 'utf8'))) {
    sums.set(kind, (sums.get(kind) ?? 0) + Number(share));
  }
  expect(sums.size).toBeGreaterThan(10);
  for (const [kind, sum] of sums) {
    expect(sum, kind).toBeCloseTo(1, 2);
  }
});
