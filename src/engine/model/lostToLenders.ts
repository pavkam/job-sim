/**
 * Who loses what lenders don't get back when places of companies run out of money: banks here, lenders abroad and all others here, such
 * as funds and who holds bonds. Only what is beyond a normal month is news to them: the usual losses are in the interest that they ask.
 * A run tells it (lostInRun.ts), and nothing reads it yet. Equations: docs/model/lost-loans.md.
 */
import { lossesOf, type PaidFirst, type Unpaid } from './leftUnpaid';

/** Who lent to companies here, and what they lose of a loan. All are parts, from 0 to 1. */
export interface Lenders {
  /** Of a debt, what lenders don't get back when the place closes. */
  readonly lost: number;
  /** Of what companies owe, what they owe to banks here. */
  readonly byBanks: number;
  /** The same for lenders abroad. Undefined where nobody knows it: they are then counted among the others. */
  readonly fromAbroad?: number | undefined;
}

/** Dollars of a month. Below 0 less is lost than in a normal month. */
export interface LostToLenders {
  readonly banks: number;
  readonly abroad?: number;
  readonly others: number;
}

type Failed = Pick<Unpaid, 'closed' | 'runOn' | 'writtenDown' | 'staff' | 'landlord'>;

/**
 * What all lenders lose this month. Of a place that closes the part `lost`. Of one that a new owner runs on what it can't bear: the rest
 * of that loan is paid on, so `lost` doesn't count there.
 */
export function lostOn(failed: Failed, lost: number, first: PaidFirst = 'lenders'): number {
  return lossesOf(failed, lost, first).lenders + failed.writtenDown;
}

/** What is lost beyond a normal month, by who lent. Every loan is taken to fail as often, whoever gave it. */
export function lostToLenders(
  now: Failed,
  normal: Failed,
  { lost, byBanks, fromAbroad }: Lenders,
): LostToLenders {
  const parts = [lost, byBanks, fromAbroad ?? 0, byBanks + (fromAbroad ?? 0)];
  if (!parts.every(part => part >= 0 && part <= 1 + 1e-12)) {
    throw new Error(`Parts of what is owed can't be ${parts.join(', ')}`);
  }
  const beyond = lostOn(now, lost) - lostOn(normal, lost);
  const banks = beyond * byBanks;
  const abroad = beyond * (fromAbroad ?? 0);
  return {
    banks,
    ...(fromAbroad !== undefined && { abroad }),
    others: beyond - banks - abroad,
  };
}
