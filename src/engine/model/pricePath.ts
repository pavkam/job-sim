/**
 * How fast everybody expects prices to rise in the coming months, on the same way back as the bank's rate (ratePath.ts), and what is
 * left of a change of that rate once prices are taken off. Set against the same month without the shock: where prices calm down by
 * themselves, as in Turkey, neither that nor the rate that comes down with them is news. Not tied into the run yet. See
 * docs/model/expected-path.md.
 */
import type { ExpectedNow } from './capitalCost';
import { comesBack, isLearned, staysForGood, type ExpectRate, type RatePath } from './ratePath';

const YEAR = 12;

export interface PriceRule {
  /** The part of a change in inflation that people leave out of what they expect, because they trust the bank. */
  readonly anchoring: number;
  /** Months in which a gap shrinks to 1/e of itself, as the country's slumps did. The push of unsold goods goes with it. */
  readonly gapFades: number;
  /** Months in which a change of what things cost reaches the shops. After that it pushes no more. */
  readonly costsReach: number;
}

/** Inflation this month against the same month without the shock, in its parts, each a share a year. */
export interface PricesNow {
  /** What people expect anyway. */
  readonly expected: number;
  /** A change in the goal that people believe will last. */
  readonly goal?: number;
  /** What companies take off, since they can't sell all they could make, or add where goods are short. */
  readonly byGap: number;
  /** What lower pay, machines and dearer imports do. */
  readonly byCosts: number;
  /** What imports do in the months to come, where a money is expected to come back (importsAhead.ts). Then they aren't in `byCosts`. */
  readonly byImports?: PricePath;
  /** The part of the gap that people take for lasting, 0 to 1 (`learnsToStay` in ratePath.ts). Read only where it is learned. */
  readonly gapLasts?: number;
}

/** How far inflation lies from its path without the shock, so many months from now, 0 for this month. */
export type PricePath = (months: number) => number;

/** What people make of where prices stand. */
export type ExpectPrices = (rule: PriceRule) => (now: PricesNow) => PricePath;

/** `gapLeft`: what is left of the push of unsold goods a month later, but for the part `lasts` of it, which stays. */
function pathOf(
  { anchoring, costsReach }: PriceRule,
  now: PricesNow,
  gapLeft: number,
  lasts = 0,
): PricePath {
  const costsLeft = Math.exp(-1 / costsReach);
  let { expected, byCosts } = now;
  const stays = now.byGap * lasts;
  let passing = now.byGap - stays;
  const { byImports } = now;
  const path = [expected + now.byGap + byCosts + (byImports?.(0) ?? 0)];
  return months => {
    while (path.length <= months) {
      // What people expect follows as it does in the run (money.ts), within about a year.
      expected += ((1 - anchoring) * path.at(-1)! + anchoring * (now.goal ?? 0) - expected) / YEAR;
      passing *= gapLeft;
      byCosts *= costsLeft;
      path.push(expected + (stays + passing) + byCosts + (byImports?.(path.length) ?? 0));
    }
    return path[months]!;
  };
}

/** The gap closes, and its push on prices ends with it. */
export const pricesComeBack: ExpectPrices = rule => now =>
  pathOf(rule, now, Math.exp(-1 / rule.gapFades));

/** What people have learned to take for lasting goes on pushing, and only the rest ends. */
export const pricesLearned: ExpectPrices = rule => now =>
  pathOf(rule, now, Math.exp(-1 / rule.gapFades), now.gapLasts ?? 0);

/**
 * The other end: the gap of today stays, and pushes for good. Costs still end, since a level that is reached moves no more. Where nobody
 * trusts the bank (anchoring 0) inflation then moves on for ever. The mean over the years of a loan or a machine is still a number.
 */
export const pricesStay: ExpectPrices = rule => now => pathOf(rule, now, 1);

/** What people make of a gap, for the rate and for prices together: whoever picks one end picks it for both. */
export const WAYS = {
  'comes back': { rate: comesBack, prices: pricesComeBack },
  stays: { rate: staysForGood, prices: pricesStay },
  /** A way back at first, and the longer the gap is there the more of it is taken to stay. Between the two. */
  'is learned': { rate: isLearned, prices: pricesLearned },
} as const satisfies Record<string, { rate: ExpectRate; prices: ExpectPrices }>;

/** The country without the shock, by months from now, each a share a year. */
export interface WithoutShock {
  /** How fast prices rise. */
  readonly inflation: (months: number) => number;
  /** The bank's rate, which comes down as prices calm down. */
  readonly rate: (months: number) => number;
  /** The lowest that a rate can go. */
  readonly floor: number;
}

/**
 * The change of the rate and that of inflation over the coming years, in what money buys. The first less the second is exactly the change
 * of the real rate, (1 + rate) / (1 + inflation), as a mean over its months. Where prices hardly rise both are what they seem. Where
 * they rise by a quarter a year, a point of rate is worth a fifth less.
 */
export function inWhatItBuys(
  without: WithoutShock,
  { away }: Pick<RatePath, 'away'>,
  prices: PricePath,
): ExpectedNow {
  const sums = { rate: [0], inflation: [0] };
  const upTo = (months: number): void => {
    for (let m = sums.rate.length - 1; m < months; m++) {
      const [usual, rises] = [without.rate(m), 1 + without.inflation(m)];
      // As the usual rate comes down, there is less room above the floor.
      const moved = Math.max(Math.min(0, without.floor - usual), away(m));
      const risesNow = rises + prices(m);
      sums.rate.push(sums.rate[m]! + moved / risesNow);
      sums.inflation.push(sums.inflation[m]! + ((1 + usual) * prices(m)) / (risesNow * rises));
    }
  };
  const mean =
    (of: 'rate' | 'inflation') =>
    (years: number): number => {
      const months = Math.max(1, Math.round(years * YEAR));
      upTo(months);
      return sums[of][months]! / months;
    };
  return { rateMoved: mean('rate'), inflationMoved: mean('inflation') };
}
