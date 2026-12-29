import { useEffect, useState } from 'react';
import type { Explanation, SimulatedFigure } from '../contract';
import { useSimulator } from '../app/simulator';
import { followChain, type ChainEnd, type ChainStep, type Simulated, type Turns } from './chain';

export interface Chain {
  readonly steps: readonly ChainStep[];
  /** Undefined while the engine still works on the next step. */
  readonly end: ChainEnd | undefined;
  readonly failed: boolean;
}

const START: Chain = { steps: [], end: undefined, failed: false };
const nameOf = ({ of, id }: SimulatedFigure) => `${of} ${id}`;

/** The question must stay the same object for as long as it asks the same. */
export function useChain(question: Simulated, turns: Turns, most: number): Chain {
  const simulator = useSimulator();
  const [chain, setChain] = useState<Chain>(START);
  /** A turn exchanges only what stands below it, so the rest isn't asked again. */
  const [known] = useState(() => new Map<string, Promise<Explanation>>());

  useEffect(() => {
    let current = true;
    const explain = (asked: Simulated) => {
      const name = nameOf(asked.figure);
      const answer = known.get(name) ?? simulator.explain(asked);
      known.set(name, answer);
      return answer;
    };
    const tell = (steps: readonly ChainStep[], end: ChainEnd | undefined) => {
      if (current) {
        setChain({ steps, end, failed: false });
      }
    };
    // Only an occupation needs to know its kind of work.
    const groups =
      question.figure.of === 'occupation'
        ? simulator.taxonomy().then(
            ({ occupations }) =>
              (id: string) =>
                occupations.find(one => one.id === id)?.group,
          )
        : Promise.resolve(undefined);
    groups
      .then(groupOf => followChain(question, turns, most, explain, tell, groupOf))
      .catch(() => {
        if (current) {
          setChain(before => ({ ...before, failed: true }));
        }
      });
    return () => {
      current = false;
    };
  }, [simulator, known, question, turns, most]);

  return chain;
}
