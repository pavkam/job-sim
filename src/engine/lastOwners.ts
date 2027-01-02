/** An optional estimate of who controls companies. Build once from the complete set of countries, including those outside a run. */
import { WORLD, type Country, type OwnerEstimate } from '../contract';
import { INTERMEDIARIES } from './intermediaries';
import { sumOf } from './model/numbers';

// In the 37 held-out countries the smallest number of investors was seven. See docs/research/last_owners.md.
// The 35th ordered maximum error is a sensitivity allowance, not a probability for a new country.
const MIN_INVESTORS = 7;
const ALLOWANCE = 0.302;

interface Holding {
  readonly investor: string;
  readonly year: number;
  readonly amount: number;
}

export type OwnerPlan = ReadonlyMap<string, OwnerEstimate>;

export function estimateOwners(countries: readonly Country[]) {
  const inward = new Map<string, Holding[]>();
  const observed = new Set<string>();
  const prefix = 'owns_companies_in:';
  for (const { iso3, facts } of countries) {
    if (iso3 === WORLD) {
      continue;
    }
    for (const [key, fact] of Object.entries(facts)) {
      if (key.startsWith('foreign_profit_owner:')) {
        observed.add(iso3);
      }
      if (!key.startsWith(prefix) || !(fact.value > 0)) {
        continue;
      }
      const host = key.slice(prefix.length);
      if (host === 'other' || host === WORLD || host === iso3) {
        continue;
      }
      const positions = inward.get(host) ?? [];
      positions.push({ investor: iso3, year: fact.year, amount: fact.value });
      inward.set(host, positions);
    }
  }

  const investors = new Map(
    [...inward].map(([host, positions]) => {
      const total = sumOf(positions.map(one => one.amount));
      return [host, positions.map(one => ({ ...one, share: one.amount / total }))] as const;
    }),
  );
  const estimates = new Map<string, OwnerEstimate>();
  const comparisons = new Map<
    string,
    { direct: ReadonlyMap<string, number>; step: OwnerEstimate }
  >();
  const tooFew = new Map<string, number>();
  const missing = new Set<string>();
  for (const { iso3 } of countries) {
    if (iso3 === WORLD) {
      continue;
    }
    const direct = investors.get(iso3);
    if (!direct) {
      missing.add(iso3);
      continue;
    }
    if (!observed.has(iso3) && direct.length < MIN_INVESTORS) {
      tooFew.set(iso3, direct.length);
      continue;
    }
    const years = direct.map(one => one.year);
    let residual = 0;
    const shares = new Map<string, number>();
    function pass(owner: string, part: number) {
      if (owner === iso3) {
        residual += part;
      } else {
        shares.set(owner, (shares.get(owner) ?? 0) + part);
      }
    }
    for (const { investor, share } of direct) {
      if (!INTERMEDIARIES.has(investor)) {
        pass(investor, share);
        continue;
      }
      const next = investors.get(investor);
      if (!next) {
        residual += share;
        continue;
      }
      // Never re-enter the loop for a second intermediary. An investment that comes home has no identified foreign owner.
      for (const parent of next) {
        years.push(parent.year);
        pass(parent.investor, share * parent.share);
      }
    }
    const step: OwnerEstimate = {
      quality: 'estimated',
      investors: direct.length,
      firstYear: Math.min(...years),
      lastYear: Math.max(...years),
      residual,
      allowance: ALLOWANCE,
      owners: [...shares]
        .map(([owner, share]) => ({
          iso3: owner,
          share,
          low: Math.max(0, share - ALLOWANCE),
          high: Math.min(1, share + ALLOWANCE),
        }))
        .sort((a, b) => b.share - a.share),
    };
    if (observed.has(iso3)) {
      comparisons.set(iso3, {
        direct: new Map(direct.map(one => [one.investor, one.share])),
        step,
      });
    } else {
      estimates.set(iso3, step);
    }
  }
  return { estimates, comparisons, tooFew, missing };
}
