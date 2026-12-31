import { expect, test } from 'vitest';
import { readTable } from './csv.mjs';
import { shareOf } from './shared-sum.mjs';

const kinds = new Map(
  readTable('data/taxonomy/sectors.csv').flatMap(({ id, isic4 }) =>
    isic4!.split(';').map(division => [division, id!] as const),
  ),
);
const kindOf = (division: string) => kinds.get(division);

test('only the divisions of a sum say how it is shared', () => {
  // Germany 2025, thousands of people. Engineers (M71) are in the same kind of business as head offices, but not in this sum.
  const people: Record<string, number> = { M69: 680, M70: 325, M71: 598, M72: 254 };
  const parts = shareOf(['M69', 'M70'], kindOf, division => people[division]);
  expect(parts.legal_account).toBeCloseTo(680 / 1005, 10);
  expect(parts.prof_other).toBeCloseTo(325 / 1005, 10);
});

test('divisions of the same kind of business are added up', () => {
  const parts = shareOf(['G45', 'G46', 'G47'], kindOf, division => (division === 'G46' ? 2 : 1));
  expect(parts).toEqual({ retail: 0.5, wholesale: 0.5 });
});

test('a division without a size stops it', () => {
  expect(() => shareOf(['M69', 'M70'], kindOf, () => undefined)).toThrow('M69');
  expect(() => shareOf(['M69', 'M70'], kindOf, () => 0)).toThrow('nothing to share');
});
