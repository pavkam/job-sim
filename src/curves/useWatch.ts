import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { useSimulator } from '../app/simulator';
import { WORLD, type Iso3, type Scenario } from '../contract';
import { useKept } from '../share/kept';
import { rangeFor, refine, runFor, storyIn, worldFor } from '../stage/runs';
import { cancel, goOn, isStopped } from '../stage/stopped';
import { scenarioFor, useScenario } from './useScenario';

/** After the last change, before the run is computed ahead. */
const CALM_MS = 250;
/** The whole world map takes longer, so wait for a longer pause. */
const WORLD_CALM_MS = 1000;

/** The way from the present curves to Watch, with the run worked out ahead. */
export function useWatch(iso3: Iso3): {
  readonly busy: boolean;
  readonly employees: Float64Array | undefined;
  readonly watch: () => void;
} {
  const navigate = useNavigate();
  const simulator = useSimulator();
  const draft = useScenario(state => state.curves.draft);
  const outputKept = useScenario(state => state.outputKept);
  const benefits = useScenario(state => state.benefits);
  const lastRef = useRef<Scenario | undefined>(undefined);
  const scenario = useMemo(
    () => storyIn(scenarioFor(iso3, { draft, outputKept, benefits })),
    [iso3, draft, outputKept, benefits],
  );
  // The starting shares are the same while the curves change. Never show one country's split for another.
  const [known, setKnown] = useState<{ where: Iso3; employees: Float64Array } | undefined>();
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let isHere = true;
    if (lastRef.current && JSON.stringify(lastRef.current) !== JSON.stringify(scenario)) {
      cancel(simulator, lastRef.current);
    }
    lastRef.current = scenario;
    // Watch says so if a run fails. It asks for the range itself, once it has all the runs that it shows.
    const ahead = () =>
      iso3 === WORLD
        ? worldFor(simulator, scenario).promise
        : runFor(simulator, scenario).then(async run => {
            if (!isHere || !run) {
              return undefined;
            }
            const taken = run.ownWork?.workTaken;
            setKnown(taken ? { where: iso3, employees: taken.employees } : undefined);
            const result = run.scenario.buyers === 'first' ? await refine(simulator, run) : run;
            return result && isHere ? rangeFor(simulator, result.scenario) : undefined;
          });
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
  return {
    busy,
    employees: known?.where === iso3 ? known.employees : undefined,
    watch: () => void watch(),
  };
}
