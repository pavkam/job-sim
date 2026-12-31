/** Which customers go to places and which to people who work alone, also after some gave up and others began. WG1 to WG5 in docs/model/closing.md. */
import { describe, expect, it } from 'vitest';
import { type AskedOfKind, customersOfPlaces, eachPlaceSells } from '../model/customersOfPlaces';
import { random } from '../random';

const draw = random(1687);
const between = (low: number, high: number): number => low + draw() * (high - low);
/** Kinds in which places sell between a tenth and nearly all, with a shock that left most of them. */
const CASES = Array.from({ length: 500 }, () => {
  const sellHere = between(0.1, 0.99);
  return {
    sellHere,
    left: 1 - between(0, 0.8) * sellHere,
    sales: between(0.3, 1.3),
    gaveUp: between(0, 1),
    started: between(0, 0.1),
  };
});
/** What each of those sells who worked alone from the start and is still there, and what they sell together. */
const eachAlone = ({ sales, left, sellHere, gaveUp = 0 }: AskedOfKind): number =>
  Math.min(1, sales / (left - (1 - sellHere) * gaveUp));
const byThem = (one: AskedOfKind): number =>
  (1 - one.sellHere) * (1 - (one.gaveUp ?? 0)) * eachAlone(one);

describe('who gets which customers', () => {
  it('WG1 places, those who work alone and those who began sell together what is asked for', () => {
    for (const one of CASES) {
      const places = customersOfPlaces(one).customers * one.sellHere;
      const seen = JSON.stringify(one);
      if (places > 0) {
        expect(places + byThem(one) + one.started, seen).toBeCloseTo(one.sales, 12);
      }
    }
    expect(CASES.filter(one => customersOfPlaces(one).customers > 0).length).toBeGreaterThan(450);
  });

  it('WG2 where nobody gave up or began it is the rule as it was, to the last bit', () => {
    for (const { sales, left, sellHere } of CASES) {
      const alone = Math.min(1, sales / left);
      const { customers } = customersOfPlaces({ sales, left, sellHere });
      expect(customers).toBe(Math.max(0, sales - (1 - sellHere) * alone) / sellHere);
      expect(customersOfPlaces({ sales, left, sellHere, gaveUp: 0, started: 0 }).customers).toBe(
        customers,
      );
    }
  });

  it('WG3 while there are too few customers, those of who gave up go to everybody in step with what each sells', () => {
    for (const one of CASES.filter(one => eachAlone(one) < 1)) {
      const { here, customers } = customersOfPlaces({ ...one, started: 0 });
      expect(customers / here, JSON.stringify(one)).toBeCloseTo(eachAlone(one), 10);
    }
  });

  it('WG4 the more give up, the more customers places get, and the more begin, the fewer', () => {
    for (const one of CASES) {
      const now = customersOfPlaces(one).customers;
      const seen = JSON.stringify(one);
      expect(
        customersOfPlaces({ ...one, gaveUp: one.gaveUp / 2 }).customers,
        seen,
      ).toBeLessThanOrEqual(now + 1e-12);
      expect(
        customersOfPlaces({ ...one, started: one.started * 2 }).customers,
        seen,
      ).toBeLessThanOrEqual(now);
    }
  });

  it('WG5 no place is taken because somebody who worked alone gave up', () => {
    for (const one of CASES) {
      expect(customersOfPlaces(one).here).toBe(customersOfPlaces({ ...one, gaveUp: 0 }).here);
    }
  });

  it('WG6 where nobody counts places, the same people move the same customers', () => {
    for (const one of CASES) {
      const alike = one.sales / one.left;
      expect(eachPlaceSells({ ...one, gaveUp: 0, started: 0 })).toBe(alike);
      const { here, customers } = customersOfPlaces(one);
      const before = customersOfPlaces({ ...one, gaveUp: 0, started: 0 }).customers;
      const seen = JSON.stringify(one);
      // What places have more or less by it is what those who gave up sold less, and those who began sell.
      const moved = (eachPlaceSells(one) - alike) * one.sellHere * here;
      if (customers > 0 && before > 0 && eachPlaceSells(one) > 0) {
        const less = byThem({ ...one, gaveUp: 0 }) - byThem(one);
        expect(moved, seen).toBeCloseTo(less - one.started, 10);
      }
    }
  });
});
