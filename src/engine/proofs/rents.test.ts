import { describe, expect, it } from 'vitest';
import { beginRents, leasesUnder, settle, type LeaseFacts, type LeaseRule } from '../model/rents';
import { random } from '../random';

const RULES: readonly LeaseRule[] = ['prices', 'steps', 'local_level', 'contract_end', 'landlord'];
const FACTS: Omit<LeaseFacts, 'rules'> = {
  moved: 0.1,
  contractMonths: 12,
  levelMonths: 72,
  mostIn3Years: 0.2,
  usual: 1.02 ** (1 / 12),
};
const MONTHS = 216;
const only = (rule: LeaseRule): LeaseFacts => ({ ...FACTS, rules: { [rule]: 1 } });
/** New rents that wander, and prices that follow them half way. */
function wander(seed: number): { fresh: number; prices: number }[] {
  const next = random(seed);
  let fresh = 1;
  return Array.from({ length: MONTHS }, () => {
    fresh *= 1 + 0.03 * (next() - 0.55);
    return { fresh, prices: (1 + fresh) / 2 };
  });
}

/** The rents of one kind of tenants. */
const rentsOf = (facts: LeaseFacts) => {
  const step = beginRents(settle(facts), 1);
  return (fresh: number, priceLevel: number): number => step([fresh], priceLevel)[0]!;
};

describe('rents, lease by lease', () => {
  it.each(RULES)('RE1 %s: without a shock nothing moves', rule => {
    const rent = rentsOf(only(rule));
    for (let m = 1; m <= MONTHS; m++) {
      expect(Math.abs(rent(1, 1) - 1), `month ${m}`).toBeLessThan(1e-12);
    }
  });

  it.each(RULES)('RE2 %s: all amounts of money times two, every rent times two', rule => {
    const [one, two] = [leasesUnder(rule, only(rule)), leasesUnder(rule, only(rule))];
    let before = 1;
    for (const { fresh, prices } of wander(11)) {
      const rent = one.step(fresh, prices / before);
      expect(Math.abs(two.step(2 * fresh, prices / before) / rent - 2)).toBeLessThan(1e-12);
      before = prices;
    }
  });

  // In money and not against the twin: each lease rises in a month of its own, so the two paths fall out of step by up to 0.13%.
  it.each(['local_level', 'contract_end', 'landlord'] as const)(
    'RE3 %s: the average never passes the dearest new rent so far, nor falls below the cheapest',
    rule => {
      for (const seed of [1, 2, 3, 4]) {
        const rent = leasesUnder(rule, only(rule));
        let [low, high] = [Infinity, 0];
        for (const { fresh, prices } of wander(seed)) {
          [low, high] = [Math.min(low, fresh), Math.max(high, fresh)];
          const now = rent.step(fresh, prices);
          expect(now, `seed ${seed}`).toBeLessThanOrEqual(high * (1 + 1e-12));
          expect(now, `seed ${seed}`).toBeGreaterThanOrEqual(low * (1 - 1e-12));
        }
      }
    },
  );

  it('RE4 nobody moves: rents tied to prices are the price level, rents with steps stay on their path', () => {
    const [tied, steps] = [
      rentsOf({ ...FACTS, moved: 0, rules: { prices: 1 } }),
      rentsOf({ ...FACTS, moved: 0, rules: { steps: 1 } }),
    ];
    for (const { fresh, prices } of wander(5)) {
      expect(tied(fresh, prices)).toBeCloseTo(prices, 10);
      expect(steps(fresh, prices)).toBeCloseTo(1, 10);
    }
  });

  it('RE5 everyone moves each month: under every rule the rent is that of new leases', () => {
    for (const rule of RULES) {
      const rent = rentsOf({ ...only(rule), moved: 1 });
      for (const { fresh, prices } of wander(6)) {
        expect(rent(fresh, prices), rule).toBeCloseTo(fresh, 10);
      }
    }
  });

  it('RE6 where the contract ends after a year and nobody moves, every rent is one of the last twelve new ones', () => {
    const rent = leasesUnder('contract_end', { ...only('contract_end'), moved: 0.5 });
    const path = wander(7).map(({ fresh }) => fresh);
    path.forEach((fresh, m) => {
      const now = rent.step(fresh, 1);
      const year = path.slice(Math.max(0, m - 11), m + 1);
      expect(now).toBeLessThanOrEqual(Math.max(...year) * (1 + 1e-12));
      expect(now).toBeGreaterThanOrEqual(Math.min(...year) * (1 - 1e-12));
    });
  });

  it('RE7 a landlord who may only raise never lets a running rent fall: rents fall more slowly than at the end of a contract', () => {
    const [raises, ends] = [rentsOf(only('landlord')), rentsOf(only('contract_end'))];
    for (let m = 1; m <= MONTHS; m++) {
      const fresh = Math.max(0.7, 1 - 0.01 * m);
      expect(raises(fresh, 1), `month ${m}`).toBeGreaterThanOrEqual(ends(fresh, 1) - 1e-12);
    }
  });

  it('RE8 the rent of one kind of tenants never depends on that of another', () => {
    for (const rule of RULES) {
      const [both, first, second] = [
        beginRents(settle(only(rule)), 2),
        rentsOf(only(rule)),
        rentsOf(only(rule)),
      ];
      const other = wander(9);
      wander(8).forEach(({ fresh, prices }, m) => {
        const [a, b] = both([fresh, other[m]!.fresh], prices);
        expect(a, rule).toBe(first(fresh, prices));
        expect(b, rule).toBe(second(other[m]!.fresh, prices));
      });
    }
  });
});
