/**
 * What a central bank wishes its rate to be. A bank that decides for itself follows a rule. The bank of a peg follows the rate of
 * another country, so what happens at home doesn't move it. See docs/model/money.md.
 */
import type { MoneyRules } from './money';
import type { PlanSees } from './moneyPlan';

/** What a bank looks at in a month, each a share. */
export interface BankSees {
  /** Inflation now, a year, as a change since the start. */
  readonly inflation: number;
  /** A change of the announced goal. The normal nominal rate rises with the goal. */
  readonly goal?: number;
  /** Below 0 the part of the people who are out of work beyond the usual, above 0 fewer than usual or, where goods are short, those. */
  readonly outputGap: number;
  /** What is asked for beyond what can be made, over GDP at the start, 0 where nothing is short. */
  readonly short: number;
  /** The part of its currency's GDP that this is about, where a bank hears of several countries together. */
  readonly weight?: number;
  /** Inflation above what people expect for the years ahead, 0 where nobody knows. */
  readonly above: number;
  /** Last month's prices, output and pay against the start, for a bank that plans how much money there is. Worked out only when asked. */
  readonly levels?: () => PlanSees;
}

/** What a bank adds to its starting rate, and why. */
export interface BankWish {
  readonly forPrices: number;
  readonly forGap: number;
  /** What would close the gap: where `forGap` is on its way to. */
  readonly needed: number;
}

export interface BankAtWork {
  /** Whether anything at home can move the rate. */
  readonly moves: boolean;
  wish(month: BankSees): BankWish;
  /**
   * Hears what it gave in the end, bonds included and floor counted, a share a year, and how much of it comes to be felt. For banks
   * that count their own help.
   */
  gave?(change: number, felt: number): void;
}

/** What a bank needs to begin. */
export interface BankSetup {
  readonly rules: MoneyRules;
  /** Whether what happens here happens in this country alone. Otherwise all members of a union are hit alike. */
  readonly alone?: boolean;
}

/** How a bank decides. An object of the world carries one of these. */
export type BankRule = (setup: BankSetup) => BankAtWork;

/** Months over which the bank means to close the gap: the lag after which rate_on_gdp is felt in full (its lag_months). */
export const CLOSE_WITHIN = 18;
/** Months in which a change in the real rate comes to be felt in full by those who borrow and spend. */
export const FELT_WITHIN = 6;

/**
 * Leans against inflation and closes the gap between what companies could make and what they sell. A bank of several countries looks
 * at all of them together, so a slump of one country alone moves it by its `share`, its part of their GDP.
 */
export const leansAgainst =
  (share: number): BankRule =>
  ({ rules: e, alone = true }) => {
    // Where all members go through the same, this country's gap stands for that of the union.
    const weight = alone ? share : 1;
    const at = {
      forPrices: 0,
      /** How far the bank has moved its rate to close the gap. */
      forGap: 0,
      needed: 0,
      /** The part of that which is felt by now: today's GDP already holds it. */
      felt: 0,
    };
    return {
      moves: weight !== 0,
      wish({ inflation, goal = 0, outputGap, short, weight: seen = weight, above }) {
        // Smoothed. Below the floor it is kept as a wish, so the rate stays low for longer after.
        at.forPrices =
          e.smoothing * at.forPrices +
          (goal === 0
            ? (1 - e.smoothing) * seen * e.onInflation * inflation
            : (1 - e.smoothing) * seen * (goal + e.onInflation * (inflation - goal)));
        // Where inflation stands well above what people expect, a bank that cut for a slump would lose its word: it leans on the
        // output gap in full up to fade above, and not at all from twice that (Brazil 2015-2017).
        // Smoothly, so that a country near either end doesn't jump when prices move a little.
        const far = Math.min(1, Math.max(0, (above - e.fade) / e.fade));
        const leans = 1 - far * far * (3 - 2 * far);
        // The bank works out the rate that closes the gap from what its own rate does to GDP (rate_on_gdp, felt in full after its
        // lag). Today's GDP already holds the part of its help that is felt, so the gap without help is today's and that part. It
        // moves to the rate that closes this over the lag, and so counts what it has ordered and nobody feels yet. Below the
        // floor it is a wish, never more than would close the gap, so it doesn't grow while the floor holds the rate.
        const perShare = -e.onGdp * 100;
        if (perShare > 0) {
          const closes = seen * (outputGap / perShare + at.felt);
          // Where all have work again it takes back its help. Above its usual rate it goes only where goods are short.
          // And no higher than what is short calls for, where more people than usual have work for other reasons as well: no jump when
          // goods become short by a hair.
          const most = short > 0 ? seen * (short / perShare + Math.max(0, at.felt)) : 0;
          const needed = Math.min(most, closes);
          // Raising its rate in a boom costs a bank none of its word: only cuts wait for inflation.
          const pace = needed < at.forGap ? leans : 1;
          at.needed = needed;
          at.forGap += (pace * (needed - at.forGap)) / CLOSE_WITHIN;
        }
        return { forPrices: at.forPrices, forGap: at.forGap, needed: at.needed };
      },
      gave(change, felt) {
        // What its rate on prices leaves of the cut, bonds included, is what it gave for the gap.
        const given = change - at.forPrices;
        const forGap = Math.min(Math.max(given, Math.min(0, at.forGap)), Math.max(0, at.forGap));
        at.felt += (forGap * felt - at.felt) / FELT_WITHIN;
      },
    };
  };

/** Takes the rate of another country's bank, or keeps the one it has: a slump at home doesn't move it. */
export const follows: BankRule = () => ({
  moves: false,
  wish: () => ({ forPrices: 0, forGap: 0, needed: 0 }),
});

/** Holds its rate this far above its start, whatever happens: 0 for "what if the central bank did nothing", and to calibrate. */
export const holds =
  (above: number): BankRule =>
  () => ({ moves: true, wish: () => ({ forPrices: 0, forGap: above, needed: above }) });
