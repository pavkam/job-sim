/**
 * What each kind of work pays, month by month, from who looks for work and which places are filled. A run reads it (labour.ts), and so does
 * whoever only looks at a run (payBeside.ts). The rule: payOfWork.ts. The design: docs/model/pay-by-kind.md.
 */
import { GROUP_IDS, type Country, type Occupation } from '../../contract';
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
import { payOfWorkHere, setupOf, type PayHere } from './payOfWorkOf';
import type { Start } from './start';

/** One end of everything that theory or the facts leave open. */
export interface PayEnd {
  /** Months that a place stays empty in normal times. */
  readonly empty: number;
  readonly agreed: Agreed;
  readonly freeTime: number;
  /** How strongly people turn to work that is worth more. */
  readonly turn: number;
}

/** What it needs to know of a month. */
export interface WorkNow {
  /** Out of work since the shock, by the group they did work of. The run knows it. */
  readonly pool: readonly number[];
  /** Who would take a place in their own group only. */
  readonly atHome?: readonly number[];
  /** Out of work as in normal times. What they did before nobody but this rule keeps. */
  readonly before: number;
  /** Places filled by group when people look like this, and how many of them go to the pool and to those out of work as in normal times. */
  readonly filled: (where: WhereNow) => {
    readonly all: readonly number[];
    readonly pool: readonly number[];
    readonly before: readonly number[];
  };
  /** People at work, by kind of work. */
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
  where: WhereNow;
  step(now: WorkNow): void;
  /**
   * Closes the month: who took a place in another kind belongs there. `went`: by group, of those who were to go, the part that did. Fewer do
   * where hardly anybody is left to look. All of them without it.
   */
  settle: (went?: readonly number[]) => void;
  /** The pay of each group: of its people as they are spread over the kinds now, each at the pay of the start times what became of it. */
  ofGroups(jobs: readonly number[]): number[];
}

/** Undefined where the country lacks a fact for it. `jobs0`: people at work at the start, by kind of work. */
export function beginKindPay({
  country,
  start,
  occupations,
  effects,
  jobs0: countOf,
  usualRise,
  end,
}: {
  readonly country: Country;
  readonly start: Start;
  readonly occupations: readonly Occupation[];
  readonly effects: Pick<Effects, 'of'>;
  readonly jobs0: (work: PayHere['work']) => readonly number[];
  readonly usualRise: number;
  readonly end: PayEnd;
}): KindPayNow | undefined {
  const here = payOfWorkHere(country, start, occupations, {
    empty: end.empty,
    freeTime: end.freeTime,
    hiring: {
      simple: effects.of('hiring_cost_simple'),
      trained: effects.of('hiring_cost_trained'),
    },
  });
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
  const hire = beginHiring(beginPayOfWork(setupOf(here, nowhere, usual)), looks, usual);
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
  return {
    work,
    open,
    offered: same,
    paid: same,
    cameIn: nowhere,
    cameInFromPool: nowhere,
    where: { pool: GROUP_IDS.map(() => GROUP_IDS.map(() => 0)), before: GROUP_IDS.map(() => 0) },
    step({ pool, atHome, before, filled, jobs }) {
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
      const { finds, seek, chance, offered } = hire({
        open: parts => {
          const places = filled(whereAt(parts)).all;
          return work.map((_, k) => places[group[k]!]! * part(h => jobs[h]!, k));
        },
        looking: work.map((_, k) => calm[k]! + lost[k]!),
        atHome: home,
      });
      const parts = finds.map(row => row.map((one, h) => (chance[h]! > 0 ? one / chance[h]! : 0)));
      this.where = whereAt(parts);
      const takes = filled(this.where);
      const whereAll = this.where.pool;
      this.offered = offered.pay;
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
      this.settle = went => {
        this.cameInFromPool = net(
          fromPool.map((row, k) => row.map(one => one * (went?.[group[k]!] ?? 1))),
        );
        this.cameIn = this.cameInFromPool.map((one, k) => one + calmNet[k]!);
        work.forEach((_, k) => {
          beforeIn[k] = Math.max(0, beforeIn[k]! + calmNet[k]!);
          moved[k]! += this.cameIn[k]!;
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
