/**
 * Golden results: proves that a change which only moves code gives the same numbers, to the last bit.
 *
 * It runs only when asked, because it takes minutes and because raw floats may differ between computers (another V8, another
 * Math.exp). So the proof is always before against after, on the same computer with the same data:
 *
 *   GOLDEN=save  scripts/team/heavy.sh npx vitest run --project logic src/engine/golden.test.ts   (on the commit before)
 *   GOLDEN=check scripts/team/heavy.sh npx vitest run --project logic src/engine/golden.test.ts   (on the commit after)
 *
 * The hashes go to .tmp/golden/<GOLDEN_NAME or "before">.json. "check" names every result that differs.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  emptyScenario,
  GROUP_IDS,
  POLICIES,
  presetYears,
  WORLD,
  yearCount,
  type Country,
  type GroupId,
  type Scenario,
} from '../contract';
import { createHost, type Host } from './host';
import { openLibrary, type Load } from './data/library';
import { simulate } from './model/run';
import { TAXONOMY } from './taxonomy';

const MODE = process.env.GOLDEN;
const ROOT = join(import.meta.dirname, '../..');
const FILE = join(ROOT, '.tmp/golden', `${process.env.GOLDEN_NAME ?? 'before'}.json`);
const load: Load = path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown);

/** FNV-1a over the bits of every number and the characters of every string, keys in order. */
export function hashOf(value: unknown): string {
  let h = 2166136261;
  const bits = new Float64Array(1);
  const words = new Uint32Array(bits.buffer);
  const word = (w: number): void => {
    h = Math.imul(h ^ w, 16777619) >>> 0;
  };
  const number = (n: number): void => {
    bits[0] = n;
    word(words[0]!);
    word(words[1]!);
  };
  const walk = (v: unknown): void => {
    if (typeof v === 'number') {
      number(v);
    } else if (typeof v === 'string') {
      word(v.length);
      for (const character of v) {
        word(character.codePointAt(0)!);
      }
    } else if (typeof v === 'boolean') {
      word(v ? 1 : 2);
    } else if (v === undefined || v === null) {
      word(3);
    } else if (ArrayBuffer.isView(v)) {
      const list = v as unknown as ArrayLike<number>;
      word(list.length);
      Array.from(list).forEach(number);
    } else if (Array.isArray(v)) {
      word(v.length);
      v.forEach(walk);
    } else if (typeof v === 'object') {
      for (const key of Object.keys(v).sort()) {
        walk(key);
        walk((v as Record<string, unknown>)[key]);
      }
    }
  };
  walk(value);
  return h.toString(16).padStart(8, '0');
}

function shaped(
  where: string,
  groups: readonly GroupId[],
  lost: number[],
  created: number[],
): Scenario {
  const quiet = emptyScenario(where, 2027, 2040);
  const pay = Array<number>(yearCount(quiet)).fill(0.6);
  return {
    ...quiet,
    groups: {
      ...quiet.groups,
      ...Object.fromEntries(groups.map(id => [id, { lost, created, pay }])),
    },
  };
}

const span = emptyScenario(WORLD, 2027, 2040);
/** All groups lose 2% a year for five years, and from the third year 1% a year come back at 0.6 of the pay. */
const all = (where: string): Scenario =>
  shaped(
    where,
    GROUP_IDS,
    presetYears('steady', span, 2027, 2031, 0.02),
    presetYears('steady', span, 2029, 2040, 0.01),
  );
/** Desk work goes along an S-curve, more where AI can do more, with less output kept and longer benefits. */
const desk = (where: string): Scenario => ({
  ...shaped(
    where,
    ['office', 'knowledge'],
    presetYears('sCurve', span, 2027, 2036, 0.04),
    presetYears('steady', span, 2027, 2040, 0),
  ),
  lossesWithin: 'exposure',
  outputKept: 0.8,
  benefits: 1.5,
});
const POLICY_PLACES = ['USA', 'DEU', 'NGA', 'IND', 'BRA', 'THA'];
const RANGE_PLACES = ['USA', 'NGA', 'THA'];

async function finished<T>(next: () => Promise<T | number | undefined>): Promise<T | undefined> {
  for (;;) {
    const part = await next();
    if (typeof part !== 'number') {
      return part;
    }
  }
}

async function results(
  host: Host,
  countries: readonly Country[],
  times: Record<string, number>,
): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  const timed = async <T>(key: string, work: () => Promise<T>): Promise<T> => {
    const start = performance.now();
    const value = await work();
    times[key] = (times[key] ?? 0) + performance.now() - start;
    return value;
  };
  for (const { iso3 } of countries) {
    out[`all ${iso3}`] = hashOf(await timed('countries', () => host.run(all(iso3))));
    out[`desk ${iso3}`] = hashOf(await host.run(desk(iso3)));
  }
  for (const iso3 of POLICY_PLACES) {
    for (const { id } of POLICIES) {
      out[`policy ${id} ${iso3}`] = hashOf(await host.run({ ...all(iso3), policy: id }));
    }
  }
  const world = await timed('world', () => host.world(all(WORLD)));
  out['world all'] = hashOf(world);
  for (const iso3 of ['USA', 'THA', 'DEU']) {
    out[`in world all ${iso3}`] = hashOf(await host.runInWorld(all(WORLD), iso3));
  }
  out['world from USA'] = hashOf(await host.world(all('USA')));
  for (const iso3 of RANGE_PLACES) {
    out[`range ${iso3}`] = hashOf(
      await timed('range', () => finished(() => host.rangePart(all(iso3)))),
    );
  }
  const other = all('USA');
  out['difference benefits USA'] = hashOf(
    await finished(() => host.differencePart({ ...other, policy: 'benefits' }, other)),
  );
  out['contrast USA DEU'] = hashOf(await finished(() => host.contrastPart(all('USA'), 'DEU')));
  out.crises = hashOf(await host.comparison());
  for (const id of ['gdp', 'consumption', 'publicDebt', 'unrestChance'] as const) {
    out[`explain ${id} USA`] = hashOf(
      await host.explain({
        kind: 'simulated',
        scenario: all('USA'),
        month: 60,
        figure: { of: 'metric', id },
      }),
    );
  }
  return out;
}

describe.runIf(MODE === 'save' || MODE === 'check')('golden results', () => {
  it('are the same as before', async () => {
    const host = createHost(load);
    const countries = (await host.countries()).filter(({ iso3 }) => iso3 !== WORLD);
    const times: Record<string, number> = {};
    const now = await results(host, countries, times);
    const speed = {
      countryMs: times.countries! / countries.length,
      worldMs: times.world!,
      rangeMs: times.range! / RANGE_PLACES.length,
    };
    if (MODE === 'save') {
      mkdirSync(join(FILE, '..'), { recursive: true });
      writeFileSync(FILE, JSON.stringify({ speed, results: now }, null, 1));
      return;
    }
    expect(existsSync(FILE), `Save first, on the commit before: ${FILE}`).toBe(true);
    const before = (JSON.parse(readFileSync(FILE, 'utf8')) as { results: Record<string, string> })
      .results;
    const differ = Object.keys({ ...before, ...now }).filter(key => before[key] !== now[key]);
    writeFileSync(
      FILE.replace(/\.json$/, '.after.json'),
      JSON.stringify({ speed, results: now, differ }, null, 1),
    );
    expect(differ).toEqual([]);
  }, 1_800_000);

  it('do not change when a country has a fact that no run reads', async () => {
    const library = openLibrary(load);
    const effects = await library.effects();
    for (const iso3 of ['USA', 'THA', 'NGA']) {
      const country = await library.country(iso3);
      const more: Country = {
        ...country,
        facts: {
          ...country.facts,
          'tourism_spending_to:USA': { value: 0.01, year: 2025, quality: 'measured' },
        },
      };
      expect(hashOf(simulate(more, all(iso3), effects, TAXONOMY))).toBe(
        hashOf(simulate(country, all(iso3), effects, TAXONOMY)),
      );
    }
  }, 600_000);
});
