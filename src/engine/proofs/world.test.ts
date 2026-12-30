/**
 * The world run: trade passes on every dollar once, the countries add up to the world, and their order doesn't matter.
 * Equations and their marks: docs/model/equations.md, section "The world".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import {
  emptyScenario,
  METRICS,
  NODE_IDS,
  WORLD,
  type Country,
  type Run,
  type Scenario,
} from '../../contract';
import { openLibrary } from '../data/library';
import type { PackedEffect } from '../files';
import { beginRun, simulate } from '../model/run';
import { random } from '../random';
import { TAXONOMY } from '../taxonomy';
import { linkTrade, type Trader } from '../trade';
import { runWorld, scenarioIn, type LinkedWorld } from '../world';
import { byGroup } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const library = openLibrary(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

/** Three years in which every group in every country loses 3% of its jobs a year, and office work 6%. */
const SCENARIO: Scenario = {
  ...emptyScenario(WORLD, 2027, 2030),
  groups: byGroup(id => ({
    lost: [1, 2, 3].map(() => (id === 'office' ? 0.06 : 0.03)),
    created: [0, 0, 0],
    pay: [1, 1, 1],
  })),
};

let effects: readonly PackedEffect[];
let countries: readonly Country[];
let traders: Trader[];
let linked: LinkedWorld;
/** Each country's own run, as the world run finished it. */
const own = new Map<string, Run>();

function worldOf(order: readonly Country[], keep?: Map<string, Run>): LinkedWorld {
  return runWorld(SCENARIO, order, (country, scenario, abroad) => {
    const simulation = beginRun(country, scenario, effects, TAXONOMY, abroad);
    return keep === undefined
      ? simulation
      : {
          ...simulation,
          finish: () => {
            const run = simulation.finish();
            keep.set(country.iso3, run);
            return run;
          },
        };
  });
}

beforeAll(async () => {
  [effects, countries] = await Promise.all([library.effects(), library.all()]);
  traders = countries.map(country => {
    const { exports, imports } = beginRun(
      country,
      scenarioIn(SCENARIO, country.iso3),
      effects,
      TAXONOMY,
      {
        exportsLost: new Float64Array(SCENARIO.to - SCENARIO.from + 1),
      },
    );
    return { country, exports, imports };
  });
  linked = worldOf(countries, own);
}, 60_000);

describe('trade', () => {
  // Theory: every dollar one country no longer buys is a dollar another no longer sells:
  // sum over sellers of X_s l_s = sum over buyers of M_b lambda_b (G1).
  it('G1 what countries no longer buy is what others no longer sell, dollar for dollar', () => {
    const passOn = linkTrade(traders);
    for (let seed = 1; seed <= 20; seed++) {
      const next = random(seed);
      const bought = traders.map(() => (next() < 0.3 ? next() : 0));
      const lost = passOn(bought);
      const notSold = lost.reduce((sum, share, s) => sum + share * traders[s]!.exports, 0);
      const notBought = bought.reduce((sum, share, b) => sum + share * traders[b]!.imports, 0);
      expect(
        Math.abs(notSold - notBought),
        `seed ${seed}: ${notSold} not sold, ${notBought} not bought`,
      ).toBeLessThanOrEqual(1e-9 * notBought);
    }
  });

  // Theory: a country that stops buying loses nothing of its own sales by it, and what the others lose is exactly what it
  // bought: so a country's trade is counted once, also where its goods pass through others (Taiwan through Hong Kong or
  // China) (G2).
  it("G2 each country's trade is counted once: one buyer stopping costs the others exactly its imports", () => {
    const passOn = linkTrade(traders);
    const wrong: string[] = [];
    traders.forEach(({ country, imports }, b) => {
      const lost = passOn(traders.map((_, k) => (k === b ? 1 : 0)));
      const notSold = lost.reduce((sum, share, s) => sum + share * traders[s]!.exports, 0);
      if (lost[b] !== 0 || Math.abs(notSold - imports) > 1e-9 * Math.max(1, imports)) {
        wrong.push(`${country.iso3}: buys ${imports}, others lose ${notSold}, it loses ${lost[b]}`);
      }
    });
    expect(wrong).toEqual([]);
  });

  // Theory: a country can lose at most all it sells abroad: with lambda_b <= 1 for every buyer, l_s <= 1 (G3).
  it('G3 no country loses more than all it sells abroad', () => {
    const lost = linkTrade(traders)(traders.map(() => 1));
    const over = lost.flatMap((share, s) =>
      share > 1 + 1e-9 ? [`${traders[s]!.country.iso3} ${share}`] : [],
    );
    expect(over).toEqual([]);
  });
});

describe('the world', () => {
  // Theory: counts of people and amounts in dollars of the world are the sums of its countries' (G4).
  it('G4 the world is the sum of its countries', () => {
    const runs = countries.map(({ iso3 }) => own.get(iso3)!);
    const { total } = linkedWorld();
    const wrong: string[] = [];
    NODE_IDS.forEach((node, n) => {
      const m = total.people[n]!.findIndex(
        (value, m) => value !== runs.reduce((sum, run) => sum + run.people[n]![m]!, 0),
      );
      if (m >= 0) {
        wrong.push(`people in ${node}, month ${m}`);
      }
    });
    for (const { id, combine } of METRICS.filter(({ combine }) => combine === 'sum')) {
      const m = total.metrics[id].values.findIndex((value, m) => {
        const sum = runs.reduce((all, run) => all + run.metrics[id].values[m]!, 0);
        return !(Math.abs(value - sum) <= 1e-9 * Math.max(1, Math.abs(sum)));
      });
      if (m >= 0) {
        wrong.push(`${id} (${combine}), month ${m}`);
      }
    }
    expect(wrong).toEqual([]);
  });

  // Theory: the world's unemployment is all who look for work over all who work or look, U/(E+U) summed over countries,
  // not an average of the countries' rates (G5). Finding F7, closed: world.ts weighed the rates by the workforce at the start.
  it("G5 the world's unemployment is that of all its people", () => {
    const { total } = linkedWorld();
    const { employed, unemploymentRate } = total.metrics;
    const looking = (m: number) =>
      NODE_IDS.reduce(
        (sum, node, n) =>
          sum + (['benefits', 'noIncome'].includes(node) ? total.people[n]![m]! : 0),
        0,
      );
    const m = unemploymentRate.values.findIndex((value, m) => {
      const rate = looking(m) / (employed.values[m]! + looking(m));
      return !(Math.abs(value - rate) <= 1e-9 * rate);
    });
    expect(
      m,
      `month ${m}: ${unemploymentRate.values[m]} against ${looking(m) / (employed.values[m]! + looking(m))}`,
    ).toBe(-1);
  });

  // Theory: the countries trade with each other at the same time, so the order in which they are listed changes nothing (G6).
  it("G6 the order of the countries doesn't matter", () => {
    const shuffled = [...countries];
    const next = random(7);
    for (let k = shuffled.length - 1; k > 0; k--) {
      const j = Math.floor(next() * (k + 1));
      [shuffled[k], shuffled[j]] = [shuffled[j]!, shuffled[k]!];
    }
    const other = worldOf(shuffled).world.total;
    const { total } = linkedWorld();
    const wrong = METRICS.filter(({ id }) =>
      total.metrics[id].values.some(
        (value, m) =>
          !(Math.abs(value - other.metrics[id].values[m]!) <= 1e-9 * Math.max(1, Math.abs(value))),
      ),
    ).map(({ id }) => id);
    expect(wrong).toEqual([]);
  }, 60_000);

  // Theory: a country shown on its own in a world run is the same country that the world added up (G7).
  it('G7 a country seen on its own is the one the world added up', () => {
    for (const iso3 of ['TWN', 'USA', 'MNG', 'SAU', 'DEU']) {
      const country = countries.find(one => one.iso3 === iso3)!;
      const alone = simulate(
        country,
        scenarioIn(SCENARIO, iso3),
        effects,
        TAXONOMY,
        linked.abroad.get(iso3),
      );
      const inWorld = own.get(iso3)!;
      const wrong = METRICS.filter(({ id }) =>
        alone.metrics[id].values.some((value, m) => value !== inWorld.metrics[id].values[m]),
      ).map(({ id }) => id);
      expect(wrong, iso3).toEqual([]);
    }
  });

  // Theory: one currency has one bank and one rate, whichever member one looks at. The bank sees all members together, each by its
  // part of their GDP (G9).
  it('G9 all who share the euro have one rate', () => {
    const members = countries.filter(one => 'monetary_regime:union|none|EMU' in one.facts);
    expect(members.length).toBeGreaterThan(15);
    const [first, ...others] = members.map(({ iso3 }) => own.get(iso3)!.money!.policyRate!.values);
    expect(first!.at(-1)).toBeLessThan(first![0]!);
    for (const other of others) {
      expect(Math.max(...other.map((rate, m) => Math.abs(rate - first![m]!)))).toBeLessThan(1e-12);
    }
  });

  // Theory: where money can move freely, who holds the price of its money to another's has to pay the same change of the rate, or
  // the money would leave: i_m - i_0 = i*_(m-1) - i*_0, and no lower than the floor (G10).
  it('G10 who holds on to the dollar follows its bank, a month later', () => {
    const anchor = own.get('USA')!.money!.policyRate!.values;
    const pegged = countries.filter(
      ({ facts }) => 'monetary_regime:peg|USD|none' in facts && 'policy_rate' in facts,
    );
    expect(pegged.map(({ iso3 }) => iso3)).toContain('SAU');
    for (const { iso3 } of pegged) {
      const { values, causes } = own.get(iso3)!.money!.policyRate!;
      values.forEach((rate, m) => {
        const change = m === 0 ? 0 : anchor[m - 1]! - anchor[0]!;
        expect(rate, `${iso3}, month ${m}`).toBeCloseTo(Math.max(0, values[0]! + change), 12);
        const told = causes.reduce((sum, cause) => sum + cause.values[m]!, 0);
        expect(told, `${iso3}, month ${m}`).toBeCloseTo(rate - values[0]!, 12);
      });
    }
  });
});

const linkedWorld = () => linked.world;
