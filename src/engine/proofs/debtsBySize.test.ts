/** Whose debts fail, by the size of companies. Rule and equations: docs/model/closing.md, DS1 to DS8. */
import { describe, expect, it } from 'vitest';
import { bySize, staffInSmall, type OfSize, type Sizes } from '../model/debtsBySize';
import { unpaidOf, type OwedByKind } from '../model/leftUnpaid';
import { openPlacesOf, type PlaceKind } from '../model/openPlaces';
import { random } from '../random';

const SEED = 20261231;
const steady = {
  price: 1,
  dearer: { followsSales: 1, endsWithDoor: 1, rent: 1, debts: 1 },
  setUp: 1,
};
/** Kinds of business by chance, and what their companies owe, in billions of dollars. */
function drawn(count: number) {
  const draw = random(SEED);
  const between = (low: number, high: number): number => low + draw() * (high - low);
  return Array.from({ length: count }, (_, k) => {
    const [followsSales, rent, left] = [between(0.1, 0.6), between(0.02, 0.2), between(0.08, 0.2)];
    const closing = between(0.04, 0.15);
    const kind: PlaceKind = {
      costs: {
        followsSales,
        rent,
        endsWithDoor: 1 - followsSales - rent - left,
        debts: left * between(0.1, 0.4),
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
      debts: sales * between(0.1, 2),
      staffPay: sales * between(0.1, 0.6),
      smallestStaff: between(0.15, 0.65),
      lawMonths: between(0, 9),
    };
    const sizes: Sizes = {
      smallSells: between(0.3, 0.7),
      smallOwes: between(0.05, 0.3),
      largeClose: between(0.002, 0.006),
      largeForMoney: between(0.3, 1),
    };
    return {
      seen: `seed ${SEED}, case ${k}: ${JSON.stringify({ kind, owed, sizes })}`,
      kind,
      owed,
      sizes,
    };
  });
}
/** What lenders aren't paid, all months together, by what becomes of the place. */
function unpaidIn(sizes: readonly OfSize[], months: number, customers = 1) {
  const sum = { closed: 0, runOn: 0, writtenDown: 0 };
  for (const { kind, owed } of sizes) {
    const places = openPlacesOf(kind).begin();
    let expected = 1;
    for (let month = 1; month <= months; month++) {
      expected += (customers - expected) / 37;
      const { closed, runOn, writtenDown } = unpaidOf(
        owed,
        places.step({ ...steady, customers, expected }),
      );
      sum.closed += closed;
      sum.runOn += runOn;
      sum.writtenDown += writtenDown;
    }
  }
  return sum;
}
const sumOver = (sizes: readonly OfSize[], of: (one: OfSize) => number): number =>
  sizes.reduce((sum, one) => sum + of(one), 0);

describe('whose debts fail, by the size of companies', () => {
  // Accounting: a kind in two sizes is still the same kind.
  it('DS1 what the two sell, owe, pay their staff and pay in interest is that of the kind', () => {
    for (const { kind, owed, sizes, seen } of drawn(200)) {
      const both = bySize(kind, owed, sizes);
      expect(sumOver(both, one => one.owed.sales) / owed.sales, seen).toBeCloseTo(1, 12);
      expect(sumOver(both, one => one.owed.debts) / owed.debts, seen).toBeCloseTo(1, 12);
      expect(sumOver(both, one => one.owed.staffPay) / owed.staffPay, seen).toBeCloseTo(1, 12);
      const interest = sumOver(both, one => one.kind.costs.debts * one.owed.sales);
      expect(interest / (kind.costs.debts * owed.sales), seen).toBeCloseTo(1, 12);
    }
  });

  // Identity: size alone is no reason.
  it('DS2 where both close as often and owe as much for each dollar sold, the same debts fail as without sizes', () => {
    for (const { kind, owed, sizes, seen } of drawn(20)) {
      const alike = {
        smallSells: sizes.smallSells,
        smallOwes: sizes.smallSells,
        largeClose: kind.closing,
        largeForMoney: 1 - kind.otherReasons / kind.closing,
      };
      for (const customers of [1, 0.8]) {
        const [one, two] = [
          unpaidIn([{ kind, owed }], 24, customers),
          unpaidIn(bySize(kind, owed, alike), 24, customers),
        ];
        for (const what of ['closed', 'runOn', 'writtenDown'] as const) {
          expect(Math.abs(two[what] - one[what]) / owed.debts, `${what}, ${seen}`).toBeLessThan(
            1e-9,
          );
        }
      }
    }
  });

  // Theory: a debt in a closed place fails because the place closes.
  it('DS3 the less often large companies close, the less of the debts is owed by places that close', () => {
    for (const { kind, owed, sizes, seen } of drawn(20)) {
      const closed = [0.002, 0.006, 0.03].map(
        largeClose => unpaidIn(bySize(kind, owed, { ...sizes, largeClose }), 12).closed,
      );
      expect(closed[0]!, seen).toBeLessThan(closed[1]!);
      expect(closed[1]!, seen).toBeLessThan(closed[2]!);
    }
  });

  // Theory: who owes more of each dollar sold can bear less of a bad year.
  it('DS4 the more large companies owe, the more of them get a new owner because of it', () => {
    for (const { kind, owed, sizes, seen } of drawn(20)) {
      const runOn = [0.5, 0.25, 0].map(smallOwes => {
        const large = bySize(kind, owed, { ...sizes, smallOwes }).at(-1)!;
        return unpaidIn([large], 12).runOn / large.owed.debts;
      });
      expect(runOn[0]!, seen).toBeLessThanOrEqual(runOn[1]! + 1e-12);
      expect(runOn[1]!, seen).toBeLessThanOrEqual(runOn[2]! + 1e-12);
    }
  });

  // Accounting: who owes nothing fails nothing.
  it('DS5 small companies without debts leave lenders nothing unpaid, however often they close', () => {
    for (const { kind, owed, sizes, seen } of drawn(10)) {
      const [small] = bySize(kind, owed, { ...sizes, smallOwes: 0 });
      expect(unpaidIn([small!], 12, 0.8), seen).toEqual({ closed: 0, runOn: 0, writtenDown: 0 });
    }
  });

  // Accounting: all staff in closing companies is that of the small ones and that of the large ones.
  it('DS6 the part of staff in small companies gives back how much staff works in closing ones', () => {
    const draw = random(SEED);
    for (let k = 0; k < 200; k++) {
      const [large, small, part] = [draw() * 0.01, 0.01 + draw() * 0.1, draw()];
      const all = part * small + (1 - part) * large;
      expect(staffInSmall({ all, small, large })).toBeCloseTo(part, 9);
    }
    expect(staffInSmall({ all: 0.05, small: 0.03, large: 0.01 })).toBeUndefined();
    expect(staffInSmall({ all: 0.02, small: 0.01, large: 0.01 })).toBeUndefined();
  });

  it('DS7 a kind of one size alone is one kind, and parts that can’t be are refused', () => {
    const [{ kind, owed, sizes }] = drawn(1) as [ReturnType<typeof drawn>[number]];
    const only = bySize(kind, owed, { ...sizes, smallSells: 1, smallOwes: 1 });
    expect(only).toEqual([{ kind, owed }]);
    expect(() => bySize(kind, owed, { ...sizes, smallSells: 1, smallOwes: 0.5 })).toThrow(
      'owe nothing',
    );
    expect(() => bySize(kind, owed, { ...sizes, smallOwes: 1.2 })).toThrow('from 0 to 1');
    expect(() => bySize(kind, owed, { ...sizes, largeClose: 0 })).toThrow('from 0 to 1');
  });

  // Accounting: cash is told in months of all costs, interest among them. Who pays more interest holds more dollars, and as many months.
  it('DS8 both sizes hold cash for as many months of all that they pay', () => {
    const months = ({ costs, reserves }: PlaceKind): number =>
      (12 * reserves * (costs.endsWithDoor + costs.rent)) /
      (costs.followsSales + costs.endsWithDoor + costs.rent + costs.debts);
    for (const { kind, owed, sizes, seen } of drawn(200)) {
      for (const one of bySize(kind, owed, sizes)) {
        expect(months(one.kind) / months(kind), seen).toBeCloseTo(1, 12);
      }
    }
  });
});
