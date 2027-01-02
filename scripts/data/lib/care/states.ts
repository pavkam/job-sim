/**
 * Jobs and the pay of newcomers in care, by US state, from the Quarterly Workforce Indicators of the census. What happened in the slump of
 * 2007 to 2011 is described here. No number for the model is drawn from it. docs/research/care_states.md
 */
export interface Quarter {
  /** The census' number of the state. */
  readonly state: string;
  /** NAICS, four digits. 00 is the whole economy. Private employers alone. */
  readonly industry: string;
  readonly year: number;
  /** Jobs at the beginning of the quarter. Absent where the census withholds it or has none. */
  readonly jobs?: number;
  /** New people who stayed a whole quarter, and what they earned a month in it. */
  readonly stayed?: number;
  readonly earned?: number;
  /** All new people. Their number is no weight for the pay of those who stayed. */
  readonly came?: number;
}
export const ROWS = {
  'home health': ['6216'],
  'individual and family services': ['6241'],
  'homes for the old': ['6231', '6233'],
  'child care': ['6244'],
  hospitals: ['6221', '6222', '6223'],
  // All of 722 has caterers and bars too.
  restaurants: ['7225'],
} as const;
const CARE = [
  'home health',
  'individual and family services',
  'homes for the old',
  'child care',
  'hospitals',
] as const;
const [ARIZONA, MINNESOTA] = ['04', '27'];

const sum = (list: readonly number[]): number => list.reduce((all, one) => all + one, 0);

/** Jobs of a year in these industries: the mean of its four quarters, states added. Throws where a cell is missing. */
export function jobsIn(
  quarters: readonly Quarter[],
  industries: readonly string[],
  year: number,
  states: readonly string[],
): number {
  const cells = quarters.filter(
    one => one.year === year && industries.includes(one.industry) && states.includes(one.state),
  );
  const known = cells.flatMap(({ jobs }) => (jobs === undefined ? [] : [jobs]));
  if (known.length !== 4 * industries.length * states.length) {
    throw new Error(
      `${industries.join()} ${year}: ${known.length} cells in place of ${4 * industries.length * states.length}`,
    );
  }
  return sum(known) / 4;
}

/** What newcomers who stayed a quarter earned a month, each counted once. By all who came it would be another number. */
export function payIn(
  quarters: readonly Quarter[],
  industries: readonly string[],
  year: number,
  states: readonly string[],
  weight: 'stayed' | 'came' = 'stayed',
): number {
  const cells = quarters.flatMap(one =>
    one.year === year &&
    industries.includes(one.industry) &&
    states.includes(one.state) &&
    one.earned !== undefined &&
    one[weight] !== undefined
      ? [{ earned: one.earned, people: one[weight] }]
      : [],
  );
  return sum(cells.map(one => one.earned * one.people)) / sum(cells.map(({ people }) => people));
}

/** Arizona has nothing for 2003. Minnesota withholds its psychiatric hospitals (6222) in 2011, so it is out where hospitals count. */
export const statesFor = (
  all: readonly string[],
  row: keyof typeof ROWS | 'outside care',
): string[] =>
  all.filter(
    state =>
      state !== ARIZONA && (state !== MINNESOTA || (row !== 'hospitals' && row !== 'outside care')),
  );

export function outsideCare(
  quarters: readonly Quarter[],
  year: number,
  states: readonly string[],
): number {
  return (
    jobsIn(quarters, ['00'], year, states) -
    sum(CARE.map(row => jobsIn(quarters, ROWS[row], year, states)))
  );
}

/**
 * What the model may be compared with, chosen on 2 January 2027. Our reader drops every row after 2013 and we have opened no file of another
 * state, so we chose without knowing these numbers. Whoever uses them says which ones.
 */
export const UNSEEN = {
  years: [2019, 2023],
  otherStates: 'Every state outside the 24 of the note that has all cells of 2007 and 2011',
  compares:
    'The change in jobs by row, and in the pay of newcomers who stayed, weighted by those who stayed. Direction first, then size',
  never: 'A coefficient for pay from 2007 to 2011',
} as const;
