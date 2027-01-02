import type { LoanRule } from '../../src/engine/model/loanRange';
import { isKnown, type Known, type Place, type Unit } from '../kit/number';

/** A limit of a law with the place that it stands in. The engine gets the same rule with plain numbers, by `plain`. */
export interface LimitOfLaw extends LoanRule<Known<Unit>> {
  readonly at: Place;
  readonly valuationAt?: Place;
  /** Its lines on the list of the European Systemic Risk Board. */
  readonly register?: readonly string[];
  readonly note?: string;
}
type Own = Omit<LimitOfLaw, 'id' | 'iso3' | 'test' | 'at' | 'force' | 'evidence'> &
  Partial<Pick<LimitOfLaw, 'force' | 'evidence'>>;

/** Rules of one country are binding and read in the text of their authority, unless they say otherwise. */
export const rulesOf =
  (iso3: string, at: Place, usual: Partial<Own> = {}) =>
  (test: LimitOfLaw['test'], id: string, own: Own): LimitOfLaw => ({
    force: 'binding',
    evidence: 'text read',
    ...usual,
    ...own,
    id: `${iso3}-${test}${id && `-${id}`}`,
    iso3,
    test,
    at,
  });

const bare = (one: unknown): unknown => {
  if (isKnown(one)) {
    return one.value;
  }
  if (Array.isArray(one)) {
    return one.map(bare);
  }
  return typeof one === 'object' && one !== null
    ? Object.fromEntries(Object.entries(one).map(([name, value]) => [name, bare(value)]))
    : one;
};
const FOR_PEOPLE = new Set(['at', 'valuationAt', 'register', 'note']);
export const plain = (rule: LimitOfLaw): LoanRule<number> =>
  bare(
    Object.fromEntries(Object.entries(rule).filter(([name]) => !FOR_PEOPLE.has(name))),
  ) as LoanRule<number>;
