import type { Coverage } from '../../scripts/build-data/coverage';

/** Set by vite.config.ts from the checks in data/. */
declare const __COVERAGE__: Coverage | undefined;

export const COVERAGE: Coverage | undefined = __COVERAGE__;

/** A part in percent. What is there is never said to be 0, and what is missing never to be all. */
function part(count: number, all: number): string {
  const share = (count / all) * 100;
  if (count > 0 && share < 1) {
    return 'less than 1%';
  }
  return count < all && share > 99 ? 'over 99%' : `${Math.round(share)}%`;
}

const round = (count: number) => Number(count.toPrecision(3)).toLocaleString('en-US');

/** How a kind of number was checked, the most common way first. What didn't happen isn't said. */
function waysOf(
  { published, second, open, reread, fits }: Coverage['figures'],
  onlyFits: (share: string) => string,
): string {
  const ways: readonly (readonly [number, (share: string) => string])[] = [
    [second, share => `For ${share} a second source agrees, or we found out why it differs.`],
    [reread, share => `${capital(share)} we read twice in the same source.`],
    [open, share => `For ${share} a second source differs and we don’t know why.`],
    [fits, onlyFits],
  ];
  return ways
    .filter(([count]) => count > 0)
    .sort(([a], [b]) => b - a)
    .map(([count, say]) => say(part(count, published)))
    .join(' ');
}

const capital = (words: string) => words.charAt(0).toUpperCase() + words.slice(1);

const isSmall = (share: string) => share.startsWith('less');
const another = (share: string) => (isSmall(share) ? share : `another ${share}`);
const theOther = (share: string) => (isSmall(share) ? capital(share) : `The other ${share}`);

/** First what people see most, then the big tables, then what is only ours. */
export function sayCoverage({ figures, tables, ours, others }: Coverage): string[] {
  const { all, compared, roughly } = others;
  const rest = all - compared - roughly;
  return [
    `Somebody other than the person who entered them has compared, read again or worked out again ${part(compared, all)} of all ${round(all)} numbers, our own estimates included.${roughly > 0 ? ` For ${another(part(roughly, all))}, somebody else has only checked that the total or the range is possible.` : ''}${rest > 0 ? ` ${theOther(part(rest, all))} have been checked only by the person who entered them.` : ''}`,
    `The main figures of a country, such as its GDP, its people out of work or its tax income: ${round(figures.published)} of them were published by others. ${waysOf(figures, share => `${capital(share)} have neither a second source nor a second reading.`)}`,
    `The big tables, such as who sells to whom and who earns how much: another ${round(tables.published)}. ${waysOf(tables, share => `${capital(share)} are checked only by their total or by the range they have to lie in, so a mistake inside such a table could have gone unseen.`)}`,
    `Another ${round(ours)} numbers are our own estimates, marked with ≈, because we found no published number to use or to check them against.`,
  ];
}
