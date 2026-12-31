/** What passes between countries. Links hold facts only: what follows from them, the engine works out. */
import type { Code } from './names';
import type { Known } from './number';

/** The other country, and `other` for all the small ones together. */
type To = Readonly<Partial<Record<Code | 'other', number>>>;
/** What a country sells to others and owns there. A script writes one such file for each country. */
export interface Outward {
  /** Absent where nobody has counted it. */
  readonly sellsTo?: Known<'of GDP', To>;
  readonly holdsStateBondsOf?: Known<'dollars', To>;
  readonly holdsBondsOf?: Known<'dollars', To>;
  /** Companies there that belong to owners here, a tenth or more. */
  readonly ownsCompaniesIn?: Known<'dollars', To>;
  /** Of the profits here in companies that somebody abroad controls: the part of each country, by the last owner. */
  readonly profitsControlledFrom?: Known<'share', To>;
  readonly holdsSharesOf?: Known<'dollars', To>;
  /** What its banks lend there. */
  readonly banksLendTo?: Known<'dollars', To>;
  /** What customs there take of its goods, on average. */
  readonly paysCustomsTo?: Known<'share', To>;
}
