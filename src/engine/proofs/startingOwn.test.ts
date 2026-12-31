/** Starting for want of a job, by group and kind of business. Design: docs/model/own-business.md, ST1 to ST7. All cases are drawn, none is a country. */
import { describe, expect, it } from 'vitest';
import { soldByNewcomers, takenOfSales, withNewcomers } from '../model/informal';
import { sumOf } from '../model/numbers';
import {
  beginStarting,
  SHARED,
  worthWithout,
  type StartingKind,
  type Taste,
} from '../model/startingOwn';
import { beginTrying } from '../model/trying';
import { random } from '../random';

const SEED = 20261233;
const draw = random(SEED);
const between = (low: number, high: number): number => low + draw() * (high - low);
const GROUPS = 4;
const CASES = Array.from({ length: 10 }, (_, k) => ({
  seen: `seed ${SEED}, case ${k}`,
  setup: {
    differ: between(0.2, 0.9),
    finds: 1 / between(6, 60),
    stops: between(0.001, 0.005),
    asked: between(0.002, 0.008),
  },
  kinds: Array.from({ length: 5 }, (): StartingKind => {
    const earns = between(1000, 6000);
    return {
      people: Array.from({ length: GROUPS }, () => between(0, 50_000)),
      earns,
      job: Array.from({ length: GROUPS }, () => earns * between(0.7, 1.6)),
      cost: earns * between(0.5, 5),
      places: between(0.5, 20),
    };
  }),
}));
const kindsOf = (from: number): number[] =>
  Array.from({ length: 20 }, () => between(from, from + 1));
const same = Array.from({ length: GROUPS }, () => 0);
const usual = Array.from({ length: 5 }, () => 1);
/** Jobs get worse by a part of their pay over two years and stay so, and each month so many have none. */
const slump = (month: number, people: number) => ({
  looking0: same.map(() => 0.9),
  looking: same.map((_, g) => (-0.05 * (g + 1) * Math.min(month, 24)) / 24),
  earned: usual.map((_, s) => 1 - (0.02 * s * Math.min(month, 24)) / 24),
  could: same.map(() => people),
});
const EACH = CASES.flatMap(one =>
  SHARED.map(shared => ({ ...one, shared, seen: `${one.seen}, ${shared}` })),
);

describe('starting for want of a job, by group and kind of business', () => {
  it('ST1 a month without the business is worth what makes a try worth its cost, at what people earn', () => {
    for (const { setup, kinds, seen } of CASES) {
      for (const { earns, cost } of kinds) {
        const without = worthWithout(setup, { earns, cost });
        expect(without, seen).toBeLessThan(earns);
        const { eachEarns } = beginTrying(setup).settle({ cost, without, customers: 1 });
        expect(eachEarns / earns, seen).toBeCloseTo(1, 9);
      }
    }
  });

  // Identity. Looking for work is worked out to twelve digits, so what is smaller than that moves nobody.
  it('ST2 where jobs and customers are as they were nobody starts, however many have no job', () => {
    for (const { setup, kinds, shared, seen } of EACH) {
      const starting = beginStarting(setup, shared, kinds);
      for (let month = 0; month < 120; month++) {
        const now = starting.month({
          looking0: same.map(() => 0.9),
          looking: same.map((_, g) => (g - 2) * 1e-12),
          earned: usual,
          could: same.map(() => 1000),
        });
        for (const each of [now.came, now.left, now.earn, now.fromOthers]) {
          expect(sumOf(each), seen).toBe(0);
        }
        expect(now.fromPlaces, seen).toBe(0);
      }
    }
  });

  // Accounting: limit 2 of the design.
  it('ST3 every dollar that newcomers earn is one that somebody else loses', () => {
    for (const { setup, kinds, shared, seen } of EACH) {
      const starting = beginStarting(setup, shared, kinds);
      let most = 0;
      for (let month = 1; month <= 120; month++) {
        const { earn, fromOthers, fromPlaces, fromPlacesIn, came } = starting.month(
          slump(month, 200),
        );
        const all = sumOf(earn);
        most = Math.max(most, sumOf(came));
        expect(Math.abs(all - sumOf(fromOthers) - fromPlaces), seen).toBeLessThan(1e-6 * (1 + all));
        // Nobody who came earns less than nothing, and nobody gains because they came.
        for (const one of [...earn, ...fromOthers, ...fromPlacesIn]) {
          expect(one, seen).toBeGreaterThanOrEqual(-1e-6 * (1 + all));
        }
        if (shared === 'who works alone') {
          expect(Math.abs(fromPlaces), seen).toBeLessThan(1e-6 * (1 + all));
        } else {
          expect(fromPlaces, seen).toBeGreaterThanOrEqual(-1e-6 * (1 + all));
        }
      }
      expect(most, seen).toBeGreaterThan(100);
    }
  });

  // Accounting: limit 8. Nobody comes who had not looked for work.
  // Fewer give up in a slump as well. They would have looked for work, so they count among those who come.
  it('ST4 no more come in a month than could start, in each group', () => {
    for (const { setup, kinds, shared, seen } of EACH) {
      const starting = beginStarting(setup, shared, kinds);
      let before: ArrayLike<number> = new Float64Array(GROUPS);
      for (let month = 1; month <= 120; month++) {
        const { came } = starting.month(slump(month, 150));
        came.forEach((one, g) => {
          expect(one, seen).toBeGreaterThanOrEqual(0);
          expect(one - before[g]!, `${seen}, group ${g}, month ${month}`).toBeLessThanOrEqual(
            150 + 1e-6,
          );
        });
        before = came;
      }
    }
  });

  // Theory: who likes it most works alone already. A part of the idle have no choice and come whatever they like.
  it('ST11 fewer come the more people differ, and between the two are those who have no choice', () => {
    const [idle, some] = [same.map(() => 4000), same.map(() => 0.4)];
    let apartNow = 0;
    for (const { setup, kinds, shared, seen } of EACH) {
      const comes = (spread: number, must?: readonly number[]): number[] => {
        const alone = same.map(() => 0.1);
        const starting = beginStarting(setup, shared, kinds, 'in dollars', { spread, alone });
        return Array.from({ length: 60 }, (_, m) =>
          sumOf(starting.month({ ...slump(m + 1, 300), idle, ...(must && { must }) }).came),
        );
      };
      const [alike, near, far, must] = [comes(0), comes(0.3), comes(1), comes(1, some)];
      alike.forEach((all, m) => {
        const where = `${seen}, month ${m + 1}`;
        expect(near[m]!, where).toBeLessThanOrEqual(all + 1e-3);
        expect(far[m]!, where).toBeLessThanOrEqual(near[m]! + 1e-3);
        expect(must[m]!, where).toBeLessThanOrEqual(all + 1e-3);
        expect(must[m]!, where).toBeGreaterThanOrEqual(far[m]! - 1e-3);
      });
      apartNow += Number(must.at(-1)! > 2 * far.at(-1)!);
    }
    expect(apartNow).toBeGreaterThan(EACH.length / 2);
  });

  it('ST5 where newcomers share everybody’s customers there is room for more, and each earns more', () => {
    for (const { setup, kinds, seen } of CASES) {
      const [few, many] = SHARED.map(shared => {
        const starting = beginStarting(setup, shared, kinds);
        let last = starting.month(slump(1, 1e9));
        for (let month = 2; month <= 36; month++) {
          last = starting.month(slump(month, 1e9));
        }
        return last;
      });
      expect(sumOf(many!.came), seen).toBeGreaterThan(sumOf(few!.came));
    }
  });

  it('ST6 who found a job or fell ill is gone, and their customers go back to the others', () => {
    for (const { setup, kinds, shared, seen } of EACH) {
      const [one, other] = [
        beginStarting(setup, shared, kinds),
        beginStarting(setup, shared, kinds),
      ];
      for (let month = 1; month <= 24; month++) {
        one.month(slump(month, 200));
        other.month(slump(month, 200));
      }
      other.keep(same.map(() => 0.5));
      const [stayed, half] = [one.month(slump(25, 0)), other.month(slump(25, 0))];
      expect(sumOf(half.came), seen).toBeLessThan(sumOf(stayed.came));
      expect(sumOf(half.fromOthers), seen).toBeLessThan(sumOf(stayed.fromOthers));
    }
  });

  // Where costs that run on are more than customers bring, all together earn nothing or less. The run found it: the search had no end.
  it('ST9 where all together earn nothing or less than that, nobody starts and nobody earns more for it', () => {
    for (const { setup, kinds, shared, seen } of EACH) {
      for (const all of [0, -0.3]) {
        const starting = beginStarting(setup, shared, kinds);
        for (let month = 0; month < 12; month++) {
          const { came, left, earn } = starting.month({
            looking0: same.map(() => 0.9),
            looking: same.map(() => -0.1),
            earned: usual.map(() => all),
            could: same.map(() => 100),
          });
          expect(sumOf(came), seen).toBe(0);
          expect(sumOf(earn), seen).toBe(0);
          expect(sumOf(left), seen).toBeGreaterThan(0);
        }
      }
    }
  });

  // Accounting: limit 10. What places of a kind lose to newcomers is all that they lose.
  it('ST10 a kind sells with its newcomers just what it would have sold without them', () => {
    const between0 = kindsOf(0);
    const gdp = 1e9;
    const sectors = { valueAdded: Float64Array.from(between0, one => one / sumOf(between0)) };
    const before = Float64Array.from(kindsOf(0.5));
    const earned = kindsOf(0).map(one => one * 1e6);
    const places = before.map(
      (sold, s) => sold - takenOfSales(earned[s]!, gdp * sectors.valueAdded[s]!),
    );
    withNewcomers(places, soldByNewcomers(earned, { gdp, sectors })).forEach((sold, s) => {
      expect(sold, String(s)).toBeCloseTo(before[s]!, 12);
    });
    expect(withNewcomers(before, soldByNewcomers(undefined, { gdp, sectors }))).toBe(before);
  });

  // Theory: the other end of what it is worth to be one's own master. It shrinks along with what a job is worth, and never turns into a loss.
  it('ST8 where the taste is a part of what they have without it, more start the worse jobs get, and nobody before', () => {
    for (const { setup, kinds, shared, seen } of EACH) {
      const run = (taste: Taste, part: number) =>
        beginStarting(setup, shared, kinds, taste).month({
          looking0: same.map(() => 0.9),
          looking: same.map(() => -0.9 * part),
          earned: usual,
          could: same.map(() => 1e9),
        });
      expect(sumOf(run('as a part', 0).came), seen).toBe(0);
      const [some, more] = [run('as a part', 0.1), run('as a part', 0.3)].map(one =>
        sumOf(one.came),
      );
      expect(some!, seen).toBeGreaterThan(0);
      expect(more!, seen).toBeGreaterThan(some!);
      // Each earns less than a job pays here, so the same dollars are a larger part of it.
      expect(sumOf(run('in dollars', 0.1).came), seen).toBeGreaterThan(0);
    }
  });

  // Somebody with nothing to live on. Free entry has no end then, so who can start says how many do.
  it('ST7 where having no job is worth less than nothing, all who can start do, and share what there is', () => {
    for (const { setup, kinds, shared, seen } of EACH) {
      const starting = beginStarting(setup, shared, kinds);
      let [came, each] = [0, Infinity];
      for (let month = 1; month <= 24; month++) {
        const now = starting.month({
          looking0: same.map(() => 0.9),
          looking: same.map(() => -3),
          earned: usual,
          could: same.map(() => 100),
        });
        const all = sumOf(now.came);
        expect(all, seen).toBeGreaterThan(came);
        expect(all, seen).toBeLessThanOrEqual(month * GROUPS * 100 * (1 + 1e-9));
        expect(sumOf(now.earn) / all, seen).toBeGreaterThan(0);
        [came, each] = [all, sumOf(now.earn) / all];
      }
      expect(each, seen).toBeLessThan(Infinity);
      // Nearly nobody gives up, so nearly all who could are there.
      expect(came, seen).toBeGreaterThan(24 * GROUPS * 100 * 0.8);
    }
  });
});
