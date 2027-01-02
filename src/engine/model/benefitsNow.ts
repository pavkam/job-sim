/**
 * What the state pays people this month against the start, dollars a year, and how much less it is where the state cuts all of it. One
 * function for both sides of the payment: what the state keeps is what those who get it no longer have. See docs/model/state-answers.md.
 */
import { beginLastingIncome } from './lastingIncome';
import type { PeopleNow } from './month';
import { sumOf } from './numbers';
import { paidBefore, type PaidAtStart } from './paidBefore';

export interface BenefitsSetup {
  /** All it pays people at the start, pensions among them, dollars a year (welfare_spending). */
  readonly atStart: number;
  /** What one person on benefits gets, by group, and on basic support, dollars a year. */
  readonly benefitPay: readonly number[];
  readonly supportPay: number;
  readonly before: PaidAtStart;
  /** What the chosen answer "longer, higher benefits" pays on top, dollars a year. It is cut with the rest. Without that answer nothing. */
  readonly answered?: ((people: PeopleNow) => number) | undefined;
  /** The part of its money under the rules of the start that everybody still gets, by month (partPaid). */
  readonly part: (month: number) => number;
}

export interface BenefitsNow {
  /** More than at the start by those rules, by reason. */
  readonly more: {
    readonly benefits: number;
    readonly support: number;
    readonly pensions: number;
    readonly disability: number;
    readonly before: number;
  };
  /** What everybody together gets less than that. */
  readonly less: number;
}

export interface Benefits {
  readonly part: (month: number) => number;
  readonly now: (month: number, people: PeopleNow) => BenefitsNow;
}

/** The part that is still paid where the state pays this much less, by month. Nobody pays money back to the state, so it is never below 0. */
export const partPaid =
  (lower: ((month: number) => number) | undefined) =>
  (month: number): number =>
    Math.max(0, 1 - (lower?.(month) ?? 0));

export function beginBenefits(setup: BenefitsSetup): Benefits {
  return {
    part: setup.part,
    now(month, people) {
      const { onPension, pensionPay, onDisability, disabilityPay } = people.leftForGood;
      let benefits = 0;
      for (let g = 0; g < setup.benefitPay.length; g++) {
        benefits +=
          people.onBenefits[g]! * (people.payments?.ordinaryPay[g] ?? setup.benefitPay[g]!);
      }
      const more = {
        benefits,
        support: sumOf(people.onSupport) * setup.supportPay + people.supportInLonger,
        pensions: onPension.reduce((sum, count, g) => sum + count * pensionPay[g]!, 0),
        disability: onDisability.reduce((sum, count, g) => sum + count * disabilityPay[g]!, 0),
        before: paidBefore(people.before, setup.before),
      };
      const by = 1 - setup.part(month);
      return {
        more,
        less:
          by === 0
            ? 0
            : by *
              Math.max(
                0,
                setup.atStart + sumOf(Object.values(more)) + (setup.answered?.(people) ?? 0),
              ),
      };
    },
  };
}

export interface BenefitsSpending {
  /** What they get less this month, dollars a year. */
  readonly less: (month: number, people: PeopleNow) => number;
  /** Months in which most of a change is taken for lasting, as by everybody else. */
  readonly learnMonths: number;
  /** Of a dollar that lasts, what they spend, as people at work do. Without it, as of any dollar. */
  readonly ofLasting: number | undefined;
  /** Of a dollar that may pass, by group. Nobody says who of them gets how much from the state, so the mean counts. */
  readonly ofPassing: readonly number[];
}

/** What those who get money from the state spend more, dollars a year, when it changes what it pays them. Months in order. */
export function beginBenefitsSpending({
  less,
  learnMonths,
  ofLasting,
  ofPassing,
}: BenefitsSpending) {
  const passing = sumOf(ofPassing) / ofPassing.length;
  // Nobody spends more of a dollar that may pass than of one that lasts.
  const lasting = Math.max(ofLasting ?? 0, passing);
  const spends = beginLastingIncome(learnMonths, { lasting, passing });
  // Counted from 0, so that no change has no signed nothing.
  return (month: number, people: PeopleNow): number => spends.step(0 - less(month, people));
}
