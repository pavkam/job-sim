import { needFact } from './readFacts';
import type { Country, RunSharing } from '../../contract';
import { poolPay, type FamilyIncome } from './sharedPay';

interface Incomes {
  readonly jobs: Float64Array;
  readonly sentHome?: Float64Array;
  /** Workers who left their job, by the work they did. Excludes people out of work at the start. */
  readonly formerly?: {
    readonly support: Float64Array;
    readonly without: Float64Array;
    readonly hired: Float64Array;
  };
  /** Income of one worker after tax, by group. */
  readonly pay: Float64Array;
  readonly onBenefits: Float64Array;
  readonly benefitsBefore: number;
  /** Those on basic income support, whenever they lost their job. */
  readonly onSupport: number;
  readonly noIncome: number;
  /** What all owners together get from profits. */
  readonly payout: number;
  /** What someone on benefits gets by group, where it isn't as at the start. */
  readonly benefitPay?: ArrayLike<number>;
  /** The part of all benefits and support that is still paid, where the state pays less than its rules of the start say. */
  readonly benefitsPart?: number;
  /** People in jobs from the state, and what one of them gets after tax. */
  readonly hiredByState?: { readonly count: number; readonly pay: number };
  /** What everyone gets alike, owners too. */
  readonly forEveryone?: number;
}
interface Fixed extends Incomes {
  readonly benefitPay: readonly number[];
  readonly benefitPayBefore: number;
  readonly supportPay: number;
  /** Part of a change in what people earn that is left once households have shared it. */
  readonly sharing: number;
  readonly families?: RunSharing;
  /** Part of a change in profits that shows up in published inequality. */
  readonly profitsSeen: number;
  readonly owners: number;
}

const GROUPS = 8;
/** Workers and people on benefits by group, those on benefits before the shock, on support, without income, owners, hired by the state. */
const KINDS = 2 * GROUPS + 5;

/**
 * Who has how much. The model knows incomes only roughly, so it measures how its own figures move. The published Gini moves
 * by as many points, the published shares of the fifths by the same factor.
 */
export class Distribution {
  readonly fifths: readonly Float64Array[];
  private readonly start: Fixed;
  /** The gap at the start in the model's own figures. */
  readonly gini0: number;
  private readonly fifths0: readonly number[];
  private readonly published: readonly number[];
  private readonly counts = new Float64Array(KINDS);
  private readonly values = new Float64Array(KINDS);
  private people: Float64Array = this.counts;
  private income: Float64Array = this.values;
  get pools(): boolean {
    return this.start.families !== undefined;
  }
  /** What all people together have after tax, at the start and now, dollars a year in the model's own figures. */
  private readonly total0: number;
  private total: number;

  constructor(country: Country, months: number, start: Fixed) {
    this.start = start;
    this.gini0 = this.measure(start, start.pay, start.payout);
    this.fifths0 = this.shares();
    this.total0 = this.sum();
    this.total = this.total0;
    const tenth = (k: number): number => needFact(country, 'income_share_by_band', `d${k}`);
    // Published shares are rounded and seldom add up to exactly 1: they are read as parts of their sum, from the start on.
    const fifths = [0, 1, 2, 3, 4].map(k => tenth(2 * k + 1) + tenth(2 * k + 2));
    const all = fifths.reduce((a, b) => a + b, 0);
    this.published = fifths.map(share => (all > 0 ? share / all : 0.2));
    this.fifths = this.published.map(share => new Float64Array(months + 1).fill(share));
  }

  /** Change of the Gini coefficient since the start, in parts that add up. */
  at(
    month: number,
    now: Incomes,
  ): { total: number; jobless: number; pay: number; owners: number; policy: number } {
    const { start, gini0 } = this;
    const { sharing, profitsSeen } = start;
    const jobless = this.measure(now, start.pay, start.payout) - gini0;
    const work = this.measure(now, now.pay, start.payout) - gini0;
    const byWork = this.movedShares();
    const all = this.measure(now, now.pay, now.payout) - gini0;
    const byAll = this.movedShares();
    // The same payment for each reaches every household, so nothing of it is shared away.
    const alike = now.forEveryone ?? 0;
    const paid = alike > 0 ? this.measure(now, now.pay, now.payout, alike) - gini0 : all;
    const byPaid = alike > 0 ? this.movedShares() : byAll;
    this.total = this.sum();
    // Households share what one of them loses at work. Published figures see only a part of what owners get from profits.
    const shares = this.published.map((share, k) =>
      Math.max(
        0,
        share *
          (1 +
            sharing * (byWork[k]! - 1) +
            profitsSeen * (byAll[k]! - byWork[k]!) +
            (byPaid[k]! - byAll[k]!)),
      ),
    );
    const sum = shares.reduce((a, b) => a + b, 0);
    shares.forEach((share, k) => (this.fifths[k]![month] = share / sum));
    const parts = {
      jobless: sharing * jobless,
      pay: sharing * (work - jobless),
      owners: profitsSeen * (all - work),
      policy: paid - all,
    };
    return { ...parts, total: parts.jobless + parts.pay + parts.owners + parts.policy };
  }

  /** What each fifth has after tax this month against the start: its share of a total that moved too. */
  incomes(month: number): number[] {
    const all = this.total0 > 0 ? this.total / this.total0 : 1;
    return this.fifths.map((share, k) =>
      this.published[k]! > 0 ? (all * share[month]!) / this.published[k]! : 1,
    );
  }

  /** Income of all people last measured. */
  private sum(): number {
    return this.people.reduce((all, count, k) => all + count * this.income[k]!, 0);
  }

  /** By what factor the share of each fifth moved. One that had nothing in the model from the start doesn't move. */
  private movedShares(): number[] {
    return this.shares().map((share, k) => (this.fifths0[k]! > 0 ? share / this.fifths0[k]! : 1));
  }

  private measure(who: Incomes, pay: Float64Array, payout: number, alike = 0): number {
    const { counts: people, values: income, start } = this;
    const paid = who.benefitsPart ?? 1;
    for (let g = 0; g < GROUPS; g++) {
      people[g] = who.jobs[g]!;
      income[g] = pay[g]!;
      people[GROUPS + g] = who.onBenefits[g]!;
      income[GROUPS + g] = (who.benefitPay ?? start.benefitPay)[g]! * paid;
    }
    people[2 * GROUPS] = who.benefitsBefore;
    income[2 * GROUPS] = start.benefitPayBefore * paid;
    people[2 * GROUPS + 1] = Math.max(0, who.noIncome);
    income[2 * GROUPS + 1] = 0;
    people[2 * GROUPS + 2] = start.owners;
    income[2 * GROUPS + 2] = start.owners > 0 ? payout / start.owners : 0;
    people[2 * GROUPS + 3] = who.onSupport;
    income[2 * GROUPS + 3] = start.supportPay * paid;
    people[2 * GROUPS + 4] = who.hiredByState?.count ?? 0;
    income[2 * GROUPS + 4] = who.hiredByState?.pay ?? 0;
    if (who.sentHome) {
      // The family stays here. Spread its transfer among residents from the same kind of work.
      let elsewhere = 0;
      for (let g = 0; g < GROUPS; g++) {
        const residents = people[g]! + people[GROUPS + g]!;
        if (residents > 0) {
          const each = who.sentHome[g]! / residents;
          income[g]! += each;
          income[GROUPS + g]! += each;
        } else {
          elsewhere += who.sentHome[g]!;
        }
      }
      const residents = people.reduce((sum, count) => sum + count, 0);
      if (residents > 0) {
        alike += elsewhere / residents;
      }
    }
    if (alike > 0) {
      for (let k = 0; k < people.length; k++) {
        income[k]! += alike;
      }
    }
    if (start.families) {
      const rows: FamilyIncome[] = [];
      for (let k = 0; k < 2 * GROUPS; k++) {
        rows.push({ count: people[k]!, pay: income[k]!, group: k % GROUPS });
      }
      const add = (k: number, fromWork?: Float64Array): void => {
        let left = people[k]!;
        const pay = income[k]!;
        if (fromWork) {
          const all = fromWork.reduce((sum, one) => sum + one, 0);
          const scale = all > left && all > 0 ? left / all : 1;
          fromWork.forEach((value, group) => {
            const count = scale * value;
            rows.push({ count, pay, group });
            left -= count;
          });
        }
        // The original jobless and owners have no former group in this run.
        rows.push({ count: Math.max(0, left), pay });
      };
      add(2 * GROUPS);
      add(2 * GROUPS + 1, who.formerly?.without);
      add(2 * GROUPS + 2);
      add(2 * GROUPS + 3, who.formerly?.support);
      add(2 * GROUPS + 4, who.formerly?.hired);
      const measured = poolPay(start.families, rows);
      this.people = measured.people;
      this.income = measured.income;
    }
    return gini(this.people, this.income);
  }

  /** Income shares of the five fifths, of the people last measured. They are still sorted by income. */
  private shares(): number[] {
    const { people, income } = this;
    let all = 0;
    let total = 0;
    for (let k = 0; k < people.length; k++) {
      all += people[k]!;
      total += people[k]! * income[k]!;
    }
    const shares = [0, 0, 0, 0, 0];
    let below = 0;
    for (let k = 0; k < people.length; k++) {
      const above = below + people[k]!;
      for (let fifth = 0; fifth < 5; fifth++) {
        const from = Math.max(below, (all * fifth) / 5);
        const to = Math.min(above, (all * (fifth + 1)) / 5);
        if (to > from && total > 0) {
          shares[fifth]! += ((to - from) * income[k]!) / total;
        }
      }
      below = above;
    }
    return shares;
  }
}

/** Gini coefficient of groups of people who each have the same income. Sorts the groups in place by income. */
export function gini(people: Float64Array, income: Float64Array): number {
  const size = people.length;
  for (let k = 1; k < size; k++) {
    const count = people[k]!;
    const value = income[k]!;
    let j = k - 1;
    while (j >= 0 && income[j]! > value) {
      people[j + 1] = people[j]!;
      income[j + 1] = income[j]!;
      j--;
    }
    people[j + 1] = count;
    income[j + 1] = value;
  }
  let all = 0;
  let total = 0;
  let area = 0;
  for (let k = 0; k < size; k++) {
    const earned = people[k]! * income[k]!;
    // Twice the area under the Lorenz curve, before dividing by all people and all income.
    area += people[k]! * (2 * total + earned);
    all += people[k]!;
    total += earned;
  }
  return total <= 0 || all <= 0 ? 0 : 1 - area / (all * total);
}
