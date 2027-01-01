/**
 * What owners spend of a change in profits. Each dollar after tax is theirs, paid out or kept, but for what a company puts into more
 * places and machines than before: that is spent already, on those. What it no longer builds makes good for profit that is lost. Of a
 * change that lasts they spend one part, of one that may pass nothing. Equations: docs/model/equations.md, "What lasts in an income". Design: docs/model/workplaces.md, rule 2.
 */
import { beginLastingIncome } from './lastingIncome';

/** What owners have of a change in profits, and what they spend of it. */
export interface OwnersSpending {
  step(now: ProfitsNow): OwnersSpend;
  /**
   * What owners here have more than at the start by the last step, dollars a year: from companies here and abroad, after tax and less
   * what stays in the companies to build. The gap between rich and poor reads the same amount as spending.
   */
  have(): number;
}

export interface OwnersSetup {
  /** Months in which most of a change is taken for lasting: how long slumps lasted here. */
  readonly learnMonths: number;
  /** Of a lasting dollar, what they spend. */
  readonly ofLasting: number;
  /** Part of the profits made here that belongs to owners abroad. */
  readonly abroad: number;
  /** What a company builds is saved for its owners (saved.ts), so only what the capital that was added needs to stay is taken off. */
  readonly ownWhatIsBuilt?: boolean | undefined;
}
/** All against the start, dollars a year. */
export interface ProfitsNow {
  /** How much more or less of this month's domestic income reached people after intermediaries. */
  readonly passed?: number;
  /** After the taxes on profits and on what is sold. */
  readonly afterTax: number;
  /** What companies here put into their places and machines. */
  readonly invested: number;
  /** What the capital that was added needs each year to stay as it is. Read only with `ownWhatIsBuilt`. */
  readonly upkeep?: number;
  /** Of `afterTax`, what comes with orders that end (comesOnce.ts). It is theirs, but nobody takes it for lasting. */
  readonly once?: number;
  /** What owners here get from companies abroad. */
  readonly fromAbroad: number;
}
/** What is spent here more than at the start, dollars a year, by reason. */
export interface OwnersSpend {
  /** As if all profits made here belonged to people here. */
  readonly owners: number;
  /** What of that isn't spent here, since it belongs to owners abroad. */
  readonly ownersAbroad: number;
  readonly profitsAbroad: number;
}

/**
 * What companies keep of more profit to build more than before. The rest of what they build is lent to them. The way down is its mirror,
 * below 0: what they no longer build first makes good for the profit that their owners lose, and the rest pays back loans. Who lent it
 * then has money in place of a loan and is no richer. So nobody has more because a company builds less.
 */
export const keptToBuild = ({
  afterTax,
  invested,
}: Pick<ProfitsNow, 'afterTax' | 'invested'>): number => {
  if (Math.sign(afterTax) !== Math.sign(invested)) {
    return 0;
  }
  return Math.abs(afterTax) < Math.abs(invested) ? afterTax : invested;
};

export function beginOwnersSpending({
  learnMonths,
  ofLasting,
  abroad,
  ownWhatIsBuilt = false,
}: OwnersSetup): OwnersSpending {
  // One person's income, wherever it comes from: a gain abroad makes good for a loss here before anything counts as lost for good.
  const all = beginLastingIncome(learnMonths, { lasting: ofLasting, passing: 0 });
  let have = 0;
  return {
    have: () => have,
    step(now) {
      const theirsOf = (afterTax: number): number =>
        afterTax - (ownWhatIsBuilt ? (now.upkeep ?? 0) : keptToBuild({ ...now, afterTax }));
      const theirs = theirsOf(now.afterTax);
      have = (1 - abroad) * theirs + now.fromAbroad + (now.passed ?? 0);
      // What comes once may be what the company builds with, so it is left out before that is taken off.
      const goesOn = theirsOf(now.afterTax - (now.once ?? 0));
      const planned = (1 - abroad) * goesOn + now.fromAbroad + (now.passed ?? 0);
      const spent = all.step(planned);
      const ofEach = planned === 0 ? 0 : spent / planned;
      const owners = ofEach * goesOn;
      return {
        owners: now.passed ? owners + ofEach * now.passed : owners,
        ownersAbroad: -abroad * owners,
        profitsAbroad: ofEach * now.fromAbroad,
      };
    },
  };
}
