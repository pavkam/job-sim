/** Access to data and engine for every part of the interface. */
import { createContext, use, useCallback, useSyncExternalStore } from 'react';
import type {
  Country,
  CrisisComparison,
  PriceCrisis,
  EffectRecord,
  Iso3,
  Simulator,
  Taxonomy,
} from '../contract';

export const SimulatorContext = createContext<Simulator | null>(null);

export function useSimulator(): Simulator {
  const simulator = use(SimulatorContext);
  if (!simulator) {
    throw new Error('SimulatorContext is missing');
  }
  return simulator;
}

export interface Loaded<T> {
  readonly value?: T;
  readonly failed?: boolean;
  /** What went wrong, in the words of the program. */
  readonly reason?: string;
}

const PENDING: Loaded<never> = {};
const results = new WeakMap<Promise<unknown>, Loaded<unknown>>();

/** Resolves when the promise has settled, however it did, and its result is known without waiting. */
export function settle(promise: Promise<unknown>): Promise<void> {
  const keep = (result: Loaded<unknown>) => {
    if (!results.has(promise)) {
      results.set(promise, result);
    }
  };
  return promise.then(
    value => keep({ value }),
    (error: unknown) =>
      keep({ failed: true, reason: error instanceof Error ? error.message : String(error) }),
  );
}

export const isSettled = (promise: Promise<unknown>): boolean => results.has(promise);

/**
 * The result of a promise as soon as it is there. Pass the same promise again to keep it. One that settled before is
 * there in the first picture, so that no screen is empty for a moment.
 */
export function useLoaded<T>(promise: Promise<T>): Loaded<T> {
  const subscribe = useCallback(
    (tell: () => void) => {
      let current = true;
      void settle(promise).then(() => {
        if (current) {
          tell();
        }
      });
      return () => {
        current = false;
      };
    },
    [promise],
  );
  const now = useCallback(() => (results.get(promise) ?? PENDING) as Loaded<T>, [promise]);
  return useSyncExternalStore(subscribe, now);
}

const lists = new WeakMap<Simulator, Promise<readonly Country[]>>();
const details = new WeakMap<Simulator, Map<Iso3, Promise<Country>>>();

export function countriesOf(simulator: Simulator): Promise<readonly Country[]> {
  const known = lists.get(simulator);
  if (known) {
    return known;
  }
  const list = simulator.countries();
  lists.set(simulator, list);
  return list;
}

export function countryOf(simulator: Simulator, iso3: Iso3): Promise<Country> {
  const known = details.get(simulator) ?? new Map<Iso3, Promise<Country>>();
  details.set(simulator, known);
  const country = known.get(iso3) ?? simulator.country(iso3);
  known.set(iso3, country);
  return country;
}

/** Asked once for all screens. After a failure the next screen asks again. */
function once<T>(ask: (simulator: Simulator) => Promise<T>): (simulator: Simulator) => Promise<T> {
  const answers = new WeakMap<Simulator, Promise<T>>();
  return simulator => {
    const answer = answers.get(simulator) ?? ask(simulator);
    answers.set(simulator, answer);
    answer.catch(() => answers.delete(simulator));
    return answer;
  };
}

export const taxonomyOf = once<Taxonomy>(simulator => simulator.taxonomy());
export const effectRecordsOf = once<readonly EffectRecord[]>(simulator => simulator.effects());
/** After the effects: the simulator does one thing at a time, and they are wanted first. */
export const comparisonOf = once<readonly CrisisComparison[]>(simulator =>
  effectRecordsOf(simulator).then(() => simulator.comparison()),
);

/** After the other crises, which stand above them. */
export const priceCrisesOf = once<readonly PriceCrisis[]>(simulator =>
  comparisonOf(simulator).then(() => simulator.priceCrises()),
);

/** Every country with the few facts that colour the map, and the world. */
export const useCountries = (): Loaded<readonly Country[]> =>
  useLoaded(countriesOf(useSimulator()));

/** One country with all its facts. */
export const useCountry = (iso3: Iso3): Loaded<Country> =>
  useLoaded(countryOf(useSimulator(), iso3));
