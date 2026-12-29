/** What happens in which year, for the picture. */
import { SPAN, type Answers } from './draw';

export interface Mark {
  readonly year: number;
  readonly words: string;
  /** Where there is no room for all the words. */
  readonly brief: string;
}

export function marksOf({ stops, leap, robots }: Answers): Mark[] {
  return [
    ...(stops === null
      ? []
      : [{ year: stops, words: 'AI stops improving, companies catch up', brief: 'AI stops' }]),
    ...(leap ? [{ year: leap.year, words: 'The leap', brief: 'The leap' }] : []),
    ...(robots ? [{ year: robots.year, words: 'Robots come', brief: 'Robots' }] : []),
  ]
    .filter(({ year }) => year >= SPAN.from && year <= SPAN.to)
    .toSorted((a, b) => a.year - b.year);
}

export interface Room {
  /** Where the line of the mark stands, and how far words may reach on both sides. */
  readonly at: number;
  readonly from: number;
  readonly to: number;
  /** Width of one letter. */
  readonly letter: number;
}

const GAP = 6;

/** All the words after the line, or before it, or else the brief ones on the side with more room. */
export function placeMark(
  { words, brief }: Mark,
  { at, from, to, letter }: Room,
): { readonly said: string; readonly before: boolean } {
  for (const said of [words, brief]) {
    const width = said.length * letter + GAP;
    if (at + width <= to) {
      return { said, before: false };
    }
    if (at - width >= from) {
      return { said, before: true };
    }
  }
  return { said: brief, before: at - from > to - at };
}
