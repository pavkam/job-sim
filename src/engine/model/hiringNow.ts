/**
 * Hiring where customers wait, through a run: how many people each kind of business would like to have, and where those are whom companies
 * hired or let go. The rules stand in staffing.ts and staffByKind.ts, this keeps their state. Read only under the new rules. Equations:
 * docs/model/equations.md, "Hiring where customers wait".
 */
import { GROUP_IDS } from '../../contract';
import type { HiringHere } from './hiringHere';
import { beginStaffByKind } from './staffByKind';
import { staffingOf, type Staffing } from './staffing';

const GROUPS = GROUP_IDS.length;

export interface HiringSetup {
  readonly here: HiringHere;
  /** Kinds of business, and jobs at the start by kind and group. */
  readonly count: number;
  readonly jobs: ArrayLike<number>;
  /** Part of the output of lost jobs that is still made. */
  readonly kept: number;
  /** Months until news about sales has reached what companies expect, and until most of whom they don't need are let go. */
  readonly expectMonths: number;
  readonly letGoMonths: number;
  /** How many jobs follow 1% less sales (jobsPerSalesOf in rules.ts). */
  readonly jobsPerSales: (sector: number, monthsDown: number) => number;
  readonly months: number;
}

/** What the shock took from a kind of business so far. */
export interface Taken {
  /** Part of the work at the start, and of the jobs of each group. */
  readonly lost: number;
  readonly ofGroup: ArrayLike<number>;
  /** Of the pay of the work that machines do now, what they cost. */
  readonly machineCost: number;
  /** What people in new jobs make there that weren't there at the start, a part of what was made then. */
  readonly newJobs: number;
}

export type HiringNow = ReturnType<typeof beginHiringNow>;

export function beginHiringNow(setup: HiringSetup) {
  const { here, count, jobs, kept, expectMonths, letGoMonths, jobsPerSales, months } = setup;
  /** Customers that companies expect to stay, and those they count on: no more than are there now. Against the start. */
  const believed = new Float64Array(count).fill(1);
  const counted = new Float64Array(count).fill(1);
  const monthsDown = new Float64Array(count);
  const follow = new Float64Array(count);
  /** Undefined where the shock left nobody. */
  const staffing: (Staffing | undefined)[] = Array.from({ length: count }, () =>
    staffingOf({ lost: 0, kept, withDoors: 0 }),
  );
  const pays = staffing.map((one, s) => one !== undefined && here.pays(s, one, 0));
  /** What people in new jobs make already. */
  const newJobs = new Float64Array(count);
  /** Part of the jobs of each group that the shock left. */
  const left = new Float64Array(count * GROUPS).fill(1);
  const ofGroup = GROUP_IDS.map((_, g) => {
    const people = Float64Array.from({ length: count }, (_none, s) => jobs[s * GROUPS + g]!);
    return {
      people,
      all: people.reduce((sum, one) => sum + one, 0),
      wanted: new Float64Array(count),
      step: beginStaffByKind(people, letGoMonths),
    };
  });
  /** People whom companies hired (above 0) or let go because of their customers, by kind and group. */
  const staff = new Float64Array(count * GROUPS);
  /** By kind and month, how many more of them are there than if each kind had its share of all. */
  const uneven = Array.from({ length: count }, () => new Float64Array(months + 1));

  return {
    staff,
    uneven,
    staffing: (sector: number): Staffing | undefined => staffing[sector],
    /** Months in order. What was asked of each kind last month, against the start. */
    news(sales: ArrayLike<number>): void {
      for (let s = 0; s < count; s++) {
        believed[s]! += (sales[s]! - believed[s]!) / expectMonths;
        // Who hires counts on what lasts, who lets go sees who stays away now.
        counted[s] = Math.min(sales[s]!, believed[s]!);
        monthsDown[s] = counted[s]! < 1 ? monthsDown[s]! + 1 : 0;
        follow[s] = jobsPerSales(s, monthsDown[s]!);
      }
    },
    /**
     * How many more people of a group all kinds would like to have than with the customers of the start. `perJob` is the part of those who
     * can be laid off that is left, for today's rule. It holds where customers are fewer, and where one more person doesn't pay.
     */
    wants(g: number, perJob: number): number {
      const { people, wanted } = ofGroup[g]!;
      let all = 0;
      for (let s = 0; s < count; s++) {
        const more = counted[s]! - 1;
        const now = staffing[s];
        // Up to the start, places that went with what they made aren't filled again: those customers wait for new ones. Who has a new job
        // serves customers too, and nobody is hired for those.
        wanted[s] =
          more > 0 && pays[s] && now
            ? (people[s]! *
                left[s * GROUPS + g]! *
                Math.max(0, counted[s]! - Math.max(1, now.canMake + newJobs[s]!))) /
              now.canMake
            : people[s]! * follow[s]! * more * perJob;
        all += wanted[s]!;
      }
      return all;
    },
    /** Once a month, when everybody has been found: `all` more people of the group are there because of customers. */
    settle(month: number, g: number, all: number): void {
      const group = ofGroup[g]!;
      const has = group.step({ wanted: group.wanted, all });
      for (let s = 0; s < count; s++) {
        staff[s * GROUPS + g] = has[s]!;
        const share = group.all > 0 ? group.people[s]! / group.all : 0;
        uneven[s]![month]! += has[s]! - share * all;
      }
    },
    /** What the shock took by the end of this month. */
    took(sector: number, taken: Taken): void {
      const now =
        taken.lost < 1
          ? staffingOf({ lost: Math.max(0, taken.lost), kept, withDoors: 0 })
          : undefined;
      staffing[sector] = now;
      newJobs[sector] = taken.newJobs;
      pays[sector] = now !== undefined && here.pays(sector, now, taken.machineCost);
      for (let g = 0; g < GROUPS; g++) {
        left[sector * GROUPS + g] = Math.max(0, 1 - taken.ofGroup[g]!);
      }
    },
  };
}
