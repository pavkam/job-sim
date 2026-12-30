import type { Traced, Unit } from '../contract';
import { sayValue } from './words';

/** What the errors of the numbers it began with come to, or that nobody states them. */
export function errorWords(
  { error, inputs, withoutError }: Pick<Traced, 'error' | 'inputs' | 'withoutError'>,
  unit: Unit,
): string {
  if (withoutError === inputs) {
    return `Nobody can say yet. None of the ${inputs} numbers it begins with states how far off it may be.`;
  }
  const far = `${sayValue(error, unit, undefined)} more or less`;
  return withoutError === 0
    ? `About ${far}. Two times in three the truth lies no further away.`
    : `At least ${far}. ${withoutError} of the ${inputs} numbers it begins with ${withoutError === 1 ? 'doesn’t state its' : 'don’t state their'} own error, so it is more than that.`;
}
