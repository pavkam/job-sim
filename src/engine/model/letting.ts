/**
 * How people leave a company that has too many of them. First go those who leave by themselves and aren't replaced, and those whose contract
 * runs out. The rest are told to go, the shortest time in the job first, and go when their notice has run out, with the severance that the law
 * gives them. Where the law pays for shorter hours, a company keeps those for whom that is cheaper, until it ends. A pure rule, tied in by hiringNow.ts. Design: docs/model/letting-go.md.
 */

/** Pay in months, after 1, 5 and 10 years in the job. */
export type ByYears = readonly [one: number, five: number, ten: number];

/**
 * The law on shorter hours. Whoever has nothing to do stays, the state pays a part of the hours without work and the company the rest. People
 * are counted as if a few of them worked no hours at all.
 */
export interface ShorterHours {
  /** The longest that the law allows it. */
  readonly months: number;
  /** What somebody gets for an hour without work, as a share of the pay for it. The state pays what the company doesn't. */
  readonly gets: number;
  /** What such an hour costs the company, as a share of the pay for it: what it pays the person, and with that what it owes the state. */
  readonly toPerson: number;
  readonly companyPays: number;
  /** For how many months a company expects customers who stay away to stay away. */
  readonly away: number;
  /** What it costs to fill the job again, in months of pay. */
  readonly again: number;
  /** Of all people, the part for whom the law holds. */
  readonly reach: number;
}

export interface LettingLaw {
  /** Months that somebody still works and is paid after being told, and what they get on top when they go. */
  readonly notice: ByYears;
  readonly severance: ByYears;
  /** Years that people have been in their job so far, on average. */
  readonly tenure: number;
  /** Of all people at work, the part that leaves in a normal month, and the part whose contract runs out in one. */
  readonly leave: number;
  readonly runOut: number;
  /** Undefined where no law pays for it. */
  readonly hours?: ShorterHours | undefined;
}

/** Of the people of one kind of business and group, those who go this month, and what the company pays them for it, in months of their pay. */
export interface Gone {
  readonly people: number;
  readonly severance: number;
  /** What it pays those whose work a machine took. They have gone already and aren't in `people`. */
  readonly byMachines: number;
  /** How many are on shorter hours this month. They are still there. */
  readonly onHours: number;
}

/** Half years in the job, up to 40. Who has been there longer counts with those. */
const STEP = 0.5;
const STEPS = 80;

/** Straight between the years that the law was read for. Severance grows from nothing in the first year. Nobody read more than ten. */
function after(years: number, [one, five, ten]: ByYears, fromNothing: boolean): number {
  if (years <= 1) {
    return fromNothing ? one * years : one;
  }
  return years <= 5
    ? one + ((five - one) * (years - 1)) / 4
    : five + ((ten - five) * Math.min(years - 5, 5)) / 5;
}

interface Told {
  people: number;
  readonly severance: number;
  /** Months until they go. */
  months: number;
}

/**
 * Whether shorter hours are cheaper than letting somebody go who costs `goes` months of pay in notice and severance. A company that doesn't
 * know when its customers return expects it at the same rate in each month, whatever has passed. If they return before the law ends, it has
 * saved notice, severance and finding somebody again. If not, it pays them then as it would now. So how long the law lasts falls out, and what
 * is left is one month's cost for as long as it expects to wait.
 */
export const hoursPay = (goes: number, { companyPays, away, again }: ShorterHours): boolean =>
  companyPays * away < goes + again;

export function lettingBy({ notice, severance, tenure, leave, runOut, hours }: LettingLaw) {
  // Jobs end at about the same rate whatever their age, so the time in the job so far falls off evenly.
  const mean = Math.max(STEP, tenure);
  const steps = Array.from({ length: STEPS }, (_, k) => {
    const years = (k + 0.5) * STEP;
    return {
      until: k === STEPS - 1 ? 1 : 1 - Math.exp((-(k + 1) * STEP) / mean),
      notice: after(years, notice, false),
      severance: after(years, severance, true),
    };
  });
  // Contracts that run out are among those who leave, so they don't count twice.
  const byThemselves = Math.max(leave, runOut);

  /** The people of one kind of business and group. */
  return () => {
    /** Who has been told to go, the last ones told at the end. */
    let told: Told[] = [];
    /** Who is on shorter hours, those for the longest first, and for how many more months. */
    let short: { people: number; months: number }[] = [];
    /**
     * Those with the shortest time in the job who were let go already. Nobody new has come in their place, so whoever is told next has been
     * there for longer. And who was there at the end of last month.
     */
    let newest = 0;
    let last: number | undefined;
    /** Of the staff with those who are gone, the part with the shortest time in the job that has been told and has not been called back. */
    let from = 0;
    const waiting = (): number => told.reduce((sum, { people }) => sum + people, 0);
    const onHours = (): number => short.reduce((sum, { people }) => sum + people, 0);

    /** What the law gives the newest of `staff` who haven't been told yet, if so many go at once. */
    function forNewest(people: number, staff: number): number {
      let [left, at, paid] = [people, from, 0];
      for (const { until, severance: each } of steps) {
        const here = Math.min(left, Math.max(0, until - at) * staff);
        paid += here * each;
        left -= here;
        at = Math.max(at, until);
      }
      return paid;
    }
    /** Tells `people` of `staff` to go. With a law, only those for whom that is cheaper than shorter hours. Returns how many are left over. */
    function tell(people: number, staff: number, law?: ShorterHours): number {
      let left = people;
      for (const { until, notice: months, severance: paid } of steps) {
        if (!(left > 0) || (law && hoursPay(months + paid, law))) {
          break;
        }
        const here = Math.min(left, (until - from) * staff);
        if (here > 0) {
          told.push({ people: here, severance: paid, months });
          left -= here;
          from += here / staff;
        }
      }
      return left;
    }
    /** Keeps on shorter hours whom the law reaches and for whom that is cheaper, and tells the others to go. */
    function keepOrTell(people: number, staff: number): void {
      if (!hours || !(hours.months > 0)) {
        tell(people, staff);
        return;
      }
      const reached = people * hours.reach;
      const kept = tell(reached, staff, hours);
      if (kept > 0) {
        short.push({ people: kept, months: hours.months });
      }
      tell(people - reached, staff);
    }
    /** Of so many, those for the longest on shorter hours work as before. */
    function workAgain(people: number): void {
      let left = people;
      for (const one of short) {
        const here = Math.min(left, one.people);
        one.people -= here;
        left -= here;
      }
      short = short.filter(one => one.people > 0);
    }
    /** Calls back so many of them, the last ones first: they cost their whole pay. Then those on shorter hours. */
    function callBack(people: number, staff: number): void {
      let left = people;
      while (left > 0 && told.length > 0) {
        const last = told.at(-1)!;
        const here = Math.min(left, last.people);
        last.people -= here;
        left -= here;
        from = Math.max(0, from - here / staff);
        if (!(last.people > 0)) {
          told.pop();
        }
      }
      if (left > 0 && short.length > 0) {
        workAgain(left);
      }
    }

    return {
      /**
       * Ends a month. `staff` is who is there, `over` how many of them have nothing to do, 0 where nobody. `machines`: how many more were there
       * until machines took their work. Who leaves by themselves makes room for those first, and only the others cost anything.
       */
      step(staff: number, over: number, machines = 0): Gone {
        const before = staff + machines;
        // Whom a company hires is new again. Whoever else is missing was there for any time.
        const hired = Math.max(0, before - (last ?? before));
        newest = hired > 0 ? Math.max(0, newest - hired) : newest * (last ? before / last : 1);
        const free = Math.min(machines, byThemselves * before);
        let all = before + newest;
        from = all > 0 ? Math.min(1, (waiting() + newest) / all) : 0;
        const byMachines = machines > free ? forNewest(machines - free, all) : 0;
        newest += machines - free;
        if (!(staff > 0)) {
          [told, short, newest, last] = [[], [], 0, staff];
          return { people: 0, severance: 0, byMachines, onHours: 0 };
        }
        all = staff + newest;
        from = Math.min(1, (waiting() + newest) / all);
        const tooMany = Math.min(staff, Math.max(0, over));
        const own = Math.min(tooMany, Math.max(0, byThemselves * staff - free));
        const more = tooMany - own - waiting() - onHours();
        if (more > 0) {
          keepOrTell(more, all);
        } else {
          callBack(-more, all);
        }
        // Where the law ends and the customers are still away, it was only put off.
        const ended = short.filter(({ months }) => months < 1);
        short = short.filter(({ months }) => months >= 1);
        for (const one of ended) {
          tell(one.people, all);
        }
        const kept = onHours();
        for (const one of short) {
          one.months -= 1;
        }
        // Who leaves by themselves has been there for any time. Where nobody is too many, somebody new comes for each of them.
        newest *= tooMany > 0 ? 1 - own / staff : 1 - 1 / (12 * mean);
        let [people, paid] = [own, 0];
        for (const one of told) {
          // Who has less than a month left goes in this one.
          if (one.months < 1) {
            people += one.people;
            newest += one.people;
            paid += one.people * one.severance;
          }
          one.months -= 1;
        }
        told = told.filter(({ months }) => months >= 0);
        last = staff - people;
        return { people, severance: paid, byMachines, onHours: kept };
      },
      /** Who has been told and is still there. */
      waiting,
      onHours,
    };
  };
}
