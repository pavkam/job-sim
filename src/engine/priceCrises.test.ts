import { readFile } from 'node:fs/promises';
import { beforeAll, expect, it } from 'vitest';
import type { PriceCrisis } from '../contract';
import { createHost } from './host';
import { PRICE_SLUMPS } from './priceCrises';

/** `npm test` writes the data first. */
const load = async (path: string): Promise<unknown> =>
  JSON.parse(await readFile(`public/data/${path}`, 'utf8'));

let crises: readonly PriceCrisis[];
beforeAll(async () => {
  crises = await createHost(load).priceCrises();
});

/** What the engine makes of the prices of each slump, in points against what happened. */
const missOf = (iso3: string): number => {
  const { model, real } = crises.find(crisis => crisis.iso3 === iso3)!;
  return 100 * (model - real);
};

// A test, no fit: no number of the engine is chosen for these. The misses stand here so that a change of them is seen.
it('comes near in the United States and Greece, and sees prices fall too little in Spain and Japan', () => {
  expect(Math.abs(missOf('USA'))).toBeLessThan(1.5);
  expect(Math.abs(missOf('GRC'))).toBeLessThan(3);
  expect(missOf('ESP')).toBeGreaterThan(4);
  expect(missOf('ESP')).toBeLessThan(7);
  // In Japan prices fell because people came to expect it, not because many were out of work.
  expect(missOf('JPN')).toBeGreaterThan(9);
  expect(missOf('JPN')).toBeLessThan(12);
  expect(crises.every(({ fitted }) => !fitted)).toBe(true);
});

it('tells the app the same, with every record that went in', () => {
  expect(crises.map(({ iso3 }) => iso3)).toEqual(PRICE_SLUMPS.map(({ iso3 }) => iso3));
  for (const { iso3, from, to, usual, usualFrom, without, records, effects: used } of crises) {
    const yearsIn = (id: string) => records.filter(({ indicator }) => indicator === id).length;
    expect(yearsIn('unemployment_rate_national'), iso3).toBe(to - from + 1);
    expect(yearsIn('inflation'), iso3).toBe(to - from + 5);
    expect(usualFrom).toEqual({ from: from - 4, to: from });
    expect(without).toBeCloseTo((1 + usual) ** (to - from) - 1);
    expect(
      records.every(({ source, checks }) => source && checks.length > 0),
      iso3,
    ).toBe(true);
    expect(used).toHaveLength(5);
  }
});
