import { normalTaxation as rule, type Taxation as Rule } from '../../src/engine/model/taxation';
import type { By, Tax } from '../kit/names';
import type { Known } from '../kit/number';

/** How a state takes its money: what each tax brings in, and the rule by which it moves with the economy. */
export interface Taxation {
  readonly brings: Known<'of GDP', By<Tax>>;
  readonly rule: Rule;
}

/** Taxes on pay, spending, profits, imports and homes, each taken from what it is named after. */
export const normalTaxation = {
  /** A country says what its taxes bring in. With `rule` it can also change how they move. */
  adjusted: (own: Pick<Taxation, 'brings'> & Partial<Taxation>): Taxation => ({ rule, ...own }),
};
