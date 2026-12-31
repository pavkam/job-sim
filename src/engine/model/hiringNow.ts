/**
 * Hiring where customers wait, through a run: how many people each kind of business would like to have, and where those are whom companies
 * hired or let go. The rules stand in staffing.ts and staffByKind.ts, this keeps their state. Read only under the new rules. Equations:
 * docs/model/equations.md, "Hiring where customers wait".
 */
import { GROUP_IDS } from '../../contract';
import type { HiringHere } from './hiringHere';
import { beginStaffByKind } from './staffByKind';
import { clamp, sumOf } from './numbers';
import { customersOfPlaces } from './customersOfPlaces';
import { lettingBy, type LettingLaw } from './letting';
import type { OwnIncome } from './ownIncome';
import { staffingOf, waitingFor, type Staffing } from './staffing';
import { alsoGone, type StateStaff } from './stateStaff';

const GROUPS = GROUP_IDS.length;

export interface PlacesOfKind {
  /** Of their staff, the part that is there as long as the doors are open. A place comes and goes with it, so it isn't hired here. */
  readonly withDoors: number;
  /** Of all people in the kind, those who work in a place of an employer, and what such places sold of all that the kind sold. */
  readonly staffed: number;
  readonly sellHere: number;
}

/**
 * Whether a kind hires for all that is asked of it, as the state does by its budget, or only where one more person pays. Nobody builds
 * places for these kinds, so whoever waited there for a new one would wait for good.
 */
export type Refills = 'by its budget' | 'where it pays';

/** Jobs of a group that came with doors, by kind, below 0 where they shut. `opened`: of those, with doors that opened this month. */
export interface JobsByDoors {
  readonly all: ArrayLike<number>;
  readonly opened: ArrayLike<number>;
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
  /** Kinds without counted places that take staff back into what the shock left of them. All others wait for a new place. */
  readonly refills?: ((sector: number) => Refills | undefined) | undefined;
  /** How many jobs follow 1% less sales (jobsPerSalesOf in rules.ts). */
  readonly jobsPerSales: (sector: number, monthsDown: number) => number;
  /**
   * By what law each group is let go (letting.ts). In the end as many go as there is no work for. Without it half of them stay for good, and
   * all leave at `letGoMonths`.
   */
  readonly letting?:
    | {
        readonly laws: readonly LettingLaw[];
        /** Of all people in a kind, those with an employer. Nobody lets go who works alone. */
        readonly employed: ArrayLike<number>;
      }
    | undefined;
  /** What the state's own staff makes less since it buys less (stateStaff.ts). */
  readonly stateStaff?: StateStaff | undefined;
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

/**
 * `severance` goes to those who leave now, `byMachines` to those whose work a machine took last month: both in months of pay. `onHours`: who
 * stays on shorter hours by the law.
 */
export interface Letting {
  readonly leave: number;
  readonly looked: number;
  readonly severance: number;
  readonly byMachines: number;
  readonly onHours: number;
}

export type HiringNow = ReturnType<typeof beginHiringNow>;

export function beginHiringNow(setup: HiringSetup) {
  const { here, count, jobs, kept, expectMonths, letGoMonths, jobsPerSales, months } = setup;
  const places = Array.from({ length: count }, (_, s) => setup.places?.(s));
  const refills = Array.from({ length: count }, (_, s) => setup.refills?.(s));
  /**
   * Of the places of a kind, the part that the shock took. All that it took came from them. It is counted in what the kind makes, as in the
   * rule for places, and not in people: who works alone may make far less.
   */
  const lostThere = (s: number, lost: number): number =>
    places[s] ? (lost < places[s].sellHere ? lost / places[s].sellHere : 1) : lost;
  /** Customers that companies expect to stay, and those they count on: no more than are there now. Against the start. */
  const believed = new Float64Array(count).fill(1);
  const counted = new Float64Array(count).fill(1);
  /** Where places are counted, `counted` is how full each one that the shock left is. What is made for the kind fills it by so much. */
  const served = new Float64Array(count).fill(1);
  const askedOf = new Float64Array(count).fill(1);
  const monthsDown = new Float64Array(count);
  const follow = new Float64Array(count);
  /** Undefined where the shock left nobody. */
  const staffing: (Staffing | undefined)[] = places.map(kind =>
    staffingOf({ lost: 0, kept, withDoors: kind?.withDoors ?? 0 }),
  );
  const hires = (s: number, one: Staffing | undefined, machineCost: number): boolean =>
    one !== undefined && (refills[s] === 'by its budget' || here.pays(s, one, machineCost));
  const pays = staffing.map((one, s) => hires(s, one, 0));
  /** What people in new jobs make already. */
  const newJobs = new Float64Array(count);
  /** Part of the jobs of each group that the shock left. */
  const left = new Float64Array(count * GROUPS).fill(1);
  const ofGroup = GROUP_IDS.map((_, g) => {
    const law = setup.letting && lettingBy(setup.letting.laws[g]!);
    const people = Float64Array.from({ length: count }, (_none, s) => jobs[s * GROUPS + g]!);
    return {
      people,
      all: people.reduce((sum, one) => sum + one, 0),
      wanted: new Float64Array(count),
      /** Of those, whom doors that opened need, less those who went with doors that shut. */
      withDoors: new Float64Array(count),
      newDoors: new Float64Array(count),
      /** Of `newDoors`, whom nobody found. */
      missing: new Float64Array(count),
      step: beginStaffByKind(people, letGoMonths),
      /** One cell for each kind of business: who has been told to go. */
      cells: law && Array.from({ length: count }, () => law()),
      /** Whom the open doors needed last month, and who is to leave each kind in this one. */
      doorsBefore: new Float64Array(count),
      leaves: new Float64Array(count),
      /** Employees whom the machines had left last month. */
      staffBefore: people.map(
        (one, s) => one * (places[s]?.staffed ?? setup.letting?.employed[s] ?? 1),
      ),
    };
  });
  /** People whom companies hired (above 0) or let go because of their customers, by kind and group. */
  const staff = new Float64Array(count * GROUPS);
  /** The same without the staff that is there as long as the doors are open: these serve the customers, so what is made hangs on them. */
  const serving = new Float64Array(count * GROUPS);
  /** By kind and month, how many more of them are there than if each kind had its share of all. */
  const uneven = Array.from({ length: count }, () => new Float64Array(months + 1));

  /** How many more people the places of a kind would like to have, a part of all who worked in the kind. `leftHere` with who works alone. */
  function ofPlace(s: number, kind: PlacesOfKind, now: Staffing, leftHere: number): number {
    const staffLeft = kind.staffed * (1 - lostThere(s, 1 - leftHere));
    const made = {
      counted: counted[s]! * now.canMake,
      newJobs: newJobs[s]! * served[s]! * now.canMake,
    };
    const waiting = pays[s] ? waitingFor(now, { ...made, places: true }) : 0;
    // Fewer customers than those who are left can serve cost as many people as more would bring.
    const missing = Math.max(0, now.canMake - made.counted);
    return (staffLeft * (1 - kind.withDoors) * (waiting - missing)) / now.canMake;
  }

  /** What the state's own staff makes less. Where others buy more at the same time, people change places within the kind. */
  const ofState = (s: number, more: number): number =>
    Math.min(setup.stateStaff?.less(s) ?? 0, Math.max(0, -more));

  return {
    staff,
    serving,
    uneven,
    staffing: (sector: number): Staffing | undefined => staffing[sector],
    /** What one of the staff here makes, against an average one in the kind: more where those who work alone make less. */
    against: (sector: number): number => {
      const kind = places[sector];
      return kind && kind.staffed > 0 ? kind.sellHere / kind.staffed : 1;
    },
    /** What was asked of the places of a kind last month, against the start. */
    asks: (sector: number): number => askedOf[sector]!,
    /** Months in order. What was asked of each kind last month and what the shock left of it, against the start. */
    news(
      sales: ArrayLike<number>,
      leftOfKind: ArrayLike<number>,
      /** Who left own work or began it. Without it nobody did. */
      own?: Pick<OwnIncome, 'moved' | 'placesSell'>,
    ): void {
      for (let s = 0; s < count; s++) {
        const kind = places[s];
        const there =
          kind &&
          customersOfPlaces({
            sales: sales[s]!,
            left: leftOfKind[s]!,
            sellHere: kind.sellHere,
            ...own?.moved(s),
          });
        const asked = (askedOf[s] = there
          ? there.customers
          : (own?.placesSell(s, sales[s]!) ?? sales[s]!));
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
        follow[s] = setup.letting?.employed[s] ?? jobsPerSales(s, monthsDown[s]!);
      }
    },
    /**
     * How many more people of a group all kinds would like to have than with the customers of the start. `perJob` is the part of those who
     * can be laid off that is left, for today's rule. It holds where customers are fewer, and where one more person doesn't pay. Where places
     * are counted, more and fewer customers go by one rule, and where nobody more pays the customers wait. `doors` says how many jobs of the
     * group came with doors that opened, by kind, below 0 where they shut. They aren't in the answer, but they are kept with the rest.
     */
    wants(g: number, perJob: number, doors?: JobsByDoors): number {
      const { people, wanted, withDoors, newDoors } = ofGroup[g]!;
      let all = 0;
      for (let s = 0; s < count; s++) {
        const now = staffing[s];
        const kind = places[s];
        if (kind) {
          wanted[s] = now ? people[s]! * ofPlace(s, kind, now, left[s * GROUPS + g]!) : 0;
        } else {
          // Who takes staff back counts from what is left there, all others from the start.
          const from = refills[s] && pays[s] && now ? Math.min(1, now.canMake) : 1;
          const more = counted[s]! - from;
          const waiting =
            now && pays[s]
              ? waitingFor(now, {
                  counted: counted[s]!,
                  newJobs: newJobs[s]!,
                  places: refills[s] !== undefined,
                })
              : 0;
          wanted[s] =
            more > 0 && pays[s] && now
              ? (people[s]! * left[s * GROUPS + g]! * waiting) / now.canMake
              : people[s]! * follow[s]! * more * perJob -
                people[s]! * alsoGone(follow[s]!, ofState(s, more)) * perJob;
        }
        all += wanted[s]!;
        if (doors) {
          withDoors[s] = doors.all[s]! * perJob;
          newDoors[s] = doors.opened[s]! * perJob;
          wanted[s]! += withDoors[s]!;
        }
      }
      return all;
    },
    /**
     * Where the law says who goes, after `wants`: how many of a group leave their kind this month, how many others are looked for, and what
     * the companies pay those who leave, in months of their pay. Two sums, since one kind may let people go while another looks for some.
     * `pushed`: jobs of the group that companies drop because the state hires, shared by who is there. Who goes with a closing door goes at
     * once, all others by the law.
     */
    lets(g: number, pushed: number): Letting {
      const { people, all, wanted, withDoors, cells, doorsBefore, staffBefore, leaves } =
        ofGroup[g]!;
      let [looked, severance, byMachines, onHours] = [0, 0, 0, 0];
      for (let s = 0; s < count; s++) {
        wanted[s]! -= all > 0 ? (pushed * people[s]!) / all : 0;
        const now = staff[s * GROUPS + g]!;
        const staffLeft =
          people[s]! *
          (places[s]?.staffed ?? setup.letting!.employed[s]!) *
          (1 - lostThere(s, 1 - left[s * GROUPS + g]!));
        const there = Math.max(0, staffLeft + now);
        const machines = Math.max(0, staffBefore[s]! - staffLeft);
        staffBefore[s] = staffLeft;
        const over = Math.min(there, Math.max(0, now - wanted[s]!));
        const atOnce = Math.min(over, Math.max(0, doorsBefore[s]! - withDoors[s]!));
        const gone = cells![s]!.step(there - atOnce, over - atOnce, machines);
        doorsBefore[s] = withDoors[s]!;
        leaves[s] = atOnce + gone.people;
        severance += gone.severance;
        byMachines += gone.byMachines;
        onHours += gone.onHours;
        looked += Math.max(0, wanted[s]! - now);
      }
      return { leave: sumOf(leaves), looked, severance, byMachines, onHours };
    },
    /**
     * Once a month, when everybody has been found: `all` more people of the group are there because of customers. `gone`: how many really left
     * of those whom `lets` named. Who comes back from shorter hours goes where people are looked for, as anybody new.
     */
    settle(month: number, g: number, all: number, gone?: number): void {
      const group = ofGroup[g]!;
      const has = group.step({
        wanted: group.wanted,
        all,
        ...(gone !== undefined && { gone: { from: group.leaves, all: gone } }),
      });
      for (let s = 0; s < count; s++) {
        staff[s * GROUPS + g] = has[s]!;
        // One more person serves more customers in a place that is open than in a new one that needs somebody for the door as well. So those
        // who weren't found are missing at new doors first, and only then among those who serve.
        group.missing[s] = clamp(group.wanted[s]! - has[s]!, 0, group.newDoors[s]!);
        serving[s * GROUPS + g] = has[s]! - (group.withDoors[s]! - group.missing[s]!);
        const share = group.all > 0 ? group.people[s]! / group.all : 0;
        uneven[s]![month]! += has[s]! - share * all;
      }
    },
    /** Of the staff that new places of a kind need for the door, the part that nobody found this month. */
    notFound(sector: number): number {
      let [needed, missing] = [0, 0];
      for (const group of ofGroup) {
        needed += group.newDoors[sector]!;
        missing += group.missing[sector]!;
      }
      return needed > 0 ? missing / needed : 0;
    },
    /** What the shock took by the end of this month. */
    took(sector: number, taken: Taken): void {
      const lost = lostThere(sector, Math.max(0, taken.lost));
      const withDoors = places[sector]?.withDoors ?? 0;
      const now = lost < 1 ? staffingOf({ lost, kept, withDoors }) : undefined;
      staffing[sector] = now;
      newJobs[sector] = taken.newJobs;
      pays[sector] = hires(sector, now, taken.machineCost);
      for (let g = 0; g < GROUPS; g++) {
        left[sector * GROUPS + g] = Math.max(0, 1 - taken.ofGroup[g]!);
      }
    },
  };
}
