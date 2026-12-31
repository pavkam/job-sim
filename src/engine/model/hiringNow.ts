/**
 * Hiring where customers wait, through a run: how many people each kind of business would like to have, and where those are whom companies
 * hired or let go. The rules stand in staffing.ts and staffByKind.ts, this keeps their state. Read only under the new rules. Equations:
 * docs/model/equations.md, "Hiring where customers wait".
 */
import { GROUP_IDS } from '../../contract';
import type { HiringHere } from './hiringHere';
import { beginStaffByKind } from './staffByKind';
import { customersOfPlaces } from './customersOfPlaces';
import { staffingOf, waitingFor, type Staffing } from './staffing';

const GROUPS = GROUP_IDS.length;

export interface PlacesOfKind {
  /** Of their staff, the part that is there as long as the doors are open. A place comes and goes with it, so it isn't hired here. */
  readonly withDoors: number;
  /** Of all people in the kind, those who work in a place of an employer, and what such places sold of all that the kind sold. */
  readonly staffed: number;
  readonly sellHere: number;
}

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
  /** Undefined for a kind whose places aren't counted one by one (openDoors.ts). */
  readonly places?: ((sector: number) => PlacesOfKind | undefined) | undefined;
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
  const places = Array.from({ length: count }, (_, s) => setup.places?.(s));
  /** Of the jobs that places had, the part that the shock took. All that it took came from them. */
  const lostThere = (s: number, lost: number): number =>
    places[s] ? (lost < places[s].staffed ? lost / places[s].staffed : 1) : lost;
  /** Customers that companies expect to stay, and those they count on: no more than are there now. Against the start. */
  const believed = new Float64Array(count).fill(1);
  const counted = new Float64Array(count).fill(1);
  /** Where places are counted, `counted` is how full each one that the shock left is. What is made for the kind fills it by so much. */
  const served = new Float64Array(count).fill(1);
  const monthsDown = new Float64Array(count);
  const follow = new Float64Array(count);
  /** Undefined where the shock left nobody. */
  const staffing: (Staffing | undefined)[] = places.map(kind =>
    staffingOf({ lost: 0, kept, withDoors: kind?.withDoors ?? 0 }),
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

  /** How many more people the places of a kind would like to have, a part of all who worked in the kind. `leftHere` with who works alone. */
  function ofPlace(s: number, kind: PlacesOfKind, now: Staffing, leftHere: number): number {
    const staffLeft = Math.max(0, leftHere - (1 - kind.staffed));
    const made = {
      counted: counted[s]! * now.canMake,
      newJobs: newJobs[s]! * served[s]! * now.canMake,
    };
    const waiting = pays[s] ? waitingFor(now, { ...made, places: true }) : 0;
    // Fewer customers than those who are left can serve cost as many people as more would bring.
    const missing = Math.max(0, now.canMake - made.counted);
    return (staffLeft * (1 - kind.withDoors) * (waiting - missing)) / now.canMake;
  }

  return {
    staff,
    uneven,
    staffing: (sector: number): Staffing | undefined => staffing[sector],
    /** Months in order. What was asked of each kind last month and what the shock left of it, against the start. */
    news(sales: ArrayLike<number>, leftOfKind: ArrayLike<number>): void {
      for (let s = 0; s < count; s++) {
        const kind = places[s];
        const there =
          kind && customersOfPlaces({ sales: sales[s]!, left: leftOfKind[s]!, ...kind });
        const asked = there ? there.customers : sales[s]!;
        believed[s]! += (asked - believed[s]!) / expectMonths;
        // Who hires counts on what lasts, who lets go sees who stays away now.
        const lasts = Math.min(asked, believed[s]!);
        // How many share the customers of places everybody sees at once, so what counts is how full each of them is.
        if (there) {
          counted[s] = there.here > 0 ? lasts / there.here : 1;
          served[s] = there.here > 0 ? 1 / (kind.sellHere * there.here) : 0;
          continue;
        }
        counted[s] = lasts;
        monthsDown[s] = counted[s]! < 1 ? monthsDown[s]! + 1 : 0;
        follow[s] = jobsPerSales(s, monthsDown[s]!);
      }
    },
    /**
     * How many more people of a group all kinds would like to have than with the customers of the start. `perJob` is the part of those who
     * can be laid off that is left, for today's rule. It holds where customers are fewer, and where one more person doesn't pay. Where places
     * are counted, more and fewer customers go by one rule, and where nobody more pays the customers wait.
     */
    wants(g: number, perJob: number): number {
      const { people, wanted } = ofGroup[g]!;
      let all = 0;
      for (let s = 0; s < count; s++) {
        const now = staffing[s];
        const kind = places[s];
        if (kind) {
          wanted[s] = now ? people[s]! * ofPlace(s, kind, now, left[s * GROUPS + g]!) : 0;
        } else {
          const more = counted[s]! - 1;
          const waiting =
            now && pays[s]
              ? waitingFor(now, { counted: counted[s]!, newJobs: newJobs[s]!, places: false })
              : 0;
          wanted[s] =
            more > 0 && pays[s] && now
              ? (people[s]! * left[s * GROUPS + g]! * waiting) / now.canMake
              : people[s]! * follow[s]! * more * perJob;
        }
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
      const lost = lostThere(sector, Math.max(0, taken.lost));
      const withDoors = places[sector]?.withDoors ?? 0;
      const now = lost < 1 ? staffingOf({ lost, kept, withDoors }) : undefined;
      staffing[sector] = now;
      newJobs[sector] = taken.newJobs;
      pays[sector] = now !== undefined && here.pays(sector, now, taken.machineCost);
      for (let g = 0; g < GROUPS; g++) {
        left[sector * GROUPS + g] = Math.max(0, 1 - taken.ofGroup[g]!);
      }
    },
  };
}
