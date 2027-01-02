/**
 * What a worker is owed when a place closes, one kind of claim at a time. Pay for work already done, pay through a notice that is worked,
 * pay instead of a notice and severance are different claims, and what was paid is owed no more. What nobody knows stays unknown and is
 * never 0. In months of pay. See docs/model/closure-claims.md.
 */
import { factOf, type Country, type IndicatorId } from '../../contract';
import { monthsByLaw } from './leftUnpaid';

const TENURES = ['y1', 'y5', 'y10'] as const;
/** `undefined` where the law isn't in the data. 0 is what a law says. */
type Months = number | undefined;

export interface LawAtClosure {
  readonly notice: Months;
  readonly severance: Months;
  /** Years in the job that both were read at, and where that is from. */
  readonly tenure:
    { readonly years: number; readonly from: 'the average here' | 'given' } | undefined;
}

/** Notice and severance apart, after `years` in the job or as long as people stay here on average. */
export function lawAtClosure(country: Country, years?: number): LawAtClosure {
  const average = factOf(country, 'job_tenure_years')?.value;
  const stayed = years ?? average;
  const after = (id: IndicatorId): Months => {
    const [one, five, ten] = TENURES.map(tenure => factOf(country, id, tenure)?.value);
    if (one === undefined || five === undefined || ten === undefined) {
      return undefined;
    }
    if (one === five && five === ten) {
      return one;
    }
    return stayed === undefined ? undefined : monthsByLaw(stayed, [one, five, ten]);
  };
  return {
    notice: after('notice_months'),
    severance: after('severance_months'),
    tenure:
      stayed === undefined
        ? undefined
        : { years: stayed, from: years === undefined ? 'the average here' : 'given' },
  };
}

export type ClaimKind =
  'wages for work done' | 'wages through the notice' | 'pay instead of notice' | 'severance';
export const CLAIM_KINDS: readonly ClaimKind[] = [
  'wages for work done',
  'wages through the notice',
  'pay instead of notice',
  'severance',
];
/** Who goes on with the place decides whether notice and severance are due at all. */
export type Proceeding = 'closes' | 'a new owner runs it on';
export interface AtClosure {
  readonly proceeding: Proceeding;
  /** Months of pay for work before the notice. Leave it out where nobody knows: it isn't 0. */
  readonly workDone?: number;
  /** Months of the notice that were worked. The rest is due as pay instead. */
  readonly noticeServed: number;
  /** Months of pay that already reached the worker, by what they were for. */
  readonly paid?: Readonly<Partial<Record<ClaimKind, number>>>;
}
export interface ClaimLine {
  readonly kind: ClaimKind;
  /** From work that was done, or from the law alone. */
  readonly basis: 'earned' | 'statutory';
  readonly due: Months;
  readonly paid: number;
  readonly open: Months;
}
export interface ClaimsAtClosure {
  readonly proceeding: Proceeding;
  readonly tenure: LawAtClosure['tenure'];
  readonly lines: readonly ClaimLine[];
  /** All that is known to be open. With something in `unknown` the worker may be owed more. */
  readonly open: number;
  readonly unknown: readonly ClaimKind[];
}

export function claimsAtClosure(law: LawAtClosure, at: AtClosure): ClaimsAtClosure {
  const numbers = [at.workDone ?? 0, at.noticeServed, ...Object.values(at.paid ?? {})];
  if (!numbers.every(months => months >= 0 && Number.isFinite(months))) {
    throw new Error(`Months of pay can't be ${numbers.join(', ')}`);
  }
  if (law.notice !== undefined && at.noticeServed > law.notice) {
    // Who works longer than the law asks earns wages for work, and no second notice.
    throw new Error(
      'More of the notice was worked than the law gives. Count the rest as work done',
    );
  }
  const ends = at.proceeding === 'closes';
  const due: Readonly<Record<ClaimKind, Months>> = {
    'wages for work done': at.workDone,
    'wages through the notice': at.noticeServed,
    'pay instead of notice': ends ? law.notice && law.notice - at.noticeServed : 0,
    severance: ends ? law.severance : 0,
  };
  const lines = CLAIM_KINDS.map((kind): ClaimLine => {
    const [owed, paid] = [due[kind], at.paid?.[kind] ?? 0];
    return {
      kind,
      basis: kind.startsWith('wages') ? 'earned' : 'statutory',
      due: owed,
      paid,
      // Too much of one claim pays for no other: that would need a rule of the country.
      open: owed === undefined ? undefined : Math.max(0, owed - paid),
    };
  });
  return {
    proceeding: at.proceeding,
    tenure: law.tenure,
    lines,
    open: lines.reduce((sum, { open }) => sum + (open ?? 0), 0),
    unknown: lines.filter(({ open }) => open === undefined).map(({ kind }) => kind),
  };
}
