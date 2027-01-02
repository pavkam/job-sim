import { expect, it } from 'vitest';
import { records } from '../../world/records.mjs';
import { LETTERS, PARTS, homesOutside, noHomesIn, ratioOfParts, tableOf } from './capital-parts.ts';

// Norway 2022, million kroner: property, whose record is 1.9051. All assets are 6,199,267 and homes 5,377,644.
const property: Record<string, number> = { N112N: 805770, N11MN: 12260, N115N: 0, N117N: 3593 };

it('adds the assets that are no homes to what is left without homes', () => {
  const capital = (asset: string) => property[asset];
  expect(ratioOfParts(['L'], capital, () => 431275)).toBeCloseTo((6199267 - 5377644) / 431275, 12);
  expect(Number(ratioOfParts(['L'], capital, () => 431275)!.toFixed(4))).toBe(1.9051);
});

it('never reads a missing cell as nothing', () => {
  for (const missing of PARTS) {
    expect(
      ratioOfParts(
        ['L'],
        (asset: string) => (asset === missing ? undefined : 1),
        () => 1,
      ),
    ).toBeUndefined();
  }
  expect(
    ratioOfParts(
      ['L'],
      () => 1,
      () => undefined,
    ),
  ).toBeUndefined();
});

it('tells where homes stand from the other rows, and says so where nothing can be told', () => {
  // Australia 2023: all building in property is building other than homes. Korea doesn't publish that row.
  expect(noHomesIn(322950, 322950)).toBe(true);
  expect(noHomesIn(5000, 4000)).toBe(false);
  expect(noHomesIn(undefined, undefined)).toBeUndefined();
  expect(homesOutside(100, 40, (letter: string) => ({ A: 50, L: 10 })[letter])).toBe(1);
  expect(homesOutside(100, 40, (letter: string) => ({ A: 50, L: 50 })[letter])).toBe(0);
});

it('asks for every dimension that has more than one place', () => {
  const read = tableOf({
    id: ['freq', 'geo', 'time'],
    size: [1, 2, 2],
    dimension: {
      freq: { category: { index: { A: 0 } } },
      geo: { category: { index: { CY: 0, MT: 1 } } },
      time: { category: { index: { 2022: 0, 2023: 1 } } },
    },
    value: { 0: 1, 1: 2, 2: 3, 3: 4 },
  });
  expect(read({ geo: 'MT', time: '2022' })).toBe(3);
  expect(read({ geo: 'NO', time: '2022' })).toBeUndefined();
  expect(() => read({ geo: 'MT' })).toThrow('Say which time');
});

it('leaves Korean property open, and has a second look at the other 87', async () => {
  const mine = (await records('checks')).filter(
    (r: Record<string, string>) =>
      r.checked_by === 'job-shock-dev' &&
      /^(capital_per_value_added|business_capital_to_gdp)$/.test(r.indicator!),
  );
  expect(mine).toHaveLength(87);
  expect(mine.some((r: Record<string, string>) => r.iso3 === 'KOR')).toBe(false);
  expect(
    mine.every(
      (r: Record<string, string>) =>
        r.own === 'no' && (!r.category || LETTERS[r.category] !== undefined),
    ),
  ).toBe(true);
});
