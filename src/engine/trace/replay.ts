/** Loaded on demand by the worker. Hold the other countries fixed at the actual monthly orders,
 * prices and rates of this particular run. The ordinary engine is never switched into recording mode. */
import type { Country, Run, Scenario, Taxonomy } from '../../contract';
import type { PackedEffect } from '../files';
import type { Abroad, Simulation } from '../model/simulation';
import { beginRun } from '../model/run?noted';
import { record } from './runtime';

export interface ReplaySetup {
  readonly country: Country;
  readonly scenario: Scenario;
  readonly effects: readonly PackedEffect[];
  readonly taxonomy: Taxonomy;
  readonly abroad?: Abroad | undefined;
}

export function startReplay({
  country,
  scenario,
  effects,
  taxonomy,
  abroad,
}: ReplaySetup): Simulation {
  return beginRun(country, scenario, effects, taxonomy, abroad);
}

/** A single month and the arithmetic that produced it. Stop at that month, including for the distribution of pay. */
export function replay(setup: ReplaySetup, month: number, earnings = false) {
  const close = (own: Simulation): Run => {
    const run = own.finish(month);
    if (!earnings) {
      return run;
    }
    const earn = own.earn(run);
    return earn ? { ...run, earn } : run;
  };
  if (month === 0) {
    return record(0, () => close(startReplay(setup)));
  }
  const own = startReplay(setup);
  for (let m = 1; m < month; m++) {
    own.step(m);
  }
  return record(month, () => {
    own.step(month);
    return close(own);
  });
}
