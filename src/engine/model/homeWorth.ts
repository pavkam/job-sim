/**
 * What a home is worth to someone who buys it today: the rents it will bring or save, less its upkeep, and what the next buyer pays.
 * Buyers want the return that the country's own homes gave at the start, and as much more or less as interest rates are expected to
 * move. So the level of a rate is never needed, only its change. A tax on homes that is a share of their price takes the same part of
 * the return before and after, so it falls out. All amounts are after inflation, and the price at the start is 1.
 */

import { readFacts } from './readFacts';
import { factOf, type Country } from '../../contract';
import type { ExpectedNow } from './capitalCost';
import { RENT } from '../spendingKinds';
import { FIFTHS } from './tenants';

const YEAR = 12;

export interface HomeFacts {
  /** Rent of a year and upkeep of a year, as shares of the price at the start. */
  readonly rentYield: number;
  readonly upkeep: number;
}

/** What buyers expect this month. `ahead` counts months from now, from 0. */
export interface Outlook {
  /** Rent of a new lease against the start, and for how many more months people expect it to stay there. Then it is as at the start. */
  readonly rent: number;
  readonly rentLasts: number;
  readonly rentIn?: (ahead: number) => number;
  readonly after?: number;
  /** How far the rate after inflation is from its start, a share a year, and the month from which it is back. */
  readonly rate: (ahead: number) => number;
  readonly rateBack: number;
}

/** The price of a home against the start. */
export function worthOf({ rentYield, upkeep }: HomeFacts, outlook: Outlook): number {
  const { rent, rentLasts, rate, rateBack } = outlook;
  const usual = rentYield - upkeep;
  // From the last month back to this one: who buys then gets the rent of the month and sells at the price of the next.
  let worth = outlook.after ?? 1;
  for (let ahead = Math.ceil(Math.max(rentLasts, rateBack)) - 1; ahead >= 0; ahead--) {
    const earns = rentYield * (outlook.rentIn?.(ahead) ?? (ahead < rentLasts ? rent : 1)) - upkeep;
    worth = (worth + earns / YEAR) / (1 + (usual + rate(ahead)) / YEAR);
  }
  return Math.max(0, worth);
}

/**
 * The rate path gives an average. Recover each month's forward change by differencing adjacent cumulative means.
 * As in ratePath, only the temporary part fades at the speed at which slumps end here.
 */
export function expectedHome(
  facts: HomeFacts,
  rent: number,
  lasting: number,
  fadeMonths: number,
  years: number,
  path?: ExpectedNow,
) {
  const end = Math.max(1, Math.round(years * YEAR));
  const sum = (m: number): number =>
    m && path ? m * (path.rateMoved(m / YEAR) - path.inflationMoved(m / YEAR)) : 0;
  // Build forward, as the expected path fills its months in order.
  const forward = new Float64Array(end);
  let before = 0;
  for (let m = 0; m < end; m++) {
    const total = sum(m + 1);
    forward[m] = total - before;
    before = total;
  }
  const rentIn = (m: number) => 1 + lasting + (rent - 1 - lasting) * Math.exp(-m / fadeMonths);
  const after = Math.max(0, 1 + (lasting * facts.rentYield) / (facts.rentYield - facts.upkeep));
  const common = { rent, rentLasts: end, rentIn, after, rateBack: end };
  const byRent = worthOf(facts, { ...common, rate: () => 0 });
  const worth = path ? worthOf(facts, { ...common, rate: m => forward[m]! }) : byRent;
  return { byRent, worth };
}

export interface Homes {
  readonly facts: HomeFacts;
  /** Rent of a new lease against the start, from what each fifth has after tax and inflation. Every home counts, lived in by its owner or not. */
  newRent(incomes: ArrayLike<number>, follow: number): number;
}

/** What is known of the homes of a country, or undefined where nobody says what they bring in rent or what their upkeep takes. */
export function homesOf(country: Country, inputs = readFacts(country)): Homes | undefined {
  const rentYield = factOf(country, 'home_rent_yield')?.value;
  const upkeep = factOf(country, 'home_upkeep_share')?.value;
  if (rentYield === undefined || upkeep === undefined || rentYield <= upkeep) {
    return undefined;
  }
  const share = (...at: ['consumption_share_by_band' | 'spending_share_by_band', string]): number =>
    Math.max(0, inputs.or(0, ...at));
  // How much of all homes each fifth lives in: by what it spends on housing.
  const parts = FIFTHS.map((_, q) =>
    [`d${2 * q + 1}`, `d${2 * q + 2}`].reduce(
      (sum, band) =>
        sum +
        share('consumption_share_by_band', band) *
          share('spending_share_by_band', `${band}|${RENT}`),
      0,
    ),
  );
  const all = parts.reduce((a, b) => a + b, 0);
  if (!all) {
    return undefined;
  }
  const weights = parts.map(part => part / all);
  return {
    facts: { rentYield, upkeep },
    newRent: (incomes, follow) =>
      1 +
      weights.reduce(
        (sum, weight, q) => sum + weight * (Math.max(0, incomes[q]!) ** follow - 1),
        0,
      ),
  };
}
