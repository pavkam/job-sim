/** Who loses what lenders don't get back. Rule and equations: docs/model/lost-loans.md, LL1 to LL8. */
import { describe, expect, it } from 'vitest';
import type { Unpaid } from '../model/leftUnpaid';
import { lostOn, lostToLenders, type Lenders } from '../model/lostToLenders';
import { random } from '../random';

const SEED = 20261231;
interface Drawn {
  readonly seen: string;
  readonly now: Unpaid;
  readonly normal: Unpaid;
  readonly lenders: Lenders & { readonly fromAbroad: number };
}
/** Months by chance, in dollars, and who lent. */
function drawn(count: number): Drawn[] {
  const draw = random(SEED);
  const month = (): Unpaid => {
    const runOn = draw() * 1e9;
    return {
      closed: draw() * 1e9,
      runOn,
      writtenDown: runOn * draw(),
      staff: draw() * 1e8,
      landlord: draw() * 1e8,
    };
  };
  return Array.from({ length: count }, (_, k) => {
    const byBanks = draw();
    const lenders = { lost: draw(), byBanks, fromAbroad: (1 - byBanks) * draw() };
    const [now, normal] = [month(), month()];
    return { seen: `seed ${SEED}, case ${k}`, now, normal, lenders };
  });
}
const CASES = drawn(200);
const times = (month: Unpaid, by: number): Unpaid => ({
  closed: month.closed * by,
  runOn: month.runOn * by,
  writtenDown: month.writtenDown * by,
  staff: month.staff * by,
  landlord: month.landlord * by,
});

describe('who loses what lenders don’t get back', () => {
  // Accounting: a dollar that failed comes back or somebody who lent it loses it.
  it('LL1 what failed is what comes back, what is paid on and what all lenders lose', () => {
    for (const { now, normal, lenders, seen } of CASES) {
      const { banks, abroad, others } = lostToLenders(now, normal, lenders);
      const back = (month: Unpaid): number => month.closed * (1 - lenders.lost);
      const paidOn = (month: Unpaid): number => month.runOn - month.writtenDown;
      const failed = now.closed + now.runOn - normal.closed - normal.runOn;
      const known = back(now) + paidOn(now) - back(normal) - paidOn(normal);
      expect(Math.abs(banks + abroad! + others + known - failed), seen).toBeLessThan(1);
    }
  });

  // Theory: the usual losses are in the price of a loan, so nobody is poorer for them.
  it('LL2 in a normal month nobody loses anything', () => {
    for (const { normal, lenders, seen } of CASES) {
      const { banks, abroad, others } = lostToLenders(normal, normal, lenders);
      expect([banks, abroad!, others].map(Math.abs), seen).toEqual([0, 0, 0]);
    }
  });

  // Theory: a place that runs on pays what it can bear, so only the rest is gone, whatever a closed place leaves.
  it('LL3 of places that run on lenders lose what is written down, and no more', () => {
    for (const { now, lenders, seen } of CASES) {
      const runsOn = { ...now, closed: 0 };
      expect(lostOn(runsOn, lenders.lost), seen).toBe(now.writtenDown);
      expect(now.writtenDown, seen).toBeLessThanOrEqual(now.runOn);
    }
  });

  // Bound: no lender loses more than was owed to them.
  it('LL4 lenders never lose more than what failed', () => {
    for (const { now, lenders, seen } of CASES) {
      const all = lostOn(now, lenders.lost);
      expect(all, seen).toBeGreaterThanOrEqual(0);
      expect(all, seen).toBeLessThanOrEqual((now.closed + now.runOn) * (1 + 1e-12));
    }
  });

  // Theory: the less a closed place leaves, the more its lenders lose.
  it('LL5 the less comes back, the more is lost', () => {
    for (const { now, lenders, seen } of CASES) {
      const more = lenders.lost + (1 - lenders.lost) / 2;
      expect(lostOn(now, more), seen).toBeGreaterThan(lostOn(now, lenders.lost));
    }
  });

  // Identity: `lost` is measured as it is, so after whoever was paid before them.
  it('LL6 who is paid first changes nothing for lenders', () => {
    for (const { now, lenders, seen } of CASES) {
      expect(lostOn(now, lenders.lost, 'staff'), seen).toBeCloseTo(lostOn(now, lenders.lost), 3);
    }
  });

  // Identity: money is only a measure.
  it('LL7 with all sums in dollars times two everybody loses twice as much', () => {
    for (const { now, normal, lenders, seen } of CASES) {
      const once = lostToLenders(now, normal, lenders);
      const twice = lostToLenders(times(now, 2), times(normal, 2), lenders);
      expect(twice.banks, seen).toBeCloseTo(2 * once.banks, 3);
      expect(twice.others, seen).toBeCloseTo(2 * once.others, 3);
    }
  });

  // Accounting: who didn't lend loses nothing, and what isn't known isn't told.
  it('LL8 who lent nothing loses nothing, and an unknown part from abroad stays with the others', () => {
    for (const { now, normal, lenders, seen } of CASES) {
      expect(Math.abs(lostToLenders(now, normal, { ...lenders, byBanks: 0 }).banks), seen).toBe(0);
      const known = lostToLenders(now, normal, lenders);
      const unknown = lostToLenders(now, normal, { lost: lenders.lost, byBanks: lenders.byBanks });
      expect('abroad' in unknown, seen).toBe(false);
      expect(unknown.banks, seen).toBe(known.banks);
      expect(unknown.others, seen).toBeCloseTo(known.others + known.abroad!, 3);
    }
  });

  it('refuses parts that can’t be', () => {
    const { now, normal } = CASES[0]!;
    for (const wrong of [
      { lost: 1.2, byBanks: 0.5 },
      { lost: 0.4, byBanks: -0.1 },
      { lost: 0.4, byBanks: 0.7, fromAbroad: 0.5 },
      { lost: NaN, byBanks: 0.5 },
    ]) {
      expect(() => lostToLenders(now, normal, wrong)).toThrow('Parts of what is owed');
    }
  });
});
