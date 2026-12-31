/**
 * What the rule for pay by kind of work (payOfWork.ts) takes from the facts of a country. Nothing is filled in here: a country that lacks a
 * fact can't turn the rule on. Whom the state employs is still asked for and comes from outside until then. See docs/model/pay-by-kind.md.
 */
import { factOf, GROUP_IDS, type Country, type IndicatorId, type Occupation } from '../../contract';
import { workHere, type WorkHere } from './kindsOfWork';
import type { KindOfWork, PaySetup } from './payOfWork';
import { jobsEnd } from './staffing';
import type { Start } from './start';

export interface Place {
  /** All that a filled place earns and doesn't pay out, a part of pay. */
  readonly notPay: number;
  /** What it costs to fill it, in months of pay, and how many months it stays empty in normal times. */
  readonly hiring: number;
  readonly empty: number;
}

/**
 * What a filled place earns above what it would bring its owner empty, a part of pay a month: that is what both sides share. Machines and
 * rooms are paid for and stand idle, but only until somebody new comes, as somebody without work is without it only until they find some.
 * Filled at once, only the cost of finding somebody is left. Never filled again, all that isn't pay.
 */
export function abovePay(
  { notPay, hiring, empty }: Place,
  { asked, ends }: { readonly asked: number; readonly ends: number },
): number {
  const lasts = asked + ends;
  // Nobody opens a place that doesn't bring back what filling it costs, over the time that it stays filled.
  const least = hiring * lasts;
  const brings = Math.max(least, notPay);
  if (empty === Infinity) {
    return brings;
  }
  return (lasts * (brings * empty + hiring)) / (lasts * empty + 1);
}

export interface PayGiven {
  /** Months that a place stays empty in normal times. From 0, when somebody new is there at once, to Infinity, when nobody ever comes. */
  readonly empty: number;
  /** Months of pay that it costs to fill a place, for work that is learned on the spot and for all other work. */
  readonly hiring: { readonly simple: number; readonly trained: number };
  /**
   * Of what a job pays beyond what people have without one, the part that only makes up for their time, from 0 to below 1. So work is worth
   * something to them, whatever the law pays: people do work, in countries with high benefits too.
   */
  readonly freeTime: number;
}

export interface PayHere {
  readonly work: readonly WorkHere[];
  readonly kinds: readonly Omit<KindOfWork, 'stateSets'>[];
  /** The part of each kind that anybody with the schooling can begin. */
  readonly open: readonly number[];
  /** What people have without a job, how often jobs end, what return people ask for, and the usual chance to find work, all a month. */
  readonly without: number;
  readonly ends: number;
  readonly asked: number;
  readonly finding: number;
}

const NEEDED = [
  'job_finding_rate',
  'unemployment_rate',
  'benefit_replacement',
  'benefit_months',
  'benefit_coverage',
  'assistance_replacement',
  'assistance_coverage',
  'safe_return',
  'pay_median',
  'pay_spread_within',
  'minimum_wage_to_middle_pay',
] as const satisfies readonly IndicatorId[];

const TRAINING = 'training_years_by_law' satisfies IndicatorId;

/** The facts that this country lacks. Where nobody has looked which work the law closes, no occupation has a number. */
export const payOfWorkLacks = (country: Country, occupations: readonly Occupation[]): string[] => [
  ...NEEDED.filter(id => factOf(country, id) === undefined),
  ...(occupations.some(({ id }) => factOf(country, TRAINING, id)) ? [] : [TRAINING]),
];

/**
 * Closed is what asks for a certificate or an exam (0 years, since no length is known) or for training that takes a month or more, the step
 * of a run. A course of two weeks closes nothing. What isn't known to be closed counts as open, so the open part is the most that it can be.
 */
function closedByLaw(country: Country, id: string): boolean {
  const years = factOf(country, TRAINING, id)?.value;
  return years !== undefined && (years === 0 || years >= 1 / 12);
}

/** Where the law names a whole occupation all of it is closed, else those of its details that the law names. */
function openPart(
  country: Country,
  { kind, people }: WorkHere,
  all: readonly Occupation[],
): number {
  const here = (id: string): number => factOf(country, 'employment_by_occupation', id)?.value ?? 0;
  const closed = kind.of.reduce((sum, id) => {
    const inside = all.filter(one => one.parent === id && closedByLaw(country, one.id));
    const named = inside.reduce((some, one) => some + here(one.id), 0);
    return sum + (closedByLaw(country, id) ? here(id) : Math.min(named, here(id)));
  }, 0);
  return Math.max(0, 1 - closed / people);
}

/**
 * What people have without a job, a part of their pay. Benefits end after some months, so they count for the part of a usual search that
 * they last, and support for whoever has no benefits, or no longer.
 */
function withoutJob(of: (id: (typeof NEEDED)[number]) => number, covered: number): number {
  const stays = (1 - of('job_finding_rate')) / (1 + of('safe_return') / 12);
  const lasts = covered * (1 - stays ** of('benefit_months'));
  const support = of('assistance_replacement') * of('assistance_coverage');
  return lasts * of('benefit_replacement') + (1 - lasts) * support;
}

/** By group: all that its places earn and don't pay out, as a part of pay, over the kinds of business where the group works. */
function notPay({ sectors, gdp }: Start): number[] {
  const { count, jobs, pay, valueAdded } = sectors;
  const groups = GROUP_IDS.length;
  const above = Array.from({ length: count }, (_, s) => {
    const paid = GROUP_IDS.reduce(
      (all, _g, g) => all + jobs[s * groups + g]! * pay[s * groups + g]!,
      0,
    );
    return paid > 0 ? (valueAdded[s]! * gdp) / paid - 1 : 0;
  });
  return GROUP_IDS.map((_, g) => {
    let [paid, more] = [0, 0];
    for (let s = 0; s < count; s++) {
      const here = jobs[s * groups + g]! * pay[s * groups + g]!;
      paid += here;
      more += here * above[s]!;
    }
    return paid > 0 ? more / paid : 0;
  });
}

/** Undefined where a fact is missing. */
export function payOfWorkHere(
  country: Country,
  start: Start,
  occupations: readonly Occupation[],
  { empty, hiring, freeTime }: PayGiven,
): PayHere | undefined {
  const work = workHere(country, occupations);
  if (work === undefined || payOfWorkLacks(country, occupations).length > 0) {
    return undefined;
  }
  const of = (id: (typeof NEEDED)[number]): number => factOf(country, id)!.value;
  const finding = of('job_finding_rate');
  const ends = jobsEnd(finding, of('unemployment_rate'));
  const asked = of('safe_return') / 12;
  const covered = factOf(country, 'benefit_right_after_job_loss')?.value ?? of('benefit_coverage');
  const byLaw = withoutJob(of, covered);
  const most = notPay(start);
  const least = of('minimum_wage_to_middle_pay') * of('pay_median');
  return {
    work,
    kinds: work.map(({ kind, pay }) => {
      const above = abovePay(
        {
          notPay: most[GROUP_IDS.indexOf(kind.group)]!,
          hiring: kind.schooling === 1 ? hiring.simple : hiring.trained,
          empty,
        },
        { asked, ends },
      );
      return {
        above,
        ...(least > 0 && { minimum: { part: least / pay, spread: of('pay_spread_within') } }),
      };
    }),
    open: work.map(one => openPart(country, one, occupations)),
    without: byLaw + freeTime * (1 - byLaw),
    ends,
    asked,
    finding,
  };
}

/** The setup of the rule itself, once it is known in which part of each kind the state sets the pay, and who looks where. */
export const setupOf = (
  { kinds, without, ends, asked }: PayHere,
  stateSets: readonly number[],
  finds: PaySetup['finds'],
): PaySetup => ({
  kinds: kinds.map((kind, k) => ({ ...kind, stateSets: stateSets[k]! })),
  without,
  ends,
  asked,
  finds,
});
