import type { FactRecord } from '../contract';
import { formatPercent } from '../app/format';
import { sayFact } from './checks';

const MOST_DECIMALS = 4;

/**
 * How far off a published number may be, as its publisher says: "65.7%. The publisher is 90% sure that it lies between 65.2% and
 * 66.2%." Of an estimate, what we think. The number again only where the range needs it finer than it stands above.
 */
export function rangeWords(record: FactRecord): string | undefined {
  const { error, range, value, unit } = record;
  const ends = error ?? range;
  if (ends === undefined) {
    return undefined;
  }
  const { low, high } = ends;
  // As many decimals as it takes to tell the ends from the number.
  const wide = 100 * (high - low);
  const decimals = Math.min(MOST_DECIMALS, Math.max(0, 1 - Math.floor(Math.log10(wide))));
  const say = (amount: number) =>
    unit === 'share' || unit === 'share_of_gdp'
      ? formatPercent(amount, decimals)
      : sayFact(record, amount);
  const finer = say(value) === sayFact(record, value) ? '' : `${say(value)}. `;
  const between = `it lies between ${say(low)} and ${say(high)}.`;
  if (error === undefined) {
    return `${finer}We think that ${between}`;
  }
  // The number may stand under the name of somebody who only passes it on.
  const who = error.source === undefined ? 'The publisher is' : `${error.source.publisher}:`;
  return `${finer}${who} ${formatPercent(error.covers)} sure that ${between}`;
}
