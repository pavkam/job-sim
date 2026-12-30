/** The numbers under the colours of a world run's map. No screen, no React. */

export interface Steps {
  readonly lowest: number;
  /** The four values between the five colours. */
  readonly breaks: readonly number[];
  readonly highest: number;
  /** Nobody knows yet how far the last colour goes, so its end has no number: "0, 6, 12, 14, 16%+". */
  readonly isOpen?: boolean;
}

const NUMBER = /[−+-]?\$?[\d.,]+(?:k|m|bn|tn)?/;
/** A unit written as a word after the number: "26.8 million". The last label keeps it. */
const SHORT_UNIT: Readonly<Record<string, string>> = {
  thousand: 'k',
  million: 'm',
  billion: 'bn',
  trillion: 'tn',
};
const UNIT_WORD = /^\s*(thousand|million|billion|trillion)\b/;

/** "m" of "26.8 million", none of "697,000" or "$2.3k". */
function unitOf(text: string): string | undefined {
  const number = NUMBER.exec(text);
  const word = number && UNIT_WORD.exec(text.slice(number.index + number[0].length))?.[1];
  return word ? SHORT_UNIT[word] : undefined;
}

/**
 * Every border between two colours is named, not only both ends. The heading above says what is counted
 * ("lower than without the shock"), so each label is only its number; the last keeps its unit, as "1.0%", and a low end
 * without a number, as "as before", reads "0". Where the units differ every label names its own, "$730m" before "$3.4bn". Short
 * labels don't run into each other on a tablet.
 */
export function stepLabels(
  format: (value: number) => string,
  { lowest, breaks, highest, isOpen = false }: Steps,
): string[] {
  if (isOpen) {
    return [...stepLabels(format, { lowest, breaks: breaks.slice(0, -1), highest: breaks.at(-1)! })]
      .map((label, index) => (index === breaks.length ? `${label}+` : label))
      .concat('');
  }
  const all = [lowest, ...breaks, highest].map(value => format(value));
  const units = all.map(unitOf);
  const last = all.length - 1;
  // A plain "515,000" beside "1.01 million" is a unit of its own, only nought needs none.
  const isMixed = new Set(units.filter((_, index) => /[1-9]/.test(all[index]!))).size > 1;
  return all.map((text, index) => {
    const number = NUMBER.exec(text)?.[0];
    if (number === undefined) {
      return index === 0 ? '0' : text;
    }
    if (index !== last && (!isMixed || !/[1-9]/.test(number))) {
      return number;
    }
    // Short, so it doesn't run into the label before it: "26.8m".
    const unit = units[index] ?? (index === last && text.includes('%') ? '%' : '');
    return `${number}${unit}`;
  });
}
