/** A story for one country happens everywhere: a country among those who buy most, against a world of the same countries (amongBuyers.ts). */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  emptyScenario,
  METRICS,
  METRIC_IDS,
  WORLD,
  type Country,
  type PolicyId,
  type Scenario,
} from '../../contract';
import { savedStories, writeStory } from '../data/stories';
import { hearWorld, storyKey, storyBuyers } from '../storyBuyers';
import { beginAmongBuyers, tradersOf } from '../amongBuyers';
import type { PackedEffect } from '../files';
import { beginInWorld, type KeptWorld } from '../links';
import { beginRun, simulate } from '../model/run';
import type { Abroad, NewRules } from '../model/simulation';
import { TAXONOMY } from '../taxonomy';
import { linkTrade } from '../trade';
import { runWorld } from '../world';
import { byGroup, NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const PLACES = ['USA', 'CHN', 'DEU', 'FRA', 'JPN', 'MEX', 'POL', 'NOR', 'BRA', 'KEN'];
/** One whose money holds on to the dollar and one to the euro, so that banks are heard as well. */
const FOLLOWERS = ['SAU', 'DNK'];
const open = async (places: readonly string[] = PLACES) => {
  const [effects, ...countries] = await Promise.all([
    library.effects(),
    ...places.map(iso3 => library.country(iso3)),
  ]);
  return { effects, countries, traders: tradersOf(countries) };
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

  const inWorld = (
    where: string,
    kept: KeptWorld,
    effects: readonly PackedEffect[],
    { newRules, ...more }: { newRules?: NewRules; policy?: PolicyId } = {},
  ) => {
    const scenario = { ...everywhere(), where, ...more };
    const inside = beginInWorld(where, kept, (country, abroad) =>
      beginRun(country, scenario, effects, TAXONOMY, abroad, newRules && { newRules }),
    );
    for (let month = 1; month <= kept.months; month++) {
      inside.step(month);
    }
    return { run: inside.run.finish(), heard: inside.abroad };
  };

  // Identity: the others say what they said, so the country does what it did. Whether it makes a money, shares one or holds on to one.
  it.each([
    {},
    ...NEW_RULES,
    { ...NEW_RULES[0], rate: 'is learned', machines: 'paid to makers' } as const,
    {
      ...NEW_RULES[0],
      rate: 'is learned',
      moneys: 'by the path',
      ownMoney: 'sold while it pays',
    } as const,
  ])('EV6 from a kept world a country is the same to the last bit', async newRules => {
    const places = [...PLACES, ...FOLLOWERS];
    const { effects, countries } = await open(places);
    const { abroad, kept } = runWorld(everywhere(), countries, (country, own, given) =>
      beginRun(country, own, effects, TAXONOMY, given, { newRules }),
    );
    for (const where of ['USA', 'DEU', 'FRA', 'KEN', ...FOLLOWERS]) {
      const { run, heard } = inWorld(where, kept, effects, { newRules });
      if (FOLLOWERS.includes(where)) {
        const { change } = heard.bank!.anchor!;
        expect(Math.max(...Array.from(change, Math.abs)), where).toBeGreaterThan(1e-4);
      }
      const there = simulate(
        countries[places.indexOf(where)]!,
        { ...everywhere(), where },
        effects,
        TAXONOMY,
        abroad.get(where),
        undefined,
        { newRules },
      );
      for (const { id } of METRICS) {
        expect(run.metrics[id].values, `${where} ${id}`).toEqual(there.metrics[id].values);
      }
    }
  });

  // Theory: what a state does moves its own prices, its money and its bank, and those its trade. Only what the others do in return is left out.
  it('EV7 with another answer of its state its own prices and its bank still answer', async () => {
    const { effects, countries } = await open();
    const { kept } = runWorld(everywhere(), countries, begins(effects));
    const apart = (where: string, of: (heard: Abroad) => ArrayLike<number>): number => {
      const [plain, answered] = [
        inWorld(where, kept, effects),
        inWorld(where, kept, effects, { policy: 'benefits' }),
      ].map(({ heard }) => Array.from(of(heard)));
      return Math.max(...answered!.map((one, m) => Math.abs(one - plain![m]!)));
    };
    expect(apart('USA', ({ moved }) => moved!.exports)).toBeGreaterThan(1e-6);
    // The bank that Germany shares hears it from Germany itself.
    expect(apart('DEU', ({ bank }) => bank!.together!.outputGap)).toBeGreaterThan(1e-6);
  });
});

describe('replaying a story from the build', () => {
  it('every month is identical to the whole world, also for a shared currency or a peg', async () => {
    const { countries, effects } = await open([...PLACES, ...FOLLOWERS]);
    const story = everywhere();
    const key = storyKey(story);
    const exact = runWorld(story, countries, begins(effects));
    const heard = await hearWorld(
      { ...library, all: () => Promise.resolve(countries) },
      story,
      () => undefined,
      () => Promise.resolve(),
    );
    for (const country of countries) {
      const iso3 = country.iso3;
      const scenario = { ...story, where: iso3 };
      const file = writeStory({ stamp: 'abc', key, iso3, heard: heard.get(iso3)! });
      const saved = savedStories(
        path =>
          Promise.resolve(
            path.endsWith('/index.json') ? { [key]: 'desk' } : (JSON.parse(file) as unknown),
          ),
        'abc',
      );
      const read = await saved(scenario);
      expect(read, iso3).toBeDefined();
      const fromDisk = simulate(country, scenario, effects, TAXONOMY, read);
      const full = simulate(country, scenario, effects, TAXONOMY, exact.abroad.get(iso3));
      for (const id of METRIC_IDS) {
        expect(fromDisk.metrics[id].values, iso3 + ' ' + id).toEqual(full.metrics[id].values);
      }
      expect(fromDisk.money?.worth).toEqual(full.money?.worth);
      expect(fromDisk.earn).toEqual(full.earn);
    }
  });

  it('drops a changed story, old data or rules and incomplete downloads, and holds other plans fixed for local policies', async () => {
    const scenario = { ...everywhere(), where: 'USA' };
    const key = storyKey(scenario);
    expect(storyKey({ ...scenario, where: 'DEU', policy: 'benefits', buyers: 'world' })).toBe(key);
    for (const change of [{ seed: 42 }, { to: 2036 }, { benefits: 1.6 }, { outputKept: 0.222 }]) {
      expect(storyKey({ ...scenario, ...change })).not.toBe(key);
    }
    const file = { key, stamp: 'older', iso3: 'USA', heard: { exportsLost: [] } };
    const load = savedStories(
      path => Promise.resolve(path.endsWith('index.json') ? { [key]: 'desk' } : file),
      'today',
    );
    expect(await load(scenario)).toBeUndefined();
    file.stamp = 'today';
    expect(await load(scenario)).toBeUndefined();
    const missing = savedStories(() => Promise.reject(new Error('offline')), 'today');
    expect(await missing(scenario)).toBeUndefined();
  });

  it('can cancel either of two countries sharing a running world without stopping the other', async () => {
    const { countries } = await open();
    let starts = 0;
    const buyers = storyBuyers({
      ...library,
      all: () => {
        starts++;
        return Promise.resolve(countries);
      },
    });
    const one: Scenario = { ...everywhere(), where: 'USA', buyers: 'world' };
    const other = { ...one, where: 'DEU' };
    const first = buyers.of(one);
    const second = buyers.of(other);
    await Promise.resolve();
    buyers.forget(JSON.stringify(one));
    const [a, b] = await Promise.all([first, second]);
    expect(a.abroad).toBeDefined();
    expect(b.abroad).toBeDefined();
    expect(starts).toBe(1);
    expect((await buyers.of({ ...other, buyers: 'first' })).abroad).toBe(b.abroad);
    expect(starts).toBe(1);
  });

  it('stops the calculation after a change and starts again when asked', async () => {
    const { countries } = await open();
    const buyers = storyBuyers({ ...library, all: () => Promise.resolve(countries) });
    for (const size of ['first', 'world'] as const) {
      const scenario = { ...everywhere(), where: 'USA', buyers: size };
      let steps = 0;
      const one = buyers.of(scenario, () => {
        steps++;
        buyers.forget(JSON.stringify(scenario));
      });
      await expect(one).rejects.toThrow('Cancelled');
      expect(steps).toBe(1);
      expect((await buyers.of(scenario)).buyers).toBe(size);
    }
  });
});
