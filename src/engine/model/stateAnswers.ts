/**
 * What a state does with money that it lacks or saves for good: it borrows, taxes and spends differently, by what its law counts and by
 * what lasts. Lenders carry what passes. Dollars a year against the start throughout, and nothing here knows a country by name. Not tied
 * into a run yet. The rule and its reasons: docs/model/state-answers.md.
 */
import { beginLastingIncome } from './lastingIncome';

export interface StateLaw {
  /** Experiment for a permanent primary balance limit only. While debt exceeds the starting path, use savings to pay it down. */
  readonly afterPayingBack?: boolean;
  /**
   * Its limit counts spending without interest, so less interest gives no room to spend more or tax less. Then how many years pass until
   * a new plan does give that room, Infinity where none does. Without it, interest counts like everything else.
   */
  readonly interestCountsAfterYears?: number;
  /**
   * How fast spending may grow, after prices, a share a year: this part of the growth of what the state takes, within two ends. `trend` is
   * the growth without the story, and `bound` the part of all spending that this law covers.
   */
  readonly spendingGrowth?: {
    readonly ofIncome: number;
    readonly lowest: number;
    readonly highest: number;
    readonly trend: number;
    readonly bound: number;
  };
  /**
   * Limits on what it borrows. They don't change where its books end, only how soon it has to get there: what lasts may be borrowed up to
   * the room that is left, and beyond that it has to be saved.
   */
  readonly limits?: {
    /** How far its deficit stands below its limit at the start, without what a slump explains, dollars a year. Infinity without one. */
    readonly deficitRoom: number;
    /** How much more it may owe, dollars. When that is used up, no more may be borrowed for what lasts. Infinity without one. */
    readonly debtRoom: number;
    /** By how much a year the law makes it correct what is over the limit, dollars a year. Infinity: at once. */
    readonly correctsAYear: number;
  };
}

export interface StateSetup<Tax extends string, Kind extends string> {
  readonly law: StateLaw;
  /** Years in which most of what lasts is closed, by law or by our judgement. */
  readonly closingYears: number;
  /** Months after which a loss that stays is taken for lasting. */
  readonly learnMonths: number;
  /** What the state takes in taxes that it can set, and what it spends without interest, dollars a year at the start. */
  readonly takes: Readonly<Record<Tax, number>>;
  readonly spends: Readonly<Record<Kind, number>>;
  /** The most that states did so far, dollars a year: more saved than the year before, and in all. For a second run, never the rule. */
  readonly asStatesDid?: { readonly aYear: number; readonly inAll: number };
}

/** This month, against the start, dollars a year, before the state answers. Above 0 the state lacks money. */
export interface StateNews {
  /** Taxes that don't come in, before the state answers: what it takes more by its own answer is not in it, or it would answer itself. */
  readonly taxesLost: number;
  /** What it pays more without choosing to: benefits, care, police. A bank that it saves once is new debt and not in here. */
  readonly paysMore: number;
  /** Interest, net of what its central bank gives back, that moved with the rates of its loans, and the part of it that is expected to stay. */
  readonly interest: number;
  readonly interestLasting: number;
  /** Interest on what it owes more than at the start, as far as growth doesn't cover it. */
  readonly onNewDebt: number;
  /** What it owes more than at the start, dollars, as its law counts it. */
  readonly owesMore: number;
}

export interface StateAnswer<Tax extends string, Kind extends string> {
  /** What it does: taxes more by kind, spends less by kind, and both together. Below 0 it taxes less and spends more. */
  readonly taxesMore: Readonly<Record<Tax, number>>;
  readonly spendsLess: Readonly<Record<Kind, number>>;
  readonly saves: number;
  /** What it has to borrow more than at the start after that. Its lenders give it. */
  readonly borrowsMore: number;
  /** What it would have to save for its books to close for good. */
  readonly needs: number;
}

const sum = (parts: Readonly<Record<string, number>>): number =>
  Object.values(parts).reduce((all, one) => all + one, 0);
const times = <Name extends string>(
  parts: Readonly<Record<Name, number>>,
  by: number,
): Record<Name, number> =>
  Object.fromEntries(
    Object.entries<number>(parts).map(([name, part]) => [name, part * by]),
  ) as Record<Name, number>;

/** Months in order. */
export function beginStateAnswers<Tax extends string, Kind extends string>(
  setup: StateSetup<Tax, Kind>,
): (news: StateNews) => StateAnswer<Tax, Kind> {
  const { law, takes, spends, asStatesDid } = setup;
  const [allTaxes, allSpending] = [sum(takes), sum(spends)];
  const all = allTaxes + allSpending;
  /** Of what it lacks, the part that is taken for lasting. The rest its lenders carry. */
  const lastingLack = beginLastingIncome(setup.learnMonths, { lasting: 1, passing: 0 });
  const planMonths = 12 * (law.interestCountsAfterYears ?? 0);
  let month = 0;
  let saves = 0;
  /** Less interest that the plan of today counts on, below 0. */
  let roomInPlan = 0;
  /** What the state took by month, how much faster than without the story its law lets spending grow so far, and what it saved last. */
  const taken: number[] = [];
  let mayGrow = 0;
  let savedLast = 0;

  /**
   * By the growth law: how much of the spending it covers has to go at least, a share. Below 0 that spending may rise, by no more than
   * that. No law asks for nothing.
   */
  function leastCut(lost: number): number {
    const rule = law.spendingGrowth;
    if (!rule) {
      return -Infinity;
    }
    taken.push(allTaxes - lost);
    const before = taken.length > 12 ? taken[taken.length - 13]! : allTaxes;
    const growth = before > 0 ? taken.at(-1)! / before - 1 : 0;
    const allowed = (more: number): number =>
      Math.max(rule.lowest, Math.min(rule.highest, rule.ofIncome * (rule.trend + more)));
    mayGrow += (allowed(growth) - allowed(0)) / 12;
    return -mayGrow;
  }

  /** What its limits make it save at least, when it would have to save `needs` for good and saved `last` until now. */
  function leastByLimits(needs: number, owesMore: number, last: number): number {
    const { limits } = law;
    if (!limits) {
      return -Infinity;
    }
    const room = owesMore >= limits.debtRoom ? 0 : Math.max(0, limits.deficitRoom);
    // Room that is left is no duty to use it: a limit never makes a state spend more or tax less.
    const least = needs - room;
    return least > last ? Math.min(least, last + limits.correctsAYear / 12) : -Infinity;
  }

  /** The most and the least it saves this month in the second run, where it can do no more than states did. */
  function asDone(wanted: number, last: number): number {
    if (!asStatesDid) {
      return wanted;
    }
    const step = asStatesDid.aYear / 12;
    const near = Math.max(last - step, Math.min(last + step, wanted));
    return Math.max(-asStatesDid.inAll, Math.min(asStatesDid.inAll, near));
  }

  return ({ taxesLost, paysMore, interest, interestLasting, onNewDebt, owesMore }) => {
    month++;
    // Interest that costs more, by its rate or by more debt, has to be paid out of something under every law. Less interest gives room
    // only as far as the plan of today counts on it, and no longer than it is there.
    const byInterest = interestLasting + onNewDebt;
    if (planMonths === 0 || (Number.isFinite(planMonths) && month % planMonths === 0)) {
      roomInPlan = Math.min(0, byInterest);
    }
    if (law.afterPayingBack && planMonths === Infinity) {
      roomInPlan = owesMore <= 0 ? Math.min(0, byInterest) : 0;
    }
    const lacks = taxesLost + paysMore;
    const needs = lastingLack.step(lacks) + Math.max(roomInPlan, byInterest);
    const byPlan = saves + (needs - saves) / (12 * setup.closingYears);
    saves = asDone(Math.max(byPlan, leastByLimits(needs, owesMore, saves)), saves);
    // Every tax and every kind of spending in proportion to its size. Nobody can cut more than there is.
    const part = all > 0 ? Math.max(-1, Math.min(1, saves / all)) : 0;
    saves = part * all;
    const bound = law.spendingGrowth?.bound ?? 0;
    const byLaw = Math.min(1, bound * Math.max(part, leastCut(taxesLost)) + (1 - bound) * part);
    // What the law cuts beyond that needn't be taxed as well. What it doesn't let a state spend goes to its lenders, not to lower taxes.
    const cutMore = (byLaw - part) * allSpending;
    const notTaxed = Math.min(cutMore, Math.max(0, part * allTaxes));
    const answered = asDone(saves + cutMore - notTaxed, savedLast);
    savedLast = answered;
    const taxed = part * allTaxes - notTaxed;
    return {
      taxesMore: times(takes, allTaxes > 0 ? taxed / allTaxes : 0),
      spendsLess: times(spends, allSpending > 0 ? (answered - taxed) / allSpending : 0),
      saves: answered,
      borrowsMore: lacks + interest - answered,
      needs,
    };
  };
}
