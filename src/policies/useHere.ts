import { use } from 'react';
import { WORLD } from '../contract';
import type { Run } from '../contract';
import { AskedContext } from '../stage/asked';
import { useTour } from '../stage/tour';
import { firstLoss } from './answers';

/** Whether "What could be done?" belongs on this Watch: one country on its own, not in the short story, and jobs are lost. */
export function usePolicyHere(run: Run): boolean {
  const tour = useTour();
  const within = use(AskedContext);
  return (
    tour === null && within === null && run.scenario.where !== WORLD && firstLoss(run) !== undefined
  );
}
