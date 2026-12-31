/** What a gap between rates is worth to who holds the money: docs/model/exchange-rates.md, "How long a gap between two rates counts". */
import { describe, expect, it } from 'vitest';
import { gapAhead } from '../model/gapAhead';
import { comesBack, isLearned, staysForGood, type RateNow, type RateRule } from '../model/ratePath';
import { random } from '../random';

const SEED = 1472;
const CASES = 200;

interface Case {
  readonly name: string;
  readonly rule: RateRule;
  readonly now: RateNow;
  readonly trade: number;
}

/** A bank that has gone as far as it wants to, in a slump. `room`: whether it could go on. */
function cases(room: boolean): Case[] {
  const next = random(SEED);
  const between = (low: number, high: number): number => low + (high - low) * next();
  return Array.from({ length: CASES }, (_, k) => {
    const needed = -between(0.002, 0.12);
    const rate0 = room ? 0.5 : between(0, -needed);
    const rule = {
      rate0,
      floor: 0,
      gapFades: between(12, 120),
      closesWithin: between(1, 24),
      smoothing: between(0.5, 0.95),
    };
    const now = { needed, forGap: needed, forPrices: 0, lasting: needed * between(0.1, 0.9) };
    return { name: `seed ${SEED}, case ${k}`, rule, now, trade: between(12, 150) };
  });
}
const ahead = (way: typeof comesBack, { rule, now, trade }: Case): number =>
  gapAhead(way(rule)(now).away, trade);

describe('what a gap between rates counts', () => {
  it('GA1: is nothing without a gap', () => {
    expect(gapAhead(() => 0, 102)).toBe(0);
  });

  it('GA2: is as many months as trade needs where the gap stays, and never more', () => {
    for (const one of cases(false)) {
      const { rule, now, trade, name } = one;
      expect(
        gapAhead(() => 0.01, trade),
        name,
      ).toBeCloseTo((0.01 * trade) / 12, 12);
      const largest = Math.min(rule.rate0 - rule.floor, -now.needed);
      for (const way of [comesBack, isLearned, staysForGood]) {
        expect(-ahead(way, one), name).toBeLessThanOrEqual((largest * trade) / 12 + 1e-12);
      }
    }
  });

  it('GA3: gets smaller as the end of the gap comes nearer, towards nothing', () => {
    for (const one of cases(true)) {
      const path = comesBack(one.rule)(one.now);
      let before = Infinity;
      for (const later of [0, 12, 36, 120]) {
        const now = -gapAhead(months => path.away(later + months), one.trade);
        expect(now, one.name).toBeLessThan(before);
        expect(now, one.name).toBeGreaterThan(0);
        before = now;
      }
    }
  });

  it('GA4: is more, the longer the gap is believed to last', () => {
    for (const one of cases(true)) {
      const [back, learned, stays] = [comesBack, isLearned, staysForGood].map(
        way => -ahead(way, one),
      ) as [number, number, number];
      expect(learned, one.name).toBeGreaterThan(back);
      expect(stays, one.name).toBeGreaterThan(learned);
    }
  });

  // Theory: before the bank has made its cut only who sees the cut coming counts it. Whoever takes today's rate for the one of all years to
  // come can then count less than both others.
  it('GA4b: is more for who has learned that the need lasts, also with the cut still to come', () => {
    let fewer = 0;
    for (const one of cases(true)) {
      const early = { ...one, now: { ...one.now, forGap: 0.2 * one.now.needed } };
      const [back, learned, stays] = [comesBack, isLearned, staysForGood].map(
        way => -ahead(way, early),
      ) as [number, number, number];
      expect(learned, one.name).toBeGreaterThan(back);
      fewer += Number(stays < back);
    }
    expect(fewer).toBeGreaterThan(0);
  });

  // Theory: what the bank wants moves little from one month to the next, so what it reaches does too, and the sum with it. Bonds that came
  // all at once where the rate touches its floor made a money jump by a tenth in a month (Egypt, India).
  it('GA9: moves by no more than what the bank wants does, also where the rate comes to its floor', () => {
    for (const one of cases(false)) {
      const bonds = 0.012;
      const sum = (more: number): number => {
        const { needed } = one.now;
        const path = isLearned(one.rule)({
          ...one.now,
          needed: needed * more,
          forGap: needed * more,
        });
        return gapAhead(
          months => path.away(months) - Math.min(bonds, path.away(months) - path.wanted(months)),
          one.trade,
        );
      };
      const change = 0.001;
      for (let more = 0.2; more < 1.5; more += 0.1) {
        expect(Math.abs(sum(more + change) - sum(more)), one.name).toBeLessThanOrEqual(
          (change * -one.now.needed * one.trade) / 12 + 1e-12,
        );
      }
    }
  });

  it('GA5: is twice as much for twice the gap, away from the floor', () => {
    for (const one of cases(true)) {
      const { needed, forGap, forPrices, lasting } = one.now;
      const twice = {
        needed: 2 * needed,
        forGap: 2 * forGap,
        forPrices: 2 * forPrices,
        lasting: 2 * lasting!,
      };
      const [once, both] = [ahead(isLearned, one), ahead(isLearned, { ...one, now: twice })];
      expect(both / once, one.name).toBeCloseTo(2, 9);
    }
  });

  it('GA6: is more in a deeper slump, though the rate stands at its floor in both', () => {
    let left = 0;
    for (const one of cases(false)) {
      const { needed, lasting } = one.now;
      const deeper = { ...one.now, needed: 1.5 * needed, forGap: 1.5 * needed, lasting: lasting! };
      expect(comesBack(one.rule)(deeper).away(0), one.name).toBe(
        comesBack(one.rule)(one.now).away(0),
      );
      const [more, less] = [-ahead(comesBack, { ...one, now: deeper }), -ahead(comesBack, one)];
      expect(more, one.name).toBeGreaterThanOrEqual(less);
      // A rate that begins next to its floor may stay there in both for as long as anything counts. Then the two weigh the same.
      const floor = one.rule.floor - one.rule.rate0;
      if (comesBack(one.rule)(one.now).away(Math.round(3 * one.trade)) > floor) {
        left++;
        expect(more, one.name).toBeGreaterThan(less);
      }
    }
    expect(left).toBeGreaterThan(CASES / 2);
  });

  it('GA7: gives who holds the money for a month the gap of that month and nothing more', () => {
    for (const one of cases(true)) {
      const path = isLearned(one.rule)(one.now);
      for (const later of [0, 1, 17, 60]) {
        const from = (month: number): number =>
          gapAhead(months => path.away(month + months), one.trade);
        const got = from(later) - (1 - 1 / one.trade) * from(later + 1);
        expect(got * 12, one.name).toBeCloseTo(path.away(later), 4);
      }
    }
  });

  it('GA8: refuses a trade that answers at once', () => {
    expect(() => gapAhead(() => 0.01, 0)).toThrow(RangeError);
  });
});
