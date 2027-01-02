/**
 * What two kinds of European statistics say of care, country by country: who works there and what is sold (business survey, labour force
 * survey), and who finances it (System of Health Accounts). Each answers a question of its own. None of them is the part of social care that
 * the state buys, so the model takes none. docs/research/care_providers.md
 */
export interface Industry {
  /** Market producers alone. */
  readonly jobs?: number;
  /** Millions of euros. */
  readonly sales?: number;
  /** Everybody at work there by the labour force survey, in people. */
  readonly atWork?: number;
}
export interface Money {
  readonly all: number;
  /** The state and the schemes that the law makes people join. Some of those are private. */
  readonly byLaw: number;
  readonly state?: number;
  readonly schemes?: number;
  /** d: the country counts it another way. p: not final. e: estimated. */
  readonly flags: string;
}
export interface Place {
  readonly homes?: Industry;
  readonly help?: Industry;
  /** Child day care, which is a part of `help`. */
  readonly children?: Industry;
  readonly flags: string;
  readonly money: Readonly<Partial<Record<Use, Money>>>;
}
/** HC3: care for health reasons. HC34: the part of it at home. HCR1: help with everyday life, beside HC3. HP2: whoever runs a home. */
export type Use = 'HC3' | 'HC34' | 'HCR1' | 'HP2';

const both = (one?: number, other?: number): number | undefined =>
  one === undefined || other === undefined ? undefined : one + other;
const over = (part?: number, all?: number): number | undefined =>
  part === undefined || !all ? undefined : part / all;

/** Undefined where a number is missing. A gap is never a zero, nor what the state does. */
export function scope({ homes, help, children }: Place) {
  const jobs = both(homes?.jobs, help?.jobs);
  return {
    marketOnly: {
      childrenOfJobs: over(children?.jobs, jobs),
      childrenOfSales: over(children?.sales, both(homes?.sales, help?.sales)),
    },
    /** Jobs at market producers over all people at work. Above 1 is possible, as jobs and people differ. The rest isn't the state's. */
    jobsOverWorkers: over(jobs, both(homes?.atWork, help?.atWork)),
  };
}
export const byLaw = (money?: Money): number | undefined => over(money?.byLaw, money?.all);
