/** Which places to work are built, wear out and are closed. Equations: docs/model/equations.md. */
import { describe, expect, it } from 'vitest';
import { beginCapital } from '../model/capital';
import { cheapestMix } from '../model/capitalCost';
import { beginPlaces, type PlacesMonth, type PlacesSetup } from '../model/places';
import { random } from '../random';

/** Kinds of business from one seed each. A failing proof names the seed. */
const CASES = Array.from({ length: 200 }, (_, n) => {
  const seed = 13001 + n;
  const next = random(seed);
  const between = (low: number, high: number): number => low + (high - low) * next();
  const setup: PlacesSetup = { wear: between(0.03, 0.15), gapMonths: between(11, 346) };
  const dearer = cheapestMix({ payShare: between(0.3, 0.8), replaces: between(0.3, 1.2) })(
    1,
    between(1.05, 1.5),
  );
  return { name: `seed ${seed}`, setup, dearer, between };
});
const USUAL: PlacesMonth = {
  expected: 1,
  mix: { people: 1, capital: 1 },
  pays: 1,
  closed: 0,
};
const YEARS = 12;

describe('places to work', () => {
  it('PL1 without a shock what wears out is replaced and nothing moves', () => {
    for (const { name, setup } of CASES) {
      const places = beginPlaces(setup);
      for (let m = 0; m < 20 * YEARS; m++) {
        expect(places.step(USUAL), name).toEqual({
          makes: 1,
          people: 1,
          capital: 1,
          invested: 1,
          notBuilt: 0,
        });
      }
    }
  });

  // The rule of today (C18) is this one where the mix never changes, all places pay and nobody closes.
  it('PL2 at the prices of the start companies invest as they do today', () => {
    for (const { name, setup, between } of CASES) {
      const today = beginCapital({
        valueAdded: [1, 0],
        perValueAdded: [1, 1],
        toGdp: 1,
        state: 1,
        invested: setup.wear,
        expectMonths: 1,
        gapMonths: setup.gapMonths,
      });
      const places = beginPlaces(setup);
      for (let m = 0; m < 20 * YEARS; m++) {
        const sales = between(0.5, 1.5);
        const invested = today.want([sales, 0]);
        today.build(invested);
        const now = places.step({ ...USUAL, expected: sales });
        expect(now.invested, name).toBeCloseTo(invested, 9);
        expect(now.capital, name).toBeCloseTo(today.stock[0]!, 9);
      }
    }
  });

  it('PL3 capital that stays dearer lowers capital for good, and more people work with it', () => {
    for (const { name, setup, dearer, between } of CASES) {
      const expected = between(0.6, 1.4);
      const places = beginPlaces({ ...setup, gapMonths: between(11, 60) });
      let now = places.step({ ...USUAL, expected, mix: dearer });
      for (let m = 0; m < 800 * YEARS; m++) {
        now = places.step({ ...USUAL, expected, mix: dearer });
      }
      expect(now.makes, name).toBeCloseTo(expected, 6);
      expect(now.capital, name).toBeCloseTo(expected * dearer.capital, 6);
      expect(now.people, name).toBeCloseTo(expected * dearer.people, 6);
      expect(now.capital / now.makes, name).toBeLessThan(1);
    }
  });

  it('PL4 where goods stay unsold nothing is built, and places go only as fast as they wear out', () => {
    for (const { name, setup } of CASES) {
      const places = beginPlaces(setup);
      const expected = 0;
      // Far enough below what can be made that not even what wears out is needed.
      const nothingNeeded = setup.wear / 12 < 1 / setup.gapMonths;
      const now = places.step({ ...USUAL, expected });
      expect(now.makes, name).toBeGreaterThanOrEqual(1 - setup.wear / 12 - 1e-12);
      expect(now.makes, name).toBeLessThan(1);
      if (nothingNeeded) {
        expect(now.invested, name).toBe(0);
        expect(now.makes, name).toBeCloseTo(1 - setup.wear / 12, 12);
      }
    }
  });

  it("PL5 where new places don't pay none is built however much is asked for, and it is said how many are missing", () => {
    for (const { name, setup, between } of CASES) {
      const places = beginPlaces(setup);
      const expected = between(1.1, 2);
      const now = places.step({ ...USUAL, expected, pays: 0 });
      expect(now.invested, name).toBe(0);
      expect(now.makes, name).toBeCloseTo(1 - setup.wear / 12, 12);
      expect(now.notBuilt, name).toBeCloseTo(
        setup.wear / 12 + (expected - 1) / setup.gapMonths,
        12,
      );
    }
  });

  // Counted the long way: the places of each month with the mix of that month, none of which ever changes its own.
  it('PL6 what stands is what was built, less what wore out and what was closed', () => {
    for (const { name, setup, between } of CASES) {
      const places = beginPlaces(setup);
      let built = [{ makes: 1, people: 1, capital: 1 }];
      let before = 1;
      for (let m = 0; m < 10 * YEARS; m++) {
        const mix = { people: between(0.7, 1.3), capital: between(0.7, 1.3) };
        const month = {
          expected: between(0.5, 1.5),
          mix,
          pays: between(0, 1),
          closed: between(0, 0.02),
        };
        const now = places.step(month);
        const left = (1 - month.closed) * (1 - setup.wear / 12);
        // What came new is told by what can be made now and what was left of before.
        const more = now.makes - before * left;
        built = built.map(one => ({
          makes: one.makes * left,
          people: one.people * left,
          capital: one.capital * left,
        }));
        built.push({ makes: more, people: more * mix.people, capital: more * mix.capital });
        before = now.makes;
        const sum = (of: 'people' | 'capital'): number =>
          built.reduce((all, one) => all + one[of], 0);
        expect(more, name).toBeGreaterThanOrEqual(-1e-12);
        expect(sum('people'), name).toBeCloseTo(now.people, 9);
        expect(sum('capital'), name).toBeCloseTo(now.capital, 9);
      }
    }
  });

  // The proof of the design: people without a place, and buyers who still ask for what they made.
  it('PL7 where places are lost and as much is asked for as before, they are built again', () => {
    for (const { name, setup, between } of CASES) {
      const places = beginPlaces(setup);
      const closed = between(0.02, 0.2);
      let now = places.step({ ...USUAL, closed });
      let short = 1 - now.people;
      expect(short, name).toBeGreaterThan(0);
      for (let m = 0; m < 3 * setup.gapMonths; m++) {
        now = places.step(USUAL);
        expect(1 - now.people, name).toBeLessThan(short);
        short = 1 - now.people;
      }
      // Each month closes 1 / gapMonths of what is left of the gap, so after three times as long a twentieth is left.
      expect(short / closed, name).toBeLessThan(0.05);
    }
  });
});
