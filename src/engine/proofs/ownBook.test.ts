/**
 * What people own against what they want to own (ownBook.ts), alone and in the smallest economy that closes. Nothing here reads a country.
 * Design and limits: docs/model/lasting-shortage.md.
 */
import { describe, expect, it } from 'vitest';
import { beginLastingIncome } from '../model/lastingIncome';
import { beginOwned, spentAtFirst, type OwnedSetup } from '../model/ownBook';
import { random } from '../random';

/** People with one kind of income, as a run puts the parts together. */
interface OwnBookSetup extends OwnedSetup {
  /** Years of their income that they want to own. */
  readonly years: number;
  readonly ofPassing: number;
  readonly learnMonths: number;
}
const beginOwnBook = (setup: OwnBookSetup) => {
  const flow = beginLastingIncome(setup.learnMonths, {
    lasting: spentAtFirst(setup.years, setup),
    passing: setup.ofPassing,
  });
  const book = beginOwned(setup);
  return {
    spend: (had: number): number => flow.step(had) + book.spend(),
    close: ({ had, spent }: { had: number; spent: number }): void => book.close(had - spent),
    owned: book.owned,
  };
};
const SEED = 20261231;
const next = random(SEED);
const between = (low: number, high: number): number => low + (high - low) * next();
const CASES = Array.from({ length: 60 }, (_, k) => {
  const perOwned = between(0.01, 0.05);
  const grows = k % 2 === 0 ? 0 : between(0, 0.03);
  const years = between(0, 0.95 / (perOwned + grows));
  const setup: OwnBookSetup = {
    perOwned,
    grows,
    years,
    ofPassing: between(0, 1 - (perOwned + grows) * years),
    learnMonths: between(1, 60),
  };
  return { name: `seed ${SEED}, case ${k}: ${JSON.stringify(setup)}`, setup };
});
/** A book of people who live on this income and on nothing else, and what they spend by month. */
const live = (setup: OwnBookSetup, had: (month: number) => number, months: number) => {
  const book = beginOwnBook(setup);
  const spent = Array.from({ length: months }, (_, m) => {
    const now = book.spend(had(m));
    book.close({ had: had(m), spent: now });
    return now;
  });
  return { book, spent };
};
/** Months until all but a billionth of a gap between owned and wanted is closed. */
const longFor = ({ perOwned, grows, learnMonths }: OwnBookSetup): number =>
  Math.ceil(Math.max((21 * 12) / (perOwned + grows), 21 * learnMonths) * 1.2);

describe('what people own against what they want to own (1658)', () => {
  it('OB1 where nothing changes nobody saves more or less', () => {
    for (const { name, setup } of CASES) {
      const { book, spent } = live(setup, () => 0, 240);
      expect(
        spent.every(one => one === 0),
        name,
      ).toBe(true);
      expect(book.owned(), name).toBe(0);
    }
  });

  // Theory: what is wanted is had in the end, so nothing is left to save for but to keep up with growth.
  it('OB2 of a dollar that lasts they put aside until they own what they want, then spend all but what growth takes', () => {
    for (const { name, setup } of CASES) {
      const { book, spent } = live(setup, () => 1, longFor(setup));
      expect(book.owned(), name).toBeCloseTo(setup.years, 5);
      expect(spent.at(-1), name).toBeCloseTo(1 - setup.grows * setup.years, 5);
    }
  });

  it('OB3 at first they spend less of it, by what they want to own times how fast they go for it', () => {
    for (const { name, setup } of CASES) {
      const { spent } = live({ ...setup, learnMonths: 1 }, () => 1, 1);
      expect(spent[0], name).toBeCloseTo(1 - (setup.perOwned + setup.grows) * setup.years, 12);
      expect(spent[0], name).toBeGreaterThan(0);
    }
  });

  // Accounting: a dollar that isn't spent is there, and is spent later. Without growth to keep up with, to the cent.
  it('OB4 what was put aside in good years that are over is spent again, all of it', () => {
    for (const { name, setup } of CASES) {
      const still = { ...setup, grows: 0 };
      const months = 24 + longFor(still);
      const { book, spent } = live(still, m => (m < 24 ? 1 : 0), months);
      expect(book.owned(), name).toBeCloseTo(0, 5);
      expect(
        spent.reduce((sum, one) => sum + one, 0),
        name,
      ).toBeCloseTo(24, 3);
    }
  });

  it('OB5 who earns more in a month spends more in it, never less', () => {
    for (const { name, setup } of CASES) {
      const past = Array.from({ length: 60 }, () => between(-1, 1));
      const [less, more] = [0, between(0, 1)].map(
        extra => live(setup, m => past[m]! + (m === 59 ? extra : 0), 60).spent[59]!,
      );
      expect(more, name).toBeGreaterThanOrEqual(less! - 1e-12);
    }
  });

  it('OB6 a dollar that moves between two who want the same years moves no spending', () => {
    for (const { name, setup } of CASES) {
      const moved = Array.from({ length: 120 }, () => between(0, 1));
      const gets = live(setup, m => moved[m]!, 120).spent;
      const gives = live(setup, m => -moved[m]!, 120).spent;
      gets.forEach((one, m) => expect(one + gives[m]!, name).toBeCloseTo(0, 10));
    }
  });

  it('OB7 people who would spend less because they earn more are refused, not capped', () => {
    const wants = { perOwned: 0.072, ofPassing: 0, learnMonths: 1, grows: 0 };
    expect(() => beginOwnBook({ ...wants, years: 15.9 })).toThrow(RangeError);
    expect(() => beginOwnBook({ ...wants, years: 10.5 })).not.toThrow();
  });

  /**
   * The case on the page: no trade, nobody builds, no bank. The state takes 35% of all income, pay is 65% of it. Workers want to own 2 years,
   * owners 8, and spend 0.05 of a dollar owned. Everybody spends by the income of the month before, as in a run. GDP is 1 at the start.
   */
  const economy = (
    change: { readonly toProfits?: number; readonly stateBuysLess?: number },
    { grows = 0, closes = false, years = 200 } = {},
  ) => {
    const TAKES = 0.35;
    const PAY = 0.65;
    const { toProfits = 0, stateBuysLess = 0 } = change;
    const books = [2, 8].map(wants =>
      beginOwnBook({ years: wants, perOwned: 0.05, ofPassing: 0, learnMonths: 1, grows }),
    );
    const had = (gdp: number): number[] => {
      const pay = (PAY - toProfits) * (1 + gdp);
      return [pay - PAY, 1 + gdp - pay - (1 - PAY)].map(one => (1 - TAKES) * one);
    };
    let [gdp, owed, off] = [0, 0, 0];
    const made: number[] = [];
    for (let month = 0; month < years * 12; month++) {
      const seen = had(gdp);
      const spent = books.map((book, k) => book.spend(seen[k]!));
      const buys = closes ? TAKES * gdp : -stateBuysLess;
      gdp = spent[0]! + spent[1]! + buys;
      const really = had(gdp);
      books.forEach((book, k) => book.close({ had: really[k]!, spent: spent[k]! }));
      owed += (buys - TAKES * gdp - grows * owed) / 12;
      const owned = books[0]!.owned() + books[1]!.owned();
      off = Math.max(off, Math.abs(owned - owed));
      made.push(gdp);
    }
    return { made, off };
  };

  it('OB8 what people own more is what the state owes more, every month, whether both count growth or neither', () => {
    for (const grows of [0, 0.02]) {
      expect(economy({ toProfits: 0.05 }, { grows }).off).toBeLessThan(1e-12);
      expect(economy({ stateBuysLess: 0.01 }, { grows }).off).toBeLessThan(1e-12);
    }
  });

  it('OB9 a dollar that moves to who wants to own more lowers GDP first, and not in the end if the state goes on buying', () => {
    const { made } = economy({ toProfits: 0.05 });
    expect(Math.min(...made)).toBeLessThan(-0.019);
    expect(made.indexOf(Math.min(...made))).toBeLessThan(24);
    expect(made.at(-1)).toBeCloseTo(0, 3);
    // A state that buys only what it takes adds nothing to own, so it doesn't end.
    expect(economy({ toProfits: 0.05 }, { closes: true }).made.at(-1)).toBeLessThan(-0.06);
  });

  // Theory: in the end nobody saves, so the state's books must close, and they close by income alone.
  it('OB10 a state that buys less for good lowers GDP by its cut over what it takes of a dollar', () => {
    expect(economy({ stateBuysLess: 0.01 }).made.at(-1)).toBeCloseTo(-0.01 / 0.35, 4);
  });
});
