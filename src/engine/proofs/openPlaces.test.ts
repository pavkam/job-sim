/**
 * Businesses that shut, close and open as a whole (../model/openPlaces.ts), as a pure function. The rule and these proofs:
 * docs/model/closing.md. That a country twice as large has twice the places holds by the form: the function is given no size.
 */
import { describe, expect, it } from 'vitest';
import {
  beginOpenPlaces,
  NoSuchPlaces,
  openPlacesOf,
  type OpenPlacesNow,
  type PlaceKind,
  type PlacesNews,
} from '../model/openPlaces';
import { random } from '../random';

const SEED = 1156;
const QUIET: PlacesNews = {
  customers: 1,
  expected: 1,
  price: 1,
  dearer: { followsSales: 1, endsWithDoor: 1, rent: 1, debts: 1 },
  setUp: 1,
};
interface Drawn {
  readonly seen: string;
  readonly kind: PlaceKind;
  readonly draw: () => number;
}
/**
 * Kinds of business by chance. The far ones reach beyond all that research has found: up to 85% of closings for the owner's own
 * reasons (79% is the most, in any kind), a quarter closing in a year, and money for eleven days.
 */
function drawn(count: number, far = false): Drawn[] {
  const draw = random(SEED);
  const between = (low: number, high: number): number => low + draw() * (high - low);
  return Array.from({ length: count }, (_, k) => {
    const [followsSales, rent, left] = [between(0.1, 0.6), between(0.02, 0.2), between(0.05, 0.2)];
    const closing = far ? between(0.02, 0.25) : between(0.04, 0.15);
    const kind: PlaceKind = {
      costs: {
        followsSales,
        rent,
        endsWithDoor: 1 - followsSales - rent - left,
        debts: between(0, left),
      },
      leaseYears: between(1, far ? 20 : 10),
      reserves: between(far ? 0.03 : 0.05, 0.5),
      closing,
      otherReasons: closing * between(0, far ? 0.85 : 0.7),
      newLuck: far ? between(0.05, 0.5) : between(0.1, 0.3),
      lasts: far ? between(0.3, 1) : between(0.5, 0.75),
      buildMonths: between(6, 37),
      asked: between(0.05, 0.15),
    };
    return { seen: `seed ${SEED}, case ${k}: ${JSON.stringify(kind)}`, kind, draw };
  });
}
/** Every month of a story, with what is expected learned over three years where the story doesn't say it. */
function follow(
  kind: PlaceKind,
  months: number,
  news: (month: number) => Partial<PlacesNews>,
  finer = 1,
): OpenPlacesNow[] {
  const places = beginOpenPlaces(kind, finer);
  let expected = 1;
  return Array.from({ length: months }, (_, k) => {
    const now = { ...QUIET, ...news(k + 1) };
    expected += (now.customers - expected) / 37;
    return places.step({ ...now, expected: news(k + 1).expected ?? expected });
  });
}
const off = (a: number, b: number): number => Math.abs(a - b);
/** Whether the facts of a kind can all be true at once. Long leases and a lot of money don't go with many closings. */
const fits = (kind: PlaceKind): boolean => {
  try {
    return beginOpenPlaces(kind).spread > 0;
  } catch (error) {
    if (error instanceof NoSuchPlaces) {
      return false;
    }
    throw error;
  }
};

describe('businesses that shut, close and open', () => {
  // Accounting: a stock that rests has as much coming in as going out.
  it('CL1 without a shock as many open as close, and nothing moves', () => {
    for (const { kind, seen } of [...drawn(60), ...drawn(60, true).filter(one => fits(one.kind))]) {
      const run = follow(kind, 240, () => ({}));
      const first = run[0]!;
      for (const now of run) {
        const closed = now.closed.lease + now.closed.money + now.closed.other;
        expect(off(now.open, 1), seen).toBeLessThan(1e-9);
        expect(off(now.eachSells, 1), seen).toBeLessThan(1e-9);
        expect(off(now.opened, closed), seen).toBeLessThan(1e-9);
        expect(off(now.books.rentLost, first.books.rentLost), seen).toBeLessThan(1e-9);
      }
    }
  });

  it('CL1 in a normal year as many close as was measured', () => {
    for (const { kind, seen } of [
      ...drawn(100),
      ...drawn(300, true).filter(one => fits(one.kind)),
    ]) {
      const { closing, spread } = beginOpenPlaces(kind);
      expect(off(closing, kind.closing), seen).toBeLessThan(1e-6);
      expect(spread, seen).toBeGreaterThan(0);
    }
  });

  // More closings need more places that lose money. Before nearly half of them do, there is always a spread that gives them.
  it('CL1 no kind is refused unless nearly half of its places would have to lose money in a normal year', () => {
    const refused = drawn(300, true).filter(one => !fits(one.kind));
    expect(refused.length).toBeLessThan(10);
    expect(drawn(100).every(one => fits(one.kind))).toBe(true);
    for (const { kind, seen } of refused) {
      let [works, fails] = [0.05, 1];
      const less = (part: number): PlaceKind => ({
        ...kind,
        closing: kind.otherReasons + part * (kind.closing - kind.otherReasons),
      });
      expect(fits(less(works)), seen).toBe(true);
      for (let round = 0; round < 12; round++) {
        const part = (works + fails) / 2;
        [works, fails] = fits(less(part)) ? [part, fails] : [works, part];
      }
      expect(beginOpenPlaces(less(works)).losing, seen).toBeGreaterThan(0.4);
    }
  });

  // A country is set up once and run many times, so nothing of one run may stay for the next.
  it('two runs from one setup, month by month in turns, give to the last bit what each gives alone', () => {
    for (const { kind, seen, draw } of drawn(20)) {
      const stories = [0, 1].map(() =>
        Array.from({ length: 60 }, (): PlacesNews => {
          const [customers, price] = [0.4 + 0.8 * draw(), 0.95 + 0.1 * draw()];
          return { ...QUIET, customers, price, expected: 0.5 + 0.6 * draw(), setUp: price };
        }),
      );
      const alone = stories.map(story => {
        const places = beginOpenPlaces(kind);
        return story.map(news => places.step(news));
      });
      const setup = openPlacesOf(kind);
      const [first, second] = [setup.begin(), setup.begin()];
      stories[0]!.forEach((news, m) => {
        expect(first.step(news), seen).toEqual(alone[0]![m]);
        expect(second.step(stories[1]![m]!), seen).toEqual(alone[1]![m]);
      });
      // Also a run that begins once others are over.
      expect(setup.begin().step(stories[0]![0]!), seen).toEqual(alone[0]![0]);
    }
  });

  it('CL2 what all open places sell is what customers buy', () => {
    for (const { kind, seen, draw } of drawn(60)) {
      const customers = Array.from({ length: 60 }, () => 0.3 + draw());
      follow(kind, 60, m => ({ customers: customers[m - 1]! })).forEach((now, m) => {
        expect(off(now.books.sales, customers[m]!), seen).toBeLessThan(1e-9);
        expect(off(now.couldSell * now.eachSells, customers[m]!), seen).toBeLessThan(1e-9);
      });
    }
  });

  // Theory: who shuts makes the next one better off. So nobody shuts whom the customers of the others would have kept open.
  it('CL3 by shutting, open places never lose more than customers took away, in any month', () => {
    for (const { kind, seen, draw } of drawn(60)) {
      const months = 1 + Math.floor(48 * draw());
      const customers = Array.from({ length: months }, () => 0.3 + draw());
      const fewer = draw();
      // The same places up to the last month, and then as many customers or fewer.
      const [same, less] = [1, fewer].map(part =>
        follow(kind, months, m => ({
          customers: customers[m - 1]! * (m === months ? part : 1),
        })).at(-1)!,
      );
      expect(less!.couldSell, seen).toBeGreaterThanOrEqual(fewer * same!.couldSell - 1e-9);
      expect(less!.eachSells, seen).toBeLessThanOrEqual(same!.eachSells + 1e-9);
    }
  });

  it('CL4 where fewer or more customers stay for good, places go there and rest', () => {
    for (const { kind, seen, draw } of drawn(30)) {
      const customers = 0.5 + draw();
      const run = follow(kind, 2400, () => ({ customers }));
      expect(off(run.at(-1)!.open, customers), seen).toBeLessThan(1e-4);
      expect(off(run.at(-1)!.open, run.at(-240)!.open), seen).toBeLessThan(1e-4);
    }
  });

  // Theory: places differ without a gap, so a small push moves a part of them that grows with it.
  it('CL5 a small loss of customers twice as large closes twice as many', () => {
    for (const { kind, seen } of drawn(30)) {
      const [usual, once, twice] = [0, 0.002, 0.004].map(
        lost => follow(kind, 24, () => ({ customers: 1 - lost }), 4).at(-1)!.leased,
      );
      const times = (usual! - twice!) / (usual! - once!);
      expect(times, seen).toBeGreaterThan(1.95);
      expect(times, seen).toBeLessThan(2.05);
    }
  });

  // The steps of luck are a means. With eight times as many, the answer to a shock has to be the same.
  it('CL5 finer steps of luck change the answer to a shock by less than a fiftieth of it', () => {
    for (const { kind, seen } of drawn(12)) {
      for (const lost of [0.002, 0.01, 0.1, 0.4]) {
        const [usual, fine] = [1, 8].map(finer =>
          follow(kind, 24, () => ({ customers: 1 - lost }), finer),
        );
        for (const month of [1, 6, 12, 24]) {
          const moved = off(usual![month - 1]!.open, fine![month - 1]!.open);
          expect(moved / lost, `${lost} fewer, month ${month}, ${seen}`).toBeLessThan(0.02);
        }
      }
    }
  });

  it('refuses luck that lasts less than nothing or more than all', () => {
    const { kind } = drawn(1)[0]!;
    for (const lasts of [-0.1, 0, 1.1, NaN]) {
      expect(() => beginOpenPlaces({ ...kind, lasts })).toThrow('luck');
    }
  });

  it('CL7 when customers come back after a month, the shut places open again, less those that closed', () => {
    for (const { kind, seen, draw } of drawn(60)) {
      const customers = 0.4 + 0.5 * draw();
      const [low, back] = follow(kind, 2, m => ({ customers: m === 1 ? customers : 1 }));
      const { lease, money, other } = low!.closed;
      // Fewer places share all customers again, so none sells less than usual, and whoever would be open in normal times is.
      expect(back!.eachSells, seen).toBeGreaterThan(1 - 1e-9);
      expect(
        off(back!.leased, low!.leased - lease - money - other + low!.opened),
        seen,
      ).toBeLessThan(1e-9);
      expect(back!.leased - back!.open, seen).toBeLessThan(low!.leased - 1 + 1e-9);
    }
  });

  // Accounting: what customers pay goes to those who sell to the place, its staff, its landlord, and what is left to the rest.
  it('CL8 every dollar has somebody who gets it, and unpaid rent somebody who loses it', () => {
    for (const { kind, seen, draw } of drawn(60)) {
      const news = Array.from({ length: 48 }, () => ({
        customers: 0.5 + draw(),
        price: 0.8 + 0.4 * draw(),
        dearer: {
          followsSales: 0.8 + 0.4 * draw(),
          endsWithDoor: 0.8 + 0.4 * draw(),
          rent: 0.8 + 0.4 * draw(),
          debts: 0.8 + 0.4 * draw(),
        },
      }));
      let behind: number | undefined;
      // Closings are counted against the places with open doors at the start, rent against all of them.
      const all = follow(kind, 1, () => ({}))[0]!.leased;
      for (const [m, now] of follow(kind, 48, month => news[month - 1]!).entries()) {
        const { books } = now;
        const rentPaid = books.rentDue - books.rentLost;
        const got = books.followsSales + books.endsWithDoor + rentPaid + books.left;
        expect(off(books.sales, got), seen).toBeLessThan(1e-9);
        // Whoever closes without money leaves a lease behind, and a part of all of those ends each month.
        const leases = books.rentLost / news[m]!.dearer.rent;
        if (behind !== undefined) {
          const runOn = behind * (1 - 1 / (12 * kind.leaseYears));
          const more = (kind.costs.rent * now.closed.money) / all;
          expect(off(leases, runOn + more), seen).toBeLessThan(1e-9);
        }
        behind = leases;
      }
    }
  });

  // Accounting: what went in from a country's accounts is what a normal month shows.
  it('CL8 a normal month shows the accounts that went in', () => {
    for (const { kind, seen } of drawn(60)) {
      const { followsSales, endsWithDoor, rent } = kind.costs;
      const { books } = follow(kind, 1, () => ({}))[0]!;
      expect(off(books.sales, 1), seen).toBeLessThan(1e-9);
      expect(off(books.followsSales, followsSales), seen).toBeLessThan(1e-9);
      expect(off(books.endsWithDoor, endsWithDoor), seen).toBeLessThan(1e-9);
      expect(off(books.rentDue - books.rentLost, rent), seen).toBeLessThan(1e-9);
      expect(off(books.left, 1 - followsSales - endsWithDoor - rent), seen).toBeLessThan(1e-9);
    }
  });

  it('CL8 where nobody buys for five years, all numbers stay numbers, and places come back', () => {
    for (const { kind, seen } of drawn(20)) {
      const run = follow(kind, 1200, m => ({ customers: m <= 60 ? 0 : 1 }));
      expect(
        run.every(now => Number.isFinite(now.open + now.books.left + now.opened)),
        seen,
      ).toBe(true);
      expect(run[59]!.open, seen).toBe(0);
      expect(off(run.at(-1)!.open, 1), seen).toBeLessThan(1e-3);
    }
  });

  it('CL9 where every price and every cost is twice as high, nothing changes', () => {
    for (const { kind, seen, draw } of drawn(30)) {
      const customers = 0.6 + 0.6 * draw();
      const twice = {
        price: 2,
        dearer: { followsSales: 2, endsWithDoor: 2, rent: 2, debts: 2 },
        setUp: 2,
      };
      const [plain, dear] = [{}, twice].map(prices =>
        follow(kind, 60, () => ({ customers, ...prices })),
      );
      plain!.forEach((now, m) => {
        expect(off(dear![m]!.open, now.open), seen).toBeLessThan(1e-9);
        expect(off(dear![m]!.books.left, 2 * now.books.left), seen).toBeLessThan(1e-9);
      });
    }
  });

  // Theory: with dearer staff or rent, each place needs more customers, so fewer can live from the same.
  it('CL10 dearer staff, rent or building leaves fewer places for the same customers, and cheaper more', () => {
    for (const { kind, seen } of drawn(20)) {
      for (const [what, times] of [
        ['endsWithDoor', 1.03],
        ['rent', 1.1],
        ['endsWithDoor', 0.97],
      ] as const) {
        const now = follow(kind, 1200, () => ({ dearer: { ...QUIET.dearer, [what]: times } })).at(
          -1,
        )!;
        expect(Math.sign(1 - now.open), `${what} ${times}, ${seen}`).toBe(Math.sign(times - 1));
        expect(Math.sign(now.enough - 1), `${what} ${times}, ${seen}`).toBe(Math.sign(times - 1));
      }
      const dear = follow(kind, 1200, () => ({ setUp: 1.2 })).at(-1)!;
      expect(dear.open, seen).toBeLessThan(1);
    }
  });

  // Accounting: the two kinds of luck are parts of one difference, so where hardly anything is the year's, it is as if nothing were.
  it('CL12 where nearly all luck lasts, the answer is that of one kind of luck', () => {
    for (const { kind, seen } of drawn(30)) {
      const less = (): Partial<PlacesNews> => ({ customers: 0.85 });
      const [one, nearly] = [1, 1 - 1e-7].map(lasts => follow({ ...kind, lasts }, 60, less));
      one!.forEach((now, m) => {
        expect(off(now.open, nearly![m]!.open), `${seen}, month ${m + 1}`).toBeLessThan(1e-3);
      });
    }
  });

  // Theory: what passes can't be a reason to give up a lease for good. The more of the difference is the year's, the fewer leases end.
  it('CL13 the more of the luck is the year, the more places lose money in a normal year for the same closings', () => {
    for (const { kind, seen } of drawn(30)) {
      const [some, most] = [0.5, 0.9].map(lasts => beginOpenPlaces({ ...kind, lasts }));
      expect(some!.losing, seen).toBeGreaterThan(most!.losing);
    }
  });

  // Theory: debts are sunk. Who earns the running costs is worth more open than shut, whoever owns it.
  it('CL11 a place that earns its running costs is never closed for its debts', () => {
    for (const { kind, seen } of drawn(40)) {
      // Nobody loses money on staff and rent if all sell six times what they did, however much is owed.
      const now = follow(kind, 1, () => ({
        customers: 6,
        expected: 6,
        dearer: { ...QUIET.dearer, debts: 1e5 },
      }))[0]!;
      if (kind.costs.debts > 0.01) {
        expect(now.debtsFail.runOn, seen).toBeGreaterThan(0);
      }
      expect(now.closed.money, seen).toBeLessThan(1e-3);
    }
  });

  // Accounting: what one place sells is all that it knows. Where places and their customers go together, the others notice nothing.
  it('CL14 where a part of the places is taken and their customers go with them, no other place closes', () => {
    for (const { kind, seen, draw } of drawn(60)) {
      const gone = 0.02 + 0.5 * draw();
      const left = 1 - gone;
      const run = follow(kind, 120, month => ({
        customers: left,
        expected: left,
        ...(month === 1 && { gone }),
      }));
      const usual = follow(kind, 1, () => ({}))[0]!.closed;
      for (const [k, now] of run.entries()) {
        const where = `${seen}, month ${k + 1}`;
        expect(off(now.open, left), where).toBeLessThan(1e-9);
        expect(off(now.eachSells, 1), where).toBeLessThan(1e-9);
        expect(off(now.closed.lease, left * usual.lease), where).toBeLessThan(1e-9);
        expect(off(now.closed.money, left * usual.money), where).toBeLessThan(1e-9);
      }
      // What was taken and what is left are all that there were.
      expect(off(run[0]!.closed.taken * left, gone * run[0]!.leased), seen).toBeLessThan(1e-9);
    }
  });

  // Theory: customers of a place that is gone go to the others, who sell more, so fewer of them close and a new one pays.
  it('CL15 where a part of the places is taken and customers stay, fewer others close, and new places open until all are back', () => {
    for (const { kind, seen, draw } of drawn(60)) {
      const gone = 0.02 + 0.2 * draw();
      const run = follow(kind, 480, month => ({ customers: 1, ...(month === 1 && { gone }) }));
      const usual = follow(kind, 1, () => ({}))[0]!.closed;
      const [first, later] = [run[0]!, run[Math.round(3 * kind.buildMonths)]!];
      expect(first.eachSells, seen).toBeGreaterThan(1);
      expect(first.closed.lease + first.closed.money, seen).toBeLessThan(
        (1 - gone) * (usual.lease + usual.money),
      );
      expect(1 - later.open, seen).toBeLessThan(gone / 10);
      expect(off(run.at(-1)!.open, 1), seen).toBeLessThan(gone / 100);
    }
  });
});
