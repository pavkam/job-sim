/**
 * Starting for oneself: people learn only by trying how good they are at it, and give up once it brings less than what they have without it.
 * More sellers bring no more customers. So who starts for want of a job, who starts because it got cheap, and how long it lasts all follow
 * from one rule. A pure part, not in a run yet. Design: docs/model/own-business.md. Proofs: trying.test.ts.
 */
import { areaBelow, belowAt } from './bell.ts';
import { where } from './where.ts';

export interface TryingSetup {
  /** How far apart people are in how much they sell, as a part of what the average one sells. */
  readonly differ: number;
  /** The chance a month to find out how good one is. Its inverse is how many months that takes on average. */
  readonly finds: number;
  /** The chance a month to stop for other reasons: age, illness, moving away. */
  readonly stops: number;
  /** The return that people ask for, a share a month. */
  readonly asked: number;
}

/** What a business of one's own faces, in any money. */
export interface TryingNow {
  /** What it costs to start. */
  readonly cost: number;
  /** What a month is worth without it, a job or looking for one, less what it is worth to be one's own master. */
  readonly without: number;
  /** The same for those who would be there anyway, where they like it more than who comes on top. Read month by month only (tryingNow.ts). */
  readonly toThose?: number;
  /** What all customers bring in a month, after goods bought. */
  readonly customers: number;
  /** What others can sell to the same customers, places with a staff, in average sellers. Nobody else without it. */
  readonly beside?: number;
}

/** Where it ends if nothing else changes. */
export interface Settled {
  /** What an average seller earns in a month. Who stays is better than that. */
  readonly average: number;
  readonly startsEachMonth: number;
  readonly there: number;
  /** Of those there, how many don't know yet how good they are. */
  readonly unsure: number;
  readonly eachEarns: number;
  /** Of those who start, the part that is still there after so many months. */
  left(months: number): number;
}

/** The part of a normal spread above `from`, and how much all of them lie above it together. */
export const above = (from: number): { readonly part: number; readonly over: number } => ({
  part: belowAt(-from),
  over: areaBelow(-from),
});

export function beginTrying({ differ, finds, stops, asked }: TryingSetup) {
  if (!(differ > 0) || !(finds > 0 && finds <= 1) || !(stops > 0) || !(asked > 0)) {
    throw new Error('Nobody learns by trying where all are alike or nobody ever finds out');
  }
  const keeps = (1 - stops) / (1 + asked);

  /** Of those who find out, the part that goes on, and what these sell on average, when an average seller earns `average`. */
  function goesOnAt(average: number, without: number) {
    const { part, over } = above((without / average - 1) / differ);
    return { part, over, sells: part > 0 ? without / average + (differ * over) / part : 0 };
  }

  /**
   * What a try brings in money, before what it costs to start: a while at the average, and then the best of what one found out. `without` may
   * be below 0, where having no job is worth less than nothing.
   */
  function brings(average: number, without: number): number {
    const better = average > 0 ? average * differ * goesOnAt(average, without).over : -without;
    return (average - without + (keeps * finds * better) / (1 - keeps)) / (1 - keeps * (1 - finds));
  }

  /** What an average seller earns where a try is worth just what it costs. 0 where it is worth more however little it brings. */
  function averageAt({ cost, without }: Pick<TryingNow, 'cost' | 'without'>): number {
    if (!(cost > 0)) {
      throw new Error('Everybody would start where it costs nothing');
    }
    if (without < 0 && brings(0, without) >= cost) {
      return 0;
    }
    let [low, high] = [0, Math.max(cost, Math.abs(without))];
    while (brings(high, without) < cost) {
      [low, high] = [high, high * 2];
    }
    return where(average => cost - brings(average, without), 0, low, high);
  }

  return {
    /** What a try is worth, in months of `without`, when an average seller earns `ratio` times that. */
    worth: (ratio: number): number => Math.max(0, brings(ratio, 1)),
    goesOn: (ratio: number) => goesOnAt(ratio, 1),
    averageAt,
    /** What one of them sells on average, against an average seller, if all go by `without`. The less it is, the less good ones stay too. */
    eachSells(average: number, without: number): number {
      const { part, sells } = goesOnAt(average, without);
      const sure = ((1 - stops) * finds * part) / stops;
      return (1 + sure * sells) / (1 + sure);
    },
    /** More start as long as a try is worth more than it costs, and share the same customers. */
    settle({ cost, without, customers, beside = 0 }: TryingNow): Settled {
      const average = averageAt({ cost, without });
      if (!(average > 0)) {
        throw new Error('Everybody would start where having no job is worth so much less');
      }
      const { part, sells } = goesOnAt(average, without);
      const unsureStays = (1 - stops) * (1 - finds);
      // For one who starts each month: so many aren't sure yet, and so many know and went on.
      const unsure = 1 / (1 - unsureStays);
      const sure = (unsure * (1 - stops) * finds * part) / stops;
      const room = Math.max(0, customers / average - beside);
      const startsEachMonth = room / (unsure + sure * sells);
      const there = startsEachMonth * (unsure + sure);
      return {
        average,
        startsEachMonth,
        there,
        unsure: startsEachMonth * unsure,
        eachEarns: (average * (unsure + sure * sells)) / (unsure + sure),
        left: months => (1 - stops) ** months * (part + (1 - part) * (1 - finds) ** months),
      };
    },
  };
}
