import { factOf, type Country } from './country';
import type { Run } from './run';

/** How fast prices rise a year without the shock: what the IMF projects, else what the central bank aims at. We carry it on to the end. */
export const usualInflation = (country: Country): number | undefined =>
  factOf(country, 'inflation_expected')?.value ?? factOf(country, 'inflation_target')?.value;

/**
 * Prices as a multiple of those in the first year, as people pay them. `priceLevel` in a run only says how far they are from the
 * path without the shock, and on that path they rise too: 28% lower than without the shock may be 13% higher than at the start.
 */
export function pricesSinceStart(
  { money }: Pick<Run, 'money'>,
  country: Country,
  entry: number,
): { readonly now: number; readonly without: number } | undefined {
  const usual = usualInflation(country);
  if (money === undefined || usual === undefined) {
    return undefined;
  }
  const without = (1 + usual) ** (entry / 12);
  return { now: (money.priceLevel.values[entry]! / money.priceLevel.baseline) * without, without };
}
