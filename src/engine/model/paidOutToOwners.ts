/**
 * Which part of what owners have reaches them as income that published figures count: dividends, interest, rent and what a small
 * business leaves. The rest stays in companies. Equations: docs/model/equations.md, H5.
 */

export interface IncomeByTenth {
  /** Part of all income that this tenth of households gets. */
  readonly share: number;
  /** Part of its income that comes from what it owns. */
  readonly fromOwning: number;
}

/**
 * `otherIncome`: what people get from work and from the state, dollars a year. `have`: what owners here have in a year. If the part s
 * of all income comes from owning, the other income is the part 1 - s, so owning brings s / (1 - s) times that.
 */
export function paidOutToOwners(
  tenths: readonly IncomeByTenth[],
  otherIncome: number,
  have: number,
): number {
  const all = tenths.reduce((sum, { share }) => sum + share, 0);
  if (!(all > 0) || !(have > 0)) {
    return 1;
  }
  const part = tenths.reduce((sum, { share, fromOwning }) => sum + share * fromOwning, 0) / all;
  return part < 1 ? Math.min(1, ((part / (1 - part)) * otherIncome) / have) : 1;
}
