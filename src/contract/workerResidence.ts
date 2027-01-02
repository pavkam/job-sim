import type { Iso3 } from './ids';

/** Dated observations. Dates are local calendar days in YYYY-MM-DD format.
 * Cases are examples, never weights or transition probabilities for a population. */
export type ResidenceBasis =
  | { readonly kind: 'unknown' | 'independent' }
  | {
      readonly kind: 'nl-skilled';
      readonly heldSince: string;
      readonly validThrough: string;
      readonly exploited?: boolean;
      readonly registeredByEmployer?: string;
    }
  | {
      readonly kind: 'eu-worker';
      readonly employedSince: string;
      readonly involuntary: boolean;
      readonly registeredOn?: string;
    }
  | {
      readonly kind: 'bh-transfer';
      readonly ground:
        | 'expiry'
        | 'employer-cancellation'
        | 'lost-condition'
        | 'conviction'
        | 'violation'
        | 'other';
      readonly noticeAccepted?: boolean;
      readonly periodStarts?: string;
    }
  | {
      readonly kind: 'us-status';
      readonly classification: string;
      readonly validThrough: string;
      readonly usedThisPeriod: boolean;
      readonly dependent?: boolean;
      readonly denied?: boolean;
      readonly shortenedThrough?: string;
    };

/** Insurance at loss. The award is recorded separately from the ordinary
 * eligibility screen. A missing award does not establish a rejected claim. */
export interface DutchInsurance {
  readonly covered: boolean;
  readonly available: boolean;
  readonly incomeLost: boolean;
  readonly weeksOfLast36: number;
  readonly usualHours: number;
  readonly hoursLost: number;
  readonly exception?: boolean;
  readonly award?: { readonly from: string; readonly months: number; readonly stoppedOn?: string };
}
export interface WorkerLoss {
  readonly iso3: Iso3;
  readonly lostOn: string;
  readonly observedOn: string;
  readonly basis: ResidenceBasis;
  readonly reemployedOn?: string;
  readonly revokedOn?: string;
  readonly insurance?: DutchInsurance;
  readonly departed?: {
    readonly on: string;
    readonly destination: 'origin' | 'third-country' | 'unknown';
  };
}

export interface WorkerProtection {
  readonly route: ResidenceBasis['kind'];
  readonly decision:
    | 'unknown'
    | 'independent'
    | 'excluded'
    | 'search'
    | 'registered'
    | 'retained'
    | 'review'
    | 'expired'
    | 'revoked';
  readonly sourceIds: readonly string[];
  readonly starts?: string;
  /** Last day in the example, subject to registration, withdrawal and local decisions. */
  readonly through?: string;
  readonly limitMonths?: 3 | 6;
  readonly permitThrough?: string;
  readonly work?: 'prohibited' | 'separate-authority';
  readonly reason: string;
}
export interface WorkerResidence {
  readonly iso3: Iso3;
  readonly lostOn: string;
  readonly observedOn: string;
  readonly protection: WorkerProtection;
  readonly revokedOn?: string;
  readonly reemployedOn?: string;
  readonly departed?: WorkerLoss['departed'];
  readonly insurance?: {
    readonly usualConditions: 'met' | 'unmet' | 'exception-review';
    readonly available: boolean;
    readonly sourceId: 'nld_ww_conditions';
    readonly award?: {
      readonly from: string;
      readonly through: string;
      readonly months: number;
      readonly inAwardPeriod: boolean;
    };
  };
}
