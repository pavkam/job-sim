/** The runs that Watch needs for an address: the same for the screen, and before it, so that it is never empty. */
import { isSettled } from '../app/simulator';
import {
  WORLD,
  type Iso3,
  type PolicyId,
  type Run,
  type Simulator,
  type WorldRun,
} from '../contract';
import type { Future } from '../curves/futures';
import { scenarioFor } from '../curves/useScenario';
import type { Setup } from '../share/code';
import { withProgress, type Job } from '../world/progress';
import { runFor, runInWorldFor, worldFor } from './runs';

export interface Watched {
  readonly iso3: Iso3;
  /** The country with the shock, when this one is shown inside that world. */
  readonly within: string | null;
  readonly setup: Setup;
  readonly other: Omit<Future, 'name'> | null;
  /** The answer from "What could be done?" that the run has. */
  readonly policy: PolicyId | null;
  /** Another country with the same curves. */
  readonly beside: Iso3 | null;
}

const NOTHING: Promise<undefined> = Promise.resolve(undefined);

/** "What could be done?" is only for one country on its own, never for the world or inside another one's shock. */
export const policyFor = ({ iso3, within, policy }: Watched): PolicyId | null =>
  iso3 !== WORLD && !within ? policy : null;

/** The other country, if it can stand beside this one: only next to one country on its own. */
export const besideFor = ({ iso3, within, beside }: Watched): Iso3 | null =>
  iso3 !== WORLD && !within && beside !== WORLD && beside !== iso3 ? beside : null;

const NO_WORLD = withProgress(() => NOTHING);

/** Every country's run, for the map of the world. Nothing for a country. */
export const worldOf = (
  simulator: Simulator,
  { iso3, setup }: Watched,
): Job<WorldRun | undefined> =>
  iso3 === WORLD ? worldFor(simulator, scenarioFor(iso3, setup)) : NO_WORLD;

/** The run on the screen. For the world it is the sum of all countries, worked out once for both. */
export function firstOf(simulator: Simulator, watched: Watched): Promise<Run | undefined> {
  const { iso3, within, setup } = watched;
  if (iso3 === WORLD) {
    return worldFor(simulator, scenarioFor(iso3, setup)).total;
  }
  return within
    ? runInWorldFor(simulator, scenarioFor(within, setup), iso3)
    : runFor(simulator, scenarioFor(iso3, setup, setup.draft, policyFor(watched)));
}

/** The one beside it: another country, the same without the answer, or another future. */
export function secondOf(simulator: Simulator, watched: Watched): Promise<Run | undefined> {
  const { iso3, within, setup, other } = watched;
  const country = besideFor(watched);
  const ask = () => {
    if (country) {
      return runFor(simulator, scenarioFor(country, setup));
    }
    if (policyFor(watched)) {
      return runFor(simulator, scenarioFor(iso3, setup));
    }
    return other && !within ? runFor(simulator, scenarioFor(iso3, other, setup.draft)) : NOTHING;
  };
  const first = firstOf(simulator, watched);
  if (isSettled(first)) {
    return ask();
  }
  // One after the other: the simulator drops a run that waits when a newer one is asked for.
  const next = first.then(ask);
  // Someone may leave before a run fails. Then nobody is there to be told.
  next.catch(() => null);
  return next;
}
