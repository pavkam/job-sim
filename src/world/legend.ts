/** The numbers under the colours of a world run's map. No screen, no React. */

export interface Steps {
  readonly lowest: number;
  readonly breaks: readonly number[];
  readonly highest: number;
}

const NUMBER = /[−+-]?\$?[\d.,]+(?:k|m|bn|tn)?/;
/** A unit written as a word after the number: "26.8 million". The last label keeps it (tester, task 313). */
const SHORT_UNIT: Readonly<Record<string, string>> = {
  thousand: 'k',
  million: 'm',
  billion: 'bn',
  trillion: 'tn',
};
const UNIT_WORD = /^\s*(thousand|million|billion|trillion)\b/;

/**
 * Every border between two colours is named, not only both ends (task 259, N11). The heading above says what is counted
 * ("lower than without the shock"), so each label is only its number; the last keeps its unit, as "1.0%", and a low end
 * without a number, as "as before", reads "0". Short labels don't run into each other on a tablet.
 */
export function stepLabels(
  format: (value: number) => string,
  { lowest, breaks, highest }: Steps,
): string[] {
  const all = [lowest, ...breaks, highest];
  return all.map((value, index) => {
    const text = format(value);
    const number = NUMBER.exec(text)?.[0];
    if (number === undefined) {
      return index === 0 ? '0' : text;
    }
    if (index !== all.length - 1) {
      return number;
    }
    const word = UNIT_WORD.exec(text.slice(text.indexOf(number) + number.length))?.[1];
    // Short, so it doesn't run into the label before it: "26.8m".
    return word ? `${number}${SHORT_UNIT[word]}` : text.includes('%') ? `${number}%` : number;
  });
}
