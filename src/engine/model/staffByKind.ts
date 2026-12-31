/**
 * In which kind of business the people of a group are whom companies hired or let go because of their customers. The run counts them by
 * group (labour.ts). What each kind can make hangs on where they are, so here they are kept by kind: a stock, last month's less who left,
 * plus who came. A pure rule, not tied into a run yet. Equations: docs/model/equations.md, "Hiring where customers wait".
 *
 * All but `people` is counted against what would be there with the customers of the start: below 0 where a kind has let people go.
 */
import { sumOf } from './numbers';

export interface StaffNews {
  /** By kind, how many more or fewer each would like to have now. */
  readonly wanted: ArrayLike<number>;
  /** How many more or fewer all kinds together have at the end of this month. */
  readonly all: number;
  /** Where the law says who goes (letting.ts): by kind, how many were to go this month, and how many of all did. */
  readonly gone?: { readonly from: Float64Array; readonly all: number };
}

/**
 * `people` is who works in each kind at the start, `letGoMonths` how long companies take to close most of the gap when they have too many.
 * Gives what each kind has, in one array that is written anew every month.
 */
export function beginStaffByKind(
  people: ArrayLike<number>,
  letGoMonths: number,
): (news: StaffNews) => Readonly<Float64Array> {
  const has = new Float64Array(people.length);
  const short = new Float64Array(people.length);
  const over = new Float64Array(people.length);
  const there = new Float64Array(people.length);
  /** So many more people, by what each kind has of `parts`. */
  const add = (more: number, parts: Float64Array): void => {
    const all = sumOf(parts);
    if (more !== 0 && all > 0) {
      parts.forEach((part, s) => (has[s]! += (more * part) / all));
    }
  };
  /** So many more whom no kind wished for, or fewer, by who is there. */
  const touchAll = (unasked: number): void => {
    if (unasked !== 0) {
      has.forEach((now, s) => (there[s] = Math.max(0, people[s]! + now)));
      add(unasked, there);
    }
  };
  return ({ wanted, all, gone }) => {
    has.forEach((now, s) => {
      short[s] = Math.max(0, wanted[s]! - now);
      over[s] = Math.max(0, now - wanted[s]!);
    });
    const [allShort, allOver] = [sumOf(short), sumOf(over)];
    const more = all - sumOf(has);
    if (gone) {
      add(-gone.all, gone.from);
      const come = more + gone.all;
      const found = Math.min(Math.max(0, come), allShort);
      add(found, short);
      touchAll(come - found);
      return has;
    }
    // Kinds with too many let a part of them go each month: more where all kinds together lost more than that, and fewer where too few are
    // wanted elsewhere, since who finds no other kind and isn't out of work hasn't left.
    const leave = Math.min(Math.max(allOver / letGoMonths, -more), Math.max(0, allShort - more));
    const come = more + leave;
    add(-Math.min(leave, allOver), over);
    add(Math.min(come, allShort), short);
    // What no kind wished for, as when the state hires people away, touches all kinds alike, by who is there.
    const unasked = Math.max(0, come - allShort) - Math.max(0, leave - allOver);
    touchAll(unasked);
    return has;
  };
}
