import type { FactRecord } from '../contract';
import { formatPercent } from '../app/format';
import { sayFact } from './checks';

const MOST_DECIMALS = 4;

/**
 * How far off a published number may be, as its publisher says: "65.7%. The publisher is 90% sure that it lies between 65.2% and
 * 66.2%." The number again only where the range needs it finer than it stands above.
 */
export function rangeWords(record: FactRecord): string | undefined {
  const { error, value, unit } = record;
  if (error === undefined) {
    return undefined;
  }
  const { low, high, covers, source } = error;
  // As many decimals as it takes to tell the ends from the number.
  const wide = 100 * (high - low);
  const decimals = Math.min(MOST_DECIMALS, Math.max(0, 1 - Math.floor(Math.log10(wide))));
  const say = (amount: number) =>
    unit === 'share' || unit === 'share_of_gdp'
      ? formatPercent(amount, decimals)
      : sayFact(record, amount);
  const finer = say(value) === sayFact(record, value) ? '' : `${say(value)}. `;
  // The number may stand under the name of somebody who only passes it on.
  const who = source === undefined ? 'The publisher is' : `${source.publisher}:`;
  return `${finer}${who} ${formatPercent(covers)} sure that it lies between ${say(low)} and ${say(high)}.`;
}
