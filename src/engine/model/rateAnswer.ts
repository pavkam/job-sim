/**
 * What a point of its rate does in a country, as its central bank knows it: asked of the engine itself, before the run. The country at
 * rest gets a rate that is higher by a set amount and comes back at a pace that everybody knows. What that does to the gap, month by
 * month, tells the bank how far to go for a gap of today, and which part of today's gap its own rate has closed already. A rate that
 * is higher, since at rest companies make all they can: a lower one would only make goods short, and the bank would learn that its rate
 * does nothing. Not tied into the run yet. See "What the bank believes" in docs/model/rate.md.
 *
 * A gap is what the bank wants to close, below 0 where too little is asked for. Rates are changes against the start, 0.01 for a point.
 */

export interface RateQuestion {
  /** Months in which a gap shrinks to 1/e of itself, as the country's slumps did. The rate of the question comes back as fast. */
  readonly fades: number;
  /** Months that the bank looks ahead. Ours: between 24 and 36. */
  readonly months: number;
  /** By how much the rate is higher in the first month. */
  readonly higher: number;
  /**
   * Runs the country at rest with this rate, by month from 0, and tells the gap of each of those months, in the same count of people
   * that the bank closes in the run.
   */
  readonly run: (rate: ArrayLike<number>) => ArrayLike<number>;
}

export interface RateAnswer {
  /** Whether a lower rate closes a slump at all. Where it doesn't, the bank can't help and leaves its rate where it is. */
  readonly helps: boolean;
  /** What the gap is so many months after the rate rose by 1, on a rate that comes back since. */
  readonly after: (months: number) => number;
  /** The change of the rate that a gap of today calls for. Of all sizes it leaves the smallest gaps, squared and added up. */
  readonly closes: (gap: number) => number;
  /**
   * Months until most of the largest effect is there, 1 - 1/e of it. Undefined where the rate can't help. Where the effect still grows
   * in the last month, nobody knows how large it gets: then all the months that were asked for, and `atLeast` says that it takes so
   * long or longer.
   */
  readonly within: { readonly months: number; readonly atLeast: boolean } | undefined;
}

export function askRate({ fades, months, higher, run }: RateQuestion): RateAnswer {
  const left = (month: number): number => Math.exp(-month / fades);
  const ahead = Array.from({ length: months }, (_, month) => left(month));
  const gaps = run(ahead.map(part => higher * part));
  const perRate = ahead.map((_, month) => gaps[month]! / higher);
  const last = months - 1;
  const squares = perRate.reduce((sum, gap) => sum + gap * gap, 0);
  const together = perRate.reduce((sum, gap, month) => sum + gap * ahead[month]!, 0);
  // A higher rate makes a slump, taken over all the months ahead. Where it makes none, or a boom, a lower one closes nothing.
  const helps = together < 0;
  const most = Math.min(...perRate);
  const grows = perRate.indexOf(most) === last;
  const mostThere = perRate.findIndex(gap => gap <= (1 - 1 / Math.E) * most) + 1;
  return {
    helps,
    // Beyond what was asked, the effect fades with the rate.
    after: month => (month <= last ? perRate[month]! : perRate[last]! * left(month - last)),
    closes: gap => (helps ? (-gap * together) / squares : 0),
    within: helps ? { months: grows ? months : mostThere, atLeast: grows } : undefined,
  };
}

/** Keeps count of the part of the gap that the bank's own rate has made, so that it doesn't answer its own help. */
export function beginOwnPart({ after }: Pick<RateAnswer, 'after'>, fades: number) {
  const left = Math.exp(-1 / fades);
  /** What came new in each month, beyond what was left of the month before. */
  const news: number[] = [];
  let before = 0;
  return {
    /** Hears by how much the rate stands away from its start this month, and returns its part in the gap of this month. */
    step(rate: number): number {
      news.push(rate - before * left);
      before = rate;
      return news.reduce((sum, one, month) => sum + one * after(news.length - 1 - month), 0);
    },
  };
}
