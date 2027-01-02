/**
 * Dated rules of single countries for what workers are owed at a failure, applied to a made-up estate. Examples: no run reads them. What was
 * not read at its source, or not on that day, is unknown and gets bounds (estate.ts) in place of a rank. See docs/model/claim-examples.md.
 */
import { CLASSES, type ClaimClass, type EstateClaim, type Rank } from './estate';
import type { ClaimKind } from './closureClaims';
import { checkClaim, type Cover, type FundRule, type WorkerClaim } from './wageFund';

export interface RankRule {
  readonly claim: ClaimKind;
  readonly class: ClaimClass;
  /** Days such as 2026-08-20, both included. A rule without a first day holds for none. */
  readonly from?: string;
  readonly until?: string;
  /** For each worker, in the money of the country. Claims with the same `together` share it. */
  readonly upTo?: number;
  /** A particular earning period whose eligible amount cannot be inferred from months of pay. */
  readonly earnedIn?: string;
  readonly together?: string;
  readonly monthsAtMost?: number;
  /** Where the part beyond the limit stands. */
  readonly rest?: ClaimClass;
  readonly when: string;
  readonly source?: string;
  readonly amountSource?: string;
  readonly where: string;
}
export interface FundExample {
  readonly payer: string;
  readonly events: readonly string[];
  readonly from?: string;
  readonly until?: string;
  readonly covers: readonly Cover[];
  readonly askWithin?: number;
  readonly askSince?: FundRule['askSince'];
  readonly paysAfter?: number;
  readonly recovers: FundRule['recovers'];
  readonly source: string;
  readonly where: string;
  readonly note: string;
}
export interface ClaimExample {
  readonly iso3: string;
  /** All inputs and ceilings in this example use the same local money. */
  readonly currency: string;
  readonly status: string;
  readonly shows: string;
  readonly ranks: readonly RankRule[];
  readonly fund: FundExample | null;
  readonly fundNote?: string;
}

const holds = ({ from, until }: { readonly from?: string; readonly until?: string }, day: string) =>
  from !== undefined && from <= day && (until === undefined || day <= until);

/** The estate has a pledged building and free things. Only what comes before pledges is paid from the first. */
export const PLEDGED = 'pledged';
export const FREE = 'free';
function ranksOf(of: ClaimClass): Readonly<Record<string, Rank>> {
  if (of === 'unclassified') {
    return { [PLEDGED]: 'unknown', [FREE]: 'unknown' };
  }
  const rank = CLASSES.indexOf(of);
  return of === 'before pledges' ? { [PLEDGED]: rank, [FREE]: rank } : { [FREE]: rank };
}
/** A lender with a pledge: first in its things after what comes before pledges, and for the rest like everybody. */
export const PLEDGE_RANKS: Readonly<Record<string, Rank>> = {
  [PLEDGED]: CLASSES.indexOf('before pledges') + 1,
  [FREE]: CLASSES.indexOf('ordinary'),
};

/** Amount actually earned in the rank's window, supplied for this dated example only. */
interface DatedClaim extends WorkerClaim {
  readonly earnedInWindow?: number;
}

/** The claims of `workers` alike workers, each split at the limit of its rank. */
export function claimsOn(
  example: ClaimExample | undefined,
  day: string,
  claims: readonly DatedClaim[],
  workers: number,
): readonly EstateClaim[] {
  if (!Number.isSafeInteger(workers) || workers < 0) {
    throw new Error('Use a whole number of workers');
  }
  if (new Set(claims.map(c => c.kind)).size !== claims.length) {
    throw new Error('Duplicate claim');
  }
  const used = new Map<string, number>();
  return claims.flatMap(claim => {
    checkClaim(claim);
    const { kind, owed, months, earnedInWindow } = claim;
    if (earnedInWindow !== undefined && !(earnedInWindow >= 0 && earnedInWindow <= owed)) {
      throw new Error('The amount in the period must be part of this claim');
    }
    const rules = example?.ranks.filter(rule => rule.claim === kind && holds(rule, day)) ?? [];
    if (rules.length > 1) {
      throw new Error(`${example!.iso3} has two ranks for ${kind} on ${day}`);
    }
    const [rule] = rules;
    if (
      !rule ||
      (rule.earnedIn && earnedInWindow === undefined) ||
      (!months && rule.monthsAtMost !== undefined && owed > 0)
    ) {
      return [{ id: kind, owed: owed * workers, ranks: ranksOf('unclassified') }];
    }
    const name = rule.together ?? kind;
    const byMoney = (rule.upTo ?? Infinity) - (used.get(name) ?? 0);
    const byMonths =
      months > 0 ? owed * Math.min(1, (rule.monthsAtMost ?? Infinity) / months) : owed;
    const inTime = rule.earnedIn ? earnedInWindow! : owed;
    const within = Math.max(0, Math.min(inTime, byMoney, byMonths));
    used.set(name, (used.get(name) ?? 0) + within);
    return [
      { id: kind, owed: within * workers, ranks: ranksOf(rule.class) },
      ...(owed > within
        ? [
            {
              id: `${kind}, beyond the limit`,
              owed: (owed - within) * workers,
              ranks: ranksOf(rule.rest ?? 'unclassified'),
            },
          ]
        : []),
    ];
  });
}

/** The fund's rule on a day, or why there is none. */
export function fundOn(
  example: ClaimExample | undefined,
  day: string,
): FundRule | { readonly why: string } {
  if (!example) {
    return { why: 'Nobody has looked this country up' };
  }
  if (!example.fund) {
    return { why: example.fundNote ?? 'No fund is known' };
  }
  const { fund } = example;
  if (!holds(fund, day)) {
    return { why: 'The rule that we read did not hold on that day, or we don’t know' };
  }
  return { ...fund, askWithin: fund.askWithin, paysAfter: fund.paysAfter };
}
