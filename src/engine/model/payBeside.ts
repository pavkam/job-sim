/**
 * What each kind of work pays beside a run: it reads who looks for work and which places are filled, and changes nothing. The first step of
 * tying in pay by kind of work (payOfWork.ts). The design: docs/model/pay-by-kind.md.
 */
import type { Country, Occupation, OccupationSeries } from '../../contract';
import { GROUP_IDS } from '../../contract';
import type { Effects } from './effects';
import {
  beginHiring,
  beginPaidOnAverage,
  beginPayOfWork,
  beginWhoLooksWhere,
  type Agreed,
} from './payOfWork';
import { payOfWorkHere, setupOf, type PayHere, type Shared } from './payOfWorkOf';
import type { Simulation } from './simulation';
import type { Start } from './start';

/** One end of everything that theory or the facts leave open. */
export interface PayEnd {
  readonly shared: Shared;
  readonly agreed: Agreed;
  readonly freeTime: number;
  /** How strongly people turn to work that is worth more. */
  readonly turn: number;
}

export interface PayBeside {
  readonly work: PayHere['work'];
  readonly open: PayHere['open'];
  /** By kind of work and month, against the start: what a new job pays, and what all at work there get. */
  readonly offered: readonly Float64Array[];
  readonly paid: readonly Float64Array[];
  /** Who began in this month and did another kind of work before, less who left it for another kind. People. */
  readonly cameIn: readonly Float64Array[];
}

export function payBeside({
  country,
  start,
  occupations,
  effects,
  market: { seeking, filled },
  people,
  usualRise,
  end,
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
  const here = payOfWorkHere(country, start, occupations, {
    shared: end.shared,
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
  const group = work.map(({ kind }) => GROUP_IDS.indexOf(kind.group));
  const entries = seeking[0]!.length;
  const jobs = work.map(({ kind }) => {
    const all = new Float64Array(entries);
    for (const one of people) {
      if (kind.of.includes(one.id)) {
        one.people.forEach((count, m) => (all[m]! += count));
      }
    }
    return all;
  });
  const inGroup = (of: (k: number) => number, k: number): number =>
    group.reduce((sum, g, h) => (g === group[k] ? sum + of(h) : sum), 0);
  /** The part of a group that is in this kind, by `of`. By who worked there at the start where `of` finds nobody. */
  const part = (of: (k: number) => number, k: number): number => {
    const all = inGroup(of, k);
    return all > 0 ? of(k) / all : jobs[k]![0]! / inGroup(h => jobs[h]![0]!, k);
  };
  const looks = beginWhoLooksWhere({
    // The run counts whole people, the facts are rounded shares. One count only, or a quiet run drifts.
    jobs: jobs.map(count => count[0]!),
    level: work.map(({ kind }) => kind.schooling),
    open,
    elsewhere: effects.of('downgrade_share'),
    turn: end.turn,
  });
  const usual = looks(work.map(() => 1)).map(row => row.map(one => one * here.finding));
  const hire = beginHiring(
    beginPayOfWork(
      setupOf(
        here,
        work.map(() => 0),
        usual,
      ),
    ),
    looks,
    usual,
  );
  const average = work.map(() =>
    beginPaidOnAverage(end.agreed, { usualRise, neverCut: effects.of('pay_never_cut') }),
  );
  const told = () => work.map(() => new Float64Array(entries).fill(1));
  const [offered, paid, cameIn] = [told(), told(), told().map(one => one.fill(0))];
  const looking0 = work.map((_, k) => seeking[group[k]!]![1]! * part(h => jobs[h]![0]!, k));
  for (let m = 1; m < entries; m++) {
    // Those out of work before did all kinds of work. Who came since comes from where the jobs went.
    const looking = work.map((_, k) => {
      const all = seeking[group[k]!]![m]!;
      const before = Math.min(
        all,
        inGroup(h => looking0[h]!, k),
      );
      return (
        before * part(h => jobs[h]![0]!, k) +
        (all - before) * part(h => Math.max(0, jobs[h]![0]! - jobs[h]![m]!), k)
      );
    });
    const places = work.map((_, k) => filled[group[k]!]![m]! * part(h => jobs[h]![m]!, k));
    const { finds, seek, chance, offered: now } = hire({ open: places, looking });
    work.forEach((_, k) => {
      offered[k]![m] = now.pay[k]!;
      const come = seek[k]! * chance[k]!;
      paid[k]![m] = average[k]!({
        offered: now.pay[k]!,
        without: now.without[k]!,
        earns: now.earns[k]!,
        hired: jobs[k]![m]! > 0 ? Math.min(1, come / jobs[k]![m]!) : 0,
      });
      const left = looking[k]! * finds[k]!.reduce((sum, one, h) => (h === k ? sum : sum + one), 0);
      cameIn[k]![m] = come - looking[k]! * finds[k]![k]! - left;
    });
  }
  return { work, open, offered, paid, cameIn };
}
