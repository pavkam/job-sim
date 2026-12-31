/** A story for one country happens everywhere: a country among those who buy most, against a world of the same countries (amongBuyers.ts). */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, WORLD, type Country, type Scenario } from '../../contract';
import { beginAmongBuyers, tradersOf } from '../amongBuyers';
import type { PackedEffect } from '../files';
import { beginRun } from '../model/run';
import { TAXONOMY } from '../taxonomy';
import { linkTrade } from '../trade';
import { runWorld } from '../world';
import { byGroup, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const PLACES = ['USA', 'CHN', 'DEU', 'FRA', 'JPN', 'MEX', 'POL', 'NOR', 'BRA', 'KEN'];
const open = async () => {
  const [effects, ...countries] = await Promise.all([
    library.effects(),
    ...PLACES.map(iso3 => library.country(iso3)),
  ]);
  return { effects, countries, traders: tradersOf(countries, effects, TAXONOMY) };
};

/** 3% of every group in each of three years, everywhere. */
const everywhere = (): Scenario => {
  const quiet = emptyScenario(WORLD, 2027, 2034);
  return {
    ...quiet,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      lost: quiet.groups[id].lost.map((_, year) => (year < 3 ? 0.03 : 0)),
    })),
  };
};
const begins =
  (effects: readonly PackedEffect[]): Parameters<typeof beginAmongBuyers>[4] =>
  (country: Country, scenario, abroad) =>
    beginRun(country, scenario, effects, TAXONOMY, abroad);
const through = (work: ReturnType<typeof beginAmongBuyers>) => {
  for (let month = 1; month <= work.months; month++) {
    work.step(month);
  }
  return work.finish();
};

describe('a story that happens everywhere, for one country', () => {
  // Identity: with everybody run there is nobody left whose buying would have to be guessed.
  it('EV1 with all others among the buyers it is the world run', async () => {
    const { effects, countries, traders } = await open();
    const { world, abroad } = runWorld(everywhere(), countries, begins(effects));
    for (const where of ['MEX', 'USA', 'KEN']) {
      const c = PLACES.indexOf(where);
      const work = beginAmongBuyers(
        countries[c]!,
        everywhere(),
        traders,
        traders.length,
        begins(effects),
      );
      const { gdp } = through(work).metrics;
      expect(work.known, where).toBeCloseTo(1, 12);
      const entries = gdp.values.length;
      for (let m = 0; m < entries; m++) {
        expect(work.abroad.exportsLost[m], `${where} ${m}`).toBeCloseTo(
          abroad.get(where)!.exportsLost[m]!,
          9,
        );
        // The world keeps its series in single precision.
        expect(gdp.values[m]! / world.series.gdp[c * entries + m]!).toBeCloseTo(1, 6);
      }
    }
  });

  // Theory: nothing happened, so nobody buys less.
  it('EV2 without a story nobody loses a customer', async () => {
    const { effects, countries, traders } = await open();
    const quiet = emptyScenario(WORLD, 2027, 2030);
    const work = beginAmongBuyers(countries[5]!, quiet, traders, 4, begins(effects));
    const { gdp } = through(work).metrics;
    expect(Math.max(...Array.from(work.abroad.exportsLost, Math.abs))).toBeLessThan(1e-9);
    expect(Math.max(...gdp.values.map(one => Math.abs(one / gdp.baseline - 1)))).toBeLessThan(1e-9);
  });

  // Accounting: the mean of equal parts is that part, so it doesn't matter who is run.
  it('EV3 where all buy the same part less, it is the same whoever is run', async () => {
    const { traders } = await open();
    const all = linkTrade(traders)(traders.map(() => 0.1));
    for (const runs of [2, 4, 7]) {
      linkTrade(
        traders,
        runs,
      )(Array.from({ length: runs }, () => 0.1)).forEach((lost, seller) => {
        expect(lost, `${traders[seller]!.country.iso3} ${runs}`).toBeCloseTo(all[seller]!, 12);
      });
    }
  });

  // Accounting: what a country no longer buys abroad is missing in the sales of others, never in its own.
  it('EV4 no country is its own customer', async () => {
    const { traders } = await open();
    const passOn = linkTrade(traders, 5);
    const before = passOn([0.1, 0.05, 0.2, 0, 0.1]);
    for (let k = 0; k < 5; k++) {
      const after = passOn([0.1, 0.05, 0.2, 0, 0.1].map((lost, j) => (j === k ? 0.9 : lost)));
      expect(after[k]).toBeCloseTo(before[k]!, 12);
      after.forEach((lost, j) => j === k || expect(lost).toBeGreaterThan(before[j]!));
    }
  });

  it('EV5 the part of its exports whose buyers are run grows with them, up to all of it', async () => {
    const { traders } = await open();
    let last = traders.map(() => 0);
    for (const runs of [5, 7, 10]) {
      const { known } = linkTrade(traders, runs);
      known.forEach((part, k) => {
        expect(part).toBeGreaterThanOrEqual(last[k]!);
        expect(part).toBeLessThanOrEqual(1 + 1e-12);
      });
      last = traders.map((_, k) => known[k] ?? 0);
    }
    last.forEach(part => {
      expect(part).toBeCloseTo(1, 12);
    });
  });
});
