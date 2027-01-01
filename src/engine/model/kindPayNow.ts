/**
 * What each kind of work pays, month by month, from who looks for work and which places are filled. A run reads it (labour.ts), and so does
 * whoever only looks at a run (payBeside.ts). The rule: payOfWork.ts. The design: docs/model/pay-by-kind.md.
 */
import { GROUP_IDS, type Country, type Occupation } from '../../contract';
import type { ReadFacts } from './readFacts';
import type { Effects } from './effects';
import { sumOf } from './numbers';
import {
  beginHiring,
  beginPaidOnAverage,
  beginPayOfWork,
  beginWhoLooksWhere,
  type Agreed,
  type FromTo,
} from './payOfWork';
import { beginOwnLeaves, type EarningsHere } from './ownLeaves';
import { payOfWorkHere, setupOf, type PayHere } from './payOfWorkOf';
import type { Start } from './start';

/** One end of everything that theory or the facts leave open. */
export interface PayEnd {
  /** Months that a place stays empty in normal times. */
  readonly empty: number;
  readonly agreed: Agreed;
  readonly freeTime: number;
  /** How strongly people turn from one kind of work to another that is worth more. */
  readonly turn: number;
}

/** What it needs to know of a month. */
export interface WorkNow {
  /** Out of work since the shock, by the group they did work of. The run knows it. */
  readonly pool: readonly number[];
  /** Pressure on pay only. Actual people remain in the pool and in moves between kinds. */
  readonly poolForPay?: readonly number[];
  /** Who would take a place in their own group only. */
  readonly atHome?: readonly number[];
  /** Out of work as in normal times. What they did before nobody but this rule keeps. */
  readonly before: number;
  /** Who works alone and may leave, by group: people, and what their customers leave each against the start. */
  readonly alone?: { readonly earns: readonly number[] };
  /**
   * Places filled by group when people look like this, and how many of them go to the pool and to those out of work as in normal times.
   * `alone`: people who look for a job while they work alone, by group.
   */
  readonly filled: (
    where: WhereNow,
    alone: readonly number[],
  ) => {
    readonly all: readonly number[];
    readonly pool: readonly number[];
    readonly before: readonly number[];
  };
  /** People at work who have an employer, by kind of work. */
  readonly jobs: readonly number[];
}

/** Who looks where, by group: the one table that the run moves people by as well. */
export interface WhereNow {
  /** Of the pool of a group, the part that looks in each. */
  readonly pool: FromTo;
  /** Of those out of work as in normal times, how many look in each. */
  readonly before: readonly number[];
}

export interface KindPayNow {
  readonly work: PayHere['work'];
  readonly open: PayHere['open'];
  /** What a new job pays by kind of work, and what all at work there get, against the start. */
  offered: readonly number[];
  paid: readonly number[];
  /** Who began this month and did another kind of work before, less who left for another kind. People. */
  cameIn: readonly number[];
  /** Of them, those out of work since the shock. */
  cameInFromPool: readonly number[];
  /** By group, what looking for a job is worth more than at the start, a part of what a job paid. Below 0 where jobs got worse. */
  looking: readonly number[];
  /** The same as at the start, not the difference. */
  readonly looking0: readonly number[];
  /** The return that people ask for, a share a month. */
  readonly asked: number;
  where: WhereNow;
  /** Who works alone and looks for a job this month, by group. */
  aloneLook: readonly number[];
  step(now: WorkNow): void;
  /** Those who work alone in a group and give up at once, when each earns so much against the start. How many people. */
  giveUp(group: number, earns: number): number;
  /**
   * Closes the month: who took a place in another kind belongs there. `went`: by group, of those who were to go, the part that did. Fewer do
   * where hardly anybody is left to look. All of them without it. `joined`: by group, who worked alone until now and took a job.
   */
  settle: (went?: readonly number[], joined?: readonly number[]) => void;
  /** The pay of each group: of its people as they are spread over the kinds now, each at the pay of the start times what became of it. */
  ofGroups(jobs: readonly number[]): number[];
}

/** Who works alone at the start, by group: people, and what each earns, a part of what a job pays there. */
export interface OwnAtStart {
  readonly people: ArrayLike<number>;
  readonly industries: readonly (readonly EarningsHere[])[];
  /** How strongly they turn to a job that is worth more. */
  readonly turn: number;
}

/** Undefined where the country lacks a fact for it. `jobs0`: people at work at the start who have an employer, by kind of work, and `staff` the part of all that they are. */
export function beginKindPay({
  inputs,
  country,
  start,
  occupations,
  effects,
  jobs0: countOf,
  staff,
  own: alone0,
  usualRise,
  end,
}: {
  readonly country: Country;
  readonly inputs?: ReadFacts | undefined;
  readonly start: Start;
  readonly occupations: readonly Occupation[];
  readonly effects: Pick<Effects, 'of'>;
  readonly jobs0: (work: PayHere['work']) => readonly number[];
  readonly staff?: number;
  /** Who works alone and may leave, by group. */
  readonly own?: OwnAtStart | undefined;
  readonly usualRise: number;
  readonly end: PayEnd;
}): KindPayNow | undefined {
  const here = payOfWorkHere(
    country,
    start,
    occupations,
    {
      empty: end.empty,
      freeTime: end.freeTime,
      hiring: {
        simple: effects.of('hiring_cost_simple'),
        trained: effects.of('hiring_cost_trained'),
      },
    },
    staff,
    inputs,
  );
  if (here === undefined) {
    return undefined;
  }
  const { work, open } = here;
  const jobs0 = countOf(work);
  const group = work.map(({ kind }) => GROUP_IDS.indexOf(kind.group));
  const inGroup = (of: (k: number) => number, k: number): number =>
    group.reduce((sum, g, h) => (g === group[k] ? sum + of(h) : sum), 0);
  /** The part of a group that is in this kind, by `of`. By who worked there at the start where `of` finds nobody. */
  const part = (of: (k: number) => number, k: number): number => {
    const all = inGroup(of, k);
    return all > 0 ? of(k) / all : jobs0[k]! / inGroup(h => jobs0[h]!, k);
  };
  const looks = beginWhoLooksWhere({
    // The run counts whole people, the facts are rounded shares. One count only, or a quiet run drifts.
    jobs: jobs0,
    level: work.map(({ kind }) => kind.schooling),
    open,
    elsewhere: effects.of('downgrade_share'),
    turn: end.turn,
  });
  const usual = looks(work.map(() => 1)).map(row => row.map(one => one * here.finding));
  const nowhere = work.map(() => 0);
  const rule = beginPayOfWork(setupOf(here, nowhere, usual));
  const without0 = rule.offered({ finds: usual }).without;
  const hire = beginHiring(rule, looks, usual);
  const nobody = GROUP_IDS.map(() => 0);
  const leaves =
    alone0 &&
    work.map((_, k) => {
      const industries = alone0.industries[group[k]!]!;
      const total = alone0.people[group[k]!]!;
      const earned =
        total > 0
          ? industries.reduce((sum, kind) => sum + kind.earned * kind.people, 0) / total
          : 0;
      return earned > 0
        ? beginOwnLeaves({
            earned,
            industries,
            looking: without0[k]!,
            ends: here.ends,
            asked: here.asked,
            turn: alone0.turn,
          })
        : undefined;
    });
  const average = work.map(() =>
    beginPaidOnAverage(end.agreed, { usualRise, neverCut: effects.of('pay_never_cut') }),
  );
  // Those out of work before did all kinds of work, by how many people do each.
  const outBefore = (start.onBenefits + start.noIncome) / sumOf(jobs0);
  const same = work.map(() => 1);
  const byGroup = (of: (k: number) => number): number[] => {
    const all = GROUP_IDS.map(() => 0);
    group.forEach((g, k) => (all[g]! += of(k)));
    return all;
  };
  /** Who came into a kind for good, all months together: whoever took a place there belongs there from then on. */
  const moved = work.map(() => 0);
  const beforeIn = jobs0.map(jobs => outBefore * jobs);
  /** Who works alone, by kind: at the start spread over the kinds of their group as the staff is, and now. */
  const ownAtStart = work.map((_, k) =>
    alone0 && leaves?.[k] ? alone0.people[group[k]!]! * part(h => jobs0[h]!, k) : 0,
  );
  const ownNow = [...ownAtStart];
  /** Those of a kind leave first to whom staying is worth least. So it counts how many of that kind have left. */
  const ownLeft = (k: number): number => (ownAtStart[k]! > 0 ? 1 - ownNow[k]! / ownAtStart[k]! : 0);
  return {
    work,
    open,
    offered: same,
    paid: same,
    cameIn: nowhere,
    cameInFromPool: nowhere,
    looking: nobody,
    looking0: byGroup(k => jobs0[k]! * without0[k]!).map((sum, g) => {
      const people = work.reduce((all, _, k) => (group[k] === g ? all + jobs0[k]! : all), 0);
      return people > 0 ? sum / people : 0;
    }),
    asked: here.asked,
    where: { pool: GROUP_IDS.map(() => GROUP_IDS.map(() => 0)), before: GROUP_IDS.map(() => 0) },
    aloneLook: nobody,
    giveUp(g, earns) {
      return work.reduce((sum, _, k) => {
        const leave = group[k] === g ? leaves?.[k] : undefined;
        if (!leave || !(ownNow[k]! > 0)) {
          return sum;
        }
        const news = {
          earns,
          pays: 1,
          looking: without0[k]!,
          without: here.withoutRight,
          left: ownLeft(k),
        };
        const count = ownNow[k]! * leave(news).stop;
        ownNow[k]! -= count;
        // They belong to this kind and look for work from today on.
        moved[k]! += count;
        return sum + count;
      }, 0);
    },
    step({ pool, poolForPay, atHome, before, filled, jobs, alone }) {
      const allBefore = sumOf(beforeIn);
      const calm = beforeIn.map(one => (allBefore > 0 ? (one * before) / allBefore : 0));
      // Whoever belongs to a kind is at work there or looks for work. So who looks is who belonged there, and came in since, less who works.
      const since = (k: number): number =>
        Math.max(0, (1 + outBefore) * jobs0[k]! + moved[k]! - jobs[k]! - calm[k]!);
      const lost = work.map((_, k) => pool[group[k]!]! * part(since, k));
      const home = atHome && work.map((_, k) => atHome[group[k]!]! * part(since, k));
      const whereAt = (parts: FromTo): WhereNow => {
        const from = (people: readonly number[], g: number | undefined): number[] =>
          byGroup(h =>
            parts.reduce(
              (sum, row, k) =>
                g === undefined || group[k] === g ? sum + people[k]! * row[h]! : sum,
              0,
            ),
          );
        return {
          pool: pool.map((all, g) => from(lost, g).map(one => (all > 0 ? one / all : 0))),
          before: from(calm, undefined),
        };
      };
      /** Who works alone and looks, by kind. */
      let own: readonly number[] | undefined;
      const { finds, seek, chance, offered } = hire({
        ...(alone &&
          leaves && {
            alone: (looking: readonly number[], pays: readonly number[]) =>
              (own = work.map((_, k) => {
                const people = ownNow[k]!;
                return people > 0 && leaves[k]
                  ? people *
                      leaves[k]({
                        earns: alone.earns[group[k]!]!,
                        pays: pays[k]!,
                        looking: looking[k]!,
                        without: here.withoutRight,
                        left: ownLeft(k),
                      }).look
                  : 0;
              })),
          }),
        open: (parts, look) => {
          const places = filled(whereAt(parts), look ? byGroup(k => look[k]!) : nobody).all;
          return work.map((_, k) => places[group[k]!]! * part(h => jobs[h]!, k));
        },
        looking: work.map(
          (_, k) => calm[k]! + (poolForPay ? poolForPay[group[k]!]! * part(since, k) : lost[k]!),
        ),
        atHome: home,
      });
      const parts = finds.map(row => row.map((one, h) => (chance[h]! > 0 ? one / chance[h]! : 0)));
      this.where = whereAt(parts);
      const ownLook = own;
      this.aloneLook = ownLook ? byGroup(k => ownLook[k]!) : nobody;
      const takes = filled(this.where, this.aloneLook);
      const whereAll = this.where.pool;
      this.offered = offered.pay;
      const people = byGroup(k => jobs0[k]!);
      this.looking = byGroup(k => jobs0[k]! * (offered.without[k]! - without0[k]!)).map((sum, g) =>
        people[g]! > 0 ? sum / people[g]! : 0,
      );
      this.paid = work.map((_, k) => {
        const come = seek[k]! * chance[k]!;
        return average[k]!({
          offered: offered.pay[k]!,
          without: offered.without[k]!,
          earns: offered.earns[k]!,
          hired: jobs[k]! > 0 ? Math.min(1, come / jobs[k]!) : 0,
        });
      });
      /** Who takes the places, from where to where. Of the places of a group, each kind gets those that are filled in it. */
      const moves = (people: readonly number[], taken: readonly number[]): FromTo => {
        const there = work.map((_, h) =>
          parts.reduce((sum, row, k) => sum + people[k]! * row[h]!, 0),
        );
        const gets = work.map((_, h) => {
          const places = taken[group[h]!]! * part(k => there[k]! * chance[k]!, h);
          return there[h]! > 0 ? places / there[h]! : 0;
        });
        return parts.map((row, k) => row.map((one, h) => people[k]! * one * gets[h]!));
      };
      /** Who came into a kind for good, less who left it. */
      const net = (of: FromTo): number[] =>
        work.map((_, k) =>
          of.reduce((sum, row, h) => (h === k ? sum : sum + row[k]! - of[k]![h]!), 0),
        );
      const fromPool = moves(lost, takes.pool);
      // In a group some kinds fill up sooner than others. So who gets in comes from the groups that look where places are left. The run is
      // told it as if just those had looked there, and as many as did.
      this.where = {
        before: this.where.before,
        pool: this.where.pool.map((row, g) =>
          row.map((_, h) => {
            const look = pool.reduce((sum, all, from) => sum + all * whereAll[from]![h]!, 0);
            const came = fromPool.reduce(
              (sum, ways, k) =>
                group[k] === g
                  ? ways.reduce((some, one, to) => (group[to] === h ? some + one : some), sum)
                  : sum,
              0,
            );
            return pool[g]! > 0 && takes.pool[h]! > 0
              ? ((came / takes.pool[h]!) * look) / pool[g]!
              : row[h]!;
          }),
        ),
      };
      const calmNet = net(moves(calm, takes.before));
      this.settle = (went, joined) => {
        this.cameInFromPool = net(
          fromPool.map((row, k) => row.map(one => one * (went?.[group[k]!] ?? 1))),
        );
        this.cameIn = this.cameInFromPool.map((one, k) => one + calmNet[k]!);
        work.forEach((_, k) => {
          beforeIn[k] = Math.max(0, beforeIn[k]! + calmNet[k]!);
          moved[k]! += this.cameIn[k]!;
          const left = joined && ownLook ? joined[group[k]!]! * part(h => ownLook[h]!, k) : 0;
          ownNow[k] = Math.max(0, ownNow[k]! - left);
          moved[k]! += left;
        });
      };
    },
    settle: () => undefined,
    ofGroups(jobs) {
      const [now, usually] = [GROUP_IDS.map(() => 0), GROUP_IDS.map(() => 0)];
      work.forEach(({ pay }, k) => {
        now[group[k]!]! += jobs[k]! * pay * this.paid[k]!;
        usually[group[k]!]! += jobs[k]! * pay;
      });
      return now.map((all, g) => (usually[g]! > 0 ? all / usually[g]! : 1));
    },
  };
}
