import { CUT_KINDS } from '../../spendingKinds';

/** What households cut first, for each kind of spending, in the lower and the upper half of incomes. */
export const SPENDING_CUTS = CUT_KINDS.flatMap(kind => [
  `spending_cut_${kind}_lower`,
  `spending_cut_${kind}_upper`,
]);
