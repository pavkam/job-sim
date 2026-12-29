import { useMemo } from 'react';
import { useCountry, useLoaded, useSimulator } from '../app/simulator';
import type { PlaceId, Run, Simulator } from '../contract';
import type { Asked } from './asked';

const RESTS_ON_STUDIES: readonly PlaceId[] = ['ill', 'crime', 'diedEarly'];
const NONE: readonly PlaceId[] = [];

/** The places whose numbers rest on studies from richer countries than this one, and so are probably too high. */
export function useBorrowed(run: Run, asked: Asked): readonly PlaceId[] {
  const simulator = useSimulator();
  const { value: country } = useCountry(run.scenario.where);
  const level = country?.incomeLevel.toLowerCase() ?? '';
  const poorer = level !== '' && !level.startsWith('high');
  const { value = NONE } = useLoaded(
    useMemo(
      () => (poorer ? borrowedPlaces(simulator, run.months, asked) : Promise.resolve(NONE)),
      [simulator, run.months, asked, poorer],
    ),
  );
  return value;
}

async function borrowedPlaces(
  simulator: Simulator,
  months: number,
  asked: Asked,
): Promise<readonly PlaceId[]> {
  const all = await Promise.all(
    RESTS_ON_STUDIES.map(async id => {
      const figure = { of: 'people', id } as const;
      const { effects } = await simulator.explain({
        kind: 'simulated',
        ...asked,
        month: months,
        figure,
      });
      return effects.some(({ borrowed }) => borrowed) ? [id] : [];
    }),
  );
  return all.flat();
}
