import { expect, test } from 'vitest';
import { pullLine } from '../curves/shape';
import { STORIES } from '../curves/stories';
import type { Setup } from './code';
import { readKept, withKept, writeKept, type Kept } from './kept';

const first = STORIES[0]!.draft;

function own(target: number, benefits = 1): Setup {
  const { office } = first.groups;
  const lost = pullLine(office.lost, first, 2033, target, 0);
  return {
    draft: { ...first, groups: { ...first.groups, office: { ...office, lost } } },
    outputKept: 0.8,
    benefits,
  };
}
const kept = (setup: Setup, iso3 = 'PRT'): Kept => ({ setup, iso3, date: '2026-12-29' });

test('the last six stay, the newest first', () => {
  let all: readonly Kept[] = [];
  for (let k = 1; k <= 8; k += 1) {
    all = withKept(all, kept(own(k / 100)));
  }
  expect(all).toHaveLength(6);
  expect(all[0]!.setup).toEqual(own(0.08));
});

test('the same curves are there only once, with the last dials and country', () => {
  const all = withKept(withKept([], kept(own(0.05))), kept(own(0.05, 2), 'DEU'));
  expect(all).toEqual([kept(own(0.05, 2), 'DEU')]);
});

test('what was stored comes back, and what is damaged is left out', () => {
  const stored = writeKept([kept(own(0.05))]);
  const [back] = readKept(stored);
  expect(back).toMatchObject({ iso3: 'PRT', date: '2026-12-29' });
  expect(writeKept([back!])).toBe(stored);
  expect(readKept('[["nonsense","PRT","2026-12-29"], 7]')).toEqual([]);
  expect(readKept('{')).toEqual([]);
  expect(readKept(null)).toEqual([]);
});
