/**
 * How many people a kind of business needs for customers beyond those that it can serve, what those people then make, and whether hiring
 * them pays. The first two use one ratio, so nobody waits for good because fewer were hired than it takes. Upward only: whom companies
 * keep when customers stay away is another rule. See docs/model/equations.md, "Hiring where customers wait".
 */

export interface StaffingSetup {
  /** Part of the jobs of the start that the shock took, from 0 to below 1. With nobody left there is no place to hire into. */
  readonly lost: number;
  /** Part of what those people made that is still made, by machines. */
  readonly kept: number;
  /** Part of the staff that is there as long as the doors are open, however many come in. 0 where nothing is known about doors. */
  readonly withDoors: number;
}

export interface Staffing {
  /**
   * What the kind makes with whom the shock left there and with the machines, against the start. Where the places are counted, those that
   * are left get fuller and hire for customers beyond this. Where they aren't, only customers beyond the start are hired for: up to there
   * the places went with what they made, and those customers wait for new ones.
   */
  readonly canMake: number;
  /** People to hire, a part of the jobs at the start, for customers that wait, a part of all at the start. */
  readonly wants: (waiting: number) => number;
  /** What people hired for customers make, a part of what was made at the start. Undoes `wants`. */
  readonly makes: (hired: number) => number;
  /** What each makes on average in a place like those of the start, with a part of the staff at the door. `makes(1)` is what one more makes. */
  readonly onAverage: number;
  /** Work that machines do for one more customer, a part of what it took at the start. With `wants(1)` it is all but what the doors need. */
  readonly byMachines: number;
}

/**
 * The machines that took over a part of the work do that part for new customers too: a company has no reason to do it by hand while they
 * are cheaper. Where the work went with the jobs, a place that is left is like one at the start.
 */
export function staffingOf({ lost, kept, withDoors }: StaffingSetup): Staffing {
  if (!(lost >= 0 && lost < 1)) {
    throw new Error(`Nobody can be hired where ${lost} of the jobs are gone`);
  }
  const canMake = 1 - lost * (1 - kept);
  const perCustomer = ((1 - withDoors) * (1 - lost)) / canMake;
  return {
    canMake,
    wants: waiting => perCustomer * Math.max(0, waiting),
    makes: hired => Math.max(0, hired) / perCustomer,
    onAverage: (1 - withDoors) / perCustomer,
    byMachines: ((1 - withDoors) * lost * kept) / canMake,
  };
}

/**
 * What people make beyond as many in places like those of the start: more where places are fuller, since their doors are open anyway.
 * `serving` came to serve customers, less those who went, and `all` are the same with whom doors brought along.
 */
export const beyondNormal = (
  { onAverage, each }: Pick<Staffing, 'onAverage'> & { readonly each: number },
  { serving, all }: { readonly serving: number; readonly all: number },
): number => serving * each - all * onAverage;

export interface Customers {
  /** What companies count on, a part of what was asked for at the start. */
  readonly counted: number;
  /** What people in new jobs make already, a part of what was made at the start. Nobody is hired for whom they serve. */
  readonly newJobs: number;
  /** Whether the places of this kind are counted one by one. */
  readonly places: boolean;
}

/**
 * Customers that wait for somebody to be hired. Where places are counted, those that the shock left get fuller, so all customers count beyond
 * what is still made. Where they aren't, places went with what they made, and up to the start their customers wait for new ones.
 */
export const waitingFor = (
  { canMake }: Pick<Staffing, 'canMake'>,
  { counted, newJobs, places }: Customers,
): number => Math.max(0, counted - Math.max(places ? 0 : 1, canMake + newJobs));

/** Accounting: with as many people out of work from month to month, as many jobs end in a month as are found. A part of all jobs. */
export const jobsEnd = (finding: number, unemployed: number): number =>
  (finding * unemployed) / (1 - unemployed);

export interface OneMore {
  /** Pay at the start, a part of what the kind adds. */
  readonly payShare: number;
  /** What it costs to fill a job, in months of its pay. */
  readonly hiringCost: number;
  /** What the machines cost, a part of the pay of the work that they do. */
  readonly machineCost: number;
  /** The return that owners ask for and the part of all jobs that end, both a month. */
  readonly asked: number;
  readonly ends: number;
}

/**
 * Whether one more person pays. Hiring is paid once. What the person brings beyond the pay comes every month until they leave, and counts
 * less the later it comes. So the cost sets a limit to the part that pay may take, and no speed: it is the same for everyone, and waiting
 * saves nothing. Machines that come along are paid too.
 */
export function hiringPays(
  staffing: Staffing,
  { payShare, hiringCost, machineCost, asked, ends }: OneMore,
): boolean {
  const pay = payShare * staffing.wants(1);
  const machines = payShare * staffing.byMachines * machineCost;
  return pay * (1 + hiringCost * (asked + ends)) + machines < 1;
}
