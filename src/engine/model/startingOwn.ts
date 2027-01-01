/**
 * Who starts for oneself for want of a job, by kind of business and by the group they come from, month by month. trying.ts holds the rule for
 * one kind. All who work alone in a kind share what they earn together, which ownIncome.ts says, so nobody's money is made here. Behind
 * the switch `starting`. Design: docs/model/own-business.md, "The tie-in".
 */
import { sumOf } from './numbers';
import { savedOf } from './cheaperStart';
import { costOf } from './startCost';
import { beginTastes, type Tastes } from './tastes';
import { beginTrying, type TryingSetup } from './trying';
import { beginTryingNow, type TryingMonth } from './tryingNow';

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
  /** By group: how many of those who came are there now. */
  readonly came: Float64Array;
  /** Of those from before and who follows them as in normal times: how many are gone, and how many stay who would have stopped. */
  readonly left: Float64Array;
  readonly stayed: Float64Array;
  /** This month alone: who began, those of them who had a job until now, and who gave up again. They look for work, whatever they did before. */
  readonly began: Float64Array;
  readonly beganFromJobs: Float64Array;
  readonly gaveUp: Float64Array;
  /** All who gave up again and have found no job yet. */
  readonly tried: Float64Array;
  /** Of them, the ones who had no choice. */
  readonly triedNeeded: Float64Array;
  /** Of those who came, the ones who had no choice. */
  readonly needed: Float64Array;
  /** Of those who came, the ones who left a job for it. */
  readonly fromJobs: Float64Array;
  /**
   * What those who came earn, by group, dollars a year. What those from before earn less together than if nobody had come or gone, those who
   * are gone among them. And what it takes from places: below 0 where these get customers of who is gone.
   */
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

/** Those from before in so many equal parts, by how much they like it. */
const PARTS = 5;

/**
 * What a month is worth without the business where a try is worth just what it costs, and those who are there earn `earns`. That is the last
 * one of them. `more`: in equal parts of them, how much more it is worth to them to be their own master, dollars a month.
 */
export function worthWithout(
  setup: TryingSetup,
  { earns, cost: money, months = 0 }: Pick<StartingKind, 'earns' | 'cost' | 'months'>,
  more: readonly number[] = [0],
): number {
  const trying = beginTrying(setup);
  // The more a month is worth without it, the more those earn who stay. Below the lowest one here everybody would start.
  let [low, high] = [-money, earns];
  for (let i = 0; i < 60; i++) {
    const without = (low + high) / 2;
    const cost = costOf({ money, months }, without);
    const average = trying.averageAt({ cost, without });
    const each = (one: number): number => average * trying.eachSells(average, without - one);
    const few = average === 0 || sumOf(more.map(each)) / more.length < earns;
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
  /** What a month without it is worth to who has no choice, a part of what it is worth to who can choose: StartingEnd.inNeed. */
  partInNeed = 1,
) {
  if (!(partInNeed >= 0 && partInNeed <= 1)) {
    throw new RangeError(`Who has no choice can't give up ${partInNeed} times as soon as others`);
  }
  const groups = all[0]?.people.length ?? 0;
  const likes = beginTastes(tastes);
  const zeros = (): Float64Array => new Float64Array(groups);
  const inGroup = zeros().map((_, g) => all.reduce((sum, { people }) => sum + people[g]!, 0));
  const kinds = all.map(kind => {
    const count = sumOf(kind.people);
    if (!(count > 0) || !(kind.earns > 0) || !(kind.cost > 0)) {
      return undefined;
    }
    const inKind = kind.people.map((people, g) => ({ g, part: people / count, job: kind.job[g]! }));
    const byGroup = inKind.map(({ g, part, job }) =>
      likes.moreThanLast(g, PARTS).map(one => part * job * one),
    );
    // Of all groups in the kind, the first part of each together.
    const like = Array.from({ length: PARTS }, (_, p) => sumOf(byGroup.map(one => one[p]!)));
    const apart = like.some(one => one > 0);
    const more = apart ? like : [0];
    const paid = sumOf(inKind.map(({ part, job }) => part * job));
    const without = worthWithout(setup, kind, more);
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
      trying: beginTryingNow(
        setup,
        now,
        apart
          ? {
              more,
              within: by =>
                sumOf(
                  inKind.map(({ g, part }) => part * likes.within(g, by / Math.max(paid, 1e-9))),
                ),
            }
          : undefined,
      ),
      came: zeros(),
      /** Of them, those who had no choice. */
      cameMust: zeros(),
      /** Of them, those who left a job. */
      cameHeld: zeros(),
      /** Those who gave up again and still have no job, of all, of those who had no choice and of those who left one for it. They know what they sell, so they stay away. */
      tried: zeros(),
      triedMust: zeros(),
      triedHeld: zeros(),
      less: 0,
    };
  });
  return {
    /** Share of the initial cost saved at the threshold for each industry. */
    saved: (part: number) =>
      Float64Array.from(kinds, kind =>
        kind ? savedOf({ money: kind.cost, months: kind.months }, kind.without, part) : 0,
      ),
    /** Ends a month. */
    month(now: StartingMonth): StartingNow {
      const { looking, looking0, earned, could, idle = could, must, workLeft, held } = now;
      if (held && likes.alike) {
        throw new Error(
          'Where all like their own work alike, everybody would leave their job at once',
        );
      }
      const [came, left, stayed, needed, fromJobs] = Array.from({ length: 5 }, zeros) as [
        Float64Array,
        Float64Array,
        Float64Array,
        Float64Array,
        Float64Array,
      ];
      const [began, beganFromJobs, gaveUp] = [zeros(), zeros(), zeros()];
      const [tried, triedNeeded] = [zeros(), zeros()];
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
        const lookHere = here(idle);
        // Who has nothing else comes first, likes or not. All others go by what they like.
        const needNow = zeros().map((_, g) => (likes.alike ? 0 : from[g]! * (must?.[g] ?? 0)));
        const canStart = sumOf(from) - sumOf(needNow) + (holds ? sumOf(holds.could) : 0);
        // Where costs that run on are more than what customers bring, all together earn less than nothing. Then nobody starts, and who has
        // something better goes. A try is worth next to nothing already, so it needs no number below that.
        const all0 = Math.max(LEAST, earned[s]!);
        const customers = kind.now.customers * all0;
        const most0 = trying.quiet.starts + canStart;
        // Who likes it most works alone already. So the more have come, the less the next one likes it, and the more a month without it is
        // worth to them. All are taken to go by what it is worth to the last one who came.
        const wanting = {
          choose: {
            idle: lookHere.map((one, g) => one * (1 - (must?.[g] ?? 0))),
            came: kind.came.map((one, g) => one - kind.cameMust[g]! - kind.cameHeld[g]!),
            tried: kind.tried.map((one, g) => one - kind.triedMust[g]! - kind.triedHeld[g]!),
          },
          could: lookHere.map((one, g) => (one > 0 ? from[g]! / one : 0)),
          held: holds && {
            idle: holds.people,
            came: kind.cameHeld,
            tried: kind.triedHeld,
            could: holds.people.map((one, g) => (one > 0 ? holds.could[g]! / one : 0)),
            further: pays > 0 ? (after(jobMoved) - without) / pays : 0,
          },
        };
        const needs = { money: kind.cost, months: kind.months * (workLeft?.[s] ?? 1) };
        const at = (less: number) => {
          const theirs = without + less * pays;
          const inNeed = partInNeed * Math.max(0, theirs);
          // Who was there likes it better than all who come, so they stay for what a month without it is worth to them.
          return {
            ...{ ...kind.now, customers, toThose: without },
            ...{ cost: costOf(needs, theirs), without: theirs },
            costAt: (one: number) => costOf(needs, one),
            need: { most: sumOf(needNow), cost: costOf(needs, inNeed), without: inNeed },
          };
        };
        const wereInNeed = sumOf(kind.cameMust);
        const wereThere = sumOf(kind.came) - wereInNeed;
        const staying = (there: number, starts: number, were: number): number =>
          were > 0 ? Math.min(1, Math.max(0, (there - starts) / were)) : 1;
        /** Of those who came before, the part that didn't give up. */
        const stayIn = ({ came: { there }, starts }: TryingMonth): number =>
          staying(there, Math.max(0, starts), wereThere);
        const less = likes.lessOf(
          wanting,
          by => {
            const then = trying.wouldBe(at(by), FAR_MORE * most0);
            return { there: then.came.there, stay: stayIn(then) };
          },
          kind.less,
        );
        kind.less = less;
        const free = trying.month(at(less), most0);
        const [stay, stayInNeed] = [
          stayIn(free),
          staying(free.need.there, free.needStarts, wereInNeed),
        ];
        const more = Math.max(0, free.starts);
        const inNeed = sumOf(needNow) > 0 ? free.needStarts / sumOf(needNow) : 0;
        // From each group as many as want to. Where all are alike, as many as could.
        const wants = kind.came
          .map((_, g) => g)
          .reduce(
            (all, g) => {
              const now = likes.comes(wanting, g, less);
              all.taste[g] = Math.max(0, now.choose);
              all.held[g] = Math.max(0, now.held);
              return all;
            },
            { taste: zeros(), held: zeros() },
          );
        const willing = sumOf(wants.taste) + sumOf(wants.held);
        const apart = !likes.alike && willing > 0;
        const each = apart ? more / willing : canStart > 0 ? more / canStart : 0;
        for (let g = 0; g < groups; g++) {
          const need = inNeed * needNow[g]!;
          const fromJob = apart ? each * wants.held[g]! : 0;
          const all =
            need + (apart ? fromJob + each * wants.taste[g]! : each * (from[g]! - needNow[g]!));
          began[g]! += all;
          beganFromJobs[g]! += fromJob;
          const chose = kind.came[g]! - kind.cameMust[g]!;
          const goInNeed = (1 - stayInNeed) * kind.cameMust[g]!;
          const go = (1 - stay) * chose + goInNeed;
          gaveUp[g]! += go;
          kind.tried[g]! += go;
          kind.triedMust[g]! += goInNeed;
          kind.triedHeld[g]! += (1 - stay) * kind.cameHeld[g]!;
          kind.cameMust[g] = stayInNeed * kind.cameMust[g]! + need;
          kind.came[g] = stay * chose + kind.cameMust[g]! + all - need;
          kind.cameHeld[g] = stay * kind.cameHeld[g]! + fromJob;
        }
        const allInNeed = sumOf(kind.cameMust);
        const all = sumOf(kind.came) - allInNeed;
        const { average, came: newcomers, need: theyInNeed, before } = free;
        // In dollars a year. All in the kind share the same customers, so what one has more another has less.
        const sold = all > 0 ? 12 * average * newcomers.sellers : 0;
        const soldInNeed = allInNeed > 0 ? 12 * average * theyInNeed.sellers : 0;
        const lose = 12 * (kind.average * all0 * sellers - average * (sellers + before.sellers));
        fromPlacesIn[s] = sold + soldInNeed - lose;
        for (let g = 0; g < groups; g++) {
          const part = people[g]! / count;
          came[g]! += kind.came[g]!;
          needed[g]! += kind.cameMust[g]!;
          fromJobs[g]! += kind.cameHeld[g]!;
          tried[g]! += kind.tried[g]!;
          triedNeeded[g]! += kind.triedMust[g]!;
          left[g]! += Math.max(0, -before.there) * part;
          stayed[g]! += Math.max(0, before.there) * part;
          earn[g]! += all > 0 ? (sold * (kind.came[g]! - kind.cameMust[g]!)) / all : 0;
          earn[g]! += allInNeed > 0 ? (soldInNeed * kind.cameMust[g]!) / allInNeed : 0;
          fromOthers[g]! += lose * part;
        }
      });
      return {
        came,
        left,
        stayed,
        began,
        beganFromJobs,
        gaveUp,
        tried,
        triedNeeded,
        needed,
        fromJobs,
        earn,
        fromOthers,
        fromPlaces: sumOf(fromPlacesIn),
        fromPlacesIn,
      };
    },
    /**
     * By group, the part of those who came that is still there after some found a job, fell ill or died, and of those who gave up, the part
     * that still has no job. All of these without it.
     */
    keep(
      part: ArrayLike<number>,
      without?: ArrayLike<number>,
      fromJobs: ArrayLike<number> = part,
    ): void {
      kinds.forEach(kind => {
        if (kind && without) {
          kind.tried = kind.tried.map((one, g) => one * without[g]!);
          kind.triedMust = kind.triedMust.map((one, g) => one * without[g]!);
          kind.triedHeld = kind.triedHeld.map((one, g) => one * without[g]!);
        }
        const inNeed = kind ? sumOf(kind.cameMust) : 0;
        const before = kind ? sumOf(kind.came) - inNeed : 0;
        if (kind && before + inNeed > 0) {
          kind.came = kind.came.map(
            (one, g) => one * part[g]! + kind.cameHeld[g]! * (fromJobs[g]! - part[g]!),
          );
          kind.cameMust = kind.cameMust.map((one, g) => one * part[g]!);
          kind.cameHeld = kind.cameHeld.map((one, g) => one * fromJobs[g]!);
          const inNeedNow = sumOf(kind.cameMust);
          kind.trying.keep(
            before > 0 ? (sumOf(kind.came) - inNeedNow) / before : 1,
            inNeed > 0 ? inNeedNow / inNeed : 1,
          );
        }
      });
    },
  };
}
export type Starting = ReturnType<typeof beginStarting>;
