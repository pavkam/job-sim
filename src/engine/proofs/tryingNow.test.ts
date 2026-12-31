/** Starting for oneself, month by month. Design: docs/model/own-business.md, TN1 to TN6. All cases are drawn, none is a country. */
import { describe, expect, it } from 'vitest';
import { beginTrying, type TryingNow, type TryingSetup } from '../model/trying';
import { beginTryingNow } from '../model/tryingNow';
import { random } from '../random';

const SEED = 20261232;
const draw = random(SEED);
const between = (low: number, high: number): number => low + draw() * (high - low);
const CASES = Array.from({ length: 12 }, (_, k) => {
  const setup: TryingSetup = {
    differ: between(0.2, 0.9),
    finds: 1 / between(6, 60),
    stops: between(0.001, 0.005),
    asked: between(0.002, 0.008),
  };
  const now: TryingNow = {
    cost: between(2, 20) * 1000,
    without: between(500, 3000),
    customers: between(1e6, 1e8),
  };
  return { setup, now, seen: `seed ${SEED}, case ${k}: ${JSON.stringify({ setup, now })}` };
});
const CHANGES: Readonly<Record<string, (now: TryingNow) => TryingNow>> = {
  cheaper: now => ({ ...now, cost: now.cost / 4 }),
  'no jobs': now => ({ ...now, without: now.without * 0.7 }),
  'better jobs': now => ({ ...now, without: now.without * 1.3 }),
  'fewer customers': now => ({ ...now, customers: now.customers * 0.6 }),
};

describe('starting for oneself, month by month', () => {
  // Identity.
  it('TN1 where nothing moves, nothing moves, to the last bit', () => {
    for (const { setup, now, seen } of CASES) {
      const one = beginTryingNow(setup, now);
      for (let month = 0; month < 240; month++) {
        const { average, starts, there, unsure, sellers } = one.month({ ...now });
        expect([average, starts, there, unsure, sellers], seen).toEqual([
          one.quiet.average,
          0,
          0,
          0,
          0,
        ]);
      }
    }
  });

  // Consequence: limit 9 of the design. The rule for the end is worked out without any months.
  it.each(Object.entries(CHANGES))(
    'TN2 held still, it ends where the rule settles: %s',
    (_, change) => {
      for (const { setup, now, seen } of CASES) {
        const one = beginTryingNow(setup, now);
        const trying = beginTrying(setup);
        const [before, end] = [trying.settle(now), trying.settle(change(now))];
        let last = one.month(change(now));
        for (let month = 1; month < 8000; month++) {
          last = one.month(change(now));
        }
        expect(last.average / end.average, seen).toBeCloseTo(1, 6);
        expect((before.there + last.there) / end.there, seen).toBeCloseTo(1, 2);
        expect((one.quiet.starts + last.starts) / end.startsEachMonth, seen).toBeCloseTo(1, 2);
      }
    },
  );

  // Accounting: limit 2.
  it.each(Object.entries(CHANGES))(
    'TN3 every month all earn together what customers bring: %s',
    (_, change) => {
      for (const { setup, now, seen } of CASES) {
        const one = beginTryingNow(setup, now);
        const sellersBefore = now.customers / one.quiet.average;
        for (let month = 0; month < 120; month++) {
          const then = month < 60 ? change(now) : now;
          const { average, sellers, starts } = one.month(then, 1.5 * one.quiet.starts);
          expect((average * (sellersBefore + sellers)) / then.customers, seen).toBeCloseTo(1, 9);
          expect(starts, seen).toBeGreaterThanOrEqual(-one.quiet.starts);
          expect(starts, seen).toBeLessThanOrEqual(0.5 * one.quiet.starts * (1 + 1e-12));
        }
      }
    },
  );

  it('TN4 where few can start, each who is there earns more until the others have come', () => {
    for (const { setup, now, seen } of CASES) {
      const need = CHANGES['no jobs']!(now);
      const [free, held] = [beginTryingNow(setup, now), beginTryingNow(setup, now)];
      const [first, slow] = [free.month(need), held.month(need, 1.2 * held.quiet.starts)];
      expect(first.starts, seen).toBeGreaterThan(slow.starts);
      expect(slow.average, seen).toBeGreaterThan(first.average);
      let last = slow;
      for (let month = 0; month < 8000; month++) {
        const next = held.month(need, 3 * held.quiet.starts);
        expect(next.average / last.average, seen).toBeLessThan(1 + 1e-9);
        last = next;
      }
      expect(last.average / first.average, seen).toBeCloseTo(1, 6);
    }
  });

  it('TN5 where jobs come back, the extra ones leave again and it ends as it began', () => {
    for (const { setup, now, seen } of CASES) {
      const one = beginTryingNow(setup, now);
      for (let month = 0; month < 60; month++) {
        one.month(CHANGES['no jobs']!(now));
      }
      let last = one.month(now);
      for (let month = 0; month < 8000; month++) {
        last = one.month(now);
      }
      expect(Math.abs(last.there) / (now.customers / one.quiet.average), seen).toBeLessThan(1e-6);
    }
  });

  it('TN7 what a month would bring is what it brings, and asking moves nothing', () => {
    for (const { setup, now, seen } of CASES) {
      const [asked, plain] = [beginTryingNow(setup, now), beginTryingNow(setup, now)];
      for (let month = 1; month <= 60; month++) {
        const then = { ...now, without: now.without * (1 - 0.004 * month) };
        const would = asked.wouldBe(then, 1e9);
        asked.wouldBe({ ...then, without: then.without * 1.3 }, 1e9);
        expect(asked.month(then, 1e9), seen).toEqual(would);
        expect(plain.month(then, 1e9), seen).toEqual(would);
      }
    }
  });

  it('TN6 twice all money, the same people', () => {
    const twice = ({ cost, without, customers }: TryingNow): TryingNow => ({
      cost: 2 * cost,
      without: 2 * without,
      customers: 2 * customers,
    });
    for (const { setup, now, seen } of CASES) {
      const [one, other] = [beginTryingNow(setup, now), beginTryingNow(setup, twice(now))];
      for (let month = 0; month < 60; month++) {
        const need = CHANGES['no jobs']!(now);
        const [a, b] = [one.month(need), other.month(twice(need))];
        expect(b.there / a.there, seen).toBeCloseTo(1, 6);
        expect(b.average / a.average, seen).toBeCloseTo(2, 9);
      }
    }
  });
});
