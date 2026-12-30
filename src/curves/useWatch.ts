import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { useSimulator } from '../app/simulator';
import { WORLD, type Iso3 } from '../contract';
import { useKept } from '../share/kept';
import { rangeFor, runFor, worldFor } from '../stage/runs';
import { goOn, isStopped } from '../stage/stopped';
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
    let isHere = true;
    // Watch says so if a run fails. It asks for the range itself, once it has all the runs that it shows.
    const ahead = () =>
      iso3 === WORLD
        ? worldFor(simulator, scenario).promise
        : runFor(simulator, scenario).then(run =>
            run && isHere ? rangeFor(simulator, scenario) : undefined,
          );
    const timer = setTimeout(
      () => {
        // Whoever came back because it took too long doesn't want it to begin again.
        if (!isStopped(simulator, { kind: iso3 === WORLD ? 'world' : 'run', scenario })) {
          ahead().catch(() => null);
        }
      },
      iso3 === WORLD ? WORLD_CALM_MS : CALM_MS,
    );
    return () => {
      isHere = false;
      clearTimeout(timer);
    };
  }, [simulator, scenario, iso3]);

  const keep = useKept(state => state.keep);
  const watch = async () => {
    keep({ draft, outputKept, benefits }, iso3);
    setBusy(true);
    goOn(simulator);
    // Watch comes with the run, or says how far it is if that takes long (src/app/ahead.ts).
    await navigate(`/country/${iso3}/watch`);
  };
  return { busy, watch: () => void watch() };
}
