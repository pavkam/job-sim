/** Starting for oneself and how long it lasts. Design: docs/model/own-business.md, TR1 to TR9. All cases are drawn, none is a country. */
import { describe, expect, it } from 'vitest';
import { above, beginTrying, type TryingNow, type TryingSetup } from '../model/trying';
import { random } from '../random';

const SEED = 20261231;
const draw = random(SEED);
const between = (low: number, high: number): number => low + draw() * (high - low);
const CASES = Array.from({ length: 60 }, (_, k) => {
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
  const trying = beginTrying(setup);
  const seen = `seed ${SEED}, case ${k}: ${JSON.stringify({ setup, now })}`;
  return { seen, setup, now, trying, before: trying.settle(now) };
});

describe('starting for oneself', () => {
  // Accounting: limit 2 of the design.
  it('TR1 all sellers together earn what customers bring, however many they are', () => {
    for (const { trying, now, before, seen } of CASES) {
      for (const cost of [0.1, 1, 3]) {
        const then = trying.settle({ ...now, cost: now.cost * cost });
        expect((then.eachEarns * then.there) / now.customers, seen).toBeCloseTo(1, 9);
      }
      expect(before.eachEarns, seen).toBeGreaterThan(before.average);
    }
  });

  // Theory, free entry. Worked out here by adding up month by month, not by the closed form.
  it('TR2 a try is worth just what it costs, added up over 8,000 months', () => {
    for (const { setup, trying, now, before, seen } of CASES) {
      const { part, sells } = trying.goesOn(before.average / now.without);
      let [unsure, sure, worth] = [1, 0, 0];
      for (let month = 0; month < 8000; month++) {
        const brings =
          unsure * (before.average - now.without) + sure * (sells * before.average - now.without);
        worth += brings / (1 + setup.asked) ** month;
        sure = (1 - setup.stops) * (sure + unsure * setup.finds * part);
        unsure *= (1 - setup.stops) * (1 - setup.finds);
      }
      expect(worth / now.cost, seen).toBeCloseTo(1, 7);
    }
  });

  it('TR3 where starting gets cheaper more start, each earns less, fewer last, and the number there grows less than the starts', () => {
    for (const { trying, now, before, seen } of CASES) {
      const cheap = trying.settle({ ...now, cost: now.cost / 4 });
      expect(cheap.startsEachMonth, seen).toBeGreaterThan(before.startsEachMonth);
      expect(cheap.eachEarns, seen).toBeLessThan(before.eachEarns);
      for (const months of [12, 36, 60]) {
        expect(cheap.left(months), seen).toBeLessThan(before.left(months));
      }
      expect(cheap.there / before.there, seen).toBeLessThan(
        cheap.startsEachMonth / before.startsEachMonth,
      );
    }
  });

  it('TR4 where jobs get worse more start, each earns less, and they last longer', () => {
    for (const { trying, now, before, seen } of CASES) {
      const need = trying.settle({ ...now, without: now.without * 0.7 });
      expect(need.startsEachMonth, seen).toBeGreaterThan(before.startsEachMonth);
      expect(need.there, seen).toBeGreaterThan(before.there);
      expect(need.eachEarns, seen).toBeLessThan(before.eachEarns);
      for (const months of [12, 36, 60]) {
        expect(need.left(months), seen).toBeGreaterThan(before.left(months));
      }
    }
  });

  it('TR5 where customers spend more there are more, each earns as much and lasts as long', () => {
    for (const { trying, now, before, seen } of CASES) {
      const more = trying.settle({ ...now, customers: now.customers * 1.3 });
      expect(more.there / before.there, seen).toBeCloseTo(1.3, 9);
      expect(more.eachEarns / before.eachEarns, seen).toBeCloseTo(1, 9);
      expect(more.left(36), seen).toBeCloseTo(before.left(36), 12);
    }
  });

  // Identity: money is a veil.
  it('TR6 twice all money, the same people', () => {
    for (const { trying, now, before, seen } of CASES) {
      const twice = trying.settle({
        cost: 2 * now.cost,
        without: 2 * now.without,
        customers: 2 * now.customers,
      });
      expect(twice.there / before.there, seen).toBeCloseTo(1, 9);
      expect(twice.eachEarns / before.eachEarns, seen).toBeCloseTo(2, 9);
      expect(twice.left(12), seen).toBeCloseTo(before.left(12), 12);
    }
  });

  // The same by a road of its own: people drawn one by one, who go on or give up once they know.
  it('TR7 people drawn one by one last as long, and are as many, as the rule says', () => {
    const chance = random(SEED + 1);
    const normal = (): number =>
      Math.sqrt(-2 * Math.log(1 - chance())) * Math.cos(2 * Math.PI * chance());
    const people = 20_000;
    for (const { setup, now, before, seen } of CASES.slice(0, 10)) {
      const left = { 3: 0, 12: 0, 60: 0 };
      let earned = 0;
      let months = 0;
      for (let one = 0; one < people; one++) {
        const sells = 1 + setup.differ * normal();
        let knows = false;
        for (let month = 0; ; month++) {
          if (month === 3 || month === 12 || month === 60) {
            left[month] += 1;
          }
          months += 1;
          earned += sells * before.average;
          knows ||= chance() < setup.finds;
          if ((knows && sells * before.average < now.without) || chance() < setup.stops) {
            break;
          }
        }
      }
      for (const month of [3, 12, 60] as const) {
        // Four times what chance does to so many draws.
        expect(
          Math.abs(left[month] / people - before.left(month)),
          `${seen}, ${month}`,
        ).toBeLessThan(4 * Math.sqrt(0.25 / people));
      }
      expect(earned / months / before.eachEarns, seen).toBeCloseTo(1, 1);
      expect(months / people / (before.there / before.startsEachMonth), seen).toBeCloseTo(1, 1);
    }
  });

  it('TR8 it says where the rule has nothing to say', () => {
    const { setup, now } = CASES[0]!;
    expect(() => beginTrying({ ...setup, differ: 0 })).toThrow('alike');
    expect(() => beginTrying({ ...setup, finds: 0 })).toThrow('finds out');
    expect(() => beginTrying(setup).settle({ ...now, cost: 0 })).toThrow('costs nothing');
  });

  it('TR9 the table of the design is what the rule gives', () => {
    // From tables of the normal spread: half of all lie above the middle, 0.1587 beyond 1, and all above the middle 0.3989 together.
    expect(above(0).part).toBeCloseTo(0.5, 10);
    expect(above(0).over).toBeCloseTo(0.39894228, 8);
    expect(above(1).part).toBeCloseTo(0.15865525, 8);
    const trying = beginTrying({ differ: 0.5, finds: 1 / 24, stops: 0.0025, asked: 0.0075 });
    const base: TryingNow = { cost: 6, without: 1, customers: 1000 };
    const cheap = { ...base, cost: 1.5 };
    const table = [
      base,
      cheap,
      { ...base, without: 0.7 },
      { ...cheap, without: 0.7 },
      { ...cheap, customers: 1300 },
    ].map(now => {
      const end = trying.settle(now);
      return [
        12 * end.startsEachMonth,
        end.there,
        100 * end.eachEarns,
        100 * end.left(12),
        100 * end.left(60),
      ].map(Math.round);
    });
    expect(table).toEqual([
      [60, 811, 123, 73, 36],
      [78, 858, 117, 69, 30],
      [77, 1128, 89, 74, 39],
      [107, 1215, 82, 70, 31],
      [102, 1116, 117, 69, 30],
    ]);
  });
});
