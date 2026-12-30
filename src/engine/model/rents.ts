/**
 * What tenants pay, against what they would pay without a shock. The homes are given, so the rent of a new lease follows what the
 * people who live there can spend. A running lease follows its rule. See docs/model/equations.md, Rents.
 */

/** How the rent of who stays moves. In money, usual price rises included. */
export type LeaseRule = 'prices' | 'steps' | 'local_level' | 'contract_end' | 'landlord';

export interface LeaseFacts {
  /** Share of the leases under each rule. Adds up to 1. */
  readonly rules: Readonly<Partial<Record<LeaseRule, number>>>;
  /** Share of the tenants who move in a year. */
  readonly moved: number;
  readonly contractMonths: number;
  /** The local level is the average of the rents agreed or changed in so many months. */
  readonly levelMonths: number;
  /** Most that a rent may rise towards the local level in three years, as a share. */
  readonly mostIn3Years: number;
  /** Usual rise of prices in a month, as a factor. */
  readonly usual: number;
}

/** All leases under one rule. */
export interface Leases {
  /** One month: the rent of a new lease in money and the factor by which prices rose. Returns the average rent. */
  step(fresh: number, prices: number): number;
  /** The same leases once more, to go on from here on their own. */
  copy(): Leases;
}

const YEAR = 12;
const THREE_YEARS = 36;
/** A rent must have stood still for so long before it may rise towards the local level (German Civil Code, section 558). */
const STOOD_STILL = 15;
/** So long the leases run at the usual rise before the start, until their mix has settled. */
const BEFORE = 480;
/** Leases with less weight than this are taken as ended. */
const LEAST = 1e-5;

/** Every running rent moves by the same factor, so their average says all. */
function alike(stay: number, factor: (prices: number) => number, from?: number): Leases {
  let average = from;
  return {
    step(fresh, prices) {
      average =
        average === undefined ? fresh : stay * average * factor(prices) + (1 - stay) * fresh;
      return average;
    },
    copy: () => alike(stay, factor, average),
  };
}

/** Once a year the landlord may ask for more. Leases with the same rent and the same month of the year are kept as one. */
function byLandlord(
  stay: number,
  from?: {
    readonly byMonth: readonly { readonly weight: number; readonly rent: number }[][];
    readonly month: number;
  },
): Leases {
  const byMonth = Array.from({ length: YEAR }, (_, k) =>
    (from?.byMonth[k] ?? []).map(one => ({ ...one })),
  );
  let month = from?.month ?? 0;
  return {
    step(fresh) {
      const turn = month % YEAR;
      month++;
      let kept = 0;
      let sum = 0;
      let atFresh = 0;
      byMonth.forEach((leases, k) => {
        let left = 0;
        for (const one of leases) {
          one.weight *= stay;
          kept += one.weight;
          if (k === turn && one.rent <= fresh) {
            atFresh += one.weight;
          } else {
            sum += one.weight * one.rent;
            leases[left++] = one;
          }
        }
        leases.length = left;
      });
      // Who moves in takes the place of who moved out, at the rent of today.
      byMonth[turn]!.push({ weight: atFresh + 1 - kept, rent: fresh });
      return sum + (atFresh + 1 - kept) * fresh;
    },
    copy: () => byLandlord(stay, { byMonth, month }),
  };
}

/** Rents set anew when the contract ends. Leases that end in the same month have the same rent, so they are kept as one. */
function byContract(
  stay: number,
  every: number,
  from?: { readonly weights: Float64Array; readonly rents: Float64Array; readonly month: number },
): Leases {
  const weights = from ? from.weights.slice() : new Float64Array(every);
  const rents = from ? from.rents.slice() : new Float64Array(every);
  let month = from?.month ?? 0;
  return {
    step(fresh) {
      const ends = month % every;
      month++;
      let kept = 0;
      let sum = 0;
      for (let k = 0; k < every; k++) {
        weights[k]! *= stay;
        if (k === ends) {
          rents[k] = fresh;
        }
        kept += weights[k]!;
        sum += weights[k]! * rents[k]!;
      }
      // Who moves in takes the place of who moved out, at the rent of today.
      weights[ends]! += 1 - kept;
      return sum + (1 - kept) * fresh;
    },
    copy: () => byContract(stay, every, { weights, rents, month }),
  };
}

interface Raised {
  weight: number;
  rent: number;
  changed: number;
  /** Earlier rents and the month in which each ended, the oldest first, as far back as the three years of the cap. */
  readonly past: { readonly rent: number; readonly until: number }[];
}

/** Rents that may only rise, and only up to what is usual in the area. */
function byLocalLevel(
  stay: number,
  facts: LeaseFacts,
  from: { readonly leases: readonly Raised[]; readonly month: number } = { leases: [], month: 0 },
): Leases {
  const { levelMonths, mostIn3Years } = facts;
  let leases = from.leases.map(one => ({ ...one, past: [...one.past] }));
  let { month } = from;
  return {
    step(fresh) {
      month++;
      leases = leases.filter(one => (one.weight *= stay) > LEAST);
      let recent = 0;
      let weight = 0;
      for (const one of leases) {
        if (month - one.changed <= levelMonths) {
          recent += one.weight * one.rent;
          weight += one.weight;
        }
      }
      const level = weight > 0 ? recent / weight : fresh;
      let kept = 0;
      let sum = 0;
      for (const one of leases) {
        if (month - one.changed >= STOOD_STILL && level > one.rent) {
          while (one.past.length > 0 && one.past[0]!.until <= month - THREE_YEARS) {
            one.past.shift();
          }
          const threeYearsAgo = one.past[0]?.rent ?? one.rent;
          const allowed = Math.min(level, (1 + mostIn3Years) * threeYearsAgo);
          if (allowed > one.rent) {
            one.past.push({ rent: one.rent, until: month });
            one.rent = allowed;
            one.changed = month;
          }
        }
        kept += one.weight;
        sum += one.weight * one.rent;
      }
      leases.push({ weight: 1 - kept, rent: fresh, changed: month, past: [] });
      return sum + (1 - kept) * fresh;
    },
    copy: () => byLocalLevel(stay, facts, { leases, month }),
  };
}

export function leasesUnder(rule: LeaseRule, facts: LeaseFacts): Leases {
  const stay = (1 - facts.moved) ** (1 / YEAR);
  switch (rule) {
    case 'prices':
      return alike(stay, prices => prices);
    case 'steps':
      return alike(stay, () => facts.usual);
    case 'contract_end':
      return byContract(stay, facts.contractMonths);
    case 'landlord':
      return byLandlord(stay);
    case 'local_level':
      return byLocalLevel(stay, facts);
  }
}

/** The leases of a country as they stand at the start. Runs copy them, so a country settles them once. */
export interface Settled {
  readonly usual: number;
  readonly parts: readonly { readonly share: number; readonly leases: Leases }[];
}

/** Lets the leases run at the usual rise until their mix has settled. */
export function settle(facts: LeaseFacts): Settled {
  const { usual } = facts;
  const parts = Object.entries(facts.rules)
    .filter(([, share]) => share > 0)
    .map(([rule, share]) => {
      const leases = leasesUnder(rule as LeaseRule, facts);
      for (let k = 1 - BEFORE; k <= 0; k++) {
        leases.step(usual ** k, usual);
      }
      return { share, leases };
    });
  return { usual, parts };
}

/**
 * The average rent of each of `kinds` kinds of tenants against the same month without a shock, 1 at the start. Asked month by month
 * for the rents of new leases and the price level, all against what they would be without a shock. Beside every rule runs its twin
 * without one, so usual rises are out. The answer is the module's own array.
 */
export function beginRents(
  { usual, parts: settled }: Settled,
  kinds: number,
): (fresh: ArrayLike<number>, priceLevel: number) => Float64Array {
  const parts = settled.map(({ share, leases }) => ({
    share,
    still: leases.copy(),
    shocked: Array.from({ length: kinds }, () => leases.copy()),
  }));
  const rents = new Float64Array(kinds);
  let month = 0;
  let before = 1;
  return (fresh, priceLevel) => {
    month++;
    const path = usual ** month;
    const prices = (usual * priceLevel) / before;
    before = priceLevel;
    rents.fill(0);
    for (const { share, still, shocked } of parts) {
      const without = still.step(path, usual);
      shocked.forEach((one, k) => {
        rents[k]! += (share * one.step(fresh[k]! * path, prices)) / without;
      });
    }
    return rents;
  };
}
