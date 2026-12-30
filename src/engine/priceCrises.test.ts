import { readFile } from 'node:fs/promises';
import { beforeAll, expect, it } from 'vitest';
import type { Country, PriceCrisis } from '../contract';
import { History } from './compare';
import { openLibrary } from './data/library';
import type { LibraryFile, PackedEffect, PackedEpisode } from './files';
import { createHost } from './host';
import { readEffects, type Effects } from './model/effects';
import { meanInflation, PRICE_SLUMPS, pricesAfter, type PriceSlump } from './priceCrises';

/** `npm test` writes the data first. */
const load = async (path: string): Promise<unknown> =>
  JSON.parse(await readFile(`public/data/${path}`, 'utf8'));

let effects: readonly PackedEffect[];
let episodes: readonly PackedEpisode[];
let sources: LibraryFile;
const countries = new Map<string, Country>();
let crises: readonly PriceCrisis[];
beforeAll(async () => {
  const library = openLibrary(load);
  [effects, episodes, sources] = await Promise.all([
    library.effects(),
    library.episodes(),
    library.sources(),
  ]);
  for (const { iso3 } of PRICE_SLUMPS) {
    countries.set(iso3, await library.country(iso3));
  }
  crises = await createHost(load).priceCrises();
});

const historyOf = (iso3: string) => new History(iso3, episodes, sources);

/** With the bend of the curve somewhere else, and all else as the app has it. */
function withBend({ iso3 }: PriceSlump, bend: number | undefined): Effects {
  const real = readEffects(effects, countries.get(iso3)!);
  return { ...real, of: id => (id === 'phillips_kink' && bend !== undefined ? bend : real.of(id)) };
}

/** Mean inflation of the five years up to the start: the other reading of how prices would have gone on. */
const yearsBefore = ({ iso3, from }: PriceSlump) => meanInflation(historyOf(iso3), from - 4, from);
const target = () => 0.02;

const DEEP = PRICE_SLUMPS.filter(({ fitted }) => fitted);
/** How far the block misses the prices at the end, in points, summed over the crises where unemployment rose far. */
const missed = (bend: number | undefined, usual: (slump: PriceSlump) => number) =>
  DEEP.reduce((sum, slump) => {
    const { model, real } = pricesAfter(
      slump,
      historyOf(slump.iso3),
      withBend(slump, bend),
      usual(slump),
    );
    return sum + Math.abs(model - real) * 100;
  }, 0);

it('misses the prices of real crises least with the bend at five points, from the bank’s target', () => {
  expect(missed(undefined, target)).toBeCloseTo(missed(0.05, target));
  expect(missed(0.05, target)).toBeLessThan(missed(0.0195, target));
  expect(missed(0.0195, target)).toBeLessThan(missed(Infinity, target));
  expect(missed(0.05, target)).toBeLessThan(8);
});

it('is not sure: from the five years before the crisis, a straight curve fits better', () => {
  expect(missed(Infinity, yearsBefore)).toBeLessThan(missed(0.05, yearsBefore));
});

it('does not see Japan, where prices fell because people came to expect it, not because many were out of work', () => {
  const japan = PRICE_SLUMPS.find(({ iso3 }) => iso3 === 'JPN')!;
  const usual = crises.find(({ iso3 }) => iso3 === 'JPN')!.usual;
  for (const bend of [0.0195, 0.05, Infinity]) {
    const { model, real } = pricesAfter(japan, historyOf('JPN'), withBend(japan, bend), usual);
    expect(model - real).toBeGreaterThan(0.05);
  }
});

it('tells the app the same, with every record that went in', () => {
  expect(crises.map(({ iso3 }) => iso3)).toEqual(PRICE_SLUMPS.map(({ iso3 }) => iso3));
  for (const { iso3, from, to, usual, usualFrom, without, records, effects: used } of crises) {
    const yearsIn = (id: string) => records.filter(({ indicator }) => indicator === id).length;
    expect(yearsIn('unemployment_rate_national'), iso3).toBe(to - from + 1);
    const early = usualFrom === 'target' ? 0 : usualFrom.to - usualFrom.from + 1;
    expect(yearsIn('inflation'), iso3).toBe(to - from + early);
    expect(yearsIn('inflation_target'), iso3).toBe(usualFrom === 'target' ? 1 : 0);
    expect(without).toBeCloseTo((1 + usual) ** (to - from) - 1);
    expect(
      records.every(({ source, checks }) => source && checks.length > 0),
      iso3,
    ).toBe(true);
    expect(used).toHaveLength(4);
  }
});
