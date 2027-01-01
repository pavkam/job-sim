import { useMemo } from 'react';
import { Navigate, useLocation, useParams } from 'react-router';
import { useCountry } from '../app/simulator';
import { factOf, isGroup, WORLD } from '../contract';
import { mapGroups } from './shape';
import { ShapeScreen } from './ShapeScreen';
import { useWatch } from './useWatch';

/** Shape for the country in the address. */
export function ShapeRoute() {
  const { iso3 = WORLD } = useParams();
  const { state } = useLocation() as { state: { group?: string; line?: string } | null };
  const asked = state?.group;
  const { value: country } = useCountry(iso3);
  const workers = useMemo(() => {
    const working = country && factOf(country, 'employment');
    return working
      ? mapGroups(id => working.value * (factOf(country, 'employment_by_group', id)?.value ?? 0))
      : undefined;
  }, [country]);

  const { busy, watch, employees } = useWatch(iso3);

  if (country?.cannotRun) {
    // Nobody knows how many people work there. Its own page shows what is known.
    return <Navigate to={`/country/${iso3}`} replace />;
  }
  return (
    <ShapeScreen
      focusOn={asked !== undefined && isGroup(asked) ? asked : undefined}
      startWith={state?.line === 'created' ? 'created' : 'lost'}
      busy={busy}
      employees={employees}
      workers={workers}
      where={country}
      onWatch={watch}
    />
  );
}
