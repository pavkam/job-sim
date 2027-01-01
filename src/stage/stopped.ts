/**
 * What someone stopped with "Back" while it was worked out. A stopped run answers with undefined, as one does whose place
 * a newer one took, and that is asked for again. So what was stopped is remembered until someone wants to watch again.
 */
import type { Scenario, Simulator } from '../contract';

export interface Question {
  /** The world with a shock in one country has the same scenario as the run of that country. */
  readonly kind: 'run' | 'world';
  readonly scenario: Scenario;
}

const stopped = new WeakMap<Simulator, Set<string>>();
const keyOf = ({ kind, scenario }: Question) => `${kind} ${JSON.stringify(scenario)}`;

export function cancel(simulator: Simulator, scenario: Scenario): void {
  simulator.cancel(scenario);
  if (scenario.buyers === 'first') {
    simulator.cancel({ ...scenario, buyers: 'world' });
  }
}

export function stop(simulator: Simulator, questions: readonly Question[]): void {
  const keys = stopped.get(simulator) ?? new Set<string>();
  stopped.set(simulator, keys);
  // All first: whoever waits for one of them may ask for the next at once.
  questions.forEach(question => keys.add(keyOf(question)));
  questions.forEach(({ scenario }) => cancel(simulator, scenario));
}

export const isStopped = (simulator: Simulator, question: Question): boolean =>
  stopped.get(simulator)?.has(keyOf(question)) === true;

/** Someone wants to watch again. */
export const goOn = (simulator: Simulator): void => void stopped.delete(simulator);
