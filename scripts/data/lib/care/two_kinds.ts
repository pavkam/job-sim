/** Carers of children (ISCO 531) and of old and sick people (ISCO 532), from a count that names all five jobs in them. */
export interface CareJobs {
  /** All of ISCO 53. */
  readonly all: number;
  readonly children: number;
  readonly health: number;
  /** Childcare workers and teaching aides. */
  readonly ofChildren: readonly number[];
  /** Health care assistants, home care, and other personal care in health. */
  readonly ofHealth: readonly number[];
}
const sum = (list: readonly number[]): number => list.reduce((all, one) => all + one, 0);

/** The part that looks after children. Throws where the published rows don't add up. */
export function partOfChildren({ all, children, health, ofChildren, ofHealth }: CareJobs): number {
  if (!(all > 0) || ofChildren.length !== 2 || ofHealth.length !== 3 ||
       [...ofChildren,...ofHealth].some(n=>!Number.isSafeInteger(n)||n<0) ||
       sum(ofChildren) !== children || sum(ofHealth) !== health || children + health !== all) {
    throw new Error("The rows of the count don't add up");
  }
  return children / all;
}

/** Divides the carers that a country already has, so that the two always make them exactly. */
export function divide(carers: number, part: number) {
  if (!(part>=0&&part<=1&&carers>=0&&carers<=1)) {
    throw new Error('Invalid care share');
  }
  const child_carers = Number((carers * part).toFixed(6));
  return { child_carers, health_carers: Number((carers - child_carers).toFixed(6)) };
}

/**
 * Norway, fourth quarter of 2025, both sexes and all hours, as docs/research/care_occupations.md has them from table 12542 of Statistics
 * Norway on 1 January 2027. Counts of one and two are masked. We use this dated reading, with no network refresh.
 */
export const NORWAY = {
  table: 'https://www.ssb.no/en/statbank/table/12542',
  read: '2027-01-01',
  jobs: {
    all: 284_186,
    children: 105_748,
    health: 178_438,
    ofChildren: [92_810, 12_938],
    ofHealth: [94_246, 14_321, 69_871],
  },
  previous: { all: 284_418, children: 105_563 },
} as const;
