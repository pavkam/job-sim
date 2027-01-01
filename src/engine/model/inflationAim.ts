/** Treat a date of adoption separately from the value seen in a later year. A government
 * plan or exchange-rate arrangement is not an announcement by the central bank. */
import { factOf, type Country, type RunMoney } from '../../contract';
import type { ReadFacts } from './readFacts';

export function inflationAim(
  country: Country,
  from: number,
  inputs: ReadFacts,
): NonNullable<RunMoney['aim']> {
  const since = inputs.optionalFact('inflation_target_since');
  const target = factOf(country, 'inflation_target');
  if (since === undefined && target === undefined) {
    inputs.missing('inflation_target', 'people form their expectations from observed inflation');
    return { basis: 'observed prices' };
  }
  if (since === undefined && target!.year > from) {
    inputs.missing(
      'inflation_target_since',
      'the aim is known only from the date of the published target',
    );
  }
  const year = since ?? target!.year;
  return {
    basis: since === undefined ? 'published target' : 'start of target',
    year,
    month: Math.max(1, 1 + 12 * (year - from)),
  };
}
