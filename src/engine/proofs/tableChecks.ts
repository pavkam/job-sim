/**
 * What can't be in a story where machines take jobs, whatever the rules. The table of the new rules isn't written while a run shows it,
 * so a fault in a rule shows by itself and not only to who reads all rows.
 */
export interface Told {
  /** Against the start, a share of it, at the end of each year. */
  readonly gdp: readonly number[];
  /** Out of work against the start, a share of all who work or look for work, at the end of each year. */
  readonly unemploymentRate: readonly number[];
  /** Out of work at the start, the same share. */
  readonly unemployed0: number;
  /** What the story by itself adds by the end to what can be made, a share of GDP at the start. */
  readonly added: number;
  /** Jobs that the story itself takes by the end, and those that it opens, shares of all jobs at the start. */
  readonly lost: number;
  readonly created: number;
}

/** What the page shows is rounded to this, so less than it is no finding. */
const SHOWN = 0.001;
/** Below this part out of work, nobody is left whom a company could hire. */
const NOBODY_LEFT = 0.01;

const inPercent = (share: number): string => (100 * share).toFixed(1);

/** In how many years fewer people are out of work at the end than at the start, where it is two or more. */
export function fewerOutOfWork({
  unemploymentRate,
}: Pick<Told, 'unemploymentRate'>): string | undefined {
  const years = unemploymentRate.filter(change => change < -SHOWN).length;
  return years >= 2
    ? `fewer out of work than at the start at the end of ${years} years`
    : undefined;
}

/**
 * One line for each thing that can't be. `rateFromAbroad`: another country's bank sets the rate here, by who is idle there. Then nobody
 * takes a boom back, and fewer may be out of work than at the start. Elsewhere the bank does that.
 */
export function cannotBe(told: Told, rateFromAbroad = false): string[] {
  const { unemploymentRate, unemployed0, lost, created } = told;
  const fewer = rateFromAbroad ? undefined : fewerOutOfWork(told);
  const least = unemployed0 + Math.min(...unemploymentRate);
  return [
    ...(fewer ? [fewer] : []),
    ...(unemployed0 >= NOBODY_LEFT && least < NOBODY_LEFT
      ? [`only ${inPercent(least)}% out of work, ${inPercent(unemployed0)}% at the start`]
      : []),
    ...(created > lost + SHOWN
      ? [`the story opens ${inPercent(created)}% of the jobs and takes ${inPercent(lost)}%`]
      : []),
  ];
}

/**
 * More output at the end than the story itself adds. That can be, where a bank's lower rate gets people hired who lost their work, so it is
 * no fault by itself. But it is much to ask of a bank, so the table names it.
 */
export function moreThanAdded({ gdp, added }: Told): string | undefined {
  const end = gdp.at(-1)!;
  const own = Math.max(0, added);
  return end > own + SHOWN
    ? `GDP ends ${inPercent(end)}% above the start, the story itself adds ${inPercent(own)}%`
    : undefined;
}
