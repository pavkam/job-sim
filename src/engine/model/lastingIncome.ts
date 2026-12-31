/**
 * What somebody spends of an income that changed, when nobody can know yet whether the change is there to stay. The longer it lasts, the
 * more of it they take for lasting. Of that they spend one part, of the rest, which may pass, another. Workers and owners learn at one
 * pace: if owners were quicker, a dollar that moves from pay to profits would raise spending for a while, for no reason at all. It never
 * does with one pace, as long as owners spend no larger part of a dollar than workers, of what lasts and of what may pass. Who has their
 * income back stops saving for a loss that is over.
 * Equations: docs/model/equations.md, "What lasts in an income".
 */

export interface SpendsOf {
  /** Of a dollar a year more that lasts. */
  readonly lasting: number;
  /** Of a dollar a year more that may pass. Never more than of one that lasts. */
  readonly passing: number;
}

export interface LastingIncome {
  /** What is spent more this month, dollars a year, when the income is `change` dollars a year above the start. */
  step(change: number): number;
  /** What is taken for lasting now, dollars a year. */
  lasting(): number;
}

/** `learnMonths`: months in which most of a change that stays is taken for lasting, as long as a slump lasted in this country. */
export function beginLastingIncome(learnMonths: number, spends: SpendsOf): LastingIncome {
  const pace = 1 / Math.max(1, learnMonths);
  let lasting = 0;
  return {
    step(change) {
      const learned = lasting + (change - lasting) * pace;
      // Nobody can have lost more for good than is missing now, nor gained more than is there. What is over is over.
      lasting = Math.max(Math.min(0, change), Math.min(Math.max(0, change), learned));
      return spends.lasting * lasting + spends.passing * (change - lasting);
    },
    lasting: () => lasting,
  };
}
