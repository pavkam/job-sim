/** The runs that Watch needs for an address: the same for the screen, and before it, so that it is never empty. */
import { isSettled } from '../app/simulator';
import {
  WORLD,
  type Iso3,
  type PolicyId,
  type Run,
  type Scenario,
  type Simulator,
  type WorldRun,
} from '../contract';
import type { Future } from '../curves/futures';
import { scenarioFor } from '../curves/useScenario';
import type { Setup } from '../share/code';
import { passOn, withProgress, type Job } from '../world/progress';
import { runFor, runInWorldFor, worldFor, storyIn, type FirstMonths } from './runs';
import { isStopped, stop, type Question } from './stopped';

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

/** What is worked out for the run on the screen, unless that is a country inside another one's world. */
function firstQuestion(watched: Watched): Question {
  const { iso3, setup } = watched;
  return iso3 === WORLD
    ? { kind: 'world', scenario: scenarioFor(iso3, setup) }
    : { kind: 'run', scenario: storyIn(scenarioFor(iso3, setup, setup.draft, policyFor(watched))) };
}

/** The one beside it: another country, the same without the answer, or another future. */
function secondQuestion(watched: Watched): Question | null {
  const { iso3, within, setup, other } = watched;
  const country = besideFor(watched);
  if (country) {
    return { kind: 'run', scenario: storyIn(scenarioFor(country, setup)) };
  }
  if (policyFor(watched)) {
    return { kind: 'run', scenario: storyIn(scenarioFor(iso3, setup)) };
  }
  return other && !within
    ? { kind: 'run', scenario: storyIn(scenarioFor(iso3, other, setup.draft)) }
    : null;
}

/** Whether someone went back while it was worked out. */
export const isLeft = (simulator: Simulator, watched: Watched): boolean =>
  !watched.within && isStopped(simulator, firstQuestion(watched));

/** Someone goes back and doesn't want it any more. The way back from inside a world leads to that world, so that one goes on. */
export function leave(simulator: Simulator, watched: Watched): void {
  if (!watched.within) {
    const second = secondQuestion(watched);
    stop(simulator, [firstQuestion(watched), ...(second ? [second] : [])]);
  }
}

/** Every country's run, for the map of the world. Nothing for a country. */
export const worldOf = (simulator: Simulator, watched: Watched): Job<WorldRun | undefined> =>
  watched.iso3 === WORLD && !isLeft(simulator, watched)
    ? worldFor(simulator, firstQuestion(watched).scenario)
    : NO_WORLD;

const NO_MONTHS: FirstMonths = { subscribe: () => () => undefined, newest: () => undefined };

/** The first months of the world, to play while the rest is worked out. Two futures wait for each other, so they have none. */
export const firstMonthsOf = (simulator: Simulator, watched: Watched): FirstMonths =>
  watched.iso3 === WORLD && !secondQuestion(watched) && !isLeft(simulator, watched)
    ? worldFor(simulator, firstQuestion(watched).scenario).firstMonths
    : NO_MONTHS;

/** The run on the screen. For the world it is the sum of all countries, worked out once for both. */
export function firstOf(simulator: Simulator, watched: Watched): Promise<Run | undefined> {
  const { iso3, within, setup } = watched;
  if (isLeft(simulator, watched)) {
    return NOTHING;
  }
  const { scenario } = firstQuestion(watched);
  if (iso3 === WORLD) {
    return worldFor(simulator, scenario).total;
  }
  return within
    ? runInWorldFor(simulator, scenarioFor(within, setup), iso3)
    : runFor(simulator, scenario);
}

export function secondOf(simulator: Simulator, watched: Watched): Promise<Run | undefined> {
  const question = secondQuestion(watched);
  const ask = () =>
    question && !isLeft(simulator, watched) ? runFor(simulator, question.scenario) : NOTHING;
  const first = firstOf(simulator, watched);
  if (isSettled(first)) {
    return ask();
  }
  // One after the other: the simulator drops a run that waits when a newer one is asked for.
  const next = withProgress(tell => first.then(() => passOn(ask(), tell))).promise;
  // Someone may leave before a run fails. Then nobody is there to be told.
  next.catch(() => null);
  return next;
}

/** All countries with the shock in one of them, unless someone went back while it was worked out. */
export const abroadOf = (
  simulator: Simulator,
  scenario: Scenario,
): Promise<WorldRun | undefined> =>
  isStopped(simulator, { kind: 'world', scenario })
    ? NOTHING
    : worldFor(simulator, scenario).promise;
