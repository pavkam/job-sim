/** Customers go where starting got cheap. Design: docs/model/cheaper-start.md, limits 1, 3, 4 and 5. All cases are drawn, none is a country. */
import { describe, expect, it } from 'vitest';
import { customersMove, savedOf } from '../model/cheaperStart';
import { sumOf } from '../model/numbers';
import { costOf } from '../model/startCost';
import { worthWithout } from '../model/startingOwn';
import { beginTrying } from '../model/trying';
import { random } from '../random';

const SEED = 20261235;
const draw = random(SEED);
const between = (low: number, high: number): number => low + draw() * (high - low);
const KINDS = 6;
const CASES = Array.from({ length: 40 }, (_, k) => ({
  seen: `seed ${SEED}, case ${k}`,
  setup: {
    differ: between(0.3, 0.9),
    finds: 1 / between(6, 48),
    stops: between(0.001, 0.005),
    asked: between(0.002, 0.008),
  },
  sales: Array.from({ length: KINDS }, () => between(1e6, 1e9)),
  kinds: Array.from({ length: KINDS }, () => {
    const earns = between(1000, 6000);
    return { earns, cost: earns * between(0.3, 20), months: between(0, 12) };
  }),
  workLeft: between(0.1, 0.9),
  more: between(0.1, 1),
}));
const savedIn = ({ setup, kinds }: (typeof CASES)[number], workLeft: number): number[] =>
  kinds.map(kind =>
    savedOf({ money: kind.cost, months: kind.months }, worthWithout(setup, kind), workLeft),
  );

describe('customers go where starting got cheap', () => {
  // Identity: limit 1, to the last bit. Each control alone does nothing to the customers.
  it('CH11 nothing moves where a start takes the work that it took, or where nobody spends more', () => {
    for (const one of CASES) {
      const same = one.sales.map(() => 1);
      expect(Array.from(customersMove(one.sales, savedIn(one, 1), one.more)), one.seen).toEqual(
        same,
      );
      expect(Array.from(customersMove(one.sales, savedIn(one, 0.1), 0)), one.seen).toEqual(same);
    }
  });

  // Accounting: limit 4.
  it('CH12 all kinds together sell as much as before, and none less than nothing', () => {
    for (const one of CASES) {
      const moved = customersMove(one.sales, savedIn(one, one.workLeft), one.more);
      expect(
        sumOf(moved.map((part, s) => part * one.sales[s]!)) / sumOf(one.sales),
        one.seen,
      ).toBeCloseTo(1, 12);
      expect(Math.min(...moved), one.seen).toBeGreaterThan(0);
    }
  });

  // Theory: limit 5. AI saves work and not money, so it says by itself which kinds get cheap.
  it('CH13 the larger the part of work in what a start costs, the more customers come, and kinds that save nothing lose the same part each', () => {
    for (const one of CASES) {
      const saved = savedIn(one, one.workLeft);
      const moved = customersMove(one.sales, saved, one.more);
      const order = saved.map((_, s) => s).sort((a, b) => saved[a]! - saved[b]!);
      order.slice(1).forEach((s, k) => {
        expect(moved[s]!, one.seen).toBeGreaterThanOrEqual(moved[order[k]!]!);
      });
      const none = customersMove([...one.sales, 1e8, 3e7], [...saved, 0, 0], one.more);
      expect(none[KINDS], one.seen).toBe(none[KINDS + 1]);
      expect(none[KINDS]!, one.seen).toBeLessThan(1);
    }
  });

  // Theory, free entry: limit 3. More customers bring more sellers and no one more money.
  it('CH14 where they spend more, more are there, who each earn and last as if nobody had spent more', () => {
    for (const { setup, kinds, workLeft, seen } of CASES) {
      const trying = beginTrying(setup);
      for (const kind of kinds) {
        const without = worthWithout(setup, kind);
        const cost = costOf({ money: kind.cost, months: kind.months * workLeft }, without);
        const [few, many] = [1, 1.6].map(part =>
          trying.settle({ cost, without, customers: 1e8 * part }),
        );
        expect(many!.there / few!.there, seen).toBeCloseTo(1.6, 9);
        expect(many!.eachEarns / few!.eachEarns, seen).toBeCloseTo(1, 12);
        expect(many!.left(36), seen).toBeCloseTo(few!.left(36), 12);
      }
    }
  });
});
