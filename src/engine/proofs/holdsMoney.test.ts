/**
 * How far banks at their floor keep their moneys from rising (holdsMoney.ts), alone and all at once.
 * Design: docs/model/exchange-rates.md, "How far a bank keeps its money from rising".
 */
import { describe, expect, it } from 'vitest';
import { heldAbroad, holdTogether, mostThatPays, type Holder } from '../model/holdsMoney';
import { random } from '../random';

const SEED = 20261231;
const next = random(SEED);
const between = (low: number, high: number): number => low + (high - low) * next();
/** Worlds of 2 to 12 moneys. What lenders make of them adds up to nothing, as what moneys are worth does. */
const WORLDS = Array.from({ length: 300 }, (_, k) => {
  const all = Array.from({ length: 2 + Math.floor(between(0, 11)) }, () => ({
    cut: next() < 0.4 ? 0 : between(0, 0.6),
    pays: next() < 0.2 ? Infinity : between(0, 0.25),
    rise: between(-0.4, 0.4),
    weight: between(0.1, 30),
  }));
  const weights = all.reduce((sum, one) => sum + one.weight, 0);
  const mean = all.reduce((sum, one) => sum + one.weight * one.rise, 0) / weights;
  return {
    name: `seed ${SEED}, world ${k}`,
    all: all.map(one => ({ ...one, rise: one.rise - mean })),
  };
});
const mean = (all: readonly Holder[], values: readonly number[]): number =>
  all.reduce((sum, one, k) => sum + one.weight * values[k]!, 0) /
  all.reduce((sum, one) => sum + one.weight, 0);
/** What the sales of all others lift every money by: what it is for somebody who sells nothing. */
const liftOf = (all: readonly Holder[]): number => {
  const still: Holder = { cut: 0, pays: 0, rise: 0, weight: 1e-12 };
  return holdTogether([...all, still]).at(-1)!;
};

describe('how far banks keep their moneys from rising (1748)', () => {
  // Accounting: whoever sells a money buys another.
  it('BH1 what all of them do adds up to nothing', () => {
    for (const { name, all } of WORLDS) {
      expect(mean(all, holdTogether(all)), name).toBeCloseTo(0, 12);
    }
  });

  it('BH2 away from their floor, or where none would, no money moves', () => {
    for (const { name, all } of WORLDS) {
      for (const none of [{ cut: 0 }, { pays: 0 }]) {
        holdTogether(all.map(one => ({ ...one, ...none }))).forEach(value =>
          expect(value, name).toBeCloseTo(0, 15),
        );
      }
    }
  });

  // The rule: against what lenders do only, never more than the missing cut and never more than pays.
  it('BH3 each sells what the missing cut would have done, what pays or what stops the rise, whichever is least', () => {
    for (const { name, all } of WORLDS) {
      const lifted = liftOf(all);
      holdTogether(all).forEach((value, k) => {
        const { cut, pays, rise } = all[k]!;
        const sold = lifted - value;
        expect(sold, name).toBeCloseTo(Math.max(0, Math.min(cut, pays, rise + lifted)), 9);
      });
    }
  });

  it('BH4 none pushes its money below what trade explains', () => {
    for (const { name, all } of WORLDS) {
      const lifted = liftOf(all);
      holdTogether(all).forEach((value, k) => {
        if (lifted - value > 1e-9) {
          expect(all[k]!.rise + value, name).toBeGreaterThan(-1e-9);
        }
      });
    }
  });

  // Theory: a price of money is a price in other money. So not all can get cheaper at once.
  it('BH5 two that both sell gain nothing on each other, and those who don’t sell get dearer', () => {
    const at = (pays: number): Holder => ({ cut: 1, pays, rise: 0.1, weight: 10 });
    const others: Holder = { cut: 0, pays: 0, rise: -0.05, weight: 40 };
    const [one, two, rest] = holdTogether([at(0.08), at(0.08), others]) as [number, number, number];
    expect(one).toBeCloseTo(two, 12);
    expect(one).toBeLessThan(0);
    expect(rest).toBeGreaterThan(0);
    const alone = holdTogether([at(0.08), at(0), others])[0]!;
    expect(alone).toBeLessThan(one);
    // Where all sell alike, nobody's money moves.
    holdTogether([at(0.08), at(0.08), at(0.08)]).forEach(value => expect(value).toBeCloseTo(0, 12));
  });

  it('BH6 if all sell whatever it takes, lenders make no money dearer than another any more', () => {
    for (const { name, all } of WORLDS) {
      const free = all.map(one => ({ ...one, cut: Infinity, pays: Infinity }));
      holdTogether(free).forEach((value, k) =>
        expect(all[k]!.rise + value, name).toBeCloseTo(0, 9),
      );
    }
  });

  it('BH7 a little more held back moves a money a little: no jump at the floor', () => {
    for (const { name, all } of WORLDS) {
      const before = holdTogether(all);
      const after = holdTogether(
        all.map((one, k) => (k === 0 ? { ...one, cut: one.cut + 1e-4 } : one)),
      );
      after.forEach((value, k) =>
        expect(Math.abs(value - before[k]!), name).toBeLessThanOrEqual(1e-4 + 1e-9),
      );
    }
  });

  // Theory: the last bit costs as much as it wins. By hand, with the loss as the square of what is held times what lenders ask.
  it('BH8 what pays most is where the country wins most after what its bank loses', () => {
    for (const { name } of WORLDS.slice(0, 50)) {
      const [room, premium, years] = [between(0.05, 1), between(0.002, 0.02), between(5, 12)];
      const wins = (cheaper: number): number =>
        room * cheaper - premium * heldAbroad(cheaper, premium, years) ** 2;
      const best = mostThatPays(room, premium, years);
      expect(wins(best), name).toBeGreaterThan(wins(best * 0.98));
      expect(wins(best), name).toBeGreaterThan(wins(best * 1.02));
      expect(wins(2 * best), name).toBeCloseTo(0, 12);
    }
    expect(mostThatPays(-0.2, 0.01, 8.5)).toBe(0);
  });
});
