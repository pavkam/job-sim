/**
 * What the rule for pay by kind of work (payOfWork.ts) takes from the facts of a country. Nothing is filled in here: a country that lacks a
 * fact can't turn the rule on. Whom the state employs is still asked for and comes from outside until then. See docs/model/pay-by-kind.md.
 */
import { factOf, GROUP_IDS, type Country, type IndicatorId, type Occupation } from '../../contract';
import { benefitSchedule, valueOfBenefits, type BenefitSchedule } from './benefitSchedule';
import { readFacts } from './readFacts';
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
  /** The same for who has no right to benefits: support, and what their time is worth. */
  readonly withoutRight: number;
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
  'full_time_hours',
] as const satisfies readonly IndicatorId[];

const TRAINING = 'training_years_by_law' satisfies IndicatorId;
const HOURS = 'hours_by_occupation' satisfies IndicatorId;

/** The facts that this country lacks. Where nobody has looked which work the law closes, no occupation has a number. */
export const payOfWorkLacks = (country: Country, occupations: readonly Occupation[]): string[] => [
  ...NEEDED.filter(id => factOf(country, id) === undefined),
  ...([TRAINING, HOURS] as const).filter(
    fact => !occupations.some(({ id }) => factOf(country, fact, id)),
  ),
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
function withoutJob(
  of: (id: (typeof NEEDED)[number]) => number,
  covered: number,
  schedule?: BenefitSchedule,
): number {
  const stays = (1 - of('job_finding_rate')) / (1 + of('safe_return') / 12);
  const lasts = covered * (1 - stays ** (schedule?.months ?? of('benefit_months')));
  const support = of('assistance_replacement') * of('assistance_coverage');
  const payments = schedule
    ? covered * valueOfBenefits(schedule, stays)
    : lasts * of('benefit_replacement');
  return payments + (1 - lasts) * support;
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

/**
 * How long a week is in this work, 1 as that of all employees, and the part of its employees whose job is informal: the law's minimum doesn't
 * reach them. That who pays informally pays less than the minimum is our reading, no survey says it. Without a survey the minimum counts for
 * all, so it holds up pay by the most that it can. An occupation without hours counts as the others of its kind do.
 */
function jobsOf(
  country: Country,
  of: readonly string[],
  occupations: readonly Occupation[],
): { readonly hours: number; readonly informal: number } {
  const average = (known: (id: string) => number | undefined, otherwise: number): number => {
    let [people, sum] = [0, 0];
    for (const id of of) {
      const here = factOf(country, 'employment_by_occupation', id)?.value ?? 0;
      const one = known(id);
      people += one === undefined ? 0 : here;
      sum += here * (one ?? 0);
    }
    return people > 0 ? sum / people : otherwise;
  };
  const mainGroup = (id: string): string =>
    occupations.find(one => one.id === id)!.isco08.charAt(0);
  return {
    hours: average(id => factOf(country, 'hours_by_occupation', id)?.value, 1),
    informal: average(id => factOf(country, 'informal_employees_by_isco', mainGroup(id))?.value, 0),
  };
}

/** Undefined where a fact is missing. */
export function payOfWorkHere(
  country: Country,
  start: Start,
  occupations: readonly Occupation[],
  { empty, hiring, freeTime }: PayGiven,
  /** The part of all people at work who have an employer. Only their jobs end and are filled. */
  staff = 1,
  inputs = readFacts(country),
): PayHere | undefined {
  const work = workHere(country, occupations);
  if (work === undefined || payOfWorkLacks(country, occupations).length > 0) {
    return undefined;
  }
  for (const { id, parent, isco08 } of occupations) {
    // Training laws list restricted occupations only. An absent row means
    // this model has no entry barrier for that occupation.
    inputs.whenKnown(TRAINING, 'only named occupations have a legal entry requirement', id);
    if (parent !== undefined) {
      continue;
    }
    const staff = inputs.whenKnown(
      'employment_by_occupation',
      'unlisted occupations carry no survey weight',
      id,
    );
    if (staff && staff > 0) {
      inputs.whenKnown(
        'pay_by_occupation',
        'pay of other occupations in the same kind of work',
        id,
      );
      inputs.whenKnown(
        HOURS,
        'other occupations of that kind, or unit hours if no hours were reported',
        id,
      );
      inputs.whenKnown(
        'informal_employees_by_isco',
        'other occupations of that kind, otherwise no measured informal employees',
        isco08.charAt(0),
      );
    }
  }
  const of = (id: (typeof NEEDED)[number]): number => factOf(country, id)!.value;
  const finding = of('job_finding_rate');
  const ends = jobsEnd(finding, of('unemployment_rate')) / staff;
  const asked = of('safe_return') / 12;
  const covered = factOf(country, 'benefit_right_after_job_loss')?.value ?? of('benefit_coverage');
  const byLaw = withoutJob(of, covered, benefitSchedule(inputs));
  const support = of('assistance_replacement') * of('assistance_coverage');
  const most = notPay(start);
  // For an hour: the minimum is set for a full week, and pay is what people get for the hours that they work.
  const least = (of('minimum_wage_to_middle_pay') * of('pay_median')) / of('full_time_hours');
  return {
    work,
    kinds: work.map(({ kind, pay }) => {
      const { hours, informal } = jobsOf(country, kind.of, occupations);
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
        ...(least > 0 && {
          minimum: {
            part: (least * hours) / pay,
            spread: of('pay_spread_within'),
            reaches: 1 - informal,
          },
        }),
      };
    }),
    open: work.map(one => openPart(country, one, occupations)),
    without: byLaw + freeTime * (1 - byLaw),
    withoutRight: support + freeTime * (1 - support),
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
