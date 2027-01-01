/** The pay of each group in a run, from what its kinds of work pay. Ties kindPayNow.ts to the month. See docs/model/pay-by-kind.md. */
import { GROUP_IDS, type Country, type Scenario, type Taxonomy } from '../../contract';
import type { Effects } from './effects';
import {
  beginKindPay,
  type KindPayNow,
  type OwnAtStart,
  type PayEnd,
  type WhereNow,
  type WorkNow,
} from './kindPayNow';
import { sumOf } from './numbers';
import { spreadInGroups } from './occupations';
import type { ReadFacts } from './readFacts';
import type { Start } from './start';

export interface GroupPay {
  /** By kind of work, for who reads the run. */
  readonly kinds: KindPayNow;
  /** Who looks where this month, and what new jobs pay. Before anybody finds work. `jobs`: people with an employer by group. */
  meet(month: number, now: Omit<WorkNow, 'jobs'> & { readonly jobs: ArrayLike<number> }): WhereNow;
  /** What the staff of each group is paid against the start, by who works there now. */
  pay(month: number, jobs: ArrayLike<number>): readonly number[];
  /**
   * Closes the month. `went`: by group, of those who were to go from it, the part that did. Returns who came in from the pool of other groups,
   * less who left.
   */
  settle(went: readonly number[], joined?: readonly number[]): readonly number[];
}

/** Undefined where the country lacks a fact for it. */
export function beginGroupPay({
  inputs,
  country,
  scenario,
  taxonomy,
  start,
  effects,
  usualRise,
  end,
  months,
  alone,
  own,
}: {
  readonly country: Country;
  readonly inputs?: ReadFacts;
  readonly scenario: Scenario;
  readonly taxonomy: Taxonomy;
  readonly start: Start;
  readonly effects: Pick<Effects, 'of'>;
  readonly usualRise: number;
  readonly end: PayEnd;
  readonly months: number;
  /** By group, the people who work for themselves. Without it everybody has an employer. */
  readonly alone?: ArrayLike<number> | undefined;
  /** Those of them who may leave for a job, and what each earns. */
  readonly own?: OwnAtStart | undefined;
}): GroupPay | undefined {
  const { occupations } = taxonomy;
  // What is drawn takes that part of the staff of a group, whoever works alone beside it.
  const spread = spreadInGroups(country, taxonomy, scenario, months + 1);
  const staff0 = alone ? start.jobs.map((all, g) => all - alone[g]!) : start.jobs;
  /** Staff by kind, as the drawn losses have spread each group over its occupations. All other changes are shared by size. */
  const jobsIn = (work: KindPayNow['work'], jobs: ArrayLike<number>, month: number): number[] => {
    const all = spread.map(({ list, weightAt }) =>
      list.reduce((sum, k) => sum + weightAt(k, month), 0),
    );
    return work.map(({ kind }) =>
      spread.reduce(
        (sum, { list, weightAt }, g) =>
          all[g]! > 0
            ? sum +
              (jobs[g]! *
                list.reduce(
                  (some, k) =>
                    kind.of.includes(occupations[k]!.id) ? some + weightAt(k, month) : some,
                  0,
                )) /
                all[g]!
            : sum,
        0,
      ),
    );
  };
  const kinds = beginKindPay({
    inputs,
    country,
    start,
    occupations,
    effects,
    usualRise,
    end,
    jobs0: work => jobsIn(work, staff0, 0),
    staff: alone ? sumOf(staff0) / sumOf(start.jobs) : 1,
    own,
  });
  return (
    kinds && {
      kinds,
      meet(month, now) {
        kinds.step({ ...now, jobs: jobsIn(kinds.work, now.jobs, month) });
        return kinds.where;
      },
      pay: (month, jobs) => kinds.ofGroups(jobsIn(kinds.work, jobs, month)),
      settle(went, joined) {
        kinds.settle(went, joined);
        return GROUP_IDS.map(id =>
          kinds.work.reduce(
            (sum, { kind }, k) => (kind.group === id ? sum + kinds.cameInFromPool[k]! : sum),
            0,
          ),
        );
      },
    }
  );
}
