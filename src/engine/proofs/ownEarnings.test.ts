/** What people earn who work alone (../model/ownEarnings.ts), as a pure function. Rule and equations: docs/model/equations.md. */
import { describe, expect, it } from 'vitest';
import {
  beginOwnEarnings,
  BUYERS,
  priceByMachines,
  type OwnKind,
  type OwnNews,
} from '../model/ownEarnings';
import { random } from '../random';

const SEED = 1326;
const QUIET: OwnNews = { customers: 1, price: 1, byMachines: 0, goods: 1, standing: 1 };
const off = (a: number, b: number): number => Math.abs(a - b);

/** Kinds of business and what happens to them, by chance: fewer or more customers, dearer goods, work that is gone, machines. */
const CASES = (() => {
  const draw = random(SEED);
  const between = (low: number, high: number): number => low + draw() * (high - low);
  return Array.from({ length: 300 }, (_, k) => {
    const added = between(0.2, 0.9);
    const kind: OwnKind = { part: between(0, 0.98), added, standing: added * between(0, 0.5) };
    const machines = {
      staff: added - kind.standing,
      taken: between(0, 0.6),
      machineCost: between(0.1, 1),
      passed: between(0, 1),
    };
    const byMachines = priceByMachines(machines);
    const [gone, placesGone] = [between(0, 0.3), between(0, 0.3)];
    const news: OwnNews = {
      customers: between(0.5, 1.2),
      gone,
      left: 1 - kind.part * gone - (1 - kind.part) * placesGone,
      price: between(0.95, 1.1) + byMachines,
      byMachines,
      goods: between(0.9, 1.15),
      standing: between(0.9, 1.15),
    };
    return {
      seen: `seed ${SEED}, case ${k}: ${JSON.stringify({ kind, news })}`,
      kind,
      machines,
      news,
    };
  });
})();

describe.each(BUYERS)('what people earn who work alone, buyers: %s', buyers => {
  it('OE1 where nothing happens they earn what they did', () => {
    for (const { kind, seen } of CASES) {
      const now = beginOwnEarnings(kind, buyers)(QUIET);
      expect(off(now.earns, 1), seen).toBeLessThan(1e-12);
      expect([now.sells, now.price], seen).toEqual([1, 1]);
      expect(off(now.places, 1), seen).toBeLessThan(1e-12);
    }
  });

  // Accounting: what buyers pay goes to those who sell the goods, to those who are paid in any case, and to who works alone.
  it('OE2 every dollar that buyers pay them has somebody who gets it', () => {
    for (const { kind, news, seen } of CASES) {
      const { books, sells, price } = beginOwnEarnings(kind, buyers)(news);
      expect(off(books.goods + books.standing + books.earned, price * sells), seen).toBeLessThan(
        1e-12,
      );
    }
  });

  // Accounting: a customer buys from one of the two.
  it('OE3 what who works alone sells and what places sell is what customers ask for, and nobody is counted twice', () => {
    for (const { kind, news, seen } of CASES) {
      const { sells, places } = beginOwnEarnings(kind, buyers)(news);
      expect(off(kind.part * sells + (1 - kind.part) * places, news.customers), seen).toBeLessThan(
        1e-12,
      );
      expect(Math.min(sells, places), seen).toBeGreaterThanOrEqual(0);
      const none = beginOwnEarnings({ ...kind, part: 0 }, buyers)(news);
      expect(none.places, seen).toBe(news.customers);
    }
  });

  // Accounting: who is gone with their customers leaves everybody else with what they had.
  it('OE10 where something takes work and places together with their customers, all who are left sell what they did', () => {
    for (const { kind, news, seen } of CASES) {
      const [gone, left] = [news.gone!, news.left!];
      const now = beginOwnEarnings(kind, buyers)({ ...QUIET, gone, left, customers: left });
      const placesLeft = (left - kind.part * (1 - gone)) / (1 - kind.part);
      expect(off(now.sells, 1 - gone), seen).toBeLessThan(1e-12);
      expect(off(now.places, placesLeft), seen).toBeLessThan(1e-11);
    }
  });

  // Theory: nobody works longer than before, so only new places can serve the customers of the lost ones.
  it('OE11 where something takes places and all customers stay, the places have as many as at the start, and who works alone too', () => {
    for (const { kind, seen } of CASES) {
      const left = 1 - 0.3 * (1 - kind.part);
      const now = beginOwnEarnings(kind, buyers)({ ...QUIET, left });
      expect(now.sells, seen).toBe(1);
      expect(off(now.places, 1), seen).toBeLessThan(1e-11);
    }
  });

  // Theory: money is a veil.
  it('OE4 where every price and every cost is twice as high they earn twice as much, which buys the same', () => {
    for (const { kind, news, seen } of CASES) {
      const earn = beginOwnEarnings(kind, buyers);
      const twice = {
        ...news,
        price: 2 * news.price,
        byMachines: 2 * news.byMachines,
        goods: 2 * news.goods,
        standing: 2 * news.standing,
      };
      expect(off(earn(twice).earns, 2 * earn(news).earns), seen).toBeLessThan(1e-11);
    }
  });

  // Consequence: what is paid in any case doesn't fall with the customers.
  it('OE5 a tenth fewer customers take at least a tenth of what they earn, and just that where nothing is paid in any case', () => {
    for (const { kind, seen } of CASES) {
      const less = { ...QUIET, customers: 0.9 };
      expect(beginOwnEarnings(kind, buyers)(less).earns, seen).toBeLessThan(0.9 + 1e-12);
      const free = beginOwnEarnings({ ...kind, standing: 0 }, buyers)(less);
      expect(off(free.earns, 0.9), seen).toBeLessThan(1e-12);
    }
  });
});

describe('what machines of others do to who works alone', () => {
  // Accounting: a lower price is a payment that stays with the buyer.
  it('OE6 what they earn less because the price fell is what their buyers pay less, to the dollar', () => {
    for (const { kind, news, seen } of CASES) {
      const only = { ...QUIET, price: 1 + news.byMachines, byMachines: news.byMachines };
      const { books } = beginOwnEarnings(kind, 'one price')(only);
      const lost = kind.added - kind.standing - books.earned;
      expect(off(lost, 1 - only.price), seen).toBeLessThan(1e-12);
    }
  });

  // Theory: on work that a machine does as well, nobody pays a person more than the machine costs. Where the staff of a place and who
  // works alone earn the same part of a dollar sold, that is all that they lose.
  it('OE7 once all is passed on they earn just what machines cost on the work that machines can do, and nothing less on the rest', () => {
    for (const { kind, machines, seen } of CASES) {
      const byMachines = priceByMachines({ ...machines, passed: 1 });
      const now = beginOwnEarnings(
        kind,
        'one price',
      )({ ...QUIET, price: 1 + byMachines, byMachines });
      const { taken, machineCost } = machines;
      expect(off(now.earns, 1 - taken + taken * machineCost), seen).toBeLessThan(1e-11);
    }
  });

  it('OE8 where a machine costs as much as people, or nobody can go to the places, machines take nothing from them', () => {
    for (const { kind, machines, seen } of CASES) {
      const asDear = priceByMachines({ ...machines, machineCost: 1 });
      expect(Math.abs(asDear), seen).toBe(0);
      const byMachines = priceByMachines(machines);
      const now = beginOwnEarnings(
        kind,
        'own customers',
      )({ ...QUIET, price: 1 + byMachines, byMachines });
      expect(off(now.earns, 1), seen).toBeLessThan(1e-12);
    }
  });

  // Theory: who may ask the old price can always ask the lower one, so the first end is the worst that can happen.
  it('OE9 they never earn more where buyers go to the cheaper one at once', () => {
    for (const { kind, news, seen } of CASES) {
      const [one, own] = BUYERS.map(buyers => beginOwnEarnings(kind, buyers)(news).earns);
      expect(one!, seen).toBeLessThanOrEqual(own! + 1e-12);
    }
  });

  it('refuses a kind of business from which nobody could live', () => {
    expect(() => beginOwnEarnings({ part: 0.5, added: 0.3, standing: 0.3 }, 'one price')).toThrow(
      'live',
    );
  });
});
