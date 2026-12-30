/**
 * What the state pays people who were out of work before the shock, against the start, dollars a year. Below 0 once some of them found
 * work: the state saves it, and they no longer have it. One function, so that both sides of the payment are the same amount.
 */
import type { PeopleNow } from './month';

export interface PaidAtStart {
  readonly onBenefits: number;
  readonly benefitPay: number;
  readonly onSupport: number;
  readonly supportPay: number;
}

export const paidBefore = (
  { benefits, support }: PeopleNow['before'],
  start: PaidAtStart,
): number =>
  (benefits - start.onBenefits) * start.benefitPay + (support - start.onSupport) * start.supportPay;
