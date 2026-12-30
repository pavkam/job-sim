/**
 * What owners spend of a change in profits. Each dollar after tax is theirs, paid out or kept, but for what a company puts into more
 * places and machines than before: that is spent already, on those. Of a change that lasts they spend one part, of one that may pass
 * nothing. Equations: docs/model/equations.md, "What lasts in an income". Design: docs/model/workplaces.md, rule 2.
 */
import { beginLastingIncome } from './lastingIncome';

export interface OwnersSetup {
  /** Months in which most of a change is taken for lasting: how long slumps lasted here. */
  readonly learnMonths: number;
  /** Of a lasting dollar, what they spend. */
  readonly ofLasting: number;
  /** Part of the profits made here that belongs to owners abroad. */
  readonly abroad: number;
}
/** All against the start, dollars a year. */
export interface ProfitsNow {
  /** After the taxes on profits and on what is sold. */
  readonly afterTax: number;
  /** What companies here put into their places and machines. */
  readonly invested: number;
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

/** What companies keep of more profit to build more than before. The rest of what they build is lent to them. */
const keptToBuild = ({ afterTax, invested }: ProfitsNow): number =>
  Math.max(0, Math.min(afterTax, invested));

export function beginOwnersSpending({ learnMonths, ofLasting, abroad }: OwnersSetup) {
  const spends = { lasting: ofLasting, passing: 0 };
  const here = beginLastingIncome(learnMonths, spends);
  const elsewhere = beginLastingIncome(learnMonths, spends);
  return (now: ProfitsNow): OwnersSpend => {
    const owners = here.step(now.afterTax - keptToBuild(now));
    return {
      owners,
      ownersAbroad: -abroad * owners,
      profitsAbroad: elsewhere.step(now.fromAbroad),
    };
  };
}
export type OwnersSpending = ReturnType<typeof beginOwnersSpending>;
