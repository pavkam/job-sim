import { use, useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { windowSize } from '../app/bigScreen';
import { formatCount, formatMoney, formatPeople } from '../app/format';
import { GROUP_IDS, GROUP_NAMES, NODE_COUNT, nodeIndex, PLACE_IDS, WORLD } from '../contract';
import type { GroupId, MetricId, PlaceId, Run } from '../contract';
import { taxonomyOf, useLoaded, useSimulator } from '../app/simulator';
import { useScenario } from '../curves/useScenario';
import { useSize } from '../curves/useSize';
import { CloserLook } from '../deep/CloserLook';
import { usePanel } from '../policies/panel';
import { OneCountry } from '../policies/OneCountry';
import { PolicyList } from '../policies/PolicyList';
import { PolicyPill } from '../policies/PolicyPill';
import { PolicyTable } from '../policies/PolicyTable';
import { usePolicyHere } from '../policies/useHere';
import { useShockFrom, useWorldRun } from '../world/context';
import { stillWorkingAt } from '../world/twoCountries';
import { MapPeopleSwitch, WorldStage } from '../world/WorldStage';
import type { Size } from '../curves/useSize';
import { rememberView } from '../deep/memory';
import { groupShortName } from '../design/tokens';
import { Chance, ChangeBar, Level, mostOf, sayLeft, sayPercent, Share } from '../design/values';
import { useSheet, useSheetState } from '../provenance/openSheet';
import { WorkSplit } from './WorkSplit';
import { Caption } from './Caption';
import { StageClock } from './clock';
import { CountryGround } from './CountryGround';
import { Costs } from './Costs';
import { costsIn } from './costLines';
import { Earned } from './Earned';
import { Explain } from './Explain';
import { FigureIcon } from './FigureIcon';
import { gridOf } from './grid';
import { GroupSheet } from './GroupSheet';
import { WORLD_FLATNESS } from '../map/countryShape';
import {
  isNarrow,
  isUpright,
  LEAST_MAP,
  MOOD_LINE,
  OTHER_LINE,
  SINCE_LINE,
  UNDER_MAP,
  withPassage,
} from './layout';
import { Prices } from './Prices';
import { showsPrices } from './priceWords';
import { NotAForecast } from './NotAForecast';
import type { Box } from './layout';
import { MoneyChart } from './MoneyChart';
import { Together } from './Together';
import { TOGETHER } from './fourLines';
import { Occupations } from './Occupations';
import type { Team } from './open';
import { isPhone } from './phone';
import { PhoneBand } from './PhoneBand';
import { PhonePair } from './PhonePair';
import { PhoneWords } from './PhoneWords';
import { InOther } from './InOther';
import { Informal } from './Informal';
import { showsInformal } from './informalWords';
import { NOT_LIKELY, reasonsAt } from './beyond';
import { inOther, useOther, type OtherFuture } from './other';
import { AboutSign } from './AboutSign';
import { PlaceContext, usePlaceIn } from './place';
import { Plate } from './Plate';
import { quietMonths } from './quiet';
import { useRanges } from './ranges';
import { Reading } from './Reading';
import { DifferentButton } from '../different/DifferentButton';
import { DifferentPanel } from '../different/DifferentPanel';
import { AbroadButton } from '../world/AbroadButton';
import { castFor, openIn } from './scene';
import type { Cast } from './scene';
import { Speaking } from './Speaking';
import { useSpoken } from './spoken';
import { StageCanvas } from './StageCanvas';
import type { MarkUnits } from './StageCanvas';
import compared from './compared.module.css';
import styles from './stage.module.css';
import { useTour, YOUR_TURN } from './tour';
import { TourText } from './TourText';
import { Transport } from './Transport';
import { isWhole, wholeMonths } from './whole';
import { TrueSize } from './TrueSize';
import { useBorrowed } from './useBorrowed';
import { hasLine, useArrival } from '../share/arrival';
import { useAsked } from './asked';
import { useEntry } from './useClock';
import { Pair, PairLine } from './Pair';
import { lettersIn, ofWorkers } from './shares';
import { changeInPay } from './teamWords';
import { dateWords, movedWords, outbreakWords } from './words';

interface Props {
  readonly run: Run;
  /** Whether it starts to play by itself. */
  readonly playing?: boolean;
  /** Someone else's clock, for the first visit. */
  readonly clock?: StageClock;
  /** A month to stand still at, such as the one in a shared link. Another one goes there. */
  readonly start?: number | undefined;
  /** Where the country shown before was in the same years. Without a month to stand still at, this one goes on from there. */
  readonly resume?: () => { readonly month: number; readonly playing: boolean } | null;
  /** Called with every new whole month, and when it begins or stops to play. */
  readonly onMonth?: ((month: number, playing: boolean) => void) | undefined;
}

/** From this width of the window four lines and their names fit beside the three tiles. */
const ROOM_FOR_TOGETHER = 1024;
/** Beside another run each row says also how far it went there. */
const ROOM_BESIDE = 1440;

/** What people earn stands beside it, both with one number a row, and from the wider ones first the left and then both with two. */
const ROOM_FOR_EARNED = { compact: 744, mixed: 1280, wide: 1360 };
/** What things cost is the third. Beside it the others say one number a row, until there is room for two. */
const ROOM_FOR_COSTS = { compact: 1360, wide: 1680 };

/** How the graphs share the row with the tiles that are left, as in stage.module.css. */
function sharing(width: number, isEarned: boolean, isCosts: boolean) {
  if (isCosts) {
    return isEarned ? (width >= ROOM_FOR_COSTS.wide ? 'three' : 'threeCompact') : 'costs';
  }
  if (!isEarned) {
    return undefined;
  }
  return width >= ROOM_FOR_EARNED.wide
    ? 'wide'
    : width >= ROOM_FOR_EARNED.mixed
      ? 'mixed'
      : 'compact';
}

const CHARTS: readonly MetricId[] = [
  'gdp',
  'consumption',
  'taxRevenue',
  'welfareCost',
  'averagePay',
  'gini',
];

/** The two boxes of people out of work are named by what sets them apart, on every screen. */
const PLACES: Readonly<Record<PlaceId, readonly [name: string, word: string]>> = {
  benefits: ['With support', 'out of work'],
  noIncome: ['No income', 'out of work'],
  leftWorkforce: ['Stopped looking', 'more'],
  ill: ['Too ill to work', 'more'],
  crime: ['Living from crime', 'more'],
  diedEarly: ['Died early', 'more'],
};

const wantsCalm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The run as people who walk between work and the other places, with the money below. Fills its parent. */
export function WatchScreen({ run, playing = false, clock: given, start, resume, onMonth }: Props) {
  const [ref, size] = useSize<HTMLDivElement>();
  const other = useOther();
  const quiet = useMemo(() => quietMonths(run, ...(other ? [other.run] : [])), [run, other]);
  const [clock] = useState(() => {
    if (given) {
      return given;
    }
    const before = start === undefined ? resume?.() : null;
    const made = new StageClock(wholeMonths(run), {
      ready: run.months,
      calm: wantsCalm(),
      playing: before?.playing ?? (playing && start === undefined),
      quiet,
    });
    if (before && before.month > 0) {
      made.seek(before.month);
    }
    return made;
  });

  useLayoutEffect(() => {
    if (!given) {
      clock.setQuiet(quiet);
      clock.setReady(run.months);
    }
  }, [clock, given, quiet, run.months]);

  useLayoutEffect(() => {
    if (start !== undefined) {
      clock.pause();
      clock.seek(start);
    }
  }, [clock, start]);

  // Publish the starting month and listen for a pause before the controls become interactive.
  useLayoutEffect(() => {
    if (!onMonth) {
      return;
    }
    let told = clock.entry();
    let { playing } = clock.state();
    onMonth(told, playing);
    return clock.subscribe(() => {
      const entry = clock.entry();
      const now = clock.state().playing;
      if (entry !== told || now !== playing) {
        told = entry;
        playing = now;
        onMonth(entry, now);
      }
    });
  }, [clock, onMonth]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const { target } = event;
      const busy = target instanceof HTMLElement && target.closest('button, input, a, select');
      if (event.key === ' ' && !busy && !given) {
        event.preventDefault();
        clock.toggle();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [clock, given]);

  return (
    <div ref={ref} className={styles.watch}>
      {size && <Everything run={run} clock={clock} size={size} />}
    </div>
  );
}

/** The month above the middle and the notice under it, as in stage.module.css. */
const DATE_HEIGHT = 76;
/** Between the notice under the date and the words on two countries. */
const NOTICE_AIR = 8;

/** In a low window: 48 for the lines of the charts, the stage gives the rest (DESIGN.md). */
const LOW_BAND = 204;

/** Letters for the other country beside the working people. */
const ROOM_IN_MOOD = 14;

/** With two countries the way to other countries is gone, and its line goes to the middle. */
const ABROAD_LINE = 28;

/** Left and right of the stage. */
const PAGE_MARGIN = 24;

/** The band on a tablet, as its rows stand in stage.module.css. */
const TABLET_HEAD = 48;
const TABLET_TIME = 52;
const TABLET_NUMBER = 62;
const TABLET_LINES = 48;
const TABLET_AIR = 44;
/** Four names of 24 under the heading of their graph. */
const TABLET_GRAPH = 128;
/** What the same takes from the people on a phone. */
const GRAPH_ON_PHONE = 16;

function tabletBand({
  upright,
  lined,
  hasMood,
  beside,
  isTogether,
}: {
  readonly upright: boolean;
  readonly lined: boolean;
  readonly hasMood: boolean;
  readonly beside: number;
  readonly isTogether: boolean;
}) {
  const number = TABLET_NUMBER + beside + (lined ? TABLET_LINES : 0);
  const first = isTogether ? Math.max(TABLET_GRAPH, number) : number;
  const numbers = upright ? first + 8 + number : first;
  const mood = hasMood ? 48 + 8 : 0;
  return TABLET_HEAD + mood + TABLET_TIME + numbers + TABLET_AIR;
}

/** As in share.module.css. */
const ARRIVAL_LINE = 40;
/** What the row of prices takes from the people on a phone, beside what the other rows give up. */
const PRICES_ON_PHONE = { usual: 10, low: 30 };
/** The pill of "What could be done?" in the band on a phone. */
const PILL_IN_BAND = 48;

/** All parts at once, as soon as the size is known, so that nothing jumps into place. */
function Everything({ run, clock, size: { width, height } }: StageProps) {
  const narrow = isNarrow(width);
  /** The line that the data is newer than the link takes its height from the stage. The charts keep theirs. */
  const full = height + (useArrival(hasLine) ? ARRIVAL_LINE : 0);
  /** The charts have no room for their lines. */
  const low = full < 700;
  const phone = isPhone(width);
  const lowPhone = full < 644;
  // Where the country has no room, the pill of "What could be done?" stands in the band and its list comes from below (DESIGN.md).
  const hasPolicies = usePolicyHere(run);
  const isListOpen = usePanel(state => state.list);
  const bandPill = hasPolicies && narrow;
  const world = useWorldRun();
  const shock = useShockFrom();
  // The whole world has a menu of countries in its place, on the map and beside the people. With a shock in one country it has none.
  const bandMenu = narrow && run.scenario.where === WORLD && shock === null;
  // In a low window the middle column has no room for the list either.
  const isSheet = narrow || low;
  const sheetList = hasPolicies && isListOpen && isSheet;
  const upright = isUpright(width);
  /** A tablet has room for the lines of the charts. Held upright it needs more height, because they stand in two rows. */
  const lined = !upright || full >= 940;
  /** In a low window working people, resentment and unrest give way to the charts (DESIGN.md). */
  const hasMood = !narrow || full >= 800;
  const placeName = use(PlaceContext);

  const other = useOther();
  const tour = useTour();
  /** Where the charts have no height to give away, the words of the other future get their own. On a phone also its name. */
  const beside = other ? (phone ? 2 : low || narrow ? 1 : 0) * OTHER_LINE : 0;
  /** In the story, in low windows, and beside another run where that has no room, the four stand as tiles of their own. */
  const isTogether =
    !tour &&
    (phone
      ? !other && !lowPhone
      : narrow
        ? !other && lined
        : !low && width >= (other ? ROOM_BESIDE : ROOM_FOR_TOGETHER));
  const isEarned =
    isTogether && !other && run.earn !== undefined && (phone || width >= ROOM_FOR_EARNED.compact);
  const isCosts =
    isTogether && !other && costsIn(run).length > 0 && (phone || width >= ROOM_FOR_COSTS.compact);
  const graphs = sharing(width, isEarned, isCosts);
  const sinceLine = run.money === undefined ? 0 : SINCE_LINE;
  const hasInformal = useMemo(() => showsInformal(run), [run]);
  const band = phone
    ? beside +
      (bandPill || bandMenu ? PILL_IN_BAND : 0) +
      (lowPhone ? 170 : 208) +
      (isTogether ? GRAPH_ON_PHONE : 0) +
      (showsPrices(run) ? PRICES_ON_PHONE[lowPhone ? 'low' : 'usual'] : 0) +
      (hasInformal && !lowPhone ? SINCE_LINE : 0) +
      sinceLine
    : narrow
      ? tabletBand({ upright, lined, hasMood, beside, isTogether }) + (hasMood ? sinceLine : 0)
      : beside + (low ? LOW_BAND : full < 944 ? 236 : 264);
  const [closer, setCloser] = useState<false | 'asked' | 'byItself'>(false);
  const closeCloser = useCallback(() => setCloser(false), []);
  const closeList = usePanel(state => state.closeList);
  const openGroup = usePanel(state => state.group);
  const closeGroup = usePanel(state => state.closeGroup);
  // The next run starts without it.
  useEffect(() => closeGroup, [closeGroup]);
  const toggleCloser = () => {
    // The list would lie over it. The choice stays.
    closeList();
    closeGroup();
    setCloser(open => (open ? false : 'asked'));
  };
  useEffect(() => {
    if (!other) {
      return;
    }
    // A run that was watched to its end closes with what the two futures came to.
    let was = clock.state().playing;
    return clock.subscribe(() => {
      const { playing } = clock.state();
      if (was && !playing && clock.now() >= clock.months) {
        rememberView('futures');
        setCloser('byItself');
      }
      was = playing;
    });
  }, [clock, other, run]);
  const [mode, setMode] = useState<WorldMode>('map');
  const asked = useAsked(run);
  // Not when only one country is hit: the simulator has ranges for a country alone and for the whole world.
  // Not beside another future: the same guesses hold in both, so their difference is surer than two ranges would look.
  // The world's first months have none, since its range is worked out after its last month.
  const wantsRanges =
    !narrow && !low && !tour && !other && shock === null && !asked.inWorld && isWhole(run);
  const ranges = useRanges(run, wantsRanges);
  const charts = CHARTS.filter(
    id =>
      !(isTogether && (TOGETHER as readonly MetricId[]).includes(id)) &&
      !(isEarned && id === 'averagePay'),
  ).map(id => <MoneyChart key={id} id={id} run={run} clock={clock} ranges={ranges} />);
  return (
    <Speaking
      run={run}
      clock={clock}
      // Beside another country the sentence about both is the only one.
      silent={
        tour !== null || (other?.iso3 !== undefined && !narrow)
          ? 'all'
          : world !== null && mode === 'map' && 'untilTheEnd'
      }
    >
      <Reading clock={clock} style={{ gridTemplateRows: `minmax(0, 1fr) ${band}px` }}>
        <Stage
          mode={mode}
          onMode={setMode}
          run={run}
          clock={clock}
          size={{ width, height: height - band }}
          isSheet={isSheet}
          closer={closer}
          onCloseCloser={closeCloser}
        />
        {phone && !tour ? (
          <PhoneBand
            run={run}
            clock={clock}
            date={<Today run={run} clock={clock} short={width < ROOM_FOR_MONTH} />}
            mood={<Mood run={run} clock={clock} stacked informal={hasInformal && !lowPhone} />}
            low={lowPhone}
            pill={
              bandPill ? (
                <PolicyPill run={run} clock={clock} />
              ) : bandMenu ? (
                <OneCountry clock={clock} short />
              ) : undefined
            }
            closer={closer !== false}
            onCloser={toggleCloser}
          >
            {isTogether && <Together run={run} clock={clock} size="phone" />}
            {isEarned && <Earned run={run} clock={clock} size="phone" />}
            {isCosts && <Costs run={run} clock={clock} size="phone" />}
            {charts}
          </PhoneBand>
        ) : (
          <section
            className={styles.band}
            data-ground="deep"
            data-narrow={narrow}
            data-upright={upright}
            data-lined={!narrow || lined}
            data-mood={hasMood}
            data-since={sinceLine > 0}
            data-tour={tour !== null}
            data-away={tour !== null && tour.step < 2}
            inert={tour !== null && tour.step < 2}
            aria-label="The money"
          >
            {narrow && (
              <>
                <div className={styles.now}>
                  <Today run={run} clock={clock} />
                  {other?.iso3 === undefined ? (
                    <Caption run={run} clock={clock} />
                  ) : (
                    <PairLine run={run} other={other} />
                  )}
                  {bandPill && <PolicyPill run={run} clock={clock} />}
                  {bandMenu && <OneCountry clock={clock} short />}
                </div>
                {hasMood && (
                  <div className={styles.moodLine}>
                    <Mood run={run} clock={clock} />
                  </div>
                )}
              </>
            )}
            {/* The story has its own buttons for going on and back. */}
            <div className={styles.transportOnly} inert={tour !== null}>
              <Transport
                run={run}
                clock={clock}
                ranged={wantsRanges ? { there: ranges !== undefined } : undefined}
                {...(!tour && {
                  closer: {
                    open: closer !== false,
                    onToggle: toggleCloser,
                  },
                })}
              />
            </div>
            <div
              className={styles.charts}
              data-together={isTogether && (other ? 'compared' : 'alone')}
              data-graphs={graphs}
            >
              {isTogether && (
                <Together
                  run={run}
                  clock={clock}
                  ranges={ranges}
                  size={
                    graphs === 'compact' || graphs === 'threeCompact'
                      ? 'compact'
                      : narrow
                        ? 'tablet'
                        : 'wide'
                  }
                />
              )}
              {isEarned && (
                <Earned
                  run={run}
                  clock={clock}
                  ranges={ranges}
                  size={graphs === 'wide' || graphs === 'three' ? 'wide' : 'compact'}
                />
              )}
              {isCosts && <Costs run={run} clock={clock} />}
              {charts}
            </div>
          </section>
        )}
      </Reading>
      {sheetList && (
        <PolicyList
          run={run}
          clock={clock}
          place={placeName}
          caption={<Caption run={run} clock={clock} />}
          sheet
        />
      )}
      {phone && openGroup && <GroupSheet run={run} clock={clock} group={openGroup} />}
    </Speaking>
  );
}

type Clocked = Pick<StageProps, 'run' | 'clock'>;

function Today({ run, clock, short = false }: Clocked & { readonly short?: boolean }) {
  const { month, year } = dateWords(run, useEntry(clock));
  return (
    <h2 className={styles.date}>
      {short ? month.slice(0, 3) : month} <b>{year}</b>
    </h2>
  );
}

/** Behind the share of this country: " in both" or ", 89% in Germany". */
const besideShare = (own: number, other: OtherFuture, there: number) =>
  sayPercent(own) === sayPercent(there)
    ? ' in both'
    : `, ${inOther(other, sayPercent(there), ROOM_IN_MOOD)}`;

/**
 * The people who work, the resentment, the chance of unrest and the prices. The chance always stands there, also while there is unrest.
 * Stacked, its range has a line of its own, which also says when unrest broke out in this run, as one example.
 */
function Mood({
  run,
  clock,
  stacked = false,
  tight = false,
  informal = false,
}: Clocked & {
  readonly stacked?: boolean;
  readonly tight?: boolean | undefined;
  /** Whether those in informal work have a line of their own. Without room for it the (i) of the working people tells of them. */
  readonly informal?: boolean | undefined;
}) {
  const entry = useEntry(clock);
  const metric = (id: MetricId) => run.metrics[id].values[entry]!;
  const info = (id: MetricId, name: string) => (
    <Explain run={run} entry={entry} figure={{ of: 'metric', id }} name={name} />
  );
  const outbreak = outbreakWords(run, entry);
  const other = useOther();
  const employed = useSpoken({ of: 'metric', id: 'employed' });
  const resentment = useSpoken({ of: 'metric', id: 'resentment' });
  const unrest = useSpoken({ of: 'metric', id: 'unrestChance' });
  return (
    <dl className={styles.mood} data-stacked={stacked} data-tight={tight}>
      <div data-spoken={employed} data-informal={informal}>
        <dt>
          <WorkSplit run={run} entry={entry} />
          {info('employed', 'Working people')}
        </dt>
        <dd>
          {other?.iso3 === undefined ? (
            <Share
              share={stillWorkingAt(run, entry)}
              about={<AboutSign run={run} id="employed" />}
              amount={formatPeople(metric('employed'), 'word', { steady: true })}
            />
          ) : (
            <Share share={stillWorkingAt(run, entry)}>
              {besideShare(stillWorkingAt(run, entry), other, stillWorkingAt(other.run, entry))}
            </Share>
          )}
        </dd>
        {informal && <Informal run={run} entry={entry} />}
      </div>
      <div data-spoken={resentment}>
        <dt>Resentment{info('resentment', 'Resentment')}</dt>
        <dd>
          <Level level={metric('resentment')} />
        </dd>
      </div>
      <div data-spoken={unrest} data-ranged>
        <dt>
          Unrest within a year{info('unrestChance', 'Unrest within a year')}
          {stacked && outbreak && <span className={styles.outbreak}>{outbreak}</span>}
        </dt>
        <dd>
          <Chance
            stacked={stacked}
            chance={metric('unrestChance')}
            low={run.unrestRange.low[entry]!}
            high={run.unrestRange.high[entry]!}
            caution={reasonsAt(run, entry).length > 0 ? NOT_LIKELY : undefined}
          />
        </dd>
      </div>
      {showsPrices(run) && <Prices run={run} entry={entry} />}
    </dl>
  );
}

function Moved({ run, clock }: Clocked) {
  return <p className={styles.moved}>{movedWords(run, useEntry(clock))}</p>;
}

interface StageProps {
  readonly run: Run;
  readonly clock: StageClock;
  readonly size: Size;
}

interface StageOnlyProps extends StageProps {
  /** The list of answers comes from below instead of standing in the place of the country. */
  readonly isSheet: boolean;
  /** The closer look covers the country and the places, never the rows of people. */
  readonly closer: false | 'asked' | 'byItself';
  readonly onCloseCloser: () => void;
}

type WorldMode = 'map' | 'people';

function Stage({
  mode,
  onMode,
  ...props
}: StageOnlyProps & {
  readonly mode: WorldMode;
  readonly onMode: (mode: WorldMode) => void;
}) {
  const world = useWorldRun();
  const isReady = isWhole(props.run);
  if (!world) {
    return <PeopleStage {...props} />;
  }
  const { run, clock, closer, onCloseCloser, size } = props;
  return mode === 'people' && isReady ? (
    <PeopleStage
      {...props}
      worldSwitch={at => <MapPeopleSwitch mode={mode} onMode={onMode} at={at} />}
    />
  ) : (
    <section className={styles.stage} aria-label="The world">
      <WorldStage world={world} run={run} clock={clock}>
        <MapPeopleSwitch mode={isReady ? mode : 'map'} onMode={onMode} disabled={!isReady} />
      </WorldStage>
      {closer && isReady && (
        <CloserLook
          run={run}
          clock={clock}
          left={Math.min(320, size.width / 3)}
          byItself={closer === 'byItself'}
          onClose={onCloseCloser}
        />
      )}
    </section>
  );
}

const SWITCH_ROOM = 48;
/** On a phone it is taller, for a finger. */
const SWITCH_ROOM_ON_PHONE = 60;
/** Narrower phones say "Sep 2039", so that everything beside it stays inside the margin. */
const ROOM_FOR_MONTH = 390;

/** While plates and people move to make room. A little longer than the last of them needs. */
const MAKING_ROOM_MS = 820;

/** Where the switch between map and people stands: right under the world, which is flatter than its box. */
const underWorld = ({ y, width, height }: Box) =>
  Math.min(y + (height + width * WORLD_FLATNESS) / 2 + 16, y + height - 2);

/** One group at a time can be opened into its occupations. */
function useOpened(blocked: boolean) {
  const [group, setGroup] = useState<GroupId | null>(null);
  const [moving, setMoving] = useState(false);
  const show = useCallback((next: GroupId | null) => {
    setGroup(next);
    setMoving(true);
  }, []);
  useEffect(() => {
    if (!moving) {
      return;
    }
    const timer = setTimeout(() => setMoving(false), MAKING_ROOM_MS);
    return () => clearTimeout(timer);
  }, [moving, group]);
  useEffect(() => {
    if (group === null || blocked) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        show(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [group, blocked, show]);
  return { group, moving, show };
}

function PeopleStage({
  run,
  clock,
  size: { width, height },
  isSheet,
  closer,
  onCloseCloser,
  worldSwitch,
}: StageOnlyProps & {
  readonly worldSwitch?: (at: { left: number; top: number }) => ReactNode;
}) {
  const other = useOther();
  const compared = other !== null;
  const doubts = useBorrowed(run, useAsked(run));
  // The other country's doubts take a line of their own as well: one line for each country with any.
  const otherRun = other?.run ?? run;
  const otherAsked = useMemo(() => ({ scenario: otherRun.scenario }), [otherRun.scenario]);
  const otherDoubts = useBorrowed(otherRun, otherAsked);
  const note =
    other?.iso3 === undefined ? 0 : Number(doubts.length > 0) + Number(otherDoubts.length > 0);
  const tour = useTour();
  const story = tour !== null;
  // Where there is no middle, the switch between map and people stands under the people.
  const switchRoom = isPhone(width) ? SWITCH_ROOM_ON_PHONE : isNarrow(width) ? SWITCH_ROOM : 0;
  const room = worldSwitch ? height - switchRoom : height;
  // "What could be done?": for one country on its own, once its run loses jobs.
  const pill = usePolicyHere(run);
  // The whole world has a menu of countries in its place.
  const world = run.scenario.where === WORLD;
  const policyList = usePanel(state => state.list) && pill && !isSheet;
  const withPrices = showsPrices(run);
  const hasSince = run.money !== undefined;
  const placeName = use(PlaceContext);
  /** The middle belongs to both countries, unless the list of answers stands there. */
  const isPair = other?.iso3 !== undefined && !policyList;
  const policyTable = usePanel(state => state.table) && pill;
  const closed = useMemo(
    () =>
      castFor(run, width, room, {
        calm: clock.calm,
        compared,
        note,
        story,
        pill: pill || world,
      }),
    [run, width, room, clock, compared, note, story, pill, world],
  );
  const simulator = useSimulator();
  const { value: taxonomy } = useLoaded(useMemo(() => taxonomyOf(simulator), [simulator]));
  const { open: sheetOpen } = useSheetState();
  const { group, moving, show } = useOpened(sheetOpen || closer !== false);
  const { cast: opened, teams } = useMemo(
    () =>
      group && taxonomy
        ? openIn(closed, group, run, taxonomy.occupations)
        : { cast: closed, teams: [] },
    [run, taxonomy, group, closed],
  );
  // In low windows the working people, resentment and unrest make way for the list (DESIGN.md).
  const hasMood = !policyList || windowSize().height >= ROOM_FOR_MOOD_AND_LIST;
  const cast = useMemo(
    () =>
      // The list has words where people cross, so they go around it.
      pill && !opened.layout.narrow
        ? {
            ...opened,
            layout: withPassage(opened.layout, {
              below: hasMood
                ? MOOD_WITH_GAP +
                  (withPrices && !opened.layout.tight ? MOOD_LINE : 0) +
                  (Number(hasSince) + Number(opened.layout.informal ?? false)) * SINCE_LINE
                : 0,
              open: policyList,
            }),
          }
        : opened,
    [opened, pill, policyList, hasMood, withPrices, hasSince],
  );
  const [units, setUnits] = useState<MarkUnits | null>(null);
  const keepUnits = useCallback(
    (next: MarkUnits) =>
      setUnits(old => (old?.crime === next.crime && old.deaths === next.deaths ? old : next)),
    [],
  );
  const { layout, peoplePerFigure } = cast;
  // Only for a comparison that someone asked for: whoever changes the curves and watches again wants to see the people. With
  // an answer they walk to their new places, and its list has the numbers.
  const isAsked = useScenario(state => state.compared.picked) || other?.iso3 !== undefined;
  const inColumns = layout.phone && other !== null && isAsked && run.scenario.policy === undefined;
  // The plate of an opened group is wider than the others.
  const rows = closed.layout.plates[0]!;
  const places = layout.plates[GROUP_IDS.length]!;
  // On a tablet it goes a little further than the rows, but never under a panel.
  const isCovered = closer !== false || policyTable;
  const unitRight = layout.narrow && !isCovered ? layout.middle.x : rows.x + rows.width;
  // Both texts need this much, which the rows of a small window don't have.
  const unitX = Math.max(PAGE_MARGIN, Math.min(rows.x, unitRight - ROOM_FOR_UNIT));
  return (
    <section
      className={styles.stage}
      data-yours={tour?.step === YOUR_TURN}
      data-moving={moving}
      aria-label="The people"
    >
      {(inColumns ? [] : [...GROUP_IDS, ...PLACE_IDS]).map((id, node) => (
        <Plate
          key={id}
          node={id}
          box={layout.plates[node]!}
          fine={node >= GROUP_IDS.length + 4}
          hidden={(tour !== null || layout.phone === true) && node >= GROUP_IDS.length + 4}
        />
      ))}
      {!layout.narrow && !policyList && !isPair && layout.map.height >= LEAST_MAP && (
        <CountryGround iso3={run.scenario.where} box={layout.map} run={run} clock={clock} />
      )}
      {!layout.narrow && !tour && !policyList && run.scenario.where !== WORLD && (
        <div
          className={styles.elsewhere}
          style={{
            left: layout.map.x,
            top:
              layout.map.y +
              layout.map.height +
              (isPair ? ABROAD_LINE : 0) +
              (pill ? UNDER_MAP : 0),
            width: layout.map.width,
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {pill && !policyList && <PolicyPill run={run} clock={clock} />}
          {!isPair && (
            <div className={styles.ways}>
              <DifferentButton />
              <AbroadButton
                iso3={run.scenario.where}
                clock={clock}
                short={layout.map.width < ROOM_FOR_WAYS}
              />
            </div>
          )}
        </div>
      )}
      {!layout.narrow && !tour && run.scenario.where === WORLD && (
        <div
          className={styles.elsewhere}
          style={{
            left: layout.map.x,
            top: underWorld(layout.map) + 50,
            width: layout.map.width,
          }}
        >
          <OneCountry clock={clock} short />
        </div>
      )}
      {layout.narrow && !layout.phone && !tour && run.scenario.where !== WORLD && (
        <div
          className={styles.elsewhere}
          style={{ left: places.x, top: layout.unitY, right: PAGE_MARGIN }}
        >
          <div className={styles.ways}>
            <DifferentButton isPair={other?.iso3 !== undefined} />
            <AbroadButton
              iso3={run.scenario.where}
              clock={clock}
              short={width - places.x - PAGE_MARGIN < ROOM_FOR_WAYS}
            />
          </div>
        </div>
      )}
      {!inColumns && <StageCanvas cast={cast} run={run} clock={clock} onUnits={keepUnits} />}
      {inColumns ? (
        <PhonePair run={run} other={other} clock={clock} height={room} />
      ) : layout.phone ? (
        <PhoneWords run={run} clock={clock} cast={cast} />
      ) : (
        <Counters
          run={run}
          clock={clock}
          cast={cast}
          units={units}
          onOpen={id => show(id === group ? null : id)}
        />
      )}
      {taxonomy && layout.opened && (
        <Occupations
          key={group}
          run={run}
          clock={clock}
          group={GROUP_IDS[layout.opened.group]!}
          taxonomy={taxonomy}
          teams={teams}
          opened={layout.opened}
        />
      )}
      {!inColumns && <OtherEdges run={run} cast={cast} clock={clock} teams={teams} />}
      {!layout.narrow && !tour && (
        <div className={styles.middle} style={place(layout.middle)}>
          <Today run={run} clock={clock} />
          {!isCovered && <NotAForecast run={run} clock={clock} className={styles.notice} />}
          {policyList ? (
            <PolicyList
              run={run}
              clock={clock}
              place={placeName}
              caption={<Caption run={run} clock={clock} />}
            />
          ) : (
            !isPair && <Caption run={run} clock={clock} />
          )}
          {clock.calm && !policyList && !isPair && <Moved run={run} clock={clock} />}
          {hasMood && (
            <Mood run={run} clock={clock} stacked tight={layout.tight} informal={layout.informal} />
          )}
        </div>
      )}
      {!layout.narrow && isPair && other?.iso3 !== undefined && (
        <Pair
          run={run}
          name={placeName}
          other={other}
          iso3={other.iso3}
          clock={clock}
          width={layout.middle.width}
          height={
            layout.map.y +
            layout.map.height -
            layout.middle.y -
            DATE_HEIGHT -
            NOTICE_AIR +
            ABROAD_LINE -
            16
          }
          className={styles.pair}
          style={{ left: layout.middle.x, top: layout.middle.y + DATE_HEIGHT + NOTICE_AIR }}
        />
      )}
      {tour && <TourText tour={tour} cast={cast} />}
      {run.scenario.where !== WORLD && (
        <DifferentPanel iso3={run.scenario.where} other={other?.iso3} clock={clock} />
      )}
      {!layout.phone && (
        <div
          className={styles.unit}
          style={{ left: unitX, top: layout.unitY, width: unitRight - unitX }}
        >
          <p>
            <FigureIcon group="plain" size={16} />1 figure = {formatCount(peoplePerFigure)} people
          </p>
          {/* In the story, and while a panel lies over the date, it stands here. */}
          {(tour !== null || (isCovered && !layout.narrow)) && (
            <NotAForecast run={run} clock={clock} />
          )}
        </div>
      )}
      {layout.narrow && !layout.phone && (
        <div className={styles.noticeOnTop} style={{ left: PAGE_MARGIN }}>
          <NotAForecast run={run} clock={clock} />
        </div>
      )}
      {worldSwitch?.(
        layout.narrow || layout.phone
          ? { left: width / 2 - 72, top: layout.height }
          : {
              left: layout.map.x + layout.map.width / 2 - 72,
              top: underWorld(layout.map),
            },
      )}
      {policyTable && !closer && (
        <PolicyTable run={run} clock={clock} left={layout.phone ? 0 : rows.x + rows.width + 16} />
      )}
      {closer && (
        <CloserLook
          run={run}
          clock={clock}
          left={layout.phone ? 0 : rows.x + rows.width + 16}
          byItself={closer === 'byItself'}
          onClose={onCloseCloser}
        />
      )}
    </section>
  );
}

/** The three lines of the mood, and the gap above them. */
const MOOD_WITH_GAP = 104;
const ROOM_FOR_UNIT = 372;
/** Both ways on under the map, in full. */
const ROOM_FOR_WAYS = 325;
/** From this height of the window the mood stays beside the list of "What could be done?". */
const ROOM_FOR_MOOD_AND_LIST = 880;
const place = ({ x, y, width, height }: Box) => ({ left: x, top: y, width, height });

interface PayProps {
  readonly run: Run;
  readonly group: GroupId;
  readonly entry: number;
}

/** How much of the pay at the start is left. All eight start at the same place, so the longest loss is seen down the column. */
function PayBar({ run, group, entry, most }: PayProps & { readonly most: number }) {
  const { pay } = run.groups[group];
  return (
    <ChangeBar
      now={pay[entry]!}
      start={pay[0]!}
      most={most}
      title={`Pay a year: ${sayLeft(pay[entry]!, pay[0]!, formatMoney)}`}
    />
  );
}

/** Falling pay is part of the story, so it stands out once it is real. A click tells where it comes from. */
function PayWords({ run, group, entry }: PayProps) {
  const open = useSheet();
  const inPlace = usePlaceIn();
  const tour = useTour();
  const asked = useAsked(run);
  const { isSame, isClear, isLower, percent } = changeInPay(run, group, entry);
  /** Short, because the bar beside it needs the room. */
  const words = isSame ? 'same pay' : `pay ${isLower ? '−' : '+'}${percent}`;
  if (tour) {
    return words;
  }
  return (
    <button
      type="button"
      className={styles.pay}
      data-same={!isClear}
      aria-label={isSame ? undefined : `pay ${percent} ${isLower ? 'lower' : 'higher'}`}
      aria-haspopup="dialog"
      onClick={() =>
        open({
          question: {
            kind: 'simulated',
            ...asked,
            month: entry,
            figure: { of: 'pay', id: group },
          },
          name: inPlace(`Pay: ${groupShortName[group]}`),
          tab: 'origin',
        })
      }
    >
      {words}
    </button>
  );
}

/** The mark of the other future goes a little further than the people. */
const MARK_AIR = 1;

/** A mark in every row where its people would end in the other future. */
function OtherEdges({
  run,
  cast: { layout, peoplePerFigure },
  clock,
  teams,
}: Pick<CountersProps, 'run' | 'cast' | 'clock'> & { readonly teams: readonly Team[] }) {
  const entry = useEntry(clock);
  const other = useOther();
  if (!other) {
    return null;
  }
  const inTeam = ({ occupations }: Run, { ids }: Team, month: number) =>
    occupations
      .filter(one => ids.includes(one.id))
      .reduce((sum, one) => sum + one.people[month]!, 0);
  /** Another country has more or fewer people in each kind of work. The mark says how many of a hundred are left there. */
  const inThisRow = (count: (of: Run, month: number) => number) => {
    const start = count(other.run, 0);
    const there = count(other.run, entry);
    return other.iso3 === undefined || start === 0 ? there : (there / start) * count(run, 0);
  };
  const rows = [
    ...GROUP_IDS.map((id, g) => ({
      id: id,
      node: g,
      count: inThisRow(({ people }, month) => people[g]![month]!),
    })),
    ...teams.map((team, k) => ({
      id: team.ids[0]!,
      node: NODE_COUNT + k,
      count: inThisRow((of, month) => inTeam(of, team, month)),
    })),
  ].filter(({ node }) => node !== layout.opened?.group);
  return rows.map(({ id, node, count }) => {
    const { x, y, seatWidth, seatHeight, run: deep } = layout.seating[node]!;
    const plate = layout.plates[node]!;
    const columns = count / peoplePerFigure / deep;
    const at = Math.min(x + (columns - 0.5) * seatWidth, plate.x + plate.width - 4);
    // Among the occupations it is as high as their people, who don't fill their row.
    const [top, height] =
      node < NODE_COUNT
        ? [plate.y + 4, plate.height - 8]
        : [y - seatHeight - MARK_AIR, deep * seatHeight + 2 * MARK_AIR];
    return (
      <div
        key={id}
        className={styles.otherEdge}
        style={{ top, height, transform: `translateX(${at}px)` }}
      />
    );
  });
}

interface CountersProps {
  readonly run: Run;
  readonly clock: StageClock;
  readonly cast: Cast;
  readonly units: MarkUnits | null;
  /** Opens a group into its occupations, or closes it. */
  readonly onOpen: (group: GroupId) => void;
}

/** The stroke of the other run and the air behind it, which the first line doesn't have. */
const STROKE = 9;

/** The longest that fits: "3.2% of workers", "3.2%", or "16 of 100,000 workers", "16 of 100,000". */
function inShares(shown: string, fine: boolean, letters: number): string {
  const [first, ...shorter] = fine ? [' of 100,000 workers', ' of 100,000'] : [' of workers', ''];
  return [first, ...shorter].find(one => shown.length + one.length <= letters) ?? shorter.at(-1)!;
}

/** Where the state pays no benefits, everyone out of work is without an income from the first day. */
const paysNoBenefits = ({ people }: Run) =>
  people[nodeIndex('benefits')]!.every(count => count === 0) &&
  people[nodeIndex('noIncome')]!.some(count => count > 0);

/** All text on the stage. It changes once a month and always shows the exact people, never figures times people. */
function Counters({ run, clock, cast: { layout, peoplePerFigure }, units, onOpen }: CountersProps) {
  const entry = useEntry(clock);
  const other = useOther();
  const tour = useTour();
  // The first minute has no room for the words that crime and early deaths need.
  const places = tour ? PLACE_IDS.slice(0, 4) : PLACE_IDS;
  const borrowed = useBorrowed(run, useAsked(run));
  // The other country decides for itself: India beside Germany is likely fewer too.
  const otherRun = other?.run ?? run;
  const otherAsked = useMemo(() => ({ scenario: otherRun.scenario }), [otherRun.scenario]);
  const otherBorrowed = useBorrowed(otherRun, otherAsked);
  const unpaid = useMemo(() => paysNoBenefits(run), [run]);
  const mostPay = useMemo(() => mostOf(GROUP_IDS.map(id => run.groups[id].pay)), [run]);
  return (
    <>
      {GROUP_IDS.map((id, g) => {
        const people = run.people[g]!;
        const isOpen = layout.opened?.group === g;
        return (
          <div
            key={id}
            className={styles.group}
            data-line={layout.opened !== undefined && !isOpen}
            data-open={isOpen}
            style={{
              ...place(layout.names[g]!),
              ...(isOpen && layout.opened && gridOf(layout.opened)),
            }}
          >
            <h3 title={GROUP_NAMES[id]}>
              {tour ? (
                groupShortName[id]
              ) : (
                <button
                  type="button"
                  className={styles.opener}
                  aria-expanded={isOpen}
                  onClick={() => onOpen(id)}
                >
                  <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                    <path d="M4 2l4 4-4 4" />
                  </svg>
                  {groupShortName[id]}
                </button>
              )}
              {/* The story shows these numbers from its second step on. */}
              {(!tour || tour.step >= 2) && (
                <Explain
                  run={run}
                  entry={entry}
                  figure={{ of: 'people', id }}
                  name={`People working: ${groupShortName[id]}`}
                />
              )}
            </h3>
            {isOpen ? (
              <>
                <p className={styles.openNumber}>
                  {formatPeople(people[entry]!, 'short', { steady: true })}
                </p>
                <p>
                  <PayBar run={run} group={id} entry={entry} most={mostPay} />{' '}
                  <PayWords run={run} group={id} entry={entry} />
                </p>
              </>
            ) : (
              <p data-away={tour !== null && tour.step < 2}>
                <span className={styles.count}>
                  {formatPeople(people[entry]!, 'short', { steady: true })}
                  <span className={compared.unseen}>,</span>
                </span>{' '}
                <PayBar run={run} group={id} entry={entry} most={mostPay} />{' '}
                <PayWords run={run} group={id} entry={entry} />
              </p>
            )}
          </div>
        );
      })}
      {places.map((id, k) => {
        const node = GROUP_IDS.length + k;
        const box = layout.plates[node]!;
        const fine = k >= 4;
        const [name, word] = PLACES[id];
        const now = run.people[node]![entry]!;
        const isPair = other?.iso3 !== undefined;
        /** Beside another country only shares can be compared, in one unit through the whole run. */
        const amount = (people: number, form: 'word' | 'short') =>
          isPair
            ? fine
              ? ofWorkers(run, people)
              : sayPercent(people / run.metrics.employed.values[0]!, { steady: true })
            : formatPeople(people, form, { steady: true });
        const shown = amount(now, fine && !borrowed.includes(id) ? 'word' : 'short');
        const room = box.width - 2 * layout.pad;
        const isDoubted = borrowed.includes(id) && now > 0;
        const more = isPair ? inShares(shown, fine, lettersIn(room + STROKE)) : word && ` ${word}`;
        const said =
          id === 'benefits' && unpaid
            ? ', none are paid here'
            : isDoubted && !isPair
              ? ', likely fewer'
              : more;
        const unit = id === 'crime' ? units?.crime : units?.deaths;
        return (
          <div
            key={id}
            className={fine ? styles.fineHead : styles.placeHead}
            style={{
              ...place({ ...box, height: layout.heads[node]! }),
              paddingInline: layout.pad,
            }}
          >
            <h3>
              {name}
              <Explain
                run={run}
                entry={entry}
                figure={{ of: 'people', id }}
                name={word === 'more' ? name : `Out of work, ${name.toLowerCase()}`}
              />
            </h3>
            <p>
              <strong>{shown}</strong>
              {said}
            </p>
            {isDoubted && isPair && <p>likely fewer</p>}
            {other && (
              <InOther
                said={amount(other.run.people[node]![entry]!, fine ? 'word' : 'short')}
                room={lettersIn(room)}
                // Two futures of one country rest on the same studies, and its own number says so already.
                doubted={
                  isPair && otherBorrowed.includes(id) && other.run.people[node]![entry]! > 0
                }
              />
            )}
            {fine && unit !== undefined && (
              <p>
                1 mark = {formatCount(unit)}
                {!isUpright(layout.width) && (unit === 1 ? ' person' : ' people')}
              </p>
            )}
            {fine && (
              <TrueSize people={now} peoplePerFigure={peoplePerFigure} height={box.height} />
            )}
          </div>
        );
      })}
    </>
  );
}
