/**
 * What tenants pay, and what it moves: what they save on rent they can spend on something else, their landlords have as much less
 * after tax, and the state gets less tax on it. The homes are there all the same, so no work and no output goes with it. Owners who
 * live in their own home pay nobody. See docs/model/equations.md, Rents.
 */
import { readFacts } from './readFacts';
import { factOf, type Country } from '../../contract';
import type { Effects } from './effects';
import { sumOf } from './numbers';
import { beginRents, settle, type LeaseRule, type Settled } from './rents';
import type { Start } from './start';

export const FIFTHS = ['q1', 'q2', 'q3', 'q4', 'q5'] as const;
const YEAR = 12;

export interface TenantsSetup {
  /** What the tenants of each fifth of incomes pay to landlords who follow the market, dollars a year at the start. */
  readonly paid: readonly number[];
  /** What they spend of a dollar more, and what landlords do. */
  readonly spend: readonly number[];
  readonly landlordsSpend: number;
  /** Tax on a dollar of rent. */
  readonly tax: number;
  /** How the rent of a new lease moves with the income of those who live there, both after inflation. */
  readonly follow: number;
  readonly leases: Settled;
}

/** Changes since the start, dollars a year at prices of the start. */
export interface RentNow {
  /** Rent of each fifth against the start, after inflation. */
  readonly rents: ArrayLike<number>;
  /** What tenants pay less. Below 0 where they pay more. */
  readonly saved: number;
  /** What landlords have less after tax, and what the state gets less in tax on it. The two add up to what tenants save. */
  readonly landlordsLose: number;
  readonly taxLost: number;
  /** What tenants spend more on something else, and landlords less. */
  readonly tenantsSpend: number;
  readonly landlordsCut: number;
}

/** What rents did, by month, index 0 is the start. */
export interface RentsByMonth {
  /** Rent of each fifth against the start, after inflation. */
  readonly fifths: readonly Float64Array[];
  readonly saved: Float64Array;
  readonly landlordsLose: Float64Array;
  readonly taxLost: Float64Array;
}

/** Where nobody knows who rents, no rent moves. */
export const NO_RENT: RentNow = {
  rents: [1, 1, 1, 1, 1],
  saved: 0,
  landlordsLose: 0,
  taxLost: 0,
  tenantsSpend: 0,
  landlordsCut: 0,
};

export interface Tenants {
  /** What they all pay to landlords who follow the market, dollars a year at the start. */
  readonly pay: number;
  /** `incomes`: what each fifth has after tax and inflation, against the start. `priceLevel`: prices against those without a shock. */
  step(incomes: ArrayLike<number>, priceLevel: number): void;
  now(): RentNow;
}

export function beginTenants(setup: TenantsSetup): Tenants {
  const { paid, spend, landlordsSpend, tax, follow } = setup;
  const rents = new Float64Array(paid.length).fill(1);
  const fresh = new Float64Array(paid.length);
  const leases = beginRents(setup.leases, paid.length);
  let now: RentNow = {
    rents,
    saved: 0,
    landlordsLose: 0,
    taxLost: 0,
    tenantsSpend: 0,
    landlordsCut: 0,
  };
  return {
    pay: sumOf(paid),
    step(incomes, priceLevel) {
      // The homes stay, so a new lease brings what those who live there can pay: their income, in money.
      for (let q = 0; q < fresh.length; q++) {
        fresh[q] = Math.max(0, incomes[q]!) ** follow * priceLevel;
      }
      const inMoney = leases(fresh, priceLevel);
      let saved = 0;
      let tenantsSpend = 0;
      for (let q = 0; q < rents.length; q++) {
        rents[q] = inMoney[q]! / priceLevel;
        const less = paid[q]! * (1 - rents[q]!);
        saved += less;
        tenantsSpend += less * spend[q]!;
      }
      const taxLost = tax * saved;
      const landlordsLose = saved - taxLost;
      now = {
        rents,
        saved,
        landlordsLose,
        taxLost,
        tenantsSpend,
        landlordsCut: landlordsLose * landlordsSpend,
      };
    },
    now: () => now,
  };
}

const RULES: Readonly<Record<string, LeaseRule>> = {
  prices: 'prices',
  steps: 'steps',
  local_level: 'local_level',
  contract_end: 'contract_end',
  landlord: 'landlord',
  // Rents by cost or by another rule: nobody says how fast they move, so they keep up with prices.
  costs: 'prices',
  other: 'prices',
};

/** The leases of a country. Undefined where nobody knows how often tenants move or by what rule a running rent moves. */
function leasesOf(country: Country): Settled | undefined {
  const fact = (...at: Parameters<typeof factOf> extends [Country, ...infer Rest] ? Rest : never) =>
    factOf(country, ...at)?.value;
  const moved = fact('tenants_moved_share');
  const rules: Partial<Record<LeaseRule, number>> = {};
  let all = 0;
  for (const [id, rule] of Object.entries(RULES)) {
    const share = Math.max(0, fact('rent_running_rule', id) ?? 0);
    rules[rule] = (rules[rule] ?? 0) + share;
    all += share;
  }
  if (moved === undefined || all === 0) {
    return undefined;
  }
  return settle({
    rules: Object.fromEntries(Object.entries(rules).map(([rule, share]) => [rule, share / all])),
    moved: Math.min(1, Math.max(0, moved)),
    contractMonths: Math.max(1, Math.round(fact('rent_contract_months') ?? YEAR)),
    levelMonths: fact('rent_level_months') ?? 0,
    mostIn3Years: fact('rent_rise_cap_3y') ?? Infinity,
    usual: (1 + Math.max(0, fact('inflation_expected') ?? 0)) ** (1 / YEAR),
  });
}

/** The leases hang on facts alone, so all runs of a range share them. */
const leasesBefore = new WeakMap<Country, Settled | 'unknown'>();
function leasesAtStart(country: Country): Settled | undefined {
  const leases = leasesBefore.get(country) ?? leasesOf(country) ?? 'unknown';
  leasesBefore.set(country, leases);
  return leases === 'unknown' ? undefined : leases;
}

/** The tenants of a country, or undefined where its facts don't say who rents. Then no rent moves there, and nobody is said to gain. */
export function tenantsOf(
  country: Country,
  start: Start,
  effects: Effects,
  inputs = readFacts(country),
): Tenants | undefined {
  const leases = leasesAtStart(country);
  if (!leases) {
    // Without terms for leases none of the market-rent channel is active.
    if (inputs.optionalFact('tenants_moved_share') === undefined) {
      inputs.missing('tenants_moved_share', 'market rents do not change');
    } else {
      inputs.missing('rent_running_rule', 'market rents do not change');
    }
    return undefined;
  }
  // Lease tables are sparse. If the reported shares fail to cover the
  // stock, the reported rules are normalized over the leases observed.
  const shareKnown = Object.keys(RULES).reduce(
    (sum, id) => sum + (inputs.optionalFact('rent_running_rule', id) ?? 0),
    0,
  );
  if (shareKnown < 1) {
    inputs.missing('rent_running_rule', 'the mix of rules among leases reported');
  }
  if (inputs.optionalFact('rent_contract_months') === undefined) {
    inputs.missing('rent_contract_months', YEAR);
  }
  if (inputs.optionalFact('rent_level_months') === undefined) {
    inputs.missing('rent_level_months', 0);
  }
  const share = (
    ...at: Parameters<typeof factOf> extends [Country, ...infer Rest] ? Rest : never
  ) => Math.max(0, inputs.or(0, ...at));
  const bandsOf = (q: number): [string, string] => [`d${2 * q + 1}`, `d${2 * q + 2}`];
  // The national accounts say how much rent the country pays, as they do for all it spends. Surveys count less spending, so they only
  // say how it falls on the fifths.
  const all = start.consumption * share('actual_rent_share');
  const parts = FIFTHS.map(
    (id, q) =>
      share('actual_rent_share_by_income', id) *
      bandsOf(q).reduce((sum, band) => sum + share('consumption_share_by_band', band), 0),
  );
  const sum = parts.reduce((a, b) => a + b, 0);
  const paid = FIFTHS.map((id, q) => {
    const market = share('home_tenure_by_income', id, 'rent_market');
    const reduced = share('home_tenure_by_income', id, 'rent_reduced');
    // Reduced rents are set by law or by who owns the home, not by what tenants can pay. No source tells the two apart in money, so
    // they count by homes, which leaves the market a little too small.
    const byMarket = market > 0 ? market / (market + reduced) : 0;
    return sum > 0 ? (all * parts[q]! * byMarket) / sum : 0;
  });
  if (!paid.some(one => one > 0)) {
    return undefined;
  }
  return beginTenants({
    paid,
    spend: FIFTHS.map(
      (_, q) => bandsOf(q).reduce((sum, band) => sum + effects.ofBand('mpc_by_band', band), 0) / 2,
    ),
    // Rent is income from what someone owns, as dividends are, and is spent alike.
    landlordsSpend: effects.of('mpc_dividends'),
    tax: Math.min(1, start.labourIncome > 0 ? start.taxes.income / start.labourIncome : 0),
    follow: effects.of('rent_new_contract_income'),
    leases,
  });
}
