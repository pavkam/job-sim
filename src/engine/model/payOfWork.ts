/**
 * Pay for each kind of work: what a new job is offered, who looks for work where, and what all who work get on average. A pure part, not
 * tied into a run yet. All pay is a share of what that kind of work paid at the start, after prices. The design:
 * docs/model/pay-by-kind.md. Equations: docs/model/equations.md, "Pay for each kind of work".
 */
import { belowAt } from './bell.ts';
import { meet, type Kept } from './meet.ts';
import { payStep } from './pay';

/** A table by kind of work: from whom, to whom. */
export type FromTo = readonly (readonly number[])[];

export interface KindOfWork {
  /** What a filled place earns above pay, as a part of pay. */
  readonly above: number;
  /** The part of the people of this kind whose pay the state sets, from 0 to 1. */
  readonly stateSets: number;
  /**
   * The law's minimum as a part of the mean pay of this kind, how far pay is spread within it, and the part of the people whom the law
   * reaches: all of them without `reaches`. Informal jobs pay what both agree on.
   */
  readonly minimum?: {
    readonly part: number;
    readonly spread: number;
    readonly reaches?: number;
  };
}

export interface PaySetup {
  readonly kinds: readonly KindOfWork[];
  /** What people have without a job, a part of their pay: benefits, and what their free time is worth to them. */
  readonly without: number;
  /** The chance that a job ends, and the return that people ask for, both a month. */
  readonly ends: number;
  readonly asked: number;
  /** The chance a month at the start that somebody without work, by their old kind, finds work in each kind. */
  readonly finds: FromTo;
}

/** What may differ this month. All against the start. */
export interface PayNews {
  readonly finds: FromTo;
  /** What a place of each kind earns, 1 as at the start. Without it, all as at the start. */
  readonly earns?: readonly number[];
  /** What the state pays in each kind, 1 as at the start, and the minimum by law. */
  readonly statePays?: readonly number[];
  readonly minimum?: number;
}

export interface Offered {
  /** What a new job pays on average. */
  readonly pay: readonly number[];
  /** What people of a kind have who are without a job, and what a place earns. The bargain lies between the two. */
  readonly without: readonly number[];
  readonly earns: readonly number[];
  /** What both agree on where neither the state nor the law has a say. */
  readonly bargain: readonly number[];
}

export interface PayOfWork {
  /** The part of the gain that workers get. It follows from the pay of the start. */
  readonly workersGet: readonly number[];
  offered(news: PayNews): Offered;
  /** The two halves of it: what is agreed on when people have `without`, and what they have when new jobs pay `pay`. */
  agreed(without: readonly number[], news: Omit<PayNews, 'finds'>): Omit<Offered, 'without'>;
  /** With `chance` the first table says who looks where, and this how many of them find work there. */
  has(finds: FromTo, pay: readonly number[], chance?: readonly number[]): readonly number[];
}

const sum = (parts: readonly number[]): number => parts.reduce((all, one) => all + one, 0);

/** What is paid on average where pay is spread around `mean` and nobody gets less than `least`. */
export function meanWithMinimum(mean: number, least: number, spread: number): number {
  if (!(least > 0) || !(mean > 0)) {
    return Math.max(mean, least);
  }
  if (!(spread > 0)) {
    return Math.max(mean, least);
  }
  const line = Math.log(least / mean) / spread + spread / 2;
  return least * belowAt(line) + mean * belowAt(spread - line);
}

/** The same where the law reaches only a part of the people. The others are paid what they agree on, also below it. */
export const meanWhereItReaches = (
  mean: number,
  least: number,
  { spread, reaches = 1 }: { readonly spread: number; readonly reaches?: number },
): number =>
  reaches === 1
    ? meanWithMinimum(mean, least, spread)
    : (1 - reaches) * mean + reaches * meanWithMinimum(mean, least, spread);

/** The mean without a minimum at which 1 is paid with it. */
function meanBefore(least: number, law: { spread: number; reaches?: number }): number {
  let [low, high] = [0, 1];
  for (let k = 0; k < 80; k++) {
    const middle = (low + high) / 2;
    [low, high] = meanWhereItReaches(middle, least, law) < 1 ? [middle, high] : [low, middle];
  }
  return high;
}

/**
 * What both sides agree on for a new job. Each knows what they have without the other, and they share what is above it. How they share it
 * is no number of ours: it is what the pay of the start says. Throws where a place earns less than people have without it, since then
 * nobody would work there at the start.
 */
export function beginPayOfWork(setup: PaySetup): PayOfWork {
  const { kinds, ends, asked, without } = setup;
  const each = kinds.map((_, k) => k);
  /** What somebody has without a job, by where they find one, when new jobs pay `pay`. */
  const outside = (
    row: readonly number[],
    pay: readonly number[],
    chance?: readonly number[],
  ): number => {
    let [brings, finds] = [0, 0];
    for (let h = 0; h < row.length; h++) {
      const one = chance ? row[h]! * chance[h]! : row[h]!;
      brings += one * pay[h]!;
      finds += one;
    }
    return (without * (asked + ends) + brings) / (asked + ends + finds);
  };
  const usual = each.map(() => 1);
  const without0 = setup.finds.map(row => outside(row, usual));
  const workersGet = kinds.map(({ above }, k) => {
    if (!(above > 0) || !(without0[k]! < 1)) {
      throw new Error(`Kind of work ${k}: there is no gain to share, so nobody would work there`);
    }
    return (1 - without0[k]!) / (1 + above - without0[k]!);
  });
  const means = kinds.map(({ minimum }) =>
    minimum && minimum.part > 0 ? meanBefore(minimum.part, minimum) : 1,
  );
  if (kinds.some(({ minimum }) => minimum && minimum.part * (minimum.reaches ?? 1) >= 1)) {
    throw new Error('The minimum by law alone is more than all the pay of a kind of work');
  }
  /** What is paid in a kind when `bargain` is agreed on. */
  const paid = (
    k: number,
    bargain: number,
    { statePays, minimum = 1 }: Omit<PayNews, 'finds'>,
  ): number => {
    const { stateSets, minimum: law } = kinds[k]!;
    const free =
      law && law.part > 0
        ? meanWhereItReaches(means[k]! * bargain, minimum * law.part, law)
        : bargain;
    return stateSets * (statePays?.[k] ?? 1) + (1 - stateSets) * free;
  };
  const has: PayOfWork['has'] = (finds, pay, chance) => finds.map(row => outside(row, pay, chance));
  const agreed: PayOfWork['agreed'] = (have, news) => {
    const earns = kinds.map(({ above }, k) => (news.earns?.[k] ?? 1) * (1 + above));
    const bargain = each.map(k => (1 - workersGet[k]!) * have[k]! + workersGet[k]! * earns[k]!);
    return { pay: each.map(k => paid(k, bargain[k]!, news)), bargain, earns };
  };
  return {
    workersGet,
    has,
    agreed,
    // What one kind pays is what people in the others could have, so all are worked out together.
    offered(news) {
      const without = meet(have => has(news.finds, agreed(have, news).pay), without0);
      return { ...agreed(without, news), without };
    },
  };
}

export interface LooksSetup {
  /** People at work in each kind at the start. */
  readonly jobs: readonly number[];
  /** Level of schooling of each kind. People can start at their own level and below. */
  readonly level: readonly number[];
  /** The part of the people of each kind whose work anybody with the schooling can begin. The rest needs a licence or years of training. */
  readonly open: readonly number[];
  /** Of those who look for work in a normal year, how many do so in another kind. As many come from there as go. */
  readonly elsewhere: number;
  /** How strongly people turn to what is worth more. */
  readonly turn: number;
}

/**
 * Of those without work, by their old kind, which part looks in each kind. `worth`: what a person without work has in each kind, 1 as at
 * the start.
 */
export function beginWhoLooksWhere(setup: LooksSetup): (worth: readonly number[]) => FromTo {
  const { jobs, level, open, elsewhere, turn } = setup;
  // Where people of a kind could go at all: the open part of all work at their level, and of all work at it or below.
  const openWork = jobs.map((people, h) => people * open[h]!);
  const alike = level.map(own => sum(openWork.filter((_, h) => level[h] === own)));
  const reach = level.map(own => sum(openWork.filter((_, h) => level[h]! <= own)));
  // As many come as go: who left the closed part of a kind could not be replaced from elsewhere.
  const usual = jobs.map((_, k) => {
    const row = openWork.map((people, h) =>
      h === k || level[h] !== level[k] || !(people > 0)
        ? 0
        : (elsewhere * open[k]! * people) / alike[k]!,
    );
    row[k] = 1 - sum(row);
    return row;
  });
  // All other ways: below their schooling, and out of closed work. In a normal year nobody takes them on balance. Once work there is worth
  // more than their own kind, people turn to it as readily as to any other work, by how many work there.
  const below = jobs.map((_, k) =>
    openWork.map((people, h) =>
      h === k || level[h]! > level[k]! || !(people > 0)
        ? 0
        : (elsewhere * (level[h] === level[k] ? 1 - open[k]! : 1) * people) / reach[k]!,
    ),
  );
  return worth => {
    const draws = worth.map(one => Math.exp(turn * (one - 1)));
    return usual.map((row, k) => {
      const looks: number[] = [];
      const lower = below[k]!;
      let all = 0;
      for (let h = 0; h < row.length; h++) {
        const pull = draws[h]! / draws[k]!;
        const part = row[h]! * pull + (pull > 1 ? lower[h]! * (pull - 1) : 0);
        looks.push(part);
        all += part;
      }
      for (let h = 0; h < row.length; h++) {
        looks[h]! /= all;
      }
      return looks;
    });
  };
}

export interface Hiring {
  readonly finds: FromTo;
  /** For each kind: who looks there, and the chance that one of them finds work this month. */
  readonly seek: readonly number[];
  readonly chance: readonly number[];
  readonly offered: Offered;
}

/**
 * Where people look, their chance to find work there, and what it pays, all in one month. Who looks sees how many others do. If each month
 * went by the month before, a crowd would run into one kind, find it full and run back, for ever and without any shock.
 */
export function beginHiring(
  pay: PayOfWork,
  looks: (worth: readonly number[]) => FromTo,
  usual: FromTo,
): (now: {
  /** Open places by kind, or how many are filled when people look like this. */
  readonly open:
    | readonly number[]
    | ((parts: FromTo, alone: readonly number[] | undefined) => readonly number[]);
  /** People without work by their old kind, and those who look in no other. */
  readonly looking: readonly number[];
  readonly atHome?: readonly number[] | undefined;
  /** Who works alone and looks for a job in their own kind, by what looking is worth there and what a new job pays. */
  readonly alone?:
    ((looking: readonly number[], pays: readonly number[]) => readonly number[]) | undefined;
  readonly news?: Omit<PayNews, 'finds'>;
}) => Hiring {
  const without0 = pay.offered({ finds: usual }).without;
  let without = without0;
  const kept: Kept = {};
  return ({ open, looking, atHome, alone, news = {} }) => {
    const lookingAt = (believed: readonly number[]) => {
      const parts = looks(believed.map((one, k) => one / without0[k]!));
      const own = alone?.(believed, pay.agreed(believed, news).pay);
      const places = typeof open === 'function' ? open(parts, own) : open;
      const seek = places.map((_, h) => (atHome?.[h] ?? 0) + (own?.[h] ?? 0));
      parts.forEach((row, k) => {
        const people = looking[k]!;
        for (let h = 0; h < row.length; h++) {
          seek[h]! += people * row[h]!;
        }
      });
      const chance = places.map((all, h) => (all > 0 ? all / Math.max(seek[h]!, all) : 0));
      return { parts, seek, chance };
    };
    without = meet(
      believed => {
        const { parts, chance } = lookingAt(believed);
        return pay.has(parts, pay.agreed(believed, news).pay, chance);
      },
      without,
      kept,
    );
    const { parts, seek, chance } = lookingAt(without);
    const finds = parts.map(row => row.map((part, h) => part * chance[h]!));
    return { finds, seek, chance, offered: { ...pay.agreed(without, news), without } };
  };
}

/** When a new offer reaches those who have a job already. Two ends. */
export const AGREED = ['every year', 'with a new job'] as const;
export type Agreed = (typeof AGREED)[number];

export interface PaidNow {
  /** What new jobs pay, what people have without one, and what a place earns, all for this kind. */
  readonly offered: number;
  readonly without: number;
  readonly earns: number;
  /** Of those at work now, the part that was hired this month. */
  readonly hired: number;
}

/**
 * The average pay of all who work in one kind. Pay in money falls only as far as it ever does, see payStep: that holds for who has a job,
 * never for a new one. A pay that was agreed holds until one of the two would rather leave.
 */
export function beginPaidOnAverage(
  agreed: Agreed,
  rules: { readonly usualRise: number; readonly neverCut: number },
): (now: PaidNow) => number {
  let average = 1;
  return ({ offered, without, earns, hired }) => {
    const heads =
      agreed === 'every year' ? offered : Math.min(Math.max(average, without), Math.max(earns, 0));
    const step = payStep(average, heads, rules.usualRise, {
      payMonths: agreed === 'every year' ? 12 : 1,
      neverCut: rules.neverCut,
    });
    average = (average + step) * (1 - hired) + offered * hired;
    return average;
  };
}
