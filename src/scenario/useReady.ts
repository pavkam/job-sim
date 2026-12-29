import { useMemo } from 'react';
import { taxonomyOf, useCountry, useLoaded, useSimulator } from '../app/simulator';
import type { Iso3 } from '../contract';
import { readyIn } from './useBuilder';

/** The ready-made scenarios with their curves for this country. Empty until its figures are there. */
export function useReady(iso3: Iso3): ReturnType<typeof readyIn> {
  const { value: country } = useCountry(iso3);
  const { value: taxonomy } = useLoaded(taxonomyOf(useSimulator()));
  return useMemo(
    () => (country && taxonomy && !country.cannotRun ? readyIn(country, taxonomy) : []),
    [country, taxonomy],
  );
}
