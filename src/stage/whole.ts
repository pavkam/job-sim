/** The whole world can play while its later months are still worked out. Until then its run ends before its scenario does. */
import { yearCount, type Run } from '../contract';

/** How long the run is once every month is worked out. */
export const wholeMonths = ({ scenario }: Pick<Run, 'scenario'>): number =>
  yearCount(scenario) * 12;

/** Whether every month is there. What a run comes to can only be said then. */
export const isWhole = (run: Pick<Run, 'scenario' | 'months'>): boolean =>
  run.months >= wholeMonths(run);

/** On what has to wait for the last month. */
export const NOT_YET = 'Once all months are worked out';
