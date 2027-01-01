/** Who loses what when a place closes. Rule and equations: docs/model/closing.md, LU1 to LU8. */
import { describe, expect, it } from 'vitest';
import { debtsByKind, lossesOf, monthsByLaw, unpaidOf, type OwedByKind } from '../model/leftUnpaid';
import { beginOpenPlaces, type OpenPlacesNow, type PlaceKind } from '../model/openPlaces';
import { beginTaken, lossesOfTaken, owedByTaken } from '../model/takenPlaces';
import { random } from '../random';

const SEED = 20261231;
interface Drawn {
  readonly seen: string;
  readonly kind: PlaceKind;
  readonly owed: OwedByKind;
}
/** Kinds of business by chance, and what their places owe, in billions of dollars. */
function drawn(count: number): Drawn[] {
  const draw = random(SEED);
  const between = (low: number, high: number): number => low + draw() * (high - low);
  return Array.from({ length: count }, (_, k) => {
    const [followsSales, rent, left] = [between(0.1, 0.6), between(0.02, 0.2), between(0.05, 0.2)];
    const closing = between(0.04, 0.15);
    const kind: PlaceKind = {
      costs: {
        followsSales,
        rent,
        endsWithDoor: 1 - followsSales - rent - left,
        debts: between(0, left),
      },
      leaseYears: between(1, 10),
      reserves: between(0.05, 0.5),
      closing,
      otherReasons: closing * between(0, 0.7),
      newLuck: between(0.1, 0.3),
      lasts: between(0.5, 0.75),
      buildMonths: between(6, 37),
      asked: between(0.05, 0.15),
    };
    const sales = between(1, 1000) * 1e9;
    const owed: OwedByKind = {
      sales,
      debts: sales * between(0, 2),
      staffPay: sales * between(0.1, 0.6),
      smallestStaff: between(0.15, 0.65),
      lawMonths: between(0, 9),
    };
    return { seen: `seed ${SEED}, case ${k}: ${JSON.stringify({ kind, owed })}`, kind, owed };
  });
}
/** Months of a kind whose customers are a part of those at the start. */
function follow(kind: PlaceKind, months: number, customers: number): OpenPlacesNow[] {
  const places = beginOpenPlaces(kind);
  let expected = 1;
  return Array.from({ length: months }, () => {
    expected += (customers - expected) / 37;
    const dearer = { followsSales: 1, endsWithDoor: 1, rent: 1, debts: 1 };
    return places.step({ customers, expected, price: 1, dearer, setUp: 1 });
  });
}
const FIRST = ['staff', 'lenders'] as const;

describe('who loses what when a place closes', () => {
  // Accounting: whatever isn't paid somebody loses, whoever is paid first.
  it('LU1 what was owed is what the things bring and what staff, lenders and the landlord lose', () => {
    for (const { kind, owed, seen } of drawn(40)) {
      for (const now of follow(kind, 24, 0.7)) {
        const unpaid = unpaidOf(owed, now);
        for (const first of FIRST) {
          const { things, lenders, staff, landlord } = lossesOf(unpaid, 0.4, first);
          const all = unpaid.closed + unpaid.staff + unpaid.landlord;
          expect((things + lenders + staff + landlord) / all, seen).toBeCloseTo(1, 12);
          expect(Math.min(things, lenders, staff, landlord), seen).toBeGreaterThanOrEqual(0);
          expect(lenders / unpaid.closed, seen).toBeCloseTo(0.4, 12);
        }
      }
    }
  });

  // By the order: who comes later gets nothing while somebody before them lacks something.
  it('LU2 whoever is paid later gets nothing as long as somebody before them loses', () => {
    for (const { kind, owed, seen } of drawn(20)) {
      const unpaid = unpaidOf(owed, follow(kind, 12, 0.8).at(-1)!);
      expect(lossesOf(unpaid, 0.4, 'staff').staff, seen).toBe(0);
      expect(lossesOf(unpaid, 0.4, 'lenders').staff, seen).toBe(unpaid.staff);
      for (const first of FIRST) {
        expect(lossesOf(unpaid, 0.4, first).landlord, seen).toBe(unpaid.landlord);
      }
    }
  });

  // Theory: at rest the same happens every month, so a country without a shock has no more unpaid than in any month.
  it('LU3 without a shock each month leaves as much unpaid as the first', () => {
    for (const { kind, owed, seen } of drawn(40)) {
      const [first, ...later] = follow(kind, 60, 1).map(now => unpaidOf(owed, now));
      for (const now of later) {
        for (const who of ['closed', 'runOn', 'staff', 'landlord'] as const) {
          expect(Math.abs(now[who] - first![who]), `${who}, ${seen}`).toBeLessThan(
            1e-9 * owed.sales,
          );
        }
      }
    }
  });

  // Accounting: only who works in a place when its money ends is owed anything there. Who shut before has let them go before.
  it('LU4 staff are owed for places that were open until their money was gone, and for no others', () => {
    for (const { kind, seen } of drawn(40)) {
      for (const customers of [1, 0.9, 0.5]) {
        for (const { withStaff, closed } of follow(kind, 24, customers)) {
          expect(withStaff.places, seen).toBeGreaterThanOrEqual(0);
          expect(withStaff.places, seen).toBeLessThanOrEqual(closed.money * (1 + 1e-12));
          // They were about to close, so none of them sold as much as places do on average.
          expect(withStaff.sold, seen).toBeLessThanOrEqual(withStaff.places);
        }
      }
      // With no customer at all every place is shut, so nobody is left who could lose the pay.
      const { withStaff, closed } = follow(kind, 6, 0).at(-1)!;
      expect(closed.money, seen).toBeGreaterThan(0);
      expect(withStaff.places, seen).toBe(0);
    }
  });

  // Theory: fewer customers, more places without money. What all lenders lose together can be less for a while: nobody opens for customers who
  // are gone, and who hasn't opened can't fail. Loans of places that stood at the start aren't told apart here.
  it('LU5 the more customers stay away, the more places close because their money is gone', () => {
    for (const { kind, seen } of drawn(40)) {
      const [usual, tenth, third] = [1, 0.9, 0.7].map(customers =>
        follow(kind, 24, customers).reduce((sum, { closed }) => sum + closed.money, 0),
      );
      expect(tenth!, seen).toBeGreaterThan(usual!);
      expect(third!, seen).toBeGreaterThan(tenth!);
    }
  });

  it('LU6 where the law gives nothing in a layoff, staff lose nothing', () => {
    for (const { kind, owed } of drawn(5)) {
      const now = follow(kind, 12, 0.7).at(-1)!;
      expect(unpaidOf({ ...owed, lawMonths: 0 }, now).staff).toBe(0);
    }
  });

  it('LU7 what all kinds owe together is what companies owe', () => {
    const draw = random(SEED);
    const interest = Array.from({ length: 33 }, () => draw());
    const debts = debtsByKind(5e12, interest);
    expect(debts.reduce((sum, one) => sum + one, 0) / 5e12).toBeCloseTo(1, 12);
    expect(debts[0]! / debts[1]!).toBeCloseTo(interest[0]! / interest[1]!, 12);
  });

  it('LU8 months by law go through what the law gives after 1, 5 and 10 years', () => {
    const law = [1, 3, 8] as const;
    expect([0, 1, 5, 10, 30].map(years => monthsByLaw(years, law))).toEqual([1, 1, 3, 8, 8]);
    expect(monthsByLaw(3, law)).toBe(2);
  });

  // Theory: an owner bridges a bad year as long as the place is worth more than what is missing. Where places differ only by their years and
  // the usual one pays all it owes, nobody who can pay staff and rent fails a loan.
  it('LU14 who pays all debts over good and bad years fails no loan in a bad one', () => {
    for (const { kind, owed, seen } of drawn(20)) {
      const { followsSales, endsWithDoor, rent } = kind.costs;
      const debts = 0.3 * (1 - followsSales - endsWithDoor - rent);
      const only = { ...kind, costs: { ...kind.costs, debts }, lasts: 0.001, newLuck: 0.001 };
      const { closed, runOn } = unpaidOf(owed, follow(only, 1, 1)[0]!);
      expect(runOn, seen).toBeLessThan(0.001 * (closed + owed.debts / 12));
    }
  });

  // Accounting: what a place can't bear is written off once. After that only a place that is new, or whose luck has changed, can fail a loan.
  it('LU15 no loan fails again and again: at rest no more fail than places that open or change their luck', () => {
    for (const { kind, owed, seen } of drawn(40)) {
      const now = follow({ ...kind, newLuck: 0.02 }, 1, 1)[0]!;
      const { runOn, writtenDown } = now.debtsFail;
      expect(writtenDown, seen).toBeLessThanOrEqual(runOn);
      // Some owe less than others, so a loan that fails is a slightly larger part of all debts than its place is of all places.
      const come = (now.opened + (now.leased * 0.02) / 12) / now.leased;
      expect(runOn, seen).toBeLessThan(come);
      expect(unpaidOf(owed, now).runOn, seen).toBeCloseTo(owed.debts * runOn, 3);
    }
  });
});

describe('debts of places taken whole', () => {
  it('counts loans and staff in place before the shock even if every door shuts', () => {
    const dearer = { followsSales: 1, endsWithDoor: 1, rent: 1, debts: 1 };
    for (const { kind, owed, seen } of drawn(20)) {
      for (const gone of [0, 0.2, 1]) {
        const run = beginOpenPlaces(kind);
        const news = { customers: 1 - gone, expected: 1 - gone, price: 1, dearer, setUp: 1 };
        const now = run.step({ ...news, gone });
        const due = owedByTaken(owed, now.takenLeave);
        expect(due.lenders / owed.debts, seen).toBeCloseTo(gone, 11);
        expect(due.staff / ((owed.staffPay * owed.lawMonths) / 12), seen).toBeCloseTo(gone, 6);
        expect(due.landlord / owed.sales, seen).toBeCloseTo(
          kind.costs.rent * kind.leaseYears * gone,
          10,
        );
        expect(now.debtsFail.closed, seen).toBeCloseTo(
          (1 - gone) * follow(kind, 1, 1)[0]!.debtsFail.closed,
          6,
        );
        expect(run.step(news).takenLeave.debts, seen).toBe(0);
        for (const first of FIRST) {
          const all = due.lenders + due.staff + due.landlord;
          const { paid, kept, things, lenders, staff, landlord } = lossesOfTaken(due, 0.4, first);
          expect((paid + kept - due.reserves) / owed.sales, seen).toBeCloseTo(0, 12);
          expect((paid + things + lenders + staff + landlord - all) / owed.sales, seen).toBeCloseTo(
            0,
            12,
          );
          expect(
            Math.min(paid, kept, things, lenders, staff, landlord),
            seen,
          ).toBeGreaterThanOrEqual(0);
          expect(lossesOfTaken({ ...due, reserves: 0 }, 0.4, first), seen).toEqual({
            ...lossesOf({ ...due, closed: due.lenders }, 0.4, first),
            paid: 0,
            kept: 0,
          });
          const rich = lossesOfTaken({ ...due, reserves: 2 * all }, 0.4, first);
          expect(rich.lenders + rich.staff + rich.landlord + rich.things, seen).toBe(0);
          expect((rich.kept - all) / owed.sales, seen).toBeCloseTo(0, 12);
        }
      }
    }
  });

  it('pays by priority without sharing reserves with another place or a later month', () => {
    const sum = beginTaken(0.5);
    const kind = { debts: 10, staffPay: 6, sales: 1, smallestStaff: 0.5, lawMonths: 12 };
    const taken = { debts: 1, rent: 3, reserves: 4, withStaff: { places: 1, sold: 1 } };
    sum.add(1, kind, taken, false);
    sum.add(1, kind, { ...taken, reserves: 50 }, true);
    sum.add(2, kind, taken, true);
    const { owed, staffFirst, lendersFirst } = sum.told(1, 0.6);
    expect([...owed]).toEqual([0, 38]);
    expect(staffFirst.banks[1]).toBe(3);
    expect(staffFirst.staff[1]).toBe(0);
    expect(lendersFirst.others[1]).toBeCloseTo(1.2, 12);
    expect(lendersFirst.staff[1]).toBe(6);
    expect(lendersFirst.kept[1]).toBe(31);
    expect(sum.told(2, 0.6).lendersFirst.onBuildings[2]).toBe(3);
  });
});
