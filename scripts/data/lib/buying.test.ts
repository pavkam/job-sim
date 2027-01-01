import { lists } from '../../../model/kit/taxonomy';
import { expect, test } from 'vitest';
import { CE, COICOP, notWhole } from './buying.mjs';

const businesses = new Set<string>(lists.sectors.map(row=>row.id));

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
  for (const {kind,share} of lists.spending_kinds) {
    sums.set(kind, (sums.get(kind) ?? 0) + share);
  }
  expect(sums.size).toBeGreaterThan(10);
  for (const [kind, sum] of sums) {
    expect(sum, kind).toBeCloseTo(1, 2);
  }
});
