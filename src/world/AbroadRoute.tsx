import { useCallback, useLayoutEffect, useMemo } from 'react';
import { useLocation, useParams } from 'react-router';
import { withArticle } from '../app/names';
import { useCountries, useSimulator } from '../app/simulator';
import { WORLD } from '../contract';
import { scenarioFor, useScenario } from '../curves/useScenario';
import { fromSearch } from '../share/address';
import { useArrival } from '../share/arrival';
import { AskedContext } from '../stage/asked';
import { NoRun } from '../stage/NoRun';
import { PlaceContext } from '../stage/place';
import { goOn, isStopped, stop, type Question } from '../stage/stopped';
import { abroadOf } from '../stage/watched';
import { useAsked } from '../stage/useAsked';
import { useWaitSign } from '../stage/useWaitSign';
import { WatchScreen } from '../stage/WatchScreen';
import stageStyles from '../stage/stage.module.css';
import { useOfferRun } from '../export/current';
import { ShockFromContext, WorldRunContext } from './context';
import { progressOf } from './progress';
import { WorldWait } from './WorldWait';
import styles from './world.module.css';

/**
 * What a shock in one country does to the others: the world run with the jobs lost only there, on the world map at the
 * month in the address (DESIGN.md, What it does to other countries).
 */
export function AbroadRoute() {
  const { iso3 = '' } = useParams();
  const { search } = useLocation();
  const setMonth = useArrival(state => state.setMonth);
  const start = useMemo(() => {
    const link = fromSearch(search);
    if (link !== 'damaged' && link?.month !== undefined) {
      return link.month;
    }
    const month = Number(new URLSearchParams(search).get('month'));
    return Number.isInteger(month) && month > 0 ? month : undefined;
  }, [search]);
  const simulator = useSimulator();
  const { value: countries } = useCountries();
  const draft = useScenario(state => state.curves.draft);
  const outputKept = useScenario(state => state.outputKept);
  const benefits = useScenario(state => state.benefits);
  const scenario = useMemo(
    () => scenarioFor(iso3, { draft, outputKept, benefits }),
    [iso3, draft, outputKept, benefits],
  );
  const question = useMemo<Question>(() => ({ kind: 'world', scenario }), [scenario]);
  // Whoever comes here wants to see it, also after having stopped it before.
  useLayoutEffect(() => goOn(simulator), [simulator]);
  const {
    value: world,
    failed,
    reason,
    promise,
  } = useAsked(
    useCallback(() => abroadOf(simulator, scenario), [simulator, scenario]),
    true,
    useCallback(() => isStopped(simulator, question), [simulator, question]),
  );
  const signed = useWaitSign(!world);
  useOfferRun(world?.total);
  const place = countries?.find(country => country.iso3 === iso3)?.name ?? '';
  // The numbers here are the world's. The run is named after the country with the shock, so without this the (i) and all
  // that asks for the place of the run would speak of that country.
  const run = useMemo(
    () => world && { ...world.total, scenario: { ...world.total.scenario, where: WORLD } },
    [world],
  );
  const asked = useMemo(() => ({ scenario, inWorld: WORLD }), [scenario]);

  if (failed) {
    return <NoRun reason={reason} />;
  }
  return (
    <main className={stageStyles.route}>
      <h1 className={styles.spoken}>
        What a shock in {withArticle(place || iso3)} does to other countries
      </h1>
      <p className={styles.spoken} role="status">
        {signed ? 'All countries are being worked out' : ''}
      </p>
      {world && run && !signed ? (
        <PlaceContext value="the whole world">
          <AskedContext value={asked}>
            <WorldRunContext value={world}>
              <ShockFromContext value={iso3}>
                <WatchScreen
                  key={`abroad-${iso3}`}
                  run={run}
                  playing={!start}
                  start={start}
                  onMonth={setMonth}
                />
              </ShockFromContext>
            </WorldRunContext>
          </AskedContext>
        </PlaceContext>
      ) : (
        <WorldWait
          from={scenario.from}
          job={progressOf(promise)}
          signed={signed}
          back={{
            to: `/country/${iso3}/watch`,
            name: `Back to ${withArticle(place || iso3)}`,
            onLeave: () => stop(simulator, [question]),
          }}
        />
      )}
    </main>
  );
}
