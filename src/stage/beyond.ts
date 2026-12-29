/** What the notice at the top of Watch says: what the simulation is, or which figure is outside what the model was built on. */
import type { Beyond, Run, WorldRun } from '../contract';
import { sayPercent } from '../design/values';

/** A run has one reason or several. */
const listed = (beyond: Run['beyond']): readonly Beyond[] => [beyond ?? []].flat();

/** One sentence for each figure that is outside: how far it is, and against what it was measured. */
const WORDS: Readonly<Record<Beyond['why'], (run: Run, entry: number) => string>> = {
  jobs: ({ metrics: { employed }, informal, total }, entry) => {
    const missing = employed.baseline - employed.values[entry]! + informal[entry]!;
    return `Jobs are missing for ${sayPercent(missing / total)} of all who work or look for work. That is more than in any real crisis that we compared the model with.`;
  },
};

/** Why the run can't be trusted in this month. Empty while it can. */
export const reasonsAt = (run: Run, entry: number): readonly string[] =>
  listed(run.beyond)
    .filter(({ from }) => entry >= from)
    .map(({ why }) => WORDS[why](run, entry));

interface Outside {
  /** The countries of a world run that are outside in this month, in the order of the run. */
  readonly countries: readonly string[];
  readonly of: number;
}

export const outsideAt = ({ countries, beyond }: WorldRun, entry: number): Outside => ({
  countries: countries.filter((_, c) => listed(beyond[c]).some(({ from }) => entry >= from)),
  of: countries.length,
});
