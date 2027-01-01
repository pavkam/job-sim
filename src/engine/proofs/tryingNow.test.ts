/** Starting for oneself, month by month. Design: docs/model/own-business.md, TN1 to TN6. All cases are drawn, none is a country. */
import { describe, expect, it } from 'vitest';
import { beginTrying, type TryingNow, type TryingSetup } from '../model/trying';
import { beginTryingNow, type FromBefore } from '../model/tryingNow';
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

/** Those from before differ evenly, by up to this much a month. */
const evenly = (most: number): FromBefore => ({
  more: [0.1, 0.3, 0.5, 0.7, 0.9].map(part => part * most),
  within: by => Math.min(1, Math.max(0, by / most)),
});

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

  // Theory: whoever likes it more goes on where it isn't worth it to others any more. So the more people differ, the more they sell together
  // and the less each earns. It says nothing about heads: weaker ones go on longer too. Where nothing moves nothing moves, to the last bit.
  it.each(['better jobs', 'fewer customers'])(
    'TN8 the more those from before differ in how they like it, the longer they put up with less: %s',
    which => {
      for (const { setup, now, seen } of CASES) {
        const earns = [undefined, evenly(0.3 * now.without), evenly(now.without)].map(before => {
          const one = beginTryingNow(setup, now, before);
          for (let month = 0; month < 24; month++) {
            const same = one.month({ ...now });
            expect([same.there, same.before.there, same.average], seen).toEqual([
              0,
              0,
              one.quiet.average,
            ]);
          }
          let last = one.month(CHANGES[which]!(now));
          for (let month = 0; month < 600; month++) {
            last = one.month(CHANGES[which]!(now));
          }
          expect(last.came.there, seen).toBeLessThan(1e-6 * one.quiet.sellers);
          expect(last.before.sellers, seen).toBeLessThan(0);
          return last.average;
        });
        expect(earns[0]!, seen).toBeGreaterThan(earns[1]!);
        expect(earns[1]!, seen).toBeGreaterThan(earns[2]!);
      }
    },
  );

  // Theory: of two people as good as each other, who has nothing else goes on at least as long as who has a choice. Accounting: everybody is
  // counted once, and all together earn what customers spend.
  it('TN10 who has nothing else to live on goes on longer than who can choose', () => {
    for (const { setup, now, seen } of CASES) {
      const one = beginTryingNow(setup, now, evenly(0.3 * now.without));
      const [usual, many] = [one.quiet.starts, one.quiet.starts / 2];
      const need = { cost: now.cost, without: 0, most: 0 };
      const first = one.month(
        { ...now, without: 0.5 * now.without, need: { ...need, most: many } },
        usual + many,
      );
      expect(first.needStarts, seen).toBe(many);
      expect(first.starts, seen).toBeCloseTo(many, 9);
      let last = first;
      for (let month = 2; month <= 120; month++) {
        last = one.month({ ...now, need }, usual);
        const { came, need: inNeed, before, there, sellers, average } = last;
        expect(inNeed.there, seen).toBeGreaterThanOrEqual(came.there * (1 - 1e-9));
        expect(came.there + inNeed.there + before.there, seen).toBeCloseTo(there, 6);
        const all = one.quiet.sellers + (now.beside ?? 0) + sellers;
        expect((all * average) / now.customers, seen).toBeCloseTo(1, 9);
      }
      expect(last.need.there, seen).toBeGreaterThan(last.came.there);
    }
  });

  // Theory: the more a month without it is worth to them, the sooner they give up. As much as to who can choose: then they are no others.
  it('TN12 the less somebody in need puts up with, the fewer go on, and at the end they do as all others', () => {
    for (const { setup, now, seen } of CASES) {
      const lasts = [0, 0.5, 1].map(part => {
        const one = beginTryingNow(setup, now);
        const need = { cost: now.cost, without: part * now.without };
        const many = one.quiet.starts / 2;
        // As many of each begin in the same month, whatever they do later.
        const first = { ...now, without: 0.5 * now.without };
        one.month({ ...first, need: { cost: now.cost, without: 0, most: many } }, 3 * many);
        let last = one.month({ ...now, need: { ...need, most: 0 } }, 2 * many);
        for (let month = 3; month <= 60; month++) {
          last = one.month({ ...now, need: { ...need, most: 0 } }, 2 * many);
        }
        return last;
      });
      const [least, half, all] = lasts.map(({ need }) => need.there);
      expect(least!, seen).toBeGreaterThan(half!);
      expect(half!, seen).toBeGreaterThan(all!);
      expect(all! / lasts[2]!.came.there, seen).toBeCloseTo(1, 6);
    }
  });

  // Accounting: all together earn just what customers bring, also where nobody in need finds room, some do or all.
  it('TN13 all earn what customers spend, however many in need would begin', () => {
    let [none, some, all] = [0, 0, 0];
    for (const { setup, now, seen } of CASES) {
      for (const before of [undefined, evenly(0.3 * now.without)]) {
        for (const part of [0, 0.5, 1]) {
          for (const customers of [0.3, 0.9, 1.1, 3]) {
            const one = beginTryingNow(setup, now, before);
            const most = 0.1 * one.quiet.sellers;
            const need = { cost: now.cost, without: part * now.without, most };
            for (let month = 1; month <= 24; month++) {
              const next = one.month(
                { ...now, customers: customers * now.customers, need },
                1.5 * one.quiet.starts,
              );
              const sellers = one.quiet.sellers + (now.beside ?? 0) + next.sellers;
              const where = `${seen}, ${part}, ${customers}, month ${month}`;
              expect((sellers * next.average) / (customers * now.customers), where).toBeCloseTo(
                1,
                6,
              );
              none += Number(next.needStarts === 0);
              all += Number(next.needStarts === most);
              some += Number(next.needStarts > 0 && next.needStarts < most);
            }
          }
        }
      }
    }
    expect(Math.min(none, some, all)).toBeGreaterThan(0);
  });

  // Theory: nobody begins where a try isn't worth its cost, whatever else they have.
  it('TN11 those in need begin until a try is worth just its cost to them', () => {
    for (const { setup, now, seen } of CASES) {
      const lowest = beginTrying(setup).averageAt({ cost: now.cost, without: 0 });
      for (const before of [undefined, evenly(0.3 * now.without)]) {
        const [some, all] = [0.01, 1e6].map(most => {
          const one = beginTryingNow(setup, now, before);
          return one.month(
            { ...now, need: { cost: now.cost, without: 0, most: most * one.quiet.sellers } },
            one.quiet.starts,
          );
        });
        expect(some!.average, seen).toBeGreaterThan(all!.average);
        expect(all!.average / lowest, seen).toBeCloseTo(1, 9);
        expect(all!.needStarts, seen).toBeGreaterThan(some!.needStarts);
      }
    }
  });

  // Accounting: in a quiet run as many stop in a month as start. Only they can stay longer.
  it('TN9 never more stay longer in a month than would have stopped', () => {
    for (const { setup, now, seen } of CASES) {
      for (const before of [undefined, evenly(now.without)]) {
        const one = beginTryingNow(setup, now, before);
        let there = 0;
        for (let month = 0; month < 240; month++) {
          const next = one.month(CHANGES['no jobs']!(now), one.quiet.starts).before.there;
          expect(next - there, seen).toBeLessThanOrEqual(one.quiet.starts * (1 + 1e-9));
          there = next;
        }
        expect(there, seen).toBeGreaterThan(0);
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
