/** What the (i) asks the simulator about the run on screen. */
import { createContext, use, useMemo } from 'react';
import type { Iso3, Run, Scenario } from '../contract';

export interface Asked {
  readonly scenario: Scenario;
  /** A country shown as part of a world run with the shock elsewhere. */
  readonly inWorld?: Iso3;
}

/** Set by the route when the run is not simply that of its own scenario. */
export const AskedContext = createContext<Asked | null>(null);

/** The scenario and, inside a world run, the country, that explain this run. */
export function useAsked(run: Run): Asked {
  const set = use(AskedContext);
  // The same object while nothing changes, so that hooks that depend on it don't ask again on every render.
  return useMemo(() => set ?? { scenario: run.scenario }, [set, run.scenario]);
}
