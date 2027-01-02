/**
 * A fund that pays workers when their employer can't, up to what its law covers, and then asks the estate for it in their place. What it pays
 * is money for households and a cost to the fund, and it makes the company's things worth no more. See docs/model/wage-fund.md.
 */
import type { ClaimKind } from './closureClaims';
import { shareOut, type EstateClaim, type Pool, type Rank } from './estate';

/** What is covered, for each worker. Kinds in one cover share its limits. Leave a limit out where the law sets none. */
export interface Cover {
  readonly kinds: readonly ClaimKind[];
  readonly monthsAtMost?: number;
  /** In the money of the country. `unknown`: the law has a limit that we don't have. */
  readonly monthlyAtMost?: number | 'unknown';
  readonly totalAtMost?: number | 'unknown';
}
export interface FundRule {
  /** Who pays in the end, such as all employers by a levy. */
  readonly payer: string;
  readonly events: readonly string[];
  readonly covers: readonly Cover[];
  /** The starting day of the filing window can differ from the date of the failure. */
  readonly askSince?: 'job ended' | 'event';
  /** Months in which a worker has to ask. Undefined where we don't know. */
  readonly askWithin: number | undefined;
  /** Months from asking to the money. Undefined where nobody publishes it. It isn't at once then. */
  readonly paysAfter: number | undefined;
  /** What the fund can ask of the estate: as the workers would, in a rank of its own, or nothing. */
  readonly recovers: 'in their place' | { readonly ranks: EstateClaim['ranks'] } | 'nothing';
}
export interface WorkerClaim {
  readonly kind: ClaimKind;
  readonly owed: number;
  /** Months of pay that it stands for. */
  readonly months: number;
}
export interface Request {
  readonly event: string;
  /** Delay since the qualifying event. Used for payment dates even when the filing clock differs. */
  readonly askedAfter: number;
  readonly monthsSinceJobEnded?: number;
  /** Turned down for a reason of its own, such as a manager who is left out. */
  readonly refused?: string;
}
export type Advance =
  | {
      readonly is: 'paid';
      /** For each worker, by kind. */
      readonly byKind: Readonly<Partial<Record<ClaimKind, number>>>;
      readonly sum: number;
      /** Months after the event, or `unknown`. */
      readonly month: number | 'unknown';
    }
  | { readonly is: 'not paid'; readonly why: string }
  | { readonly is: 'unknown'; readonly why: string };

function nonnegative(...numbers: (number | undefined | 'unknown')[]) {
  for (const n of numbers) {
    if (typeof n === 'number' && (!Number.isFinite(n) || n < 0)) {
      throw new Error('Amounts and delays must be finite and at least zero');
    }
  }
}

export function checkClaim({ owed, months }: WorkerClaim) {
  nonnegative(owed, months);
}

/** What the fund pays one worker. A month that it covers is paid up to the monthly limit, and no claim is covered twice. */
export function advanceFor(rule: FundRule, claims: readonly WorkerClaim[], ask: Request): Advance {
  nonnegative(ask.askedAfter, ask.monthsSinceJobEnded, rule.askWithin, rule.paysAfter);
  if (ask.refused !== undefined) {
    return { is: 'not paid', why: ask.refused };
  }
  if (!rule.events.includes(ask.event)) {
    return { is: 'not paid', why: `The fund doesn't pay after: ${ask.event}` };
  }
  const elapsed = rule.askSince === 'job ended' ? ask.monthsSinceJobEnded : ask.askedAfter;
  if (rule.askWithin !== undefined && elapsed === undefined) {
    return { is: 'unknown', why: 'The date the job ended is missing' };
  }
  if (rule.askWithin !== undefined && elapsed !== undefined && elapsed > rule.askWithin) {
    return { is: 'not paid', why: 'Asked too late' };
  }
  const open = new Map<ClaimKind, number>();
  for (const claim of claims) {
    checkClaim(claim);
    const { kind, owed } = claim;
    if (open.has(kind)) {
      throw new Error(`${kind} stands there twice`);
    }
    open.set(kind, owed);
  }
  const byKind: Partial<Record<ClaimKind, number>> = {};
  for (const cover of rule.covers) {
    nonnegative(cover.monthsAtMost, cover.monthlyAtMost, cover.totalAtMost);
    const {
      kinds,
      monthsAtMost = Infinity,
      monthlyAtMost = Infinity,
      totalAtMost = Infinity,
    } = cover;
    const here = claims.filter(({ kind }) => kinds.includes(kind) && open.get(kind)! > 0);
    if (!monthsAtMost || !monthlyAtMost || !totalAtMost) {
      continue;
    }
    if (here.length > 0 && (monthlyAtMost === 'unknown' || totalAtMost === 'unknown')) {
      return { is: 'unknown', why: 'The law has a limit in money that we don’t have' };
    }
    let months = monthsAtMost;
    let money = Number(totalAtMost);
    for (const { kind, owed, months: stands } of here) {
      if (!money || !months) {
        break;
      }
      if (!stands && (monthsAtMost !== Infinity || monthlyAtMost !== Infinity)) {
        return { is: 'unknown', why: 'The claim has no duration for the monthly limit' };
      }
      const covered = Math.min(stands, months);
      const byMonths = stands > 0 ? Math.min(owed / stands, Number(monthlyAtMost)) * covered : owed;
      const pays = Math.min(byMonths, money, open.get(kind)!);
      months -= covered;
      money -= pays;
      open.set(kind, open.get(kind)! - pays);
      if (pays > 0) {
        byKind[kind] = (byKind[kind] ?? 0) + pays;
      }
    }
  }
  const sum = Object.values(byKind).reduce((all, one) => all + one, 0);
  return sum > 0
    ? {
        is: 'paid',
        byKind,
        sum,
        month: rule.paysAfter === undefined ? 'unknown' : ask.askedAfter + rule.paysAfter,
      }
    : { is: 'not paid', why: 'The fund covers none of these claims' };
}

/** Money that reaches workers, by where from and when in months after the event. */
export interface Arrival {
  readonly from: 'the fund' | 'the estate';
  readonly amount: number;
  readonly month: number | 'unknown';
}
export interface WithFund {
  readonly toWorkers: readonly Arrival[];
  readonly fund: { readonly paid: number; readonly gotBack: number; readonly cost: number };
  /** What workers never get, and what every other claim loses. */
  readonly workersLose: number;
  readonly othersLose: Readonly<Record<string, number>>;
  readonly left: number;
}
const FUND = 'the fund';

/**
 * The workers' claim shrinks by what the fund paid, and the fund stands beside them with that part. So no dollar is asked for twice. With
 * `advanced` 0, as after a refusal, this is the estate alone.
 */
export function settleWithFund(
  {
    pools,
    workers,
    others,
    estatePaysAfter,
  }: {
    readonly pools: readonly Pool[];
    readonly workers: EstateClaim;
    readonly others: readonly EstateClaim[];
    readonly estatePaysAfter: number | undefined;
  },
  {
    advanced,
    month,
    recovers,
  }: {
    readonly advanced: number;
    readonly month: number | 'unknown';
    readonly recovers: FundRule['recovers'];
  },
): WithFund {
  nonnegative(advanced, month, estatePaysAfter, workers.owed);
  if (!(advanced >= 0 && advanced <= workers.owed)) {
    throw new Error(`The fund can't pay ${advanced} of ${workers.owed}`);
  }
  const ranks: Readonly<Record<string, Rank>> =
    recovers === 'in their place' ? workers.ranks : recovers === 'nothing' ? {} : recovers.ranks;
  const { paid, open, left } = shareOut(pools, [
    { ...workers, owed: workers.owed - advanced },
    { id: FUND, owed: advanced, ranks },
    ...others,
  ]);
  const gotBack = paid[FUND]!;
  return {
    toWorkers: [
      ...(advanced > 0 ? [{ from: 'the fund' as const, amount: advanced, month }] : []),
      ...(paid[workers.id]! > 0
        ? [
            {
              from: 'the estate' as const,
              amount: paid[workers.id]!,
              month: estatePaysAfter ?? ('unknown' as const),
            },
          ]
        : []),
    ],
    fund: { paid: advanced, gotBack, cost: advanced - gotBack },
    workersLose: open[workers.id]!,
    othersLose: Object.fromEntries(others.map(({ id }) => [id, open[id]!])),
    left,
  };
}

/** What workers have by a month. What comes on an unknown day is told apart and is not counted as there. */
export function inHandBy(
  arrivals: readonly Arrival[],
  month: number,
): { readonly there: number; readonly someday: number } {
  const sum = (of: readonly Arrival[]) => of.reduce((all, { amount }) => all + amount, 0);
  return {
    there: sum(arrivals.filter(one => one.month !== 'unknown' && one.month <= month)),
    someday: sum(arrivals.filter(one => one.month === 'unknown')),
  };
}
