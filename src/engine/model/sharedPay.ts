/** People keep their place in a household when work stops. The survey is about workers, so it counts
 * both members of a two-earner household. A couple's pooled income is divided between them exactly once. */
import { GROUP_IDS, type Occupation, type RunSharing } from '../../contract';
import { kindsOfWork } from './kindsOfWork';
import type { ReadFacts } from './readFacts';

export interface SharingPlan {
  /** Share matched to another worker of the same kind. The rest draw a partner from all paired workers.
   * Neither zero nor one is a survey estimate. They give the two ends of the assumption. */
  readonly sameWork: number;
}

export function sharingHere(
  inputs: ReadFacts,
  occupations: readonly Occupation[],
  plan: SharingPlan,
): RunSharing {
  if (!(plan.sameWork >= 0 && plan.sameWork <= 1)) {
    throw new Error(
      'The share of partners doing the same kind of work must be between zero and one',
    );
  }
  const work = kindsOfWork(occupations);
  const paired = GROUP_IDS.map(group => {
    let count = 0;
    let together = 0;
    let bySchool = 0;
    for (const kind of work) {
      if (kind.group !== group) {
        continue;
      }
      const people = kind.of.reduce(
        (sum, id) => sum + inputs.or(0, 'employment_by_occupation', id),
        0,
      );
      if (people <= 0) {
        continue;
      }
      const only =
        kind.schooling > 0
          ? inputs.whenKnown(
              'nobody_else_earns',
              'the share with another earner across all workers',
              'level' + String(kind.schooling),
            )
          : undefined;
      const share = only === undefined ? inputs.or(0, 'other_earner_share') : 1 - only;
      together += people * share;
      count += people;
      if (only !== undefined) {
        bySchool += people;
      }
    }
    return {
      group,
      withOther: count > 0 ? together / count : inputs.or(0, 'other_earner_share'),
      bySchool: count > 0 ? bySchool / count : 0,
    };
  });
  return { paired, sameWork: plan.sameWork };
}

export interface FamilyIncome {
  readonly count: number;
  readonly pay: number;
  /** Work before a layoff, also for people now receiving no pay. */
  readonly group?: number;
}

/** A fractional population, without draws. An unordered pair of unlike groups has two possible orders. */
export function poolPay(plan: RunSharing, rows: readonly FamilyIncome[]) {
  const people: number[] = [];
  const income: number[] = [];
  const couples: { count: number; pay: number; group: number }[] = [];
  const byGroup = new Float64Array(plan.paired.length);
  let paired = 0;
  function add(count: number, pay: number): void {
    if (count > 0) {
      people.push(count);
      income.push(pay);
    }
  }
  for (const { count, pay, group } of rows) {
    if (!(count > 0)) {
      continue;
    }
    if (group === undefined) {
      add(count, pay);
      continue;
    }
    const both = count * plan.paired[group]!.withOther;
    add(count - both, pay);
    if (both > 0) {
      byGroup[group]! += both;
      paired += both;
      couples.push({ count: both, pay, group });
    }
  }
  couples.forEach((left, k) => {
    for (let j = 0; j <= k; j++) {
      const right = couples[j]!;
      const common = left.group === right.group ? plan.sameWork / byGroup[left.group]! : 0;
      const share = common + (1 - plan.sameWork) / paired;
      const count = (k === j ? 1 : 2) * left.count * right.count * share;
      add(count, (left.pay + right.pay) / 2);
    }
  });
  return { people: Float64Array.from(people), income: Float64Array.from(income) };
}
