/** Runs that were computed a moment ago: Shape begins before Watch opens, and two futures are shown side by side. */
import {
  WORLD,
  type Contrast,
  type Iso3,
  type Ranges,
  type Run,
  type Scenario,
  type Simulator,
  type WorldRun,
} from '../contract';
import { countryShape } from '../map/countryShape';
import { tellsLike, withProgress, type Job, type Tell } from '../world/progress';

const KEEP = 6;

type Ask<T, Rest extends readonly unknown[] = []> = (
  simulator: Simulator,
  scenario: Scenario,
  ...rest: Rest
) => Promise<T | undefined>;

type Work<T, Rest extends readonly unknown[]> = (
  tell: Tell,
  ...asked: Parameters<Ask<T, Rest>>
) => Promise<T | undefined>;

/** The same question again gets the same answer, for the last few scenarios. `progressOf` its promise says how far it is. */
function remembering<T, Rest extends readonly unknown[] = []>(work: Work<T, Rest>): Ask<T, Rest> {
  const recent = new WeakMap<Simulator, Map<string, Promise<T | undefined>>>();
  return (simulator, scenario, ...rest) => {
    const answers = recent.get(simulator) ?? new Map<string, Promise<T | undefined>>();
    recent.set(simulator, answers);
    const key = JSON.stringify([scenario, rest]);
    const answer =
      answers.get(key) ?? withProgress(tell => work(tell, simulator, scenario, ...rest)).promise;
    // The last one used is the last one to go.
    answers.delete(key);
    answers.set(key, answer);
    const [oldest] = answers.keys();
    if (answers.size > KEEP && oldest !== undefined) {
      answers.delete(oldest);
    }
    /** One that failed or was overtaken is computed again the next time. */
    const forget = () => {
      if (answers.get(key) === answer) {
        answers.delete(key);
      }
    };
    answer.then(value => value ?? forget(), forget);
    return answer;
  };
}

/** The run, together with the outline, so that the country and its people appear at once. */
export const runFor = remembering<Run>(async (tell, simulator, scenario) => {
  const run = simulator.run(scenario, tell);
  const outline = countryShape(scenario.where, { width: 100, height: 100 }).catch(() => null);
  await Promise.all([run, outline]);
  return run;
});

export const storyIn = (scenario: Scenario): Scenario =>
  scenario.where === WORLD ? scenario : { ...scenario, buyers: 'first' };

/** The complete answer replaces the quick one in place. The same promise may already be under way from Shape. */
export function refine(simulator: Simulator, run: Run): Promise<Run | undefined> {
  return runFor(simulator, { ...run.scenario, buyers: 'world' });
}

/** How far the lines of a run may be off. It takes seconds, and the simulator puts everything else first. */
export const rangeFor = remembering<Ranges>((_, simulator, scenario) => simulator.range(scenario));

/** Why the same shock hits another country harder, or less. Only the newest question is answered, so it isn't asked twice. */
export const contrastFor = remembering<Contrast, [iso3: Iso3]>((_, simulator, scenario, iso3) =>
  simulator.contrast(scenario, iso3),
);

/** A country in the world with the shock of the scenario elsewhere. */
export const runInWorldFor = remembering<Run, [iso3: Iso3]>((tell, simulator, scenario, iso3) =>
  simulator.runInWorld(scenario, iso3, tell),
);

/** The months of a world that are worked out while the rest is still to come. */
export interface FirstMonths {
  readonly subscribe: (listener: () => void) => () => void;
  /** The most there is so far. Undefined until the first of them are done. */
  readonly newest: () => WorldRun | undefined;
}

interface WorldJob extends Job<WorldRun | undefined> {
  /** The sum of all countries, which is a run like any other. */
  readonly total: Promise<Run | undefined>;
  readonly firstMonths: FirstMonths;
}

const newest = new WeakMap<Simulator, { readonly key: string; readonly job: WorldJob }>();

/** All countries. Only the last one is kept, because it is large, so that the way back to it is short. */
export function worldFor(simulator: Simulator, scenario: Scenario): WorldJob {
  const key = JSON.stringify(scenario);
  const known = newest.get(simulator);
  if (known?.key === key) {
    return known.job;
  }
  let part: WorldRun | undefined;
  const listeners = new Set<() => void>();
  const started = withProgress(tell =>
    simulator.world(scenario, tell, now => {
      part = now;
      listeners.forEach(listener => listener());
    }),
  );
  const total = tellsLike(
    started.promise.then(world => world?.total),
    started,
  );
  const firstMonths: FirstMonths = {
    subscribe: listener => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    newest: () => part,
  };
  const job = { ...started, total, firstMonths };
  newest.set(simulator, { key, job });
  const forget = () => {
    if (newest.get(simulator)?.job === job) {
      newest.delete(simulator);
    }
  };
  job.total.then(total => total ?? forget(), forget);
  return job;
}
