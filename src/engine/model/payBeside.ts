/**
 * What each kind of work pays beside a run: it reads who looks for work and which places are filled, and changes nothing. The rule:
 * kindPayNow.ts and payOfWork.ts. The design: docs/model/pay-by-kind.md.
 */
import { GROUP_IDS, type Country, type Occupation, type OccupationSeries } from '../../contract';
import type { Effects } from './effects';
import { beginKindPay, type KindPayNow, type PayEnd } from './kindPayNow';
import { sumOf } from './numbers';
import type { Simulation } from './simulation';
import type { Start } from './start';

export interface PayBeside {
  readonly work: KindPayNow['work'];
  readonly open: KindPayNow['open'];
  /** By kind of work and month, against the start: what a new job pays, and what all at work there get. */
  readonly offered: readonly Float64Array[];
  readonly paid: readonly Float64Array[];
  /** Who began in this month and did another kind of work before, less who left it for another kind. People. */
  readonly cameIn: readonly Float64Array[];
}

export function payBeside({
  market: { seeking, filled },
  people,
  ...given
}: {
  readonly country: Country;
  readonly start: Start;
  readonly occupations: readonly Occupation[];
  readonly effects: Pick<Effects, 'of'>;
  readonly market: ReturnType<Simulation['market']>;
  /** People at work by occupation, as the run splits them. */
  readonly people: readonly OccupationSeries[];
  readonly usualRise: number;
  readonly end: PayEnd;
}): PayBeside | undefined {
  const jobsIn = (work: KindPayNow['work'], m: number): number[] =>
    work.map(({ kind }) =>
      people.reduce((sum, one) => (kind.of.includes(one.id) ? sum + one.people[m]! : sum), 0),
    );
  const now = beginKindPay({ ...given, jobs0: work => jobsIn(work, 0) });
  if (now === undefined) {
    return undefined;
  }
  const { work, open } = now;
  const entries = seeking[0]!.length;
  // Those out of work in normal times did all kinds of work, by how many people do each.
  const { start } = given;
  const calm = (start.onBenefits + start.noIncome) / sumOf(start.jobs);
  const before = GROUP_IDS.map((_, g) => calm * start.jobs[g]!);
  const told = (first: number) => work.map(() => new Float64Array(entries).fill(first));
  const [offered, paid, cameIn] = [told(1), told(1), told(0)];
  for (let m = 1; m < entries; m++) {
    const usual = seeking.map((all, g) => Math.min(all[m]!, before[g]!));
    now.step({
      pool: seeking.map((all, g) => all[m]! - usual[g]!),
      before: sumOf(usual),
      filled: () => {
        const all = filled.map(places => places[m]!);
        const to = (people: (g: number) => number): number[] =>
          all.map((places, g) =>
            seeking[g]![m]! > 0 ? (places * people(g)) / seeking[g]![m]! : 0,
          );
        return { all, pool: to(g => seeking[g]![m]! - usual[g]!), before: to(g => usual[g]!) };
      },
      jobs: jobsIn(work, m),
    });
    now.settle();
    work.forEach((_, k) => {
      offered[k]![m] = now.offered[k]!;
      paid[k]![m] = now.paid[k]!;
      cameIn[k]![m] = now.cameIn[k]!;
    });
  }
  return { work, open, offered, paid, cameIn };
}
