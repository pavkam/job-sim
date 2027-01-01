/** Who comes next when jobs get worse, by how differently people like to be their own master (tastes.ts). Design: docs/model/own-business.md. */
import { describe, expect, it } from 'vitest';
import { bellBelow } from '../model/bell';
import { sumOf } from '../model/numbers';
import { beginTastes, lineAbove } from '../model/tastes';
import { random } from '../random';

const SEED = 1754;
const next = random(SEED);
const between = (low: number, high: number): number => low + (high - low) * next();
const CASES = Array.from({ length: 200 }, (_, k) => {
  const alone = Array.from({ length: 4 }, () => between(0.01, 0.7));
  const people = () => alone.map(() => between(0, 1e6));
  return {
    seen: `seed ${SEED}, case ${k}`,
    tastes: { spread: between(0.1, 2), alone },
    from: {
      choose: { idle: people(), came: people() },
      could: alone.map(() => between(0.05, 1)),
    },
    room: between(0, 1.6e7),
    falls: between(0.5, 20),
  };
});

describe('how differently people like to be their own master', () => {
  // Consequence of the study that the spread is from: American men, 15% of whom like own work better at the same pay, a year's pay apart.
  it('TA1 with a spread of a year’s pay it says what the study says', () => {
    const line = lineAbove(0.15);
    expect(1 - bellBelow(line)).toBeCloseTo(0.15, 9);
    // A job that pays 10% more draws 15% of those who work alone.
    expect(1 - (1 - bellBelow(line + 0.1)) / 0.15).toBeCloseTo(0.15, 2);
    // Own work that is worth 30% of a job's pay more is wanted by 23%.
    const { part } = beginTastes({ spread: 1, alone: [0.15] });
    expect(0.15 + 0.85 * part(0, 0.3)).toBeCloseTo(0.23, 2);
  });

  // Theory: nobody comes before it is worth it to them.
  it('TA2 nobody comes for nothing, more come the worse it is without, and never more than there are', () => {
    for (const { tastes, seen } of CASES) {
      const { part } = beginTastes(tastes);
      tastes.alone.forEach((_, g) => {
        const parts = [0, 0.01, 0.1, 0.3, 1, 3, 50].map(less => part(g, less));
        expect(parts[0], seen).toBe(0);
        parts.slice(1).forEach((one, i) => expect(one, seen).toBeGreaterThanOrEqual(parts[i]!));
        expect(parts.at(-1), seen).toBeCloseTo(1, 9);
        expect(part(g, -1), seen).toBe(0);
      });
    }
  });

  it('TA3 the more alike they are, the more come at once', () => {
    for (const { tastes, seen } of CASES) {
      const near = beginTastes({ ...tastes, spread: tastes.spread / 2 });
      const far = beginTastes(tastes);
      tastes.alone.forEach((_, g) =>
        expect(near.part(g, 0.2), seen).toBeGreaterThan(far.part(g, 0.2)),
      );
      expect(beginTastes({ ...tastes, spread: 0 }).part(0, 1e-9), seen).toBe(1);
    }
  });

  // Identity: as many come as there is room for, at what it is worth to the last of them.
  it('TA4 as many come as there is room for, wherever the search begins', () => {
    let shared = 0;
    for (const { tastes, from, room, falls, seen } of CASES) {
      const rule = beginTastes(tastes);
      const there = (less: number): number => room * (1 - falls * less);
      const less = rule.lessOf(from, less => ({ there: there(less) }));
      if (room <= rule.wouldCome(from, 0)) {
        // Who has no choice fills it alone, so nobody else has to like it.
        expect(less, seen).toBe(0);
        continue;
      }
      shared += 1;
      expect(Math.abs(there(less) - rule.wouldCome(from, less)) / room, seen).toBeLessThan(1e-3);
      for (const last of [less / 3, less, 5 * less]) {
        expect(
          Math.abs(rule.lessOf(from, less => ({ there: there(less) }), last) - less) / less,
          seen,
        ).toBeLessThan(1e-3);
      }
    }
    expect(shared).toBeGreaterThan(40);
  });

  // Theory: the thought and the money come to a part of them each month, so a crowd takes its time to come. Who doesn’t like it goes at once.
  it('TA6 of those who want to, a part comes each month, and who has no choice never goes', () => {
    for (const { tastes, from, seen } of CASES) {
      const { comes } = beginTastes(tastes);
      tastes.alone.forEach((_, g) => {
        for (const less of [0, 0.1, 1, 80]) {
          const { choose } = comes(from, g, less);
          expect(choose, seen).toBeGreaterThanOrEqual(-from.choose.came[g]!);
          expect(choose, seen).toBeLessThanOrEqual(from.could[g]! * from.choose.idle[g]! + 1e-6);
        }
      });
    }
  });

  it('TA5 where all or none work alone nobody knows who comes next, and it says so', () => {
    expect(() => lineAbove(0)).toThrow('Some of them');
    expect(() => lineAbove(1)).toThrow('Some of them');
    expect(beginTastes({ spread: 1, alone: [0] }).part(0, 3)).toBe(0);
    expect(() => beginTastes({ spread: -1, alone: [] })).toThrow('apart');
  });

  // Identity: the parts are of equal size, so their mean is the mean of all, which the other function adds up in small steps.
  it('TA7 those who work alone already stand above the last one, by as much as the line says', () => {
    for (const spread of [0.3, 1, 2]) {
      for (const alone of [0.01, 0.1, 0.5]) {
        const rule = beginTastes({ spread, alone: [alone] });
        const parts = rule.moreThanLast(0, 5);
        expect(parts[0]!).toBeGreaterThan(0);
        parts.slice(1).forEach((one, i) => expect(one).toBeGreaterThan(parts[i]!));
        expect(rule.within(0, 0)).toBe(0);
        expect(rule.within(0, 20 * spread)).toBeCloseTo(1, 9);
        let mean = 0;
        for (let by = 0; by < 12 * spread; by += 0.001 * spread) {
          mean += 0.001 * spread * (1 - rule.within(0, by + 0.0005 * spread));
        }
        expect(sumOf(parts) / parts.length / mean).toBeCloseTo(1, 4);
      }
    }
    expect(beginTastes({ spread: 0, alone: [0.1] }).moreThanLast(0, 5)).toEqual([0, 0, 0, 0, 0]);
  });
});
