/**
 * Who starts for oneself for want of a job, by kind of business and by the group they come from, month by month. trying.ts holds the rule for
 * one kind. All who work alone in a kind share what they earn together, which ownIncome.ts says, so nobody's money is made here. Behind
 * the switch `starting`. Design: docs/model/own-business.md, "The tie-in".
 */
import { sumOf } from './numbers';
import { costOf } from './startCost';
import { beginTastes, type Tastes } from './tastes';
import { beginTrying, type TryingSetup } from './trying';
import { beginTryingNow } from './tryingNow';

/** Whose customers newcomers take: only those of others who work alone, or everybody's in the kind. */
export const SHARED = ['who works alone', 'everybody'] as const;
export type Shared = (typeof SHARED)[number];

export interface StartingKind {
  /** Who works alone there at the start, by group. */
  readonly people: readonly number[];
  /** What one of them earns there, and what a job pays there by group, dollars a month. */
  readonly earns: number;
  readonly job: readonly number[];
  /** What it costs to start, dollars. */
  readonly cost: number;
  /** On top of that, months of work before the first sale (startCost.ts). None without it. */
  readonly months?: number;
  /** What places with a staff sell for each dollar that who works alone sells. */
  readonly places: number;
}

/** By group. A job is worth more than looking for one, so who has one comes last (tastes.ts). */
export interface HavingAJob {
  readonly people: ArrayLike<number>;
  /** How many of them could start this month: they have the thought and the money. */
  readonly could: ArrayLike<number>;
  /** What having a job is worth more or less than at the start, a part of what it paid. */
  readonly worth: ArrayLike<number>;
}

export interface StartingMonth {
  /** By group, what looking for a job is worth more or less than at the start, a part of what a job paid. */
  readonly looking: ArrayLike<number>;
  /** The same as at the start, a part of what a job paid. */
  readonly looking0: ArrayLike<number>;
  /** By kind, what all who work alone would earn together against the start if nobody had come or gone. */
  readonly earned: ArrayLike<number>;
  /** By group, how many could start this month because they have no job. */
  readonly could: ArrayLike<number>;
  /** By group, all who have no job because of the shock. Only read where people differ in how they like it. Without it those who could. */
  readonly idle?: ArrayLike<number>;
  /** By group, the part of them that has no choice: nothing to live on but what they start. None without it. */
  readonly must?: ArrayLike<number>;
  /** Who has a job. None of them starts without it. Only where people differ in how they like it. */
  readonly held?: HavingAJob;
  /** By kind, the part of the work before the first sale that is still needed. All of it without it. */
  readonly workLeft?: ArrayLike<number>;
}

export interface StartingNow {
  /** By group: how many have come more than there were at the start, and how many fewer are there. */
  readonly came: Float64Array;
  readonly left: Float64Array;
  /** Of those who came, the ones who had no choice. */
  readonly needed: Float64Array;
  /** Of those who came, the ones who left a job for it. */
  readonly fromJobs: Float64Array;
  /** What those who came earn, by group, and what it takes from those who were there and from places, dollars a year. */
  readonly earn: Float64Array;
  readonly fromOthers: Float64Array;
  readonly fromPlaces: number;
  /** The same by kind of business. */
  readonly fromPlacesIn: Float64Array;
}

/** What looking for work is worth is right to twelve digits. Nobody starts for less than that. */
const SEEN = 1e-10;
/** What all who work alone in a kind earn together is never taken for less than this part of the start. */
const LEAST = 1e-3;

/** So many times as many as can start: the search for who comes keeps to who can by itself, and this is only an end to it. */
const FAR_MORE = 100;

/** What a month is worth without the business where a try is worth just what it costs, and those who are there earn `earns`. */
export function worthWithout(
  setup: TryingSetup,
  { earns, cost: money, months = 0 }: Pick<StartingKind, 'earns' | 'cost' | 'months'>,
): number {
  const trying = beginTrying(setup);
  // The more a month is worth without it, the more those earn who stay. Below the lowest one here everybody would start.
  let [low, high] = [-money, earns];
  for (let i = 0; i < 60; i++) {
    const without = (low + high) / 2;
    const cost = costOf({ money, months }, without);
    const few =
      trying.averageAt({ cost, without }) === 0 ||
      trying.settle({ cost, without, customers: 1 }).eachEarns < earns;
    [low, high] = few ? [without, high] : [low, without];
  }
  return high;
}

/** What being one's own master is worth to people: the same dollars whatever happens to jobs, or the same part of what they have without it. */
export const TASTES = ['in dollars', 'as a part'] as const;
export type Taste = (typeof TASTES)[number];

/** Everybody without a job likes to be their own master as much as those who are. */
export const ALIKE: Tastes = { spread: 0, alone: [] };

export function beginStarting(
  setup: TryingSetup,
  shared: Shared,
  all: readonly StartingKind[],
  taste: Taste = 'in dollars',
  tastes: Tastes = ALIKE,
) {
  const groups = all[0]?.people.length ?? 0;
  const likes = beginTastes(tastes);
  const zeros = (): Float64Array => new Float64Array(groups);
  const inGroup = zeros().map((_, g) => all.reduce((sum, { people }) => sum + people[g]!, 0));
  const kinds = all.map(kind => {
    const count = sumOf(kind.people);
    if (!(count > 0) || !(kind.earns > 0) || !(kind.cost > 0)) {
      return undefined;
    }
    const without = worthWithout(setup, kind);
    const months = kind.months ?? 0;
    const cost = costOf({ money: kind.cost, months }, without);
    const start = { cost, without, customers: count * kind.earns };
    const { average } = beginTrying(setup).settle(start);
    const sellers = start.customers / average;
    const beside = shared === 'everybody' ? kind.places * sellers : 0;
    const now = { ...start, customers: average * (sellers + beside), beside };
    return {
      ...kind,
      months,
      count,
      without,
      now,
      sellers,
      average,
      trying: beginTryingNow(setup, now),
      came: zeros(),
      /** Of them, those who had no choice. */
      cameMust: zeros(),
      /** Of them, those who left a job. */
      cameHeld: zeros(),
      there: 0,
      less: 0,
    };
  });
  return {
    /** Ends a month. */
    month(now: StartingMonth): StartingNow {
      const { looking, looking0, earned, could, idle = could, must, workLeft, held } = now;
      if (held && likes.alike) {
        throw new Error(
          'Where all like their own work alike, everybody would leave their job at once',
        );
      }
      const [came, left, needed, fromJobs] = [zeros(), zeros(), zeros(), zeros()];
      const [earn, fromOthers] = [zeros(), zeros()];
      const fromPlacesIn = new Float64Array(kinds.length);
      kinds.forEach((kind, s) => {
        if (!kind) {
          return;
        }
        const { people, job, count, trying, sellers } = kind;
        let [moved, had, pays, jobMoved] = [0, 0, 0, 0];
        for (let g = 0; g < groups; g++) {
          const pay = (people[g]! / count) * job[g]!;
          pays += pay;
          had += pay * looking0[g]!;
          moved += Math.abs(looking[g]!) > SEEN ? pay * looking[g]! : 0;
          jobMoved += held && Math.abs(held.worth[g]!) > SEEN ? pay * held.worth[g]! : 0;
        }
        // In dollars it is the same step whoever values it. As a part, what they have without it can fall to nothing but never below.
        const after = (by: number): number =>
          taste === 'in dollars' || !(had > 0) ? kind.without + by : kind.without * (1 + by / had);
        const without = after(moved);
        // Everybody looks where people of their group work alone.
        const here = (all: ArrayLike<number>): Float64Array =>
          zeros().map((_, g) => (inGroup[g]! > 0 ? (all[g]! * people[g]!) / inGroup[g]! : 0));
        const from = here(could);
        const holds = held && { people: here(held.people), could: here(held.could) };
        const canStart = sumOf(from) + (holds ? sumOf(holds.could) : 0);
        // Where costs that run on are more than what customers bring, all together earn less than nothing. Then nobody starts, and who has
        // something better goes. A try is worth next to nothing already, so it needs no number below that.
        const all0 = Math.max(LEAST, earned[s]!);
        const customers = kind.now.customers * all0;
        const most0 = trying.quiet.starts + canStart;
        // Who likes it most works alone already. So the more have come, the less the next one likes it, and the more a month without it is
        // worth to them. All are taken to go by what it is worth to the last one who came. Who has no choice comes first, likes or not.
        const lookHere = here(idle);
        const mustNow = lookHere.map((one, g) => one * (must?.[g] ?? 0));
        const wanting = {
          must: { idle: mustNow, came: kind.cameMust },
          choose: {
            idle: lookHere.map((one, g) => one - mustNow[g]!),
            came: kind.came.map((one, g) => one - kind.cameMust[g]! - kind.cameHeld[g]!),
          },
          could: lookHere.map((one, g) => (one > 0 ? from[g]! / one : 0)),
          held: holds && {
            idle: holds.people,
            came: kind.cameHeld,
            could: holds.people.map((one, g) => (one > 0 ? holds.could[g]! / one : 0)),
            further: pays > 0 ? (after(jobMoved) - without) / pays : 0,
          },
        };
        const needs = { money: kind.cost, months: kind.months * (workLeft?.[s] ?? 1) };
        const at = (less: number) => {
          const theirs = without + less * pays;
          // Who was there likes it better than all who come, so they stay for what a month without it is worth to them.
          return {
            ...{ ...kind.now, customers, toThose: without },
            ...{ cost: costOf(needs, theirs), without: theirs },
          };
        };
        const less = likes.lessOf(
          wanting,
          by => trying.wouldBe(at(by), FAR_MORE * most0).there,
          kind.less,
        );
        kind.less = less;
        const free = trying.month(at(less), most0);
        // Fewer give up too, and who doesn't look for work isn't among those without a job. So all who are there more come from these.
        const before = Math.max(0, kind.there);
        const most = before + canStart;
        // The good ones may go while others try. Then more people sell less together, and only as many count as came as sell what an average
        // one does: the rest stand in for those who went.
        const extra = Math.min(free.there, free.sellers);
        const kept = extra > most ? most / extra : 1;
        if (kept < 1) {
          trying.keep(kept);
        }
        const now = {
          there: extra * kept,
          sellers: free.sellers * kept,
          average:
            kept < 1 ? customers / (sellers + kind.now.beside + free.sellers * kept) : free.average,
        };
        const there = Math.max(0, now.there);
        if (there > before && canStart > 0) {
          // From each group as many as want to. Where all are alike, as many as could.
          const [byNeed, byTaste, byHeld] = [zeros(), zeros(), zeros()];
          for (let g = 0; g < groups; g++) {
            const now = likes.comes(wanting, g, less);
            byNeed[g] = now.must;
            byTaste[g] = Math.max(0, now.choose);
            byHeld[g] = Math.max(0, now.held);
          }
          const willing = sumOf(byNeed) + sumOf(byTaste) + sumOf(byHeld);
          const apart = !likes.alike && willing > 0;
          const each = (there - before) / (apart ? willing : canStart);
          kind.came = kind.came.map(
            (one, g) => one + each * (apart ? byNeed[g]! + byTaste[g]! + byHeld[g]! : from[g]!),
          );
          if (apart) {
            kind.cameMust = kind.cameMust.map((one, g) => one + each * byNeed[g]!);
            kind.cameHeld = kind.cameHeld.map((one, g) => one + each * byHeld[g]!);
          }
        } else if (before > 0) {
          kind.came = kind.came.map(one => (one * there) / before);
          kind.cameMust = kind.cameMust.map(one => (one * there) / before);
          kind.cameHeld = kind.cameHeld.map(one => (one * there) / before);
        }
        kind.there = now.there;
        const all = sumOf(kind.came);
        // Those who came sell this much, in average sellers. Below 0 only where fewer are there than at the start.
        const sold = all > 0 ? 12 * now.average * now.sellers : 0;
        const lose = all > 0 ? 12 * (kind.average * all0 - now.average) * sellers : 0;
        fromPlacesIn[s] = sold - lose;
        for (let g = 0; g < groups; g++) {
          came[g]! += kind.came[g]!;
          needed[g]! += kind.cameMust[g]!;
          fromJobs[g]! += kind.cameHeld[g]!;
          left[g]! += (Math.max(0, -now.there) * people[g]!) / count;
          earn[g]! += all > 0 ? (sold * kind.came[g]!) / all : 0;
          fromOthers[g]! += (lose * people[g]!) / count;
        }
      });
      return {
        came,
        left,
        needed,
        fromJobs,
        earn,
        fromOthers,
        fromPlaces: sumOf(fromPlacesIn),
        fromPlacesIn,
      };
    },
    /** By group, the part of those who came that is still there after some found a job, fell ill or died. */
    keep(part: ArrayLike<number>): void {
      kinds.forEach(kind => {
        const before = kind ? sumOf(kind.came) : 0;
        if (kind && before > 0) {
          kind.came = kind.came.map((one, g) => one * part[g]!);
          kind.cameMust = kind.cameMust.map((one, g) => one * part[g]!);
          kind.cameHeld = kind.cameHeld.map((one, g) => one * part[g]!);
          const kept = sumOf(kind.came) / before;
          kind.there *= kept;
          kind.trying.keep(kept);
        }
      });
    },
  };
}
export type Starting = ReturnType<typeof beginStarting>;
