/** Extra work when a partner loses a job. New starters come from the original jobless pool.
 * People already working can cover an unfilled post for a month. Nobody displaces an ordinary hire. */
import { GROUP_IDS, type RunPartners, type RunSharing } from '../../contract';
import type { ReadFacts } from './readFacts';

export interface PartnerPlan {
  /** Fraction of partners without work who search more, and extra time offered by those in work in full job equivalents. */
  readonly enter: number;
  readonly extraTime: number;
  /** Optional scenario shares of workers living as a couple, among sole and joint earners respectively. */
  readonly couples?: { readonly sole: number; readonly joint: number };
}

/** For each family type we have employment of women and men separately. Use the same independent participation
 * assumption as the country's estimate of other_earner_share. Wider households can have another earner but no spouse. */
function couplesHere(inputs: ReadFacts) {
  let sole = 0;
  let joint = 0;
  let alone = 0;
  let together = 0;
  for (const kind of ['alone', 'couple', 'couple_children', 'parent_alone', 'wider']) {
    const share = inputs.need('household_kind', kind);
    if (!share) {
      continue;
    }
    const men = inputs.need('at_work_by_household_kind', 'men|' + kind);
    const women = inputs.need('at_work_by_household_kind', 'women|' + kind);
    const couple = kind === 'couple' || kind === 'couple_children';
    const both = couple || kind === 'wider' ? men * women : 0;
    const one = (men + women) / 2 - both;
    alone += share * one;
    together += share * both;
    if (couple) {
      sole += share * one;
      joint += share * both;
    }
  }
  return { sole: alone > 0 ? sole / alone : 0, joint: together > 0 ? joint / together : 0 };
}

export function beginPartners(
  plan: PartnerPlan,
  sharing: RunSharing,
  inputs: ReadFacts,
  months: number,
) {
  const { sole, joint } = plan.couples ?? couplesHere(inputs);
  if (![sole, joint, plan.enter, plan.extraTime].every(n => n >= 0 && n <= 1)) {
    throw new Error('Participation and additional time from partners need shares in [0,1]');
  }
  const lines = () => GROUP_IDS.map(() => new Float64Array(months + 1));
  const starts = lines();
  const hours = lines();
  const extraPay = lines();
  const offered = lines();
  const timePay = new Float64Array(GROUP_IDS.length);
  const responses = sharing.paired.map(({ withOther }) => ({
    enter: (1 - withOther) * sole * plan.enter,
    more: withOther * joint * plan.extraTime,
  }));
  let placed = 0;
  return {
    timePay,
    /** Share whose extra response is accounted for here. Use the actual lost pay for their spending response. */
    responding(g: number): number {
      const both = sharing.paired[g]!.withOther;
      return responses[g]!.enter + (plan.extraTime > 0 ? both * joint : 0);
    },
    step(
      month: number,
      waiting: readonly number[],
      employed: ArrayLike<number>,
      before: number,
      vacancies: ArrayLike<number>,
      pay: ArrayLike<number>,
      finding: number,
      hire: (g: number, count: number) => void,
    ): void {
      const entrants = waiting.map((count, g) => count * responses[g]!.enter);
      const willing = waiting.map((count, g) => count * responses[g]!.more);
      const sum = (values: readonly number[]) => values.reduce((a, b) => a + b, 0);
      const available = sum(entrants);
      // A partner who has already started cannot take a second post on next month's figures.
      placed = Math.min(placed, available);
      const searches = Math.max(0, Math.min(before, available - placed));
      const extra = sum(willing);
      let working = 0;
      for (let h = 0; h < GROUP_IDS.length; h++) {
        working += employed[h]!;
      }
      const share = sharing.sameWork;
      for (let g = 0; g < GROUP_IDS.length; g++) {
        const chance = working > 0 ? employed[g]! / working : 0;
        const looking =
          available > 0
            ? searches * ((share * entrants[g]!) / available + (1 - share) * chance)
            : 0;
        const longer = Math.min(
          employed[g]! * plan.extraTime,
          share * willing[g]! + (1 - share) * chance * extra,
        );
        const wants = Math.max(0, looking + longer);
        offered[g]![month] = wants;
        const matched = wants > 0 ? Math.min(finding, Math.max(0, vacancies[g]!) / wants) : 0;
        const joined = looking * matched;
        const time = longer * matched;
        if (joined > 0) {
          hire(g, joined);
          placed += joined;
        }
        starts[g]![month] = joined;
        hours[g]![month] = time;
        timePay[g] = time * pay[g]!;
        extraPay[g]![month] = (time + joined) * pay[g]!;
      }
    },
    told(until: number, income: readonly number[]): RunPartners {
      const cut = (values: Float64Array) => values.slice(0, until + 1);
      return {
        starts: starts.map(cut),
        offered: offered.map(cut),
        hours: hours.map(cut),
        extraPay: extraPay.map((values, g) => cut(values).map(v => v * income[g]!)),
      };
    },
  };
}

export type Partners = ReturnType<typeof beginPartners>;
