/**
 * What people at work pay out of their pay: income tax and social contributions, by the steps of their country's law. The state
 * takes and households lose the same amount, because both read it here. See docs/model/state.md, Taxes.
 *
 * Nobody earns the average of their group. So each step takes its part of what the people of each occupation earn above it, with pay
 * inside an occupation spread like a lognormal curve (pay_spread_within), as in earnings.ts.
 */
import { equation } from './named';
import { readFacts, type ReadFacts } from './readFacts';
import {
  GROUP_IDS,
  STEP_IDS,
  TAX_STEPS,
  type Country,
  type IndicatorId,
  type Taxonomy,
} from '../../contract';
import { belowNormal, sumOf } from './numbers';

export interface Step {
  /** From which pay on it holds, over the average pay of a full-time employee. */
  readonly from: number;
  /** What is taken of each further unit of pay. */
  readonly rate: number;
}

/** People of a group who earn about the same: which part of the group, and their pay over the average of the group. */
interface Kind {
  readonly part: number;
  readonly ratio: number;
}

export interface PayTax {
  /** What one worker of group g pays a year whose labour income is `pay`, dollars at prices of the start. */
  owed(g: number, pay: number): number;
  /** What one person with exactly this labour income pays, dollars a year. Only where the steps of the law are known. */
  readonly ofOne?: (pay: number) => number;
  /** This labour income as the steps of the law measure it: pay over that of a full-time employee. */
  readonly inSteps?: (pay: number) => number;
  /** What all people at work pay at the start, dollars a year. The rest of these taxes comes from pensions, rents and shares. */
  readonly total: number;
  /** What is collected on pay for each dollar that the law asks. Only where the steps of the law are known. */
  readonly collected?: { readonly income: number; readonly social: number };
  /** The labour incomes at which the rates change, rising. Only where the steps of the law are known. */
  readonly changesAt?: readonly number[];
}

/** What people earn above `from`, on average over all of them, if pay is spread around `mean` like a lognormal curve. */
export function earnedAbove(mean: number, spread: number, from: number): number {
  if (from <= 0 || mean <= 0) {
    return Math.max(0, mean);
  }
  if (spread <= 0) {
    return Math.max(0, mean - from);
  }
  const d = Math.log(mean / from) / spread + spread / 2;
  return mean * belowNormal(d) - from * belowNormal(d - spread);
}

/** Tax by steps on people who earn `mean` on average. */
export const bySteps = (steps: readonly Step[], mean: number, spread: number): number =>
  steps.reduce(
    (sum, { from, rate }, k) =>
      sum + (rate - (steps[k - 1]?.rate ?? 0)) * earnedAbove(mean, spread, from),
    0,
  );

function stepsOf(inputs: ReadFacts, from: IndicatorId, rate: IndicatorId): Step[] | undefined {
  const steps: Step[] = [];
  for (const id of STEP_IDS) {
    const begins = inputs.optionalFact(from, id);
    const takes = inputs.optionalFact(rate, id);
    // Look past an empty pair. A later bracket means the schedule has a hole.
    if (begins === undefined && takes === undefined) {
      continue;
    }
    if (begins === undefined || takes === undefined) {
      throw new Error(
        'An incomplete tax step ' + id.slice(1) + ' lacks ' + (begins === undefined ? from : rate),
      );
    }
    if (id !== STEP_IDS[steps.length]) {
      throw new Error('Missing tax step ' + STEP_IDS[steps.length] + ' in ' + from);
    }
    const previous = steps.at(-1);
    if (
      !Number.isFinite(begins) ||
      begins < 0 ||
      (previous !== undefined && begins <= previous.from)
    ) {
      throw new Error('Invalid tax threshold ' + from + ':' + id);
    }
    // A credit may run out, or contributions stop at a ceiling. Rates can fall.
    if (!Number.isFinite(takes) || takes < 0 || takes > 1) {
      throw new Error('Invalid marginal rate ' + rate + ':' + id);
    }
    steps.push({ from: begins, rate: takes });
  }
  if (steps.length === 0) {
    inputs.missing(from, 'taxes by the effective rates on pay');
    inputs.missing(rate, 'taxes by the effective rates on pay');
    return undefined;
  }
  return steps;
}

export interface PayTaxSetup {
  readonly inputs?: ReadFacts;
  readonly country: Country;
  readonly taxonomy: Taxonomy;
  /** People at work and the labour income of one of them, by group. */
  readonly jobs: readonly number[];
  readonly income: readonly number[];
  /** What income tax and social contributions bring in at the start, dollars a year. */
  readonly brings: { readonly income: number; readonly social: number };
  /** Where nobody has read the steps of the law: how far income tax moves with pay (tax_elasticity). */
  readonly onIncome: number;
  /**
   * A levy on the income tax itself, as a share of that tax, such as India's 4% for health and education. The steps stay those of the tax
   * before it, so that no step takes more than all of a further unit of pay. With the levy on top it can: where relief lets the tax
   * rise by a whole rupee for each rupee of pay, the worker owes 1.04.
   */
  readonly levyOnTax?: number;
}

/** What the company pays depends on pay, and pay is what is left of labour income without it. Each round gets closer by the rate. */
const ROUNDS = 25;

/** No country takes more than this part of all pay. */
const MOST = 0.6;

export function payTaxOf(setup: PayTaxSetup): PayTax {
  const { country, taxonomy, jobs, income, brings, onIncome } = setup;
  const levy = setup.levyOnTax ?? 0;
  if (!Number.isFinite(levy) || levy < 0 || levy > 1) {
    throw new Error('Invalid levy on income tax');
  }
  const allPay = income.reduce((sum, own, g) => sum + own * jobs[g]!, 0);
  const cap = Math.min(1, (MOST * allPay) / Math.max(1, brings.income + brings.social));
  const inputs = setup.inputs ?? readFacts(country);
  const onPay = stepsOf(inputs, ...TAX_STEPS[0]);
  const worker = stepsOf(inputs, ...TAX_STEPS[1]);
  const company = stepsOf(inputs, ...TAX_STEPS[2]);
  if (onPay === undefined || worker === undefined || company === undefined || allPay <= 0) {
    const [byIncome, bySocial] = [brings.income, brings.social].map(
      one => (cap * one) / Math.max(1, allPay),
    ) as [number, number];
    return {
      owed: (g, pay) => {
        const own = income[g]!;
        return own > 0 && pay > 0
          ? equation('noSteps', byIncome * own * (pay / own) ** onIncome + bySocial * pay)
          : 0;
      },
      total: cap * (brings.income + brings.social),
    };
  }

  const known = inputs.whenKnown('tax_average_pay', 'the average across all workers');
  if (known !== undefined && (!Number.isFinite(known) || known <= 0)) {
    throw new Error('Invalid tax_average_pay');
  }
  const spread = inputs.or(0, 'pay_spread_within');
  const inside = GROUP_IDS.map(group => kindsOf(inputs, taxonomy, group));
  /**
   * Labour income holds what companies pay on top of pay, and the rates are for pay without it. `pay` is that part of labour income,
   * the same for everybody. The steps are measured in the pay of a full-time employee, `full`. Where nobody says how much that is,
   * the average worker is taken for one.
   */
  const scaleOf = (pay: number): { readonly pay: number; readonly full: number } => ({
    pay,
    full: known ?? (pay * allPay) / sumOf(jobs),
  });
  type Scale = ReturnType<typeof scaleOf>;
  /** What the law asks of one person in group g with this labour income, dollars a year. */
  const asked = (steps: readonly Step[], g: number, own: number, { pay, full }: Scale): number =>
    full *
    inside[g]!.reduce(
      (sum, { part, ratio }) => sum + part * bySteps(steps, (own * pay * ratio) / full, spread),
      0,
    );
  const askedOfAll = (steps: readonly Step[], by: Scale): number =>
    income.reduce((sum, own, g) => sum + jobs[g]! * asked(steps, g, own, by), 0);
  let scale = scaleOf(1);
  for (let k = 0; k < ROUNDS; k++) {
    scale = scaleOf(1 - askedOfAll(company, scale) / allPay);
  }
  const lawIncome = (1 + levy) * askedOfAll(onPay, scale);
  const lawSocial = askedOfAll(worker, scale) + askedOfAll(company, scale);
  // Less is collected than the law asks where people deduct or evade, or where the data count only the central government. Where
  // more is collected, the rest can't come from pay: it is tax on pensions, rents and shares, and pay doesn't move it.
  const collected = {
    income: lawIncome > 0 ? Math.min(1, (cap * brings.income) / lawIncome) : 0,
    social: lawSocial > 0 ? Math.min(1, (cap * brings.social) / lawSocial) : 0,
  };
  const inSteps = (own: number): number => (own * scale.pay) / scale.full;
  return {
    owed: (g, own) =>
      own > 0
        ? equation(
            'perWorkerTax',
            equation('incomeCollected', collected.income) *
              equation('lawIncome', (1 + levy) * asked(onPay, g, own, scale)) +
              equation('otherCollected', collected.social) *
                (equation('lawWorker', asked(worker, g, own, scale)) +
                  equation('lawCompany', asked(company, g, own, scale))),
          )
        : 0,
    ofOne: own => {
      const takes = (steps: readonly Step[]): number => bySteps(steps, inSteps(own), 0);
      return (
        scale.full *
        (collected.income * (1 + levy) * takes(onPay) +
          collected.social * (takes(worker) + takes(company)))
      );
    },
    inSteps,
    total: collected.income * lawIncome + collected.social * lawSocial,
    collected,
    changesAt: [...new Set([...onPay, ...worker, ...company].map(({ from }) => from))]
      .sort((a, b) => a - b)
      .map(from => (from * scale.full) / scale.pay),
  };
}

/** Nobody pays more than 95% of their labour income, so whoever keeps a dollar earns at most 20. */
const MOST_PAY = 20;
const HALVINGS = 60;

/**
 * Which part of their labour income goes to these taxes for somebody who keeps `kept` of it. Undefined where the law isn't known.
 * Where tax rises faster than pay, several pays can leave the same. The lowest of them counts: nobody needs to earn more than that.
 */
export function takenOf({ ofOne, changesAt = [] }: PayTax, kept: number): number | undefined {
  if (ofOne === undefined || kept <= 0) {
    return undefined;
  }
  // Between two changes of the rates what is kept is a straight line, so the first change that leaves enough closes in the lowest pay.
  const enough = changesAt.findIndex(pay => pay - ofOne(pay) >= kept);
  let [less, more] =
    enough > 0
      ? [changesAt[enough - 1]!, changesAt[enough]!]
      : [Math.max(kept, changesAt.at(-1) ?? 0), Math.max(kept, changesAt.at(-1) ?? 0) * MOST_PAY];
  for (let k = 0; k < HALVINGS; k++) {
    const pay = (less + more) / 2;
    [less, more] = pay - ofOne(pay) < kept ? [pay, more] : [less, pay];
  }
  return 1 - kept / less;
}

/** The occupations of a group as at the start. All together they get the pay of the group. */
function kindsOf(inputs: ReadFacts, taxonomy: Taxonomy, group: string): Kind[] {
  const known = taxonomy.occupations.flatMap(({ id, group: own, parent }) => {
    if (own !== group || parent !== undefined) {
      return [];
    }
    // Surveys list only occupations they found. No record contributes no weight.
    const people =
      inputs.whenKnown(
        'employment_by_occupation',
        'occupations left out of the survey get no weight',
        id,
      ) ?? 0;
    if (!(people > 0)) {
      return [];
    }
    const ratio = inputs.optionalFact('pay_by_occupation', id);
    if (ratio === undefined) {
      inputs.missing('pay_by_occupation', 'other occupations in the group');
      return [];
    }
    return ratio > 0 ? [{ people, ratio }] : [];
  });
  const all = sumOf(known.map(({ people }) => people));
  const paid = sumOf(known.map(({ people, ratio }) => people * ratio));
  return all > 0
    ? known.map(({ people, ratio }) => ({ part: people / all, ratio: (ratio * all) / paid }))
    : [{ part: 1, ratio: 1 }];
}
