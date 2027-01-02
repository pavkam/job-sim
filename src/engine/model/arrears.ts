/**
 * What the law lets a lender do when a home loan isn't paid, and how long cases took. A rule says from when a step is allowed. It doesn't
 * say that the step follows, and no rule here is a time to the sale. No run reads this file. See docs/model/arrears.md.
 */
import { firstDay, type Day } from './homeAssessment';

const DAY = 86_400_000;
const daysFrom = (from: Day, to: Day): number =>
  Math.round((Date.parse(firstDay(to)) - Date.parse(firstDay(from))) / DAY);
/** The same day of the next month, or its last day where it has no such day. */
function monthAfter(day: Day): string {
  const [year = 0, month = 1, date = 1] = firstDay(day).split('-').map(Number);
  const last = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return new Date(Date.UTC(year, month, Math.min(date, last))).toISOString().slice(0, 10);
}

/** United States, Regulation X, for loans on a main home. */
export interface FilingRule {
  /** The first notice or filing needs more days behind than this. */
  readonly daysBehind: number;
  /** A complete request for help stops a sale if it comes more days than this before it. */
  readonly daysBeforeSale: number;
}
export interface FilingCase {
  /** When each payment that is still unpaid was due. A payment that was made up is no longer among them. */
  readonly unpaid: readonly Day[];
  readonly on: Day;
  /** The home was sold or passed on against the contract, or another lender with a claim on it has begun a case. */
  readonly otherGround?: 'sold against the contract' | 'joins another lender';
  /** A complete request for help came before the first filing, and it isn't decided. */
  readonly requestOpen?: boolean;
  /** Lenders with few loans keep the first wait, but not every later rule. */
  readonly smallServicer?: boolean;
  /** They keep to a plan that was agreed. */
  readonly keepsToPlan?: boolean;
}

/** Days since the oldest payment that is still unpaid fell due. 0 on that day, and nothing where all is paid. */
export function daysBehind(unpaid: readonly Day[], on: Day): number | undefined {
  const due = unpaid.map(firstDay).filter(day => day <= firstDay(on));
  return due.length === 0 ? undefined : Math.max(...due.map(day => daysFrom(day, on)));
}
/** Whether the first notice or filing of a foreclosure is allowed by the federal rule. State law can ask for more. */
export function mayFile(one: FilingCase, rule: FilingRule): boolean {
  const behind = daysBehind(one.unpaid, one.on);
  const waited = behind !== undefined && behind > rule.daysBehind;
  const helped = one.requestOpen === true && !one.smallServicer;
  return (waited || one.otherGround !== undefined) && !helped && !one.keepsToPlan;
}
export interface SaleCase {
  readonly filed: Day;
  readonly requested: Day;
  readonly sale: Day;
  /** The request was refused for good, turned down by the borrower, or its plan was broken. */
  readonly decided: boolean;
  readonly smallServicer?: boolean;
}
/** Whether a complete request for help that came after the filing stops the sale for now. */
export const requestStopsSale = (one: SaleCase, rule: FilingRule): boolean =>
  !one.smallServicer &&
  !one.decided &&
  daysFrom(one.filed, one.requested) >= 0 &&
  daysFrom(one.requested, one.sale) > rule.daysBeforeSale;

/** Spain, article 693 of the Civil Procedure Act and article 24 of Law 5/2019. */
export interface ClaimRule {
  /** Unpaid months from which the overdue part alone can be claimed. */
  readonly overdueMonths: number;
  /** For the whole loan: what is unpaid, as a share of what was lent, or so many months unpaid. */
  readonly firstHalf: { readonly share: number; readonly months: number };
  readonly secondHalf: { readonly share: number; readonly months: number };
}
export interface ClaimCase {
  readonly lent: number;
  /** All instalments that are due and unpaid, in money, and how many. */
  readonly overdue: number;
  readonly instalments: number;
  /** Months that one instalment pays for: 1, or 3 where it is paid each quarter. */
  readonly monthsEach: number;
  /** When the payments stopped, in months since the loan began, and how long the loan runs. */
  readonly stoppedAt: number;
  readonly term: number;
  /** The written demand that gives at least a month and warns that the whole loan will be claimed. */
  readonly demanded?: Day;
  readonly on: Day;
}
export const mayClaimOverdue = (one: ClaimCase, rule: ClaimRule): boolean =>
  one.instalments * one.monthsEach >= rule.overdueMonths;

/** What still stands between the lender and a claim for the whole loan. An empty list means that nothing in article 24 does. */
export function beforeWholeClaim(one: ClaimCase, rule: ClaimRule): readonly string[] {
  const { lent, overdue, instalments, monthsEach, stoppedAt, term, demanded, on } = one;
  if (!(lent > 0) || !(term > 0) || !(overdue >= 0) || !(instalments >= 0) || !(monthsEach > 0)) {
    throw new Error('A claim needs a loan, its term and what is unpaid');
  }
  const meets = ({ share, months }: ClaimRule['firstHalf']) =>
    overdue / lent >= share || instalments * monthsEach >= months;
  const [early, late] = [meets(rule.firstHalf), meets(rule.secondHalf)];
  // The law names two halves and not the day between them.
  const middle = stoppedAt * 2 === term;
  const enough = stoppedAt * 2 < term ? early : late;
  const missing: string[] = [];
  if (instalments === 0) {
    missing.push('nothing is overdue');
  } else if (middle && early !== late) {
    missing.push('unclear: the payments stopped exactly at half of the term');
  } else if (!enough) {
    missing.push('too little is overdue');
  }
  if (demanded === undefined) {
    missing.push('no demand with a month to pay');
  } else if (firstDay(on) < monthAfter(demanded)) {
    missing.push('the month to pay is not over');
  }
  return missing;
}

/** Steps on the way, where cases get that far. Countries order them differently. */
export type Milestone =
  | 'first missed payment'
  | 'missed payment after a demand'
  | 'broken agreement'
  | 'claim in court'
  | 'request for an auction'
  | 'order to begin the sale'
  | 'contract with a broker'
  | 'home taken back'
  | 'sale'
  | 'money shared out';

/** How long something took, or has to take, between two steps. */
export interface StepTime {
  readonly id: string;
  readonly iso3: string;
  readonly place: string;
  readonly from: Milestone;
  readonly to: Milestone | 'next step allowed';
  readonly months?: number;
  /** A law or a contract sets a wait. A court or an office counted cases. Somebody who works with them told of their own. */
  readonly kind: 'rule' | 'counted' | 'told';
}
/** Months from the first missed payment to the sale. Nothing else may take their place, and two intervals don't add up to them. */
export const monthsToSaleBy = (seen: StepTime): number | undefined =>
  seen.kind === 'counted' && seen.from === 'first missed payment' && seen.to === 'sale'
    ? seen.months
    : undefined;
export const monthsOfWeeks = (weeks: number): number => (weeks * 7) / (365.25 / 12);
