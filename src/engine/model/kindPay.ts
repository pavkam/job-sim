/** What each kind of business pays at the start, from its own accounts. See docs/model/equations.md, F0. */
import { sumOf } from './numbers';

export interface KindPay {
  /** What each kind of business adds, a share of GDP. */
  readonly added: ArrayLike<number>;
  /** Of that, what it pays its employees, from the accounts. */
  readonly employees: ArrayLike<number>;
  /** What those who work in it for themselves would earn at the average pay of their occupations, a share of GDP. */
  readonly ownWork: ArrayLike<number>;
  /**
   * What the machines and buildings of each kind cost a year, a share of GDP: what wears out, and what those who paid for them ask.
   * Without it they ask for nothing.
   */
  readonly capital?: ArrayLike<number>;
  /** All income from work, a share of GDP: of employees, and of those who work for themselves. */
  readonly all: number;
}

const STEPS = 60;
/** Nobody asks for more than this many times the usual pay of an occupation. What is still missing then goes to all kinds alike. */
const MOST_TIMES = 2 ** 20;

/**
 * Pay by kind of business, a share of GDP, adding up to all income from work. Employees get what the accounts say. The rest is earned
 * by those who work for themselves: in every kind the same multiple of what others of their occupation earn on average, as they could do
 * that work elsewhere. Where what is left after the pay of employees can't pay both them and the machines and buildings in full, both get
 * the same part of what they ask.
 * Where the accounts already hold more pay than all income from work, all kinds pay less in the same proportion.
 */
export function payOfKinds({ added, employees, ownWork, capital, all }: KindPay): Float64Array {
  const paid = Float64Array.from(added, (value, s) => value * employees[s]!);
  const rest = all - sumOf(paid);
  if (rest <= 0) {
    const cut = all / Math.max(1e-12, sumOf(paid));
    return paid.map(value => value * cut);
  }
  const alike = paid.map((_, s) => Math.max(0, ownWork[s]!));
  const room = paid.map((value, s) => Math.max(0, added[s]! - value));
  const earned = (times: number) =>
    alike.map((value, s) => {
      const asked = value * times;
      const both = asked + (capital?.[s] ?? 0);
      return both > room[s]! ? (room[s]! * asked) / both : asked;
    });
  const most = sumOf(room.filter((_, s) => alike[s]! > 0));
  let own: Float64Array;
  if (most <= rest) {
    // Even all that these kinds add isn't enough. The others give the remainder, by what is left with them.
    own = room.map((value, s) => (alike[s]! > 0 ? value : 0));
    const others = sumOf(room) - most;
    if (others > 0) {
      const part = Math.min(1, (rest - most) / others);
      room.forEach((value, s) => (own[s]! += alike[s]! > 0 ? 0 : value * part));
    }
  } else {
    let [low, high] = [0, 1];
    while (high < MOST_TIMES && sumOf(earned(high)) < rest) {
      high *= 2;
    }
    for (let k = 0; k < STEPS; k++) {
      const middle = (low + high) / 2;
      if (sumOf(earned(middle)) < rest) {
        low = middle;
      } else {
        high = middle;
      }
    }
    own = earned(high);
  }
  const pay = paid.map((value, s) => value + own[s]!);
  // What rounding leaves, and what no kind has room for.
  const fit = all / sumOf(pay);
  return pay.map(value => value * fit);
}

/**
 * What one worker of each group earns in each kind of business, row by row, so that every kind pays `ofKind` in all and every group
 * earns `ofGroup` in all. It starts from what the group earns on average and changes it by one factor for the kind and one for the
 * group. `jobs` is people by kind and group, row by row. Both totals must add up to the same.
 */
export function payOfWorkers(
  jobs: Float64Array,
  ofKind: ArrayLike<number>,
  ofGroup: ArrayLike<number>,
): Float64Array {
  const groups = ofGroup.length;
  const kinds = ofKind.length;
  const byKind = new Float64Array(kinds).fill(1);
  const byGroup = new Float64Array(groups).fill(1);
  const average = Float64Array.from({ length: groups }, (_, g) => {
    let people = 0;
    for (let s = 0; s < kinds; s++) {
      people += jobs[s * groups + g]!;
    }
    return people > 0 ? ofGroup[g]! / people : 0;
  });
  for (let round = 0; round < 500; round++) {
    let off = 0;
    for (let s = 0; s < kinds; s++) {
      let sum = 0;
      for (let g = 0; g < groups; g++) {
        sum += jobs[s * groups + g]! * average[g]! * byGroup[g]!;
      }
      byKind[s] = sum > 0 ? ofKind[s]! / sum : 0;
    }
    for (let g = 0; g < groups; g++) {
      let sum = 0;
      for (let s = 0; s < kinds; s++) {
        sum += jobs[s * groups + g]! * average[g]! * byKind[s]!;
      }
      const next = sum > 0 ? ofGroup[g]! / sum : 0;
      off = Math.max(off, Math.abs(next / Math.max(1e-12, byGroup[g]!) - 1));
      byGroup[g] = next;
    }
    if (off < 1e-12) {
      break;
    }
  }
  return jobs.map(
    (_, k) => average[k % groups]! * byKind[Math.floor(k / groups)]! * byGroup[k % groups]!,
  );
}
