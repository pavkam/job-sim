import { useEffect, useState, useSyncExternalStore } from 'react';
import { useSimulator } from '../app/simulator';
import type { DifferenceRanges, PolicyId, Run, Scenario, Simulator } from '../contract';
import { withoutPolicy } from '../provenance/difference';
import { runFor } from '../stage/runs';
import { OFFERED } from './answers';
import type { Answered } from './overview';

export interface Answers {
  /** First the run without any answer, then one for each answer, in the order of OFFERED. Absent while any is computed. */
  readonly runs?: readonly Answered[];
  /** The range of each answer's difference to the first run. Absent until the engine has it, and where it has none. */
  readonly ranges: Partial<Record<PolicyId, DifferenceRanges>>;
}

export const WITHOUT_ANY = 'Without any of them';

/**
 * Worked out once per shock, whoever asks first: the list asks as soon as its run is there, so the table usually opens
 * with its numbers ready (lead, task 270). The numbers come first; all ranges are asked for at once and follow.
 */
const found = new Map<string, Answers>();
const listeners = new Set<() => void>();
const started = new Set<string>();
const NONE: Answers = { ranges: {} };

const KEEP = 24;
const differences = new WeakMap<Simulator, Map<string, Promise<DifferenceRanges | undefined>>>();

/** The range of a run's difference to another, worked out once for the list, the table and the saved picture together. */
export function differenceFor(
  simulator: Simulator,
  one: Scenario,
  two: Scenario,
): Promise<DifferenceRanges | undefined> {
  const known =
    differences.get(simulator) ?? new Map<string, Promise<DifferenceRanges | undefined>>();
  differences.set(simulator, known);
  const key = JSON.stringify([withoutPolicy(one), one.policy, two]);
  const before = known.get(key);
  if (before) {
    return before;
  }
  const answer = simulator.rangeOfDifference(one, two);
  known.set(key, answer);
  const [oldest] = known.keys();
  if (known.size > KEEP && oldest !== undefined) {
    known.delete(oldest);
  }
  /** One that failed or was overtaken by another shock is asked for again the next time. */
  const forget = () => {
    if (known.get(key) === answer) {
      known.delete(key);
    }
  };
  answer.then(ranges => ranges ?? forget(), forget);
  return answer;
}

function tell(key: string, answers: Answers) {
  found.set(key, answers);
  for (const listener of listeners) {
    listener();
  }
}

function start(simulator: Simulator, key: string) {
  if (started.has(key)) {
    return;
  }
  started.add(key);
  const scenario = JSON.parse(key) as Scenario;
  const asked = [
    { id: 'none', name: WITHOUT_ANY, scenario },
    ...OFFERED.map(({ id, name }) => ({ id, name, scenario: { ...scenario, policy: id } })),
  ];
  void (async () => {
    const runs: Answered[] = [];
    // One after the other: the simulator drops a run that waits when a newer one is asked for.
    for (const { id, name, scenario: one } of asked) {
      const run = await runFor(simulator, one);
      if (!run) {
        started.delete(key);
        return;
      }
      runs.push({ id, name, run });
    }
    tell(key, { runs, ranges: {} });
    const ranges: Partial<Record<PolicyId, DifferenceRanges>> = {};
    await Promise.all(
      OFFERED.map(async ({ id }) => {
        const range = await differenceFor(simulator, { ...scenario, policy: id }, scenario);
        if (range) {
          ranges[id] = range;
          tell(key, { runs, ranges: { ...ranges } });
        }
      }),
    );
  })().catch(() => started.delete(key));
}

/** Every answer beside the same without any, for the table. Undefined run: nothing is asked for yet. */
export function useAnswers(run: Run | undefined): Answers {
  const simulator = useSimulator();
  const key = run ? JSON.stringify(withoutPolicy(run.scenario)) : '';
  useEffect(() => {
    if (key) {
      start(simulator, key);
    }
  }, [simulator, key]);
  return useSyncExternalStore(
    changed => {
      listeners.add(changed);
      return () => listeners.delete(changed);
    },
    () => (key ? (found.get(key) ?? NONE) : NONE),
  );
}

/** The range of one run's difference to another, for the four sentences under the list. Undefined until it is ready. */
export function useDifference(
  run: Run | undefined,
  other: Run | undefined,
): DifferenceRanges | undefined {
  const simulator = useSimulator();
  const key = run && other ? JSON.stringify([run.scenario, other.scenario]) : '';
  const [found, setFound] = useState<{ key: string; ranges?: DifferenceRanges }>({ key: '' });
  useEffect(() => {
    if (!key) {
      return;
    }
    let gone = false;
    const [one, two] = JSON.parse(key) as [Scenario, Scenario];
    differenceFor(simulator, one, two)
      .then(ranges => {
        if (!gone) {
          setFound({ key, ranges });
        }
      })
      .catch(() => undefined);
    return () => {
      gone = true;
    };
  }, [simulator, key]);
  return found.key === key ? found.ranges : undefined;
}
