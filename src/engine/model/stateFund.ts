/**
 * What the fund of a state does when the state loses income: how much of the loss its budget feels, and how much the fund carries. That
 * follows from two rules of the fund, not from its size alone: what goes in, and what may come out. Two books are kept, one with the
 * story and one without, and what is told is the difference. So nothing moves without a loss, and a fund that grows or shrinks anyway
 * doesn't look like an effect. Not tied into a run yet. See docs/model/state-answers.md, "The fund".
 */

export interface FundSetup {
  /** Dollars in it at the start. */
  readonly size0: number;
  /** What it earns, a share a year. */
  readonly earns: number;
  /**
   * What goes in, dollars a year at the start: all that the state gets from what is in the ground, or what its budget has left over. A
   * fund that gets only what is above a price takes in nothing at the start's price, so it is the second with 0.
   */
  readonly takesIn: { readonly rule: 'all' | 'left over'; readonly in0: number };
  /**
   * What may come out: a part of the fund each year, the same sum each year as long as there is something, a part of what the budget
   * lacks up to a part of the fund a year, loans up to a part of the fund in all, or nothing that anybody could count on.
   */
  readonly givesOut:
    | { readonly rule: 'part of fund'; readonly aYear: number }
    | { readonly rule: 'same sum'; readonly sum0: number }
    | { readonly rule: 'what is missing'; readonly part: number; readonly mostAYear: number }
    | { readonly rule: 'loans'; readonly aYear: number; readonly inAll: number }
    | { readonly rule: 'nothing' };
}

/** This month, dollars a year less than without the story. Below 0 is more. */
export interface FundNews {
  /** What the state gets from what is in the ground: oil, gas, metals. */
  readonly groundLost: number;
  /** All else that its budget lacks. */
  readonly budgetLacks: number;
}

/** Everything against the same fund without the story. */
export interface FundNow {
  /** What the budget still lacks after its fund, dollars a year. This is what the state answers to. */
  readonly budgetFeels: number;
  /** What goes into the fund less and what comes out more, dollars a year. Together they are what the fund carries. */
  readonly goesInLess: number;
  readonly comesOutMore: number;
  /** What it earns less, dollars a year. */
  readonly earnsLess: number;
  /** Dollars in it at the end of the month: how many, and how many less. */
  readonly size: number;
  readonly holdsLess: number;
}

const MONTHS = 12;

/** One book of the fund. Dollars a year go in and out, dollars are in it. */
function beginBook({ size0, earns, givesOut }: FundSetup) {
  let size = size0;
  /** What the budget owes the fund, where it lends. */
  let lent = 0;
  return (goesIn: number, lacks: number) => {
    const earned = earns * size;
    /** All that could come out this month, dollars a year. */
    const there = Math.max(0, MONTHS * size + goesIn + earned);
    let out = 0;
    switch (givesOut.rule) {
      case 'part of fund':
        out = givesOut.aYear * size;
        break;
      case 'same sum':
        out = givesOut.sum0;
        break;
      case 'what is missing':
        out = Math.min(givesOut.part * Math.max(0, lacks), givesOut.mostAYear * size);
        break;
      case 'loans': {
        const left = MONTHS * Math.max(0, givesOut.inAll * size0 - lent);
        // Paid back as soon as the budget has more than without the story.
        out =
          lacks > 0
            ? Math.min(lacks, givesOut.aYear * size0, left)
            : Math.max(lacks, -MONTHS * lent);
        break;
      }
      case 'nothing':
        break;
    }
    out = Math.min(out, there);
    // Never below nothing by a rounding error either.
    size = Math.max(0, size + (goesIn + earned - out) / MONTHS);
    if (givesOut.rule === 'loans') {
      lent += out / MONTHS;
    }
    return { out, earned, size };
  };
}

/** Months in order. */
export function beginStateFund(setup: FundSetup): (news: FundNews) => FundNow {
  const { rule, in0 } = setup.takesIn;
  const [withStory, without] = [beginBook(setup), beginBook(setup)];

  return ({ groundLost, budgetLacks }) => {
    const all = groundLost + budgetLacks;
    // What is left over goes first when money is short. More from the ground goes in, as far as the budget doesn't need it, and more
    // from anywhere else is the budget's.
    const goesInLess =
      rule === 'all'
        ? Math.min(in0, groundLost)
        : all > 0
          ? Math.min(in0, all)
          : Math.max(all, Math.min(0, groundLost));
    const lacks = all - goesInLess;
    const [now, usual] = [withStory(in0 - goesInLess, lacks), without(in0, 0)];
    const comesOutMore = now.out - usual.out;
    return {
      budgetFeels: lacks - comesOutMore,
      goesInLess,
      comesOutMore,
      earnsLess: usual.earned - now.earned,
      size: now.size,
      holdsLess: usual.size - now.size,
    };
  };
}
