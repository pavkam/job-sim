/**
 * What people expect imports to do to prices where a money is dear for what it earns (../model/importsAhead.ts).
 * Design: docs/model/exchange-rates.md, "Dearer imports to come".
 */
import { describe, expect, it } from 'vitest';
import { importsAhead, type ImportsNow } from '../model/importsAhead';
import { pricesComeBack, pricesLearned, pricesStay } from '../model/pricePath';
import { random } from '../random';

const CASES = Array.from({ length: 200 }, (_, n) => {
  const seed = 18931 + n;
  const next = random(seed);
  const between = (low: number, high: number): number => low + (high - low) * next();
  const now: ImportsNow = {
    buysAbroad: between(0.6, 1.6),
    forInterest: between(-0.4, 0.4),
    tradeMonths: between(24, 200),
    passOn: between(0.2, 1),
    passedWithin: between(6, 36),
    reached: between(-0.2, 0.2),
    part: between(0.05, 0.8),
    push: between(-0.02, 0.02),
  };
  return { name: `seed ${seed}`, now };
});
/** What all months after this one add to prices. */
const added = (now: ImportsNow, months: number): number => {
  const path = importsAhead(now);
  return Array.from({ length: months }, (_, m) => path(m + 1)).reduce((a, b) => a + b, 0) / 12;
};
const LONG = 6000;

describe('what imports are expected to do to prices', () => {
  // Accounting: prices of a month add up to a level, and that level is the one at which the shops have passed on all they pass on.
  it('IA1 in the end imports cost what the money buys once lenders have had their interest', () => {
    for (const { name, now } of CASES) {
      const buysInTheEnd = now.buysAbroad * Math.exp(-now.forInterest);
      const level = now.passOn * (1 / buysInTheEnd - 1);
      expect(added(now, LONG), name).toBeCloseTo(now.part * (level - now.reached), 9);
    }
  });

  it('IA2 a money that is dear for its interest makes imports dearer in the years to come, a cheap one cheaper', () => {
    for (const { name, now } of CASES) {
      const without = { ...now, forInterest: 0 };
      for (const months of [12, 60, 120]) {
        const more = added(now, months) - added(without, months);
        expect(Math.sign(more), `${name}, ${months} months`).toBe(Math.sign(now.forInterest));
      }
    }
  });

  // Accounting: who holds the money for a month gets the interest of that month and loses as much on the money (gapAhead.ts).
  it('IA3 where shops pass all on at once, imports get dearer by just what lenders earned that month', () => {
    for (const { name, now } of CASES) {
      const atOnce = {
        ...now,
        passOn: 1,
        passedWithin: 1,
        part: 1,
        reached: 1 / now.buysAbroad - 1,
      };
      const path = importsAhead(atOnce);
      let price = 1 / now.buysAbroad;
      for (let month = 1; month <= 60; month++) {
        const before = price;
        price += path(month) / 12;
        const earned =
          (now.forInterest / now.tradeMonths) * (1 - 1 / now.tradeMonths) ** (month - 1);
        expect(Math.log(price / before), `${name}, month ${month}`).toBeCloseTo(earned, 12);
      }
    }
  });

  it('IA4 without such a money the push of today fades as any cost does, and this month is what it is', () => {
    for (const { name, now } of CASES) {
      const plain = { ...now, forInterest: 0 };
      const path = importsAhead(plain);
      expect(path(0), name).toBe(now.push);
      for (const month of [1, 12, 40]) {
        expect(path(month + 1) / path(month), name).toBeCloseTo(1 - 1 / now.passedWithin, 9);
      }
    }
  });

  it('IA5 what people expect of prices takes it in, whatever they make of a slump', () => {
    const rule = { anchoring: 0.8, gapFades: 24, costsReach: 24 };
    const still = { expected: 0, byGap: 0, byCosts: 0 };
    for (const { name, now } of CASES) {
      const dear = {
        ...now,
        forInterest: 0.2,
        reached: now.passOn * (1 / now.buysAbroad - 1),
        push: 0,
      };
      for (const expects of [pricesComeBack, pricesLearned, pricesStay]) {
        const path = expects(rule)({ ...still, byImports: importsAhead(dear) });
        expect(path(0), name).toBe(0);
        expect(path(12), name).toBeGreaterThan(importsAhead(dear)(12));
      }
    }
  });
});
