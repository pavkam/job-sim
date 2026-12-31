/**
 * What people spend who own something and aren't short of money, when the real rate that everybody expects moves. Two things move at
 * once: what they own is worth another sum, and they spend another part of it. Both follow from one plan that is paid for by what
 * they own, so this file hands out their spending with both in it, never with one of them alone. In a run: ownersHere.ts. See
 * docs/model/rate.md, part 4.
 *
 * To be kept when it is tied in: what a move of the rate brings or takes in interest (runningLoans.ts) may reach spending only through
 * people who are short of money. For those who are here, owners of banks and lenders to the state among them, this is the whole answer
 * to the rate, or it would count twice. The same holds for any other rule by which dearer homes or shares move spending, and homes
 * stay out of `owned` until their price has its rule. `spending` is a factor on what they spend for other reasons.
 */
import type { ExpectedNow } from './capitalCost';

/** Something that people own, by how long what it pays is fixed. */
export interface Owned {
  /** Dollars at the start. */
  readonly amount0: number;
  /**
   * All of it is taken to pay after inflation, also a bond that pays a fixed sum of money.
   * 0 for money at the bank, the years still to run for a loan or a bond, Infinity for what pays for good: companies, homes, land.
   */
  readonly years: number;
}

export interface OwnersSetup {
  readonly owned: readonly Owned[];
  /** What owners ask for a dollar at the start, a share a year, after inflation. As impatient as that, they spend evenly then. */
  readonly asked: number;
  /** How readily people move spending to a later year: by how many percent more it grows in a year for each point of the rate. */
  readonly moves: number;
  /** Years that people look ahead. After them everybody takes the rate to be back at its start. */
  readonly ahead: number;
  /**
   * Part of those who aren't short of money that will be a year later. Once somebody is, what they spend hangs on their money of that
   * month, so a rate of a later month no longer reaches back to today, even if they get out again: it counts only as far as nobody has
   * been short until then. 0 where everybody is sure never to be.
   */
  readonly shortLater: number;
}

export interface OwnersNow {
  /**
   * What each thing owned is worth against the start to an owner who may become short of money, in the order of the start. Not its price
   * in the market, so never to be shown as one. To be proven, never to move spending again: `spending` holds it.
   */
  readonly worth: readonly number[];
  /** What the owners spend against the start, 1 at the start. */
  readonly spending: number;
  /**
   * How far the rate still stands from its start when the years that people look ahead end, as far as it still counts by then. The
   * further, the more hangs on those years.
   */
  readonly awayAtEnd: number;
  /** Owners would then ask for nothing or less, so what pays for good would be worth more without end if they looked further. */
  readonly withoutEnd: boolean;
}

const MONTHS = 12;

/** What owners do with what they expect. Everything is a change against the start, so nothing moves while nobody expects a move. */
export function beginOwnersSpend(setup: OwnersSetup): (now: ExpectedNow) => OwnersNow {
  const { owned, asked, moves } = setup;
  const months = Math.max(1, Math.round(setup.ahead * MONTHS));
  const aMonth = Math.exp(asked / MONTHS);

  /** From the moves of the rate added up to each month: what a loan of so many years is worth, and the part of all owned spent now. */
  const planOf = (added: (month: number) => number) => {
    /** What a dollar in that month is worth today, and the sum of them from the first month on. */
    const dollar = [1];
    const dollars = [0];
    let perSpent = 0;
    for (let m = 0; m <= months; m++) {
      const [byStart, byMove] = [aMonth ** -m, added(m)];
      if (m > 0) {
        dollar.push(byStart * Math.exp(-byMove));
        dollars.push(dollars[m - 1]! + dollar[m]!);
      }
      // Each month's spending against today's, at what it costs today. The last stands for all months after it.
      const costs = byStart * Math.exp((moves - 1) * byMove);
      perSpent += m < months ? costs : costs / (1 - 1 / aMonth);
    }
    return {
      /** Pays what is asked at the start each month, and the dollar itself at the end. After `months` any of them is worth its dollar. */
      worthOf: (years: number): number => {
        const end = Math.min(months, Math.round(years * MONTHS));
        return (aMonth - 1) * dollars[end]! + dollar[end]!;
      },
      partSpent: 1 / perSpent,
    };
  };

  const start = planOf(() => 0);
  const worth0 = owned.map(({ years }) => start.worthOf(years));
  const all0 = owned.reduce((sum, { amount0 }) => sum + amount0, 0);

  const counts = Float64Array.from(
    { length: months + 1 },
    (_, month) => (1 - setup.shortLater) ** (month / MONTHS),
  );

  return ({ rateMoved, inflationMoved }) => {
    const sums = new Float64Array(months + 1);
    let before = 0;
    for (let month = 1; month <= months; month++) {
      const years = month / MONTHS;
      const all = (rateMoved(years) - inflationMoved(years)) * years;
      sums[month] = sums[month - 1]! + (all - before) * counts[month]!;
      before = all;
    }
    const added = (month: number): number => sums[month]!;
    const plan = planOf(added);
    const worth = owned.map(({ years }, k) => plan.worthOf(years) / worth0[k]!);
    const all = owned.reduce((sum, { amount0 }, k) => sum + amount0 * worth[k]!, 0);
    const awayAtEnd = (added(months) - added(months - 1)) * MONTHS;
    return {
      worth,
      spending: all0 > 0 ? (all / all0) * (plan.partSpent / start.partSpent) : 1,
      awayAtEnd,
      withoutEnd: asked + awayAtEnd <= 0,
    };
  };
}
