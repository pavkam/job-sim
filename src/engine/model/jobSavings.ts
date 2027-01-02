/** Extra pay put aside by people who still have a job. Amounts in prices of the start. */
import { valueOfBenefits, type BenefitSchedule } from './benefitSchedule';
import { clamp } from './numbers';
import type { ReadFacts } from './readFacts';

export function basicNeeds(inputs: ReadFacts, working: number): number {
  const pensioners = clamp(
    inputs.or(0, 'population_by_age', '65_plus') * inputs.or(0, 'pension_coverage'),
    0,
    0.9,
  );
  return (inputs.need('poverty_line') * inputs.need('population') * (1 - pensioners)) / working;
}

export interface Risk {
  /** Probabilities in a month of losing a job, and of finding one when out of work. */
  readonly losing: number;
  readonly finding: number;
  /** How much pay is covered when a job ends and for how long. */
  readonly covered: number;
  readonly schedule?: BenefitSchedule;
  readonly months: number;
}

/** Expected uninsured months of pay. Allow a spell of job search to prepare for losing work.
 * The chance of being dismissed within this time is one less the chance of keeping the job every month.
 * Waiting time is geometric. Benefits can run out before the next job turns up.
 */
export function expectedGap({ losing, finding, covered, months, schedule }: Risk): number {
  if (!(
    finding > 0 &&
    finding <= 1 &&
    losing >= 0 &&
    losing <= 1 &&
    covered >= 0 &&
    covered <= 1 &&
    months >= 0
  )) {
    throw new Error('Invalid job chances or benefit terms');
  }
  const risk = 1 - Math.pow(1 - losing, 1 / finding);
  if (schedule) {
    return (risk * (1 - covered * valueOfBenefits(schedule, 1 - finding))) / finding;
  }
  const afterBenefits = Math.pow(1 - finding, months);
  return (risk * (1 - covered * (1 - afterBenefits))) / finding;
}

export function saveForWork(held: number, target: number, available: number): number {
  return Math.min(Math.max(0, available), Math.max(0, target - held));
}

export interface RiskSetup {
  readonly months: number;
  readonly jobs: Float64Array;
  readonly without: number;
  readonly working: number;
  readonly finding: number;
  readonly covered: number;
  readonly schedule?: BenefitSchedule;
  readonly benefitMonths: number;
  readonly usualPay: readonly number[];
  readonly basics: number;
  readonly debtService: number;
  /** People expect the disruption to end at the speed at which slumps end here. */
  readonly slumpMonths: number;
}

export function beginJobSavings(setup: RiskSetup) {
  const { jobs, months, working, without, finding, usualPay, covered, benefitMonths } = setup;
  const line = () => new Float64Array(months + 1);
  const held = line(),
    saved = line(),
    taken = line(),
    wanted = line();
  const byGroup = Array.from(jobs, () => line());
  const previous = jobs.slice();
  const balances = new Float64Array(jobs.length);
  const usualLoss = working > 0 ? Math.min(1, (finding * without) / working) : 0;
  const usual = {
    losing: usualLoss,
    finding,
    covered,
    months: benefitMonths,
    ...(setup.schedule && { schedule: setup.schedule }),
  };
  const normal = expectedGap(usual);
  // A persistent slump leaves more time without pay. With no openings now the wait is the slump plus the normal search.
  const recovers = 1 / Math.max(1, setup.slumpMonths);
  const risk = new Float64Array(jobs.length);
  let searching = finding;
  return {
    /** Money carried into a new spell, in months of the person's usual pay, before saving this month. */
    extra: (g: number, since: number) => byGroup[g]![Math.max(0, since)]!,
    before(
      month: number,
      market: { seeking: readonly Float64Array[]; filled: readonly Float64Array[] },
    ) {
      const people = market.seeking.reduce((sum, row) => sum + row[month]!, 0);
      const openings = market.filled.reduce((sum, row) => sum + row[month]!, 0);
      const chance = people > 0 ? clamp(openings / people, 0, finding) : finding;
      // Either the person finds a job now, or still searches next month in the slump or at the normal rate.
      searching = (chance + (1 - chance) * recovers) / (1 + ((1 - chance) * recovers) / finding);
      if (chance >= finding) {
        searching = finding;
      }
    },
    save(
      month: number,
      g: number,
      jobsNow: number,
      dismissed: number,
      payAfterTax: number,
    ): number {
      const before = previous[g]!;
      const part = before > 0 ? clamp(dismissed / before, 0, 1) : 0;
      // Workers who depart keep their share. New hires join with no extra reserves.
      const leaving = before > 0 ? Math.max(part, 1 - jobsNow / before) : 0;

      taken[month]! += leaving * balances[g]!;
      balances[g]! *= 1 - leaving;
      previous[g] = jobsNow;
      // A single month of losses informs the chance over the usual search spell.
      risk[g]! += finding * (part - risk[g]!);
      const losing = usualLoss + (1 - usualLoss) * risk[g]!;
      const extra = Math.max(0, expectedGap({ ...usual, losing, finding: searching }) - normal);
      const target = (extra * jobsNow * usualPay[g]!) / 12;
      const available =
        (jobsNow * (payAfterTax - setup.basics - setup.debtService * usualPay[g]!)) / 12;
      const change = saveForWork(balances[g]!, target, available);
      balances[g]! += change;
      wanted[month]! += target;
      held[month]! += balances[g]!;
      saved[month]! += change;
      if (month < months) {
        byGroup[g]![month + 1] =
          jobsNow > 0 && usualPay[g]! > 0 ? (12 * balances[g]!) / (jobsNow * usualPay[g]!) : 0;
      }
      return 12 * change;
    },
    told: (until: number) => ({
      held: held.slice(0, until + 1),
      saved: saved.slice(0, until + 1),
      taken: taken.slice(0, until + 1),
      wanted: wanted.slice(0, until + 1),
    }),
  };
}
export type JobSavings = ReturnType<typeof beginJobSavings>;
