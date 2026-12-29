import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { useSimulator } from '../app/simulator';
import type { Iso3 } from '../contract';
import { useKept } from '../share/kept';
import { rangeFor, runFor } from '../stage/runs';
import { scenarioFor, useScenario } from './useScenario';

/** After the last change, before the run is computed ahead. */
const CALM_MS = 250;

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
  return { busy, watch: () => void watch() };
}
