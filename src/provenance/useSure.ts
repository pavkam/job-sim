import { useMemo } from 'react';
import { useLoaded, useSimulator } from '../app/simulator';
import { WORLD, type Explanation, type Ranges } from '../contract';
import { rangeFor } from '../stage/runs';
import type { Simulated } from './chain';
import { hasRange, rangeIn, sureOf, type Sure } from './sure';
import { baselineOf, onOwnScale } from './words';

const NONE = Promise.resolve(undefined);

export interface SureAnswer {
  /** There is something to say about this number. */
  readonly applies: boolean;
  readonly ranges: Ranges | undefined;
  readonly sure: Sure | undefined;
  readonly failed: boolean;
}

/** How sure a number of a run is, some seconds after the first question about the run. */
export function useSure(question: Simulated, explanation: Explanation | undefined): SureAnswer {
  const simulator = useSimulator();
  const { scenario, month, figure } = question;
  // Ranges are for a country alone, not for one inside a world run, nor for one that is hit only through trade.
  const applies = question.inWorld === undefined && hasRange(figure);
  const isWanted = applies && scenario.where !== WORLD;
  const promise = useMemo(
    () => (isWanted ? rangeFor(simulator, scenario) : NONE),
    [simulator, scenario, isWanted],
  );
  const { value: ranges, failed = false } = useLoaded(promise);
  const sure = useMemo(() => {
    const baseline = explanation && baselineOf(explanation);
    const { value, unit } = explanation ?? {};
    const range = ranges && rangeIn(ranges, figure);
    return range && value !== undefined && baseline !== undefined && unit
      ? sureOf(range, {
          value,
          baseline,
          unit,
          month,
          inPoints: onOwnScale(figure.id),
        })
      : undefined;
  }, [figure, ranges, explanation, month]);
  return { applies, ranges, sure, failed };
}
