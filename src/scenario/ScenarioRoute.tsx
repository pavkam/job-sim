import { useLayoutEffect, useMemo } from 'react';
import { Navigate, useParams } from 'react-router';
import { taxonomyOf, useCountry, useLoaded, useSimulator } from '../app/simulator';
import { WORLD } from '../contract';
import { useScenario } from '../curves/useScenario';
import { useWatch } from '../curves/useWatch';
import { ScenarioScreen } from './ScenarioScreen';
import { answersOf, drawnFor, useBuilder } from './useBuilder';

/** The questions about AI for the country in the address. */
export function ScenarioRoute() {
  const { iso3 = WORLD } = useParams();
  const { value: country } = useCountry(iso3);
  const { value: taxonomy } = useLoaded(taxonomyOf(useSimulator()));
  const { answers, give } = useBuilder();
  const build = useScenario(state => state.build);
  const { busy, watch } = useWatch(iso3);
  const drawn = useMemo(
    () => (country && taxonomy ? drawnFor(answers, country, taxonomy) : undefined),
    [answers, country, taxonomy],
  );

  // Before the first picture, so that Watch never plays other curves than the ones in sight.
  useLayoutEffect(() => {
    if (drawn) {
      const before = useScenario.getState().curves.draft;
      if (before !== drawn.draft) {
        build(drawn.draft, answersOf(before) === undefined);
      }
    }
  }, [drawn, build]);

  if (country?.cannotRun) {
    // Nobody knows how many people work there. Its own page shows what is known.
    return <Navigate to={`/country/${iso3}`} replace />;
  }
  return country && taxonomy && drawn ? (
    <ScenarioScreen
      country={country}
      taxonomy={taxonomy}
      answers={answers}
      drawn={drawn}
      onGive={give}
      busy={busy}
      onWatch={watch}
    />
  ) : (
    <main />
  );
}
