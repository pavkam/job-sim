/**
 * What a year of using a machine or a building costs a company, and how many people and how much capital it takes at the least cost.
 * The central bank reaches it through one thing alone: the real rate that everybody expects over the life of the machine (ratePath.ts).
 * So a cut that is soon gone moves next to nothing. All against the start. Not tied into the run yet. See docs/model/rate.md, part 3,
 * and rule 1 of docs/model/workplaces.md.
 */
import { perPointOfFunding } from './runningLoans';

export interface CapitalCostSetup {
  /** Part of the capital that wears out in a year. A machine lasts one over it, in years. */
  readonly wear: number;
  /**
   * What a year's use of a dollar has to bring after what prices take, a share a year: what the safest loan brings, and what owners and
   * lenders of companies ask on top of it for the risk that they run in this country.
   */
  readonly safeReturn: number;
  readonly ownersForRisk: number;
  readonly lendersForRisk: number;
  /** Part of the capital that is paid for with loans. */
  readonly borrowed: number;
  /** Tax on another dollar of profit. A dollar of interest saves this much of it. */
  readonly tax: number;
  /**
   * What the state takes of a new machine, as a part of what is left to those who paid for it. Below 0 where the law lets companies take
   * off more than what wears out. Where it lets them take off just that, it is tax / (1 - tax).
   */
  readonly taxOnReturn: number;
  /** Part of the loans of companies that fails in a year, and the part of such a loan that is lost. */
  readonly failing: number;
  readonly lost: number;
}

/** What everybody expects, as the change against the start of the mean over the coming years, a share a year. */
export interface ExpectedNow {
  readonly rateMoved: (years: number) => number;
  readonly inflationMoved: (years: number) => number;
}

export interface CapitalCostNow {
  /** A year of capital against the start, 1 at the start: wear, what owners and lenders ask, and the tax on it. */
  readonly cost: number;
  /** Owners and lenders would ask for less than nothing, and the floor holds them at 0. */
  readonly atFloor: boolean;
}

/** What owners and lenders together ask at the start. The tax that interest saves is in `taxOnReturn`. */
export const askedAtStart = (
  setup: Pick<CapitalCostSetup, 'safeReturn' | 'ownersForRisk' | 'lendersForRisk' | 'borrowed'>,
): number =>
  setup.safeReturn +
  (1 - setup.borrowed) * setup.ownersForRisk +
  setup.borrowed * setup.lendersForRisk;

/**
 * A cut takes from the safe part only. What is asked for the risk stays, so capital keeps a cost well above its wear, also where the safe
 * part falls below nothing. Only a cut deeper than both together would meet the floor.
 */
export function beginCapitalCost(setup: CapitalCostSetup): (now: ExpectedNow) => CapitalCostNow {
  const { wear, borrowed, tax, taxOnReturn } = setup;
  const life = 1 / wear;
  const asked0 = askedAtStart(setup);
  /** A year of capital, when owners and lenders ask so much of it after tax. */
  const yearOf = (asked: number): number => wear + asked * (1 + taxOnReturn);
  return ({ rateMoved, inflationMoved }) => {
    const [rate, inflation] = [rateMoved(life), inflationMoved(life)];
    const byOwners = (1 - borrowed) * (rate - inflation);
    // Interest is paid in money and before tax, and rising prices make the loan itself lighter.
    const onLoans = borrowed * ((1 - tax) * rate * perPointOfFunding(setup) - inflation);
    const asked = asked0 + byOwners + onLoans;
    // Who keeps the dollar still has it later, so nobody builds to get less back.
    return { cost: yearOf(Math.max(0, asked)) / yearOf(asked0), atFloor: asked < 0 };
  };
}

export interface MixSetup {
  /** Part of all costs at the start that is pay. */
  readonly payShare: number;
  /** How easily machines replace people: by how many percent their ratio rises when people get 1% dearer against machines. */
  readonly replaces: number;
}

/** For each dollar that a new place is to sell, against the start. */
export interface Mix {
  readonly people: number;
  readonly capital: number;
  /** What it costs to make. A new place pays where its goods sell for at least as much. */
  readonly cost: number;
}

/** So close to 1 the general formula divides nothing by nothing, and its limit stands in. */
const NEARLY_ONE = 1e-9;

/**
 * The cheapest mix of people and capital for new places, at these prices of a year of each. Places that stand keep the mix they were
 * built with. Work that machines do alone is not in it.
 */
export const cheapestMix =
  ({ payShare, replaces }: MixSetup) =>
  (pay: number, capitalCost: number): Mix => {
    const power = 1 - replaces;
    const cost =
      Math.abs(power) < NEARLY_ONE
        ? pay ** payShare * capitalCost ** (1 - payShare)
        : (payShare * pay ** power + (1 - payShare) * capitalCost ** power) ** (1 / power);
    return {
      people: (cost / pay) ** replaces,
      capital: (cost / capitalCost) ** replaces,
      cost,
    };
  };
