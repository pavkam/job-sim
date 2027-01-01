/** Starting gets cheap. Design: docs/model/cheaper-start.md, limits 1, 2, 5 and 8. All cases are drawn, none is a country. */
import { describe, expect, it } from 'vitest';
import { sumOf } from '../model/numbers';
import { costOf } from '../model/startCost';
import {
  beginStarting,
  SHARED,
  worthWithout,
  type StartingKind,
  type StartingMonth,
} from '../model/startingOwn';
import type { Tastes } from '../model/tastes';
import { beginTrying } from '../model/trying';
import { random } from '../random';

const SEED = 20261234;
const draw = random(SEED);
const between = (low: number, high: number): number => low + draw() * (high - low);
const GROUPS = 3;
const KINDS = 3;
const each = (value: number, count = KINDS): number[] => Array.from({ length: count }, () => value);
const CASES = Array.from({ length: 12 }, (_, k) => ({
  seen: `seed ${SEED}, case ${k}`,
  shared: SHARED[k % SHARED.length]!,
  setup: {
    differ: between(0.3, 0.9),
    finds: 1 / between(6, 48),
    stops: between(0.001, 0.005),
    asked: between(0.002, 0.008),
  },
  kinds: Array.from({ length: KINDS }, () => {
    const earns = between(1000, 6000);
    return {
      people: Array.from({ length: GROUPS }, () => between(5_000, 50_000)),
      earns,
      job: Array.from({ length: GROUPS }, () => earns * between(0.8, 1.4)),
      cost: earns * between(0.3, 2),
      months: between(2, 12),
      places: between(0.5, 10),
    } satisfies StartingKind;
  }),
}));
type Case = (typeof CASES)[number];
const quiet = { looking: each(0, GROUPS), looking0: each(0.9, GROUPS), earned: each(1) };
/** How many more are there after so many months, by kind of month. */
function thereAfter(
  { setup, shared }: Case,
  kinds: readonly StartingKind[],
  months: number,
  now: { readonly could: number; readonly looking?: number; readonly workLeft?: number },
): number {
  const starting = beginStarting(setup, shared, kinds);
  let there = 0;
  for (let month = 0; month < months; month++) {
    const { came, left } = starting.month({
      ...quiet,
      looking: each(now.looking ?? 0, GROUPS),
      could: each(now.could, GROUPS),
      ...(now.workLeft !== undefined && { workLeft: each(now.workLeft) }),
    });
    there = sumOf(came) - sumOf(left);
  }
  return there;
}

describe('starting gets cheap', () => {
  // Identity: limit 1. Nobody starts for a start that costs what it did, however long it takes and however many have no job.
  it('CH1 as long as it takes the work that it took nobody starts, to the last bit', () => {
    for (const one of CASES) {
      expect(thereAfter(one, one.kinds, 36, { could: 5000 }), one.seen).toBe(0);
      expect(thereAfter(one, one.kinds, 36, { could: 5000, workLeft: 1 }), one.seen).toBe(0);
    }
  });

  // Identity. So nothing is said here that the rule for money doesn't say already.
  it('CH2 a month of work saved is as good as its worth in money', () => {
    for (const { setup, kinds, seen } of CASES) {
      for (const { earns, cost: money, months } of kinds) {
        const without = worthWithout(setup, { earns, cost: money, months });
        const cost = costOf({ money, months }, without);
        expect(
          beginTrying(setup).settle({ cost, without, customers: 1 }).eachEarns / earns,
          seen,
        ).toBeCloseTo(1, 9);
        const less = costOf({ money, months: months / 4 }, without);
        expect(less, seen).toBeCloseTo(cost - 0.75 * months * Math.max(0, without), 6);
        expect(less, seen).toBeGreaterThanOrEqual(money);
      }
    }
  });

  // Theory: limits 2 and 8. Once they can, people start though nobody lost anything.
  it('CH3 less work before the first sale: more start, each earns less, fewer last, and the number there grows less than the starts', () => {
    for (const one of CASES) {
      const { setup, kinds, seen } = one;
      for (const { earns, cost: money, months } of kinds) {
        const without = worthWithout(setup, { earns, cost: money, months });
        const settle = (left: number) =>
          beginTrying(setup).settle({
            cost: costOf({ money, months: months * left }, without),
            without,
            customers: 1e8,
          });
        const [before, after] = [settle(1), settle(0.1)];
        const more = after.startsEachMonth / before.startsEachMonth;
        expect(more, seen).toBeGreaterThan(1);
        expect(after.eachEarns, seen).toBeLessThan(before.eachEarns);
        expect(after.left(36), seen).toBeLessThan(before.left(36));
        expect(after.there / before.there, seen).toBeGreaterThan(1);
        expect(after.there / before.there, seen).toBeLessThan(more);
      }
      const [some, many] = [0.5, 0.1].map(workLeft =>
        thereAfter(one, kinds, 48, { could: 5000, workLeft }),
      );
      expect(some, seen).toBeGreaterThan(0);
      expect(many, seen).toBeGreaterThan(some!);
    }
  });

  // Theory: limit 5. Where tools and rooms are the cost, less work changes little.
  it('CH4 the smaller the part of work in what a start costs, the fewer come once it is saved', () => {
    for (const one of CASES) {
      const cameWith = (part: number): number => {
        const kinds = one.kinds.map(kind => {
          const without = worthWithout(one.setup, kind);
          const all = costOf({ money: kind.cost, months: kind.months }, without);
          // The same cost and so the same worth without it. Only what it is made of differs.
          return { ...kind, cost: all * (1 - part), months: (all * part) / without };
        });
        return thereAfter(one, kinds, 36, { could: 5000, workLeft: 0.1 });
      };
      const [little, half, most] = [0.01, 0.4, 0.8].map(cameWith);
      expect(half, one.seen).toBeGreaterThan(little!);
      expect(most, one.seen).toBeGreaterThan(half!);
      expect(little! / most!, one.seen).toBeLessThan(0.1);
    }
  });

  // Theory: a month of work costs less to who has nothing better to do with it.
  it('CH5 when jobs get worse more come where a start costs work than where it costs as much money', () => {
    for (const one of CASES) {
      const inMoney = one.kinds.map(kind => {
        const without = worthWithout(one.setup, kind);
        return {
          ...kind,
          cost: costOf({ money: kind.cost, months: kind.months }, without),
          months: 0,
        };
      });
      // So many have no job that room decides how many come, and not how many can.
      const slump = { could: 5e6, looking: -0.1 };
      const [work, money] = [one.kinds, inMoney].map(kinds => thereAfter(one, kinds, 48, slump));
      expect(money, one.seen).toBeGreaterThan(0);
      expect(work, one.seen).toBeGreaterThan(money!);
    }
  });

  /** One in ten works alone, and people differ by a year's pay in how they like that. */
  const TASTES: Tastes = { spread: 1, alone: each(0.1, GROUPS) };

  // Theory: who comes brings each seller's takings down to where a start is just worth it, never up. So all together sell no less than before,
  // and who works alone already likes it better than all who come. Heads may be a few less, by a hundredth at most here, since better ones take the place of weaker ones.
  it('CH6 where only starting gets cheaper, all who work alone never sell less than before, however slowly others think of it', () => {
    for (const one of CASES) {
      for (const thinks of [1, 1 / 12, 1 / 60]) {
        const starting = beginStarting(one.setup, one.shared, one.kinds, 'in dollars', TASTES);
        let came = 0;
        for (let month = 1; month <= 48; month++) {
          const now = starting.month({
            ...quiet,
            idle: each(50_000, GROUPS),
            could: each(50_000 * thinks, GROUPS),
            workLeft: each(0.1),
          });
          came = sumOf(now.came);
          const more = came + sumOf(now.stayed) - sumOf(now.left);
          const [where, all] = [`${one.seen}, ${thinks} a month, month ${month}`, sumOf(now.earn)];
          expect(now.fromPlaces, where).toBeGreaterThanOrEqual(-1e-6 * (1 + all));
          expect(more, where).toBeGreaterThan(
            -0.01 * sumOf(one.kinds.flatMap(kind => kind.people)),
          );
        }
        expect(came, one.seen).toBeGreaterThan(0);
      }
    }
  });

  /** As many have a job as in normal times, and few have none. */
  const [HELD, IDLE] = [500_000, 50_000];
  const THINKS = 1 / 12;
  function withJobs(
    one: Case,
    months: number,
    now: Partial<StartingMonth>,
    worth = 0,
    tastes = TASTES,
  ) {
    const starting = beginStarting(one.setup, one.shared, one.kinds, 'in dollars', tastes);
    const month = (): ReturnType<typeof starting.month> =>
      starting.month({
        ...quiet,
        idle: each(IDLE, GROUPS),
        could: each(IDLE * THINKS, GROUPS),
        held: {
          people: each(HELD, GROUPS),
          could: each(HELD * THINKS, GROUPS),
          worth: each(worth, GROUPS),
        },
        ...now,
      });
    let last = month();
    for (let k = 1; k < months; k++) {
      last = month();
    }
    return last;
  }

  // Identity: limit 1 with people who have a job. Those who like it enough work alone already.
  it('CH7 nobody leaves a job for it as long as nothing changes, to the last bit', () => {
    for (const one of CASES) {
      const { came, left, fromJobs } = withJobs(one, 36, {});
      expect([sumOf(came), sumOf(left), sumOf(fromJobs)], one.seen).toEqual([0, 0, 0]);
    }
  });

  // Theory: limits 7 and 8. People with a job are on the same line. As long as a job is worth as much more as before they are equally far.
  it('CH8 once a start takes less work people leave their job for it, as readily as those come who have none', () => {
    for (const one of CASES) {
      const { came, fromJobs } = withJobs(one, 48, { workLeft: each(0.1) });
      fromJobs.forEach((left, g) => {
        expect(left, one.seen).toBeGreaterThan(0);
        expect((came[g]! - left) / IDLE / (left / HELD), one.seen).toBeCloseTo(1, 6);
      });
    }
  });

  it('CH9 the less there is to find for who looks for a job, the more readily those come, and who has a job comes last', () => {
    for (const one of CASES) {
      const slump = withJobs(one, 48, { workLeft: each(0.1), looking: each(-0.1, GROUPS) });
      slump.fromJobs.forEach((left, g) => {
        expect((slump.came[g]! - left) / IDLE, one.seen).toBeGreaterThan(left / HELD);
      });
      // A job that is worth less by as much puts them side by side again.
      const both = withJobs(one, 48, { workLeft: each(0.1), looking: each(-0.1, GROUPS) }, -0.1);
      both.fromJobs.forEach((left, g) => {
        expect((both.came[g]! - left) / IDLE / (left / HELD), one.seen).toBeCloseTo(1, 6);
      });
    }
  });

  it('CH10 where all like it alike everybody would leave at once, so it says that it can’t tell', () => {
    expect(() => withJobs(CASES[0]!, 1, {}, 0, { spread: 0, alone: [] })).toThrow('at once');
  });
});
