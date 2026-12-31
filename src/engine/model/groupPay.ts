/** The pay of each group in a run, from what its kinds of work pay. Ties kindPayNow.ts to the month. See docs/model/pay-by-kind.md. */
import { GROUP_IDS, type Country, type Scenario, type Taxonomy } from '../../contract';
import type { Effects } from './effects';
import {
  beginKindPay,
  type KindPayNow,
  type PayEnd,
  type WhereNow,
  type WorkNow,
} from './kindPayNow';
import { spreadInGroups } from './occupations';
import type { Start } from './start';

export interface GroupPay {
  /** By kind of work, for who reads the run. */
  readonly kinds: KindPayNow;
  /** Who looks where this month, and what new jobs pay. Before anybody finds work. `jobs`: people at work by group. */
  meet(month: number, now: Omit<WorkNow, 'jobs'> & { readonly jobs: ArrayLike<number> }): WhereNow;
  /** What each group is paid against the start, by who works there now. */
  pay(month: number, jobs: ArrayLike<number>): readonly number[];
  /**
   * Closes the month. `went`: by group, of those who were to go from it, the part that did. Returns who came in from the pool of other groups,
   * less who left.
   */
  settle(went: readonly number[]): readonly number[];
}

/** Undefined where the country lacks a fact for it. */
export function beginGroupPay({
  country,
  scenario,
  taxonomy,
  start,
  effects,
  usualRise,
  end,
  months,
  employed,
}: {
  readonly country: Country;
  readonly scenario: Scenario;
  readonly taxonomy: Taxonomy;
  readonly start: Start;
  readonly effects: Pick<Effects, 'of'>;
  readonly usualRise: number;
  readonly end: PayEnd;
  readonly months: number;
  /** By group, the part that has an employer. Without it everybody can be laid off. */
  readonly employed?: ArrayLike<number> | undefined;
}): GroupPay | undefined {
  const { occupations } = taxonomy;
  const spread = spreadInGroups(country, taxonomy, scenario, months + 1, employed);
  /** People at work by kind, as the drawn losses have spread each group over its occupations. All other changes are shared by size. */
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
    country,
    start,
    occupations,
    effects,
    usualRise,
    end,
    jobs0: work => jobsIn(work, start.jobs, 0),
  });
  return (
    kinds && {
      kinds,
      meet(month, now) {
        kinds.step({ ...now, jobs: jobsIn(kinds.work, now.jobs, month) });
        return kinds.where;
      },
      pay: (month, jobs) => kinds.ofGroups(jobsIn(kinds.work, jobs, month)),
      settle(went) {
        kinds.settle(went);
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
