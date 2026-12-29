import { useEffect, useMemo, useState } from 'react';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router';
import { useCountry, useSimulator } from '../app/simulator';
import { factOf, isGroup, WORLD } from '../contract';
import { mapGroups } from './shape';
import { useKept } from '../share/kept';
import { rangeFor, runFor } from '../stage/runs';
import { ShapeScreen } from './ShapeScreen';
import { scenarioFor, useScenario } from './useScenario';

/** After the last change, before the run is computed ahead. */
const CALM_MS = 250;

/** Shape for the country in the address. */
export function ShapeRoute() {
  const { iso3 = WORLD } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation() as { state: { group?: string; line?: string } | null };
  const asked = state?.group;
  const { value: country } = useCountry(iso3);
  const workers = useMemo(() => {
    const working = country && factOf(country, 'employment');
    return working
      ? mapGroups(id => working.value * (factOf(country, 'employment_by_group', id)?.value ?? 0))
      : undefined;
  }, [country]);

  const simulator = useSimulator();
  const draft = useScenario(state => state.curves.draft);
  const outputKept = useScenario(state => state.outputKept);
  const benefits = useScenario(state => state.benefits);
  const scenario = useMemo(
    () => scenarioFor(iso3, { draft, outputKept, benefits }),
    [iso3, draft, outputKept, benefits],
  );
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    // Watch says so if a run fails.
    const timer = setTimeout(
      () =>
        void runFor(simulator, scenario)
          .then(() => rangeFor(simulator, scenario))
          .catch(() => null),
      CALM_MS,
    );
    return () => clearTimeout(timer);
  }, [simulator, scenario]);

  const keep = useKept(state => state.keep);
  const watch = async () => {
    keep({ draft, outputKept, benefits }, iso3);
    setBusy(true);
    await runFor(simulator, scenario).catch(() => null);
    await navigate(`/country/${iso3}/watch`);
  };

  if (country?.cannotRun) {
    // Nobody knows how many people work there. Its own page shows what is known.
    return <Navigate to={`/country/${iso3}`} replace />;
  }
  return (
    <ShapeScreen
      focusOn={asked !== undefined && isGroup(asked) ? asked : undefined}
      startWith={state?.line === 'created' ? 'created' : 'lost'}
      busy={busy}
      workers={workers}
      where={country}
      onWatch={() => void watch()}
    />
  );
}
