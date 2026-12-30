import { describe, expect, it } from 'vitest';
import { comesBack, staysForGood, type RateNow, type RateRule } from '../model/ratePath';
import { random } from '../random';

/** Banks and slumps from one seed each. A failing proof names the seed. */
const CASES = Array.from({ length: 200 }, (_, k) => {
  const seed = 4001 + k;
  const next = random(seed);
  const between = (low: number, high: number): number => low + (high - low) * next();
  const rate0 = between(0, 0.15);
  const rule: RateRule = {
    rate0,
    floor: Math.min(rate0, between(-0.01, 0.01)),
    gapFades: between(6, 60),
    closesWithin: between(6, 36),
    smoothing: between(0.8, 0.99),
  };
  const needed = between(-0.2, 0.05);
  const now: RateNow = {
    needed,
    forGap: needed * between(0, 1.5),
    forPrices: between(-0.03, 0.03),
  };
  return { name: `seed ${seed}`, rule, now, next, between };
});
const NEVER_BINDS = -1;
const SPANS = [1, 2, 5, 10, 20, 30];

describe('the path of the rate that everybody expects', () => {
  it('EP1 without a gap and with prices as usual nobody expects the rate to move', () => {
    for (const { name, rule } of CASES) {
      for (const expects of [comesBack, staysForGood]) {
        const path = expects(rule)({ needed: 0, forGap: 0, forPrices: 0 });
        for (const years of SPANS) {
          expect(path.mean(years), name).toBe(rule.rate0);
        }
      }
    }
  });

  // How long a rate has stayed is no news. A bank that faces the same gap for years stands still in the end, and then what people
  // expect stands still too. "As long again as it already has" would grow each year.
  it('EP2 the same gap gives the same path, however long it is there', () => {
    for (const { name, rule, now } of CASES) {
      let forGap = 0;
      const after = [240, 480].map(months => {
        for (let m = 0; m < months; m++) {
          forGap += (now.needed - forGap) / rule.closesWithin;
        }
        return comesBack(rule)({ ...now, forGap });
      });
      for (const years of SPANS) {
        // What the bank still lacked after the first of the two spans, and no more.
        const lacks = Math.abs(now.needed) * (1 - 1 / rule.closesWithin) ** 240;
        const apart = Math.abs(after[1]!.mean(years) - after[0]!.mean(years));
        expect(apart, name).toBeLessThanOrEqual(lacks + 1e-12);
      }
    }
  });

  // Summing c(s+1) = c(s) + (w(s+1) - c(s)) / T over all months gives T c + the sum of all wishes to come, w / (e^(1/tau) - 1).
  it('EP3 away from the floor the whole way back adds up to what the two speeds say', () => {
    for (const { name, rule, now } of CASES) {
      const free = { ...rule, floor: NEVER_BINDS };
      const years = 400;
      const all = (comesBack(free)({ ...now, forPrices: 0 }).mean(years) - rule.rate0) * years * 12;
      const said = rule.closesWithin * now.forGap + now.needed / (Math.exp(1 / rule.gapFades) - 1);
      expect(all, name).toBeCloseTo(said, 8);
    }
  });

  // Only once the bank has gone as far as it wants to. On its way down the rate still falls, and a longer loan may get more of it.
  it('EP4 a longer loan gets a smaller part of the same cut, once the bank has gone as far as it wants to', () => {
    for (const { name, rule, now, between } of CASES) {
      const needed = -Math.abs(now.needed);
      const path = comesBack(rule)({ needed, forGap: needed * between(1, 1.5), forPrices: 0 });
      SPANS.slice(1).forEach((years, k) =>
        expect(path.mean(years), name).toBeGreaterThanOrEqual(path.mean(SPANS[k]!) - 1e-12),
      );
    }
  });

  // Nobody can win by borrowing for ten years and lending for one, ten times over.
  it('EP5 a loan of many years costs what the same years cost one by one', () => {
    for (const { name, rule, now } of CASES) {
      const path = comesBack(rule)(now);
      for (const years of SPANS) {
        let sum = 0;
        for (let m = 0; m < years * 12; m++) {
          sum += path.rateIn(m);
        }
        expect(path.mean(years), name).toBeCloseTo(sum / (years * 12), 10);
      }
    }
  });

  it('EP6 a deeper slump never brings the rate back sooner, and it never goes below its floor', () => {
    for (const { name, rule, now, between } of CASES) {
      const deeper = {
        ...now,
        needed: now.needed - between(0, 0.1),
        forGap: now.forGap - between(0, 0.1),
      };
      const [path, low] = [comesBack(rule)(now), comesBack(rule)(deeper)];
      for (let m = 0; m < 360; m++) {
        expect(low.rateIn(m), name).toBeLessThanOrEqual(path.rateIn(m) + 1e-12);
        expect(low.rateIn(m), name).toBeGreaterThanOrEqual(rule.floor - 1e-12);
      }
    }
  });

  it('EP7 who takes today to last for good expects at least as much of a cut as anybody', () => {
    for (const { name, rule, now, between } of CASES) {
      const needed = -Math.abs(now.needed);
      const gone = { needed, forGap: needed * between(1, 1.5), forPrices: 0 };
      for (const years of SPANS) {
        expect(staysForGood(rule)(gone).mean(years), name).toBeLessThanOrEqual(
          comesBack(rule)(gone).mean(years) + 1e-12,
        );
      }
    }
  });
});
