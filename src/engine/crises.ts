/** The real crises that the model is compared with and whose records bound what it can say. */
import type { ComparedFigure } from '../contract';

export interface Crisis {
  readonly iso3: string;
  /** Last year before it. */
  readonly from: number;
  readonly to: number;
  /** What one of our own rules was chosen to fit, see data/effects/model.csv. */
  readonly fitted: readonly ComparedFigure['id'][];
}

export const CRISES: readonly Crisis[] = [
  { iso3: 'GRC', from: 2008, to: 2013, fitted: ['unemployment', 'gini'] },
  { iso3: 'ESP', from: 2007, to: 2013, fitted: ['gini'] },
  { iso3: 'USA', from: 2007, to: 2009, fitted: [] },
  // Short-time work kept people in their jobs while output fell: data/episodes/labour_crises.csv and docs/research/crises.md.
  { iso3: 'DEU', from: 2008, to: 2009, fitted: [] },
  { iso3: 'BRA', from: 2014, to: 2016, fitted: [] },
  // The peg broke, which the model can't show: prices and output should come out too low.
  { iso3: 'THA', from: 1997, to: 1998, fitted: [] },
  // Oil income fell, and foreign workers left with their jobs.
  { iso3: 'SAU', from: 2016, to: 2018, fitted: [] },
  // Not Nigeria 2015-17: the records have jobs growing every year, so there is nothing for the job rules to follow.
];

/** The countries of the crises, in words. */
export const CRISIS_NAMES: Readonly<Record<string, string>> = {
  GRC: 'Greece',
  ESP: 'Spain',
  USA: 'the United States',
  DEU: 'Germany',
  BRA: 'Brazil',
  THA: 'Thailand',
  SAU: 'Saudi Arabia',
};
