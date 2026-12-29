import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { useSimulator } from '../app/simulator';
import { WORLD, type Iso3 } from '../contract';
import { useKept } from '../share/kept';
import { rangeFor, runFor, worldFor } from '../stage/runs';
import { scenarioFor, useScenario } from './useScenario';

/** After the last change, before the run is computed ahead. */
const CALM_MS = 250;
/** The world takes seconds, and one that has begun is finished before the next. So it begins only when someone has paused. */
const WORLD_CALM_MS = 1000;

/** The way from the present curves to Watch, with the run worked out ahead. */
export function useWatch(iso3: Iso3): { readonly busy: boolean; readonly watch: () => void } {
  const navigate = useNavigate();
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
    const ahead = () =>
      iso3 === WORLD
        ? worldFor(simulator, scenario).promise
        : runFor(simulator, scenario).then(() => rangeFor(simulator, scenario));
    const timer = setTimeout(
      () => void ahead().catch(() => null),
      iso3 === WORLD ? WORLD_CALM_MS : CALM_MS,
    );
    return () => clearTimeout(timer);
  }, [simulator, scenario, iso3]);

  const keep = useKept(state => state.keep);
  const watch = async () => {
    keep({ draft, outputKept, benefits }, iso3);
    setBusy(true);
    // Watch shows how far the world is, so nobody waits for it here.
    if (iso3 !== WORLD) {
      await runFor(simulator, scenario).catch(() => null);
    }
    await navigate(`/country/${iso3}/watch`);
  };
  return { busy, watch: () => void watch() };
}
