/** What a month at work and out of work comes to, for the parts of the model that follow. */
export interface Work {
  /** Share of the starting workforce that lost its place at work, wherever it is now. */
  readonly without: number;
  /** People still looking, weighted by any loss of skills after a year. */
  readonly skillLoss?: number;
  /**
   * The same people, each counted by the part of their pay after tax that nothing replaces: 1 without any income, 0.4 on benefits of
   * 60%, and what is missing in informal work, on shorter hours or in a job from the state. Loans fail by this.
   */
  readonly incomeLost: number;
  readonly labourIncome: number;
  /** Income tax and contributions that people at work pay out of their pay, dollars a year (payTax.ts). */
  readonly taxOnPay: number;
  /** What they pay on top because the state raised that tax. It is in payGap, shortBy and pricesGainKept already. */
  readonly taxOnPayHigher: number;
  /**
   * What companies paid who was let go this month, and what those have of it after tax. It is in labourIncome and in no month's pay. Neither
   * side takes it for lasting.
   */
  readonly severance?: { readonly paid: number; readonly kept: number };
  /** What the state pays by law for hours without work, before tax. The rest of what those people get is in labourIncome. */
  readonly forShorterHours?: number;
  /** What people cut because they are paid less, after tax. */
  readonly payGap: number;
  /** The same by group, the parts of payGap. Labour's own array, read only. */
  readonly payGapBy: Float64Array;
  /** What people at work have less than at their group's usual pay after tax, by group, dollars a year. Labour's own array, read only. */
  readonly shortBy: Float64Array;
  /** What everyone at work would have after tax at usual pay, by the group they came from, and by the group they work in. */
  readonly stillAtWork: number;
  readonly atUsualPay: number;
  readonly payLost: number;
  /** What the same pay buys more because prices fell, dollars a year. Part of labourIncome. */
  readonly pricesGain: number;
  /** What of it is left after tax. */
  readonly pricesGainKept: number;
  /** What buyers pay people who fell back on informal work and no longer spend at companies, dollars a year (informal.ts). */
  readonly informalNet: number;
  /** The same by kind of business, where a rule says who they took it from (startingOwn.ts). Without it they take it as households buy. */
  readonly informalNetIn?: ArrayLike<number> | undefined;
  /** What companies pay less for the same work because more people look for it, dollars a year. */
  readonly paySaved: number;
  /** Wages for a fixed mix of work, against their starting level. */
  readonly payIndex?: number;
}
