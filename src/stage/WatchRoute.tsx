import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';
import { Navigate, useLocation, useParams } from 'react-router';
import { withArticle } from '../app/names';
import { useCountries, useCountry, useLoaded, useSimulator } from '../app/simulator';
import { refine } from './runs';
import { WORLD } from '../contract';
import type { Run, WorldRun } from '../contract';
import { spokenName } from '../curves/futures';
import { scenarioFor, useScenario } from '../curves/useScenario';
import { fromSearch } from '../share/address';
import { isSameMonth, useArrival } from '../share/arrival';
import { OtherContext, type OtherFuture } from './other';
import { WITHOUT_IT } from '../policies/words';
import { PlaceContext } from './place';
import {
  besideFor,
  firstMonthsOf,
  firstOf,
  isLeft,
  leave,
  policyFor,
  secondOf,
  worldOf,
  type Watched,
} from './watched';
import { goOn } from './stopped';
import { WorldRunContext } from '../world/context';
import { scaledTo } from '../world/twoCountries';
import { useOfferRun } from '../export/current';
import { AskedContext, type Asked } from './asked';
import { inTurn } from '../world/progress';
import { WorldWait } from '../world/WorldWait';
import { NoRun } from './NoRun';
import { WatchScreen } from './WatchScreen';
import { backToScenario } from './back';
import { useAsked } from './useAsked';
import { SIGN_AFTER, useWaitSign } from './useWaitSign';
import { Waiting } from './Waiting';
import waiting from './waiting.module.css';
import { isWhole } from './whole';
import styles from './stage.module.css';

/** Everything on the screen belongs to the same runs. */
interface Picture {
  /** Another country or other years get a screen of their own. */
  readonly key: string;
  readonly run: Run;
  readonly beside: OtherFuture | null;
  readonly asked: Asked | null;
  readonly world: WorldRun | null;
}

const NEXT = 'Working out the new numbers';

/** Watch for the country in the address, with the curves from Shape, beside the future that was watched before. */
const NOT_REFINING = Promise.resolve(undefined);

/** A slow or failed world can never take away the first answer. A different question gets its own promise. */
function useBuyers(first: Run | undefined) {
  const simulator = useSimulator();
  const work = useMemo(
    () => (first?.scenario.buyers === 'first' ? refine(simulator, first) : NOT_REFINING),
    [first, simulator],
  );
  const result = useLoaded(work);
  return {
    run: result.value ?? first,
    failed: result.failed ?? (work !== NOT_REFINING && 'value' in result && !result.value),
  };
}

function buyersNote(first: Run, other: Run | undefined, failed: boolean) {
  if ([first.scenario.buyers, other?.scenario.buyers].includes('unchanged')) {
    return 'Figures for buyers abroad are unavailable. Their orders stay at the starting level.';
  }
  if ([first.scenario.buyers, other?.scenario.buyers].includes('first')) {
    return failed
      ? 'What other countries buy is only a rough estimate.'
      : 'Still working out what other countries buy. Numbers may still change.';
  }
  return undefined;
}

export function WatchRoute() {
  const { iso3 = WORLD } = useParams();
  const address = useLocation();
  const { search } = address;
  const sameMonth = isSameMonth(address.state);
  /** The month that a link points at. */
  const start = useMemo(() => {
    const link = fromSearch(search);
    if (link !== 'damaged' && link?.month !== undefined) {
      return link.month;
    }
    // From the world map: "Watch this country" at the same month.
    const month = Number(new URLSearchParams(search).get('month'));
    return Number.isInteger(month) && month > 0 ? month : undefined;
  }, [search]);
  /** A country opened from "What it does to other countries": its own run inside the world with the shock elsewhere. */
  const within = new URLSearchParams(search).get('within');
  const setMonth = useArrival(state => state.setMonth);
  const simulator = useSimulator();
  const { value: countries } = useCountries();
  const { value: country } = useCountry(iso3);
  const place = countries?.find(country => country.iso3 === iso3)?.name ?? '';
  const draft = useScenario(state => state.curves.draft);
  const outputKept = useScenario(state => state.outputKept);
  const benefits = useScenario(state => state.benefits);
  const watch = useScenario(state => state.watch);
  const other = useScenario(state => state.compared.other);
  const chosen = useScenario(state => state.policy);
  const neighbour = useScenario(state => state.beside);
  const { see } = useArrival.getState();
  useEffect(() => see(iso3), [see, iso3]);
  // Before the first picture, so that the future to compare with is in it.
  useLayoutEffect(() => watch(), [watch, draft, outputKept, benefits]);

  const watched = useMemo<Watched>(
    () => ({
      iso3,
      within,
      setup: { draft, outputKept, benefits },
      other,
      policy: chosen,
      beside: neighbour,
    }),
    [iso3, within, draft, outputKept, benefits, other, chosen, neighbour],
  );
  // Whoever comes here wants to see it, also after having stopped it before.
  useLayoutEffect(() => goOn(simulator), [simulator]);
  const isStopped = useCallback(() => isLeft(simulator, watched), [simulator, watched]);
  const policy = policyFor(watched);
  const otherCountry = besideFor(watched);
  const otherPlace = countries?.find(one => one.iso3 === otherCountry)?.name ?? otherCountry ?? '';
  const {
    value: preview,
    failed,
    reason,
    times,
    promise: first,
  } = useAsked(
    useCallback(() => firstOf(simulator, watched), [simulator, watched]),
    true,
    isStopped,
  );
  const isPair = within === null && (other !== null || policy !== null || otherCountry !== null);
  const {
    value: otherPreview,
    failed: otherFailed,
    promise: second,
  } = useAsked(
    useCallback(() => secondOf(simulator, watched), [simulator, watched]),
    isPair,
    isStopped,
  );
  const { run: wholeRun, failed: incomplete } = useBuyers(preview);
  const { run: otherRun, failed: otherIncomplete } = useBuyers(otherPreview);
  const both = useMemo(() => inTurn(isPair ? [first, second] : [first]), [isPair, first, second]);
  const { job, firstMonths } = useMemo(
    () => ({
      times,
      job: worldOf(simulator, watched),
      firstMonths: firstMonthsOf(simulator, watched),
    }),
    [simulator, watched, times],
  );
  const { value: wholeWorld } = useLoaded(job.promise);
  const years = `${draft.from} to ${draft.to}`;
  const key = `${within ? `${iso3}-in-${within}` : iso3} ${years}`;
  // The last picture stays, with its month, until everything for the next one is there. Then people walk to their new places.
  const [last, setLast] = useState<Picture | null>(null);
  const part = useSyncExternalStore(firstMonths.subscribe, firstMonths.newest);
  /** The first months play while the rest is worked out, unless someone wants to see a later one. */
  const goesOn = sameMonth || last?.key === key;
  const early = useMemo(() => {
    const { kept } = useArrival.getState();
    const wanted = start ?? (goesOn && kept?.years === years ? kept.month : 0);
    return part && part.total.months >= wanted ? part : undefined;
  }, [part, start, goesOn, years]);
  // Both belong to the same months.
  const world = wholeRun && wholeWorld ? wholeWorld : early;
  const run = iso3 === WORLD ? ((wholeWorld ? wholeRun : undefined) ?? early?.total) : wholeRun;
  // Inside a world run the (i) asks about this country in that world, not about its own run without a shock.
  const asked = useMemo(
    () => (within ? { scenario: scenarioFor(within, watched.setup), inWorld: iso3 } : null),
    [within, iso3, watched],
  );
  const beside = useMemo(
    () =>
      otherRun && run && otherCountry
        ? { name: otherPlace, run: scaledTo(run, otherRun), iso3: otherCountry }
        : otherRun && policy
          ? { name: WITHOUT_IT, run: otherRun }
          : other && otherRun && !within
            ? { name: spokenName(other), run: otherRun }
            : null,
    [other, run, otherRun, within, policy, otherCountry, otherPlace],
  );
  // The scales count both futures, so a picture waits for both.
  const ready =
    run !== undefined &&
    (!isPair || beside !== null || otherFailed === true) &&
    (iso3 !== WORLD || world !== undefined);
  /** Another country goes on at the same month, playing or paused, so that a class can compare the two. */
  const { keep } = useArrival.getState();
  const tellTime = useCallback(
    (month: number, playing: boolean) => {
      setMonth(month);
      keep({ years, month, playing });
    },
    [setMonth, keep, years],
  );
  const resume = useCallback(() => {
    const { kept } = useArrival.getState();
    return sameMonth && kept?.years === years ? kept : null;
  }, [sameMonth, years]);
  const next = useMemo<Picture | null>(
    () => (ready && run ? { key, run, beside, asked, world: world ?? null } : null),
    [ready, key, run, beside, asked, world],
  );
  if (next && next !== last) {
    setLast(next);
  }
  const picture = next ?? (last?.key === key ? last : null);
  useOfferRun(picture && isWhole(picture.run) ? picture.run : undefined, picture?.beside);
  // Whoever comes from another screen has waited there already, but hardly for the world (src/app/ahead.ts).
  const signed = useWaitSign(
    picture === null,
    address.key === 'default' || iso3 === WORLD ? SIGN_AFTER : 0,
  );
  const note =
    picture && !signed
      ? buyersNote(picture.run, picture.beside?.run, incomplete || otherIncomplete)
      : undefined;
  const isNext = useWaitSign(picture !== null && next === null);
  const [waitedFor, setWaitedFor] = useState('');
  if (signed && waitedFor !== key) {
    setWaitedFor(key);
  }
  const back = within
    ? { to: `/country/${within}/abroad`, name: 'Back to the world' }
    : {
        ...backToScenario(iso3, draft),
        onLeave: () => {
          leave(simulator, watched);
          useScenario.getState().unwatch();
        },
      };

  if (country?.cannotRun) {
    return <Navigate to={`/country/${iso3}`} replace />;
  }
  if (failed) {
    return <NoRun reason={reason} />;
  }
  return (
    <main className={styles.route} data-waited={waitedFor === key}>
      <h1 className={styles.spoken}>
        Watch what happens
        {place && ` in ${iso3 === WORLD ? 'the whole world' : withArticle(place)}`}
      </h1>
      {/* It has to be there before the words come, or a screen reader may miss them. */}
      <p className={styles.spoken} role="status">
        {isNext
          ? NEXT
          : signed
            ? 'Your scenario is being worked out'
            : picture && !isWhole(picture.run)
              ? 'The first months play. The later ones are still being worked out'
              : ''}
      </p>
      {note && (
        <p className={styles.buyers} role="status">
          {note}
        </p>
      )}
      {isNext && (
        <p className={waiting.again} aria-hidden="true">
          {NEXT}
        </p>
      )}
      {picture && !signed ? (
        <PlaceContext value={place}>
          <OtherContext value={picture.beside}>
            <AskedContext value={picture.asked}>
              <WorldRunContext value={picture.world}>
                <WatchScreen
                  key={key}
                  run={picture.run}
                  playing={start === undefined}
                  start={start}
                  resume={resume}
                  onMonth={tellTime}
                />
              </WorldRunContext>
            </AskedContext>
          </OtherContext>
        </PlaceContext>
      ) : iso3 === WORLD ? (
        <WorldWait
          from={scenarioFor(iso3, { draft, outputKept, benefits }).from}
          job={both}
          signed={signed}
          back={back}
        />
      ) : (
        signed && (
          <div className={waiting.alone}>
            <h2 className={styles.date}>
              January <b>{draft.from}</b>
            </h2>
            <Waiting job={both} back={back}>
              Working out who finds other work, what people spend and what companies sell, month by
              month
            </Waiting>
          </div>
        )
      )}
    </main>
  );
}
