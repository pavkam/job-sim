/**
 * How much capital goes into a place to work that is built this month, against one of the start. Dearer capital makes companies build
 * places with less of it. Places that stand keep the mix they were built with. This is the only way in which the central bank reaches
 * what companies invest. Read only under the new rules. See docs/model/rate.md, part 3.
 */
import { readFacts } from './readFacts';
import type { Country } from '../../contract';
import { beginCapitalCost, cheapestMix } from './capitalCost';
import type { Effects } from './effects';
import type { MoneyNow } from './month';

/** By month, 1 at the start. */
export type CapitalPerPlace = (money: Pick<MoneyNow, 'expectedReal'>) => number;

/**
 * `payShare`: part of all that is made that goes to people. `wear`: part of the capital that is replaced in a year. Where a country
 * lacks one of these facts, nobody can say what its capital costs, and the bank's rate doesn't move what companies invest there.
 */
export function capitalPerPlaceOf(
  country: Country,
  effects: Effects,
  payShare: number,
  wear: number,
  inputs = readFacts(country),
): CapitalPerPlace {
  const [safeReturn, ownersForRisk, lendersForRisk, borrowed, tax, taxOnReturn] = (
    [
      'safe_return',
      'owners_ask_for_risk',
      'lenders_ask_for_risk',
      'company_capital_borrowed',
      'profit_tax_rate',
      'new_capital_tax',
    ] as const
  ).map(indicator => inputs.whenKnown(indicator, 'no price response in capital per workplace'));
  if (
    safeReturn === undefined ||
    ownersForRisk === undefined ||
    lendersForRisk === undefined ||
    borrowed === undefined ||
    tax === undefined ||
    taxOnReturn === undefined ||
    !(wear > 0)
  ) {
    return () => 1;
  }
  // How many loans of companies fail in a year isn't known by country, so a point for the bank is taken for a point on a loan.
  const costNow = beginCapitalCost({
    wear,
    safeReturn,
    ownersForRisk,
    lendersForRisk,
    borrowed,
    tax,
    taxOnReturn,
    failing: 0,
    lost: 0,
  });
  const mix = cheapestMix({ payShare, replaces: effects.of('machines_replace_people') });
  // Pay stays at 1 here until places to work are tied in (places.ts). Otherwise investment would move with pay, but no job would.
  return ({ expectedReal }) => (expectedReal ? mix(1, costNow(expectedReal).cost).capital : 1);
}
