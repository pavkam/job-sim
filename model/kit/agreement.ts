/** What countries agree on about trade in goods. Between two countries the deepest agreement counts that both are in. */
import type { Source } from './number';

export interface TradeAgreement {
  readonly name: string;
  /**
   * In a customs union goods move free of customs and all take the same customs from outside. Free trade frees most goods, but each
   * country keeps its own customs towards others. A partial agreement lowers customs on some goods.
   */
  readonly kind: 'customs union' | 'free trade' | 'partial';
  /** The day it began, or the year where the source has no more. Who joined later says so. */
  readonly since: string;
  readonly from: Source;
  /** Its number in the list of the World Trade Organization, where it stands there. */
  readonly wto?: string;
}
type Known = Omit<TradeAgreement, 'name' | 'kind'>;
const agreement =
  (kind: TradeAgreement['kind']) =>
  (name: string, known: Known): TradeAgreement => ({ name, kind, ...known });

export const customsUnion = agreement('customs union');
export const freeTrade = agreement('free trade');
export const partialAgreement = agreement('partial');
