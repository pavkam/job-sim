import { area as areaPath, line as linePath } from 'd3-shape';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { pointIn } from '../app/bigScreen';
import { useGlide } from '../curves/useGlide';
import { useSize } from '../curves/useSize';
import { countsSpending } from '../app/facts';
import { gapNameIn } from '../app/worldGap';
import { useCountry } from '../app/simulator';
import { fifthsRatio, metricInfo, WORLD } from '../contract';
import type { Country, MetricId, Ranges, Run, SeriesRange, SimulatedFigure } from '../contract';
import type { StageClock } from './clock';
import styles from './stage.module.css';
import { useEntry } from './useClock';
import { useSheet } from '../provenance/openSheet';
import { Explain } from './Explain';
import { InOther } from './InOther';
import { useOther } from './other';
import { AboutSign } from './AboutSign';
import { useAsked } from './asked';
import { usePlaceIn } from './place';
import { bandAround, extentOf, rangeInWords, rangeOf } from './ranges';
import { roughChange, roughFrom, roughMoney } from './rough';
import { ChangeBar, mostOf, sayLeft } from '../design/values';
import { lettersIn } from './shares';
import { useSpoken } from './spoken';
import { useTour } from './tour';
import { isWhole } from './whole';
import { metricChange, metricWords, MOST_TIMES, timesWords } from './words';

interface Props {
  readonly id: MetricId;
  readonly run: Run;
  readonly clock: StageClock;
  readonly ranges?: Ranges | undefined;
}

/** Letters that the (i) takes beside a name. */
const SIGN_LETTERS = 1;

const CLOSED = [0];
const OPEN = [1];

/** Room above and below the lines, for their width and the dot. */
const PAD = 6;
/** The scale covers at least this part of the value, so a tiny change looks tiny. */
const LEAST_RANGE = 0.04;

/** The sign of the notice at the top, where a number is only a rough one. Its (i) says why. */
const RoughSign = () => (
  <svg className={styles.roughSign} viewBox="0 0 16 16" role="img" aria-label="Very unsure:">
    <path d="M8 1.6 15 14.2H1zM8 6.2v4M8 12v.2" />
  </svg>
);

/** One series with the shock (yellow) and without it (pale). The gap between them is the message. */
export function MoneyChart({ id, run, clock, ranges }: Props) {
  const { value: country } = useCountry(run.scenario.where);
  const { name, short, values, baseline } = useMemo(
    () => shownSeries(run, id, country),
    [run, id, country],
  );
  const other = useOther();
  const isPair = other?.iso3 !== undefined;
  const beside = useMemo(() => {
    if (!other) {
      return undefined;
    }
    const theirs = shownSeries(other.run, id, undefined);
    // Only the change of another country can be compared, so its line starts where this one does.
    const factor = isPair && theirs.baseline > 0 ? baseline / theirs.baseline : 1;
    return factor === 1 ? theirs.values : theirs.values.map(value => value * factor);
  }, [other, isPair, id, baseline]);
  const [boxRef, box] = useSize<HTMLDivElement>();
  const entry = useEntry(clock);
  const asked = useAsked(run);
  const lastChange = useMemo(
    () => values.findLastIndex(value => Math.abs(value / baseline - 1) >= 0.0005),
    [values, baseline],
  );
  /** The bar of a tile is true to its own run: its start stays where it is while the run plays. */
  const most = useMemo(() => mostOf([values], baseline), [baseline, values]);
  const range = ranges && rangeOf(ranges, id);
  const [pointed, setPointed] = useState(false);
  const far = pointed && range ? rangeInWords(range, baseline, entry) : '';
  const open = useSheet();
  const inPlace = usePlaceIn();
  const tour = useTour();
  const value = values[entry]!;
  const figure = { of: 'metric', id } as const;
  /** The tile shows how many times, so that is what the (i) explains. */
  const asks: SimulatedFigure = id === 'gini' ? { of: 'gap', id: 'fifths' } : figure;
  const spoken = useSpoken(figure);
  const isRough = roughFrom(run, id, entry) !== undefined;
  const words = (amount: number) => (id === 'gini' ? timesWords(amount) : metricWords(id, amount));
  return (
    <div
      ref={boxRef}
      className={styles.chart}
      data-compared={beside !== undefined}
      onPointerEnter={() => setPointed(true)}
      onPointerLeave={() => setPointed(false)}
      onFocus={() => setPointed(true)}
      onBlur={() => setPointed(false)}
      data-spoken={spoken || (tour?.plan.words[tour.step - 1]?.charts.includes(id) ?? false)}
    >
      <h3>
        <span title={name}>
          {asked.inWorld === WORLD && id !== 'gini'
            ? worldName(id, short)
            : // What is compared stands there where the tile is wide enough for it.
              id === 'gini' &&
                !isWorld(run) &&
                lettersIn(box?.width ?? 0) >= name.length + SIGN_LETTERS
              ? name
              : short}
        </span>
        <Explain run={run} entry={entry} figure={asks} name={name} />
      </h3>
      <button
        type="button"
        className={styles.why}
        aria-haspopup="dialog"
        title="Why it moved"
        onClick={() =>
          open({
            question: { kind: 'simulated', ...asked, month: entry, figure: asks },
            name: inPlace(name),
            tab: 'why',
            beside: true,
          })
        }
      >
        <strong>
          {/* "about" says it already. */}
          {!isRough && <AboutSign run={run} id={id} />}
          {isRough ? roughMoney(value) : words(value)}
        </strong>
        {!beside && (
          <span className={styles.tileBar}>
            <ChangeBar
              now={value}
              start={baseline}
              most={most}
              title={isRough ? roughChange(value, baseline) : sayLeft(value, baseline, words)}
            />
          </span>
        )}
        <span>
          {isRough && <RoughSign />}
          {id === 'gini' && value >= MOST_TIMES
            ? 'lowest 20% have almost nothing'
            : isRough
              ? roughChange(value, baseline)
              : metricChange(id, value, baseline, words, entry < lastChange || !isWhole(run))}
          {id === 'gini' && isWorld(run) && (
            <span className={styles.typical}>, typical country</span>
          )}
          {/* The last tile has the Gini there, and the band of its chart shows the range. */}
          {far && id !== 'gini' && !isRough && ` ${far}`}
          {id === 'gini' && !isWorld(run) && (
            <Counted
              iso3={run.scenario.where}
              gini={metricWords(id, run.metrics.gini.values[entry]!)}
            />
          )}
        </span>
      </button>
      {beside && (
        <InOther
          said={
            // From twice as much on, changeWords tells what it was at the start, which is the same in both futures.
            other && roughFrom(other.run, id, entry) !== undefined
              ? roughChange(beside[entry]!, baseline)
              : beside[entry]! >= baseline * 2
                ? isPair
                  ? `${(beside[entry]! / baseline).toFixed(1)} times as much`
                  : words(beside[entry]!)
                : metricChange(id, beside[entry]!, baseline, undefined, false)
          }
          room={lettersIn(box?.width ?? 0)}
        />
      )}
      <ChartLines values={values} baseline={baseline} beside={beside} range={range} clock={clock} />
    </div>
  );
}

/** Beside a country with a shock, the row says that its numbers are those of the world. The last one says so itself. */
const worldName = (id: MetricId, name: string) =>
  `World ${id === 'gdp' ? name : name.charAt(0).toLowerCase() + name.slice(1)}`;

/** Its fifths are averaged over the countries. That isn't the gap between all the people of the world, which is far wider. */
const isWorld = ({ scenario }: Run) => scenario.where === WORLD;

/** What the gap was counted by, where that isn't income. Elsewhere the Gini, for those who know it. */
function Counted({ iso3, gini }: { readonly iso3: string; readonly gini: string }) {
  const { value: country } = useCountry(iso3);
  return countsSpending(country) ? (
    <span className={styles.typical}>, by spending</span>
  ) : (
    <span className={styles.behind}> ({gini})</span>
  );
}

/** Inequality is shown as how many times the highest fifth earns what the lowest does. Nobody has to know what a Gini is. */
function shownSeries(run: Run, id: MetricId, country: Country | undefined) {
  if (id === 'gini') {
    const values = fifthsRatio(run);
    const short = 'Highest to lowest 20%';
    const name = gapNameIn(run.scenario.where, country);
    return { name, short, values, baseline: values[0]! };
  }
  const { name } = metricInfo(id);
  if (id === 'welfareCost' && run.scenario.policy) {
    // What an answer costs is a sum over the whole run, which its list says.
    const without = `${name}, without what the answer costs`;
    return { name: without, short: 'Other welfare costs', ...run.metrics[id] };
  }
  return { name, short: name, ...run.metrics[id] };
}

/** Whether months were added to a run that was there already. */
function useGrew(last: number): boolean {
  const [seen, setSeen] = useState({ last, grew: false });
  if (seen.last === last) {
    return seen.grew;
  }
  const next = { last, grew: last > seen.last };
  setSeen(next);
  return next.grew;
}

/** The two lines of a series, with a dot at the month that plays. A click or a drag goes to a month. */
export function ChartLines({
  values,
  baseline,
  beside,
  range,
  clock,
}: {
  readonly values: Float64Array;
  readonly baseline: number;
  /** The same series in the other future. */
  readonly beside?: Float64Array | undefined;
  /** How far the series may be off. It opens up around the line when it comes later. */
  readonly range?: Pick<SeriesRange, 'low' | 'high'> | undefined;
  readonly clock: StageClock;
}) {
  const [boxRef, size] = useSize<HTMLDivElement>();
  const playedRef = useRef<SVGRectElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const width = size?.width ?? 0;
  const height = size?.height ?? 0;
  // The first months of a run stand where they will stand when all are there.
  const { months } = clock;
  const last = values.length - 1;
  const clipId = useId();
  const fadeId = useId();
  const boxId = useId();

  const [share = 0] = useGlide(range ? OPEN : CLOSED, false);
  const band = useMemo(
    () => bandAround(values, baseline, range, share),
    [values, baseline, range, share],
  );

  const { cutLow, cutHigh, ...extent } = useMemo(
    () => extentOf(values, baseline, band),
    [values, baseline, band],
  );
  const reach = useMemo(() => {
    let { low, high } = { low: extent.low, high: extent.high };
    beside?.forEach(value => {
      low = Math.min(low, value);
      high = Math.max(high, value);
    });
    const missing = Math.max(0, Math.abs(baseline) * LEAST_RANGE - (high - low)) / 2;
    return [low - missing, high + missing] as const;
  }, [extent.low, extent.high, beside, baseline]);
  // More months can only widen the scale. The lines ease into it, so that nobody takes it for a jump of the numbers.
  const grew = useGrew(last);
  const [low = 0, high = 0] = useGlide(reach, !grew || range !== undefined);
  const scale = useCallback(
    (value: number) =>
      PAD + (1 - (value - low) / Math.max(1e-12, high - low)) * Math.max(0, height - 2 * PAD),
    [low, high, height],
  );

  const [sure, lessSure] = useMemo(() => {
    const between = (from: (k: number) => number, to: readonly number[]) =>
      areaPath<number>(
        (_, k) => (k / months) * width,
        (_, k) => scale(from(k)),
        value => scale(value),
      )(to as number[]) ?? '';
    return [between(() => baseline, band.sure), between(k => band.low[k]!, band.high)];
  }, [band, baseline, months, width, scale]);

  const [path, besidePath] = useMemo(() => {
    const line = linePath<number>(
      (_, k) => (k / months) * width,
      value => scale(value),
    );
    return [line(Array.from(values)) ?? '', beside && (line(Array.from(beside)) ?? '')];
  }, [values, beside, months, width, scale]);

  useEffect(() => {
    const move = () => {
      const time = clock.now();
      const k = Math.max(0, Math.min(last - 1, Math.floor(time)));
      const value = values[k]! + (values[k + 1]! - values[k]!) * (time - k);
      const x = (time / months) * width;
      playedRef.current?.setAttribute('width', String(x));
      headRef.current?.setAttribute('transform', `translate(${x} 0)`);
      dotRef.current?.setAttribute('cy', String(scale(value)));
    };
    move();
    return clock.subscribe(move);
  }, [clock, values, months, last, width, scale]);

  const seek = (event: PointerEvent<HTMLDivElement>) => {
    if (event.buttons === 1) {
      const { x } = pointIn(event.currentTarget, event);
      clock.seek(Math.round((x / Math.max(1, width)) * months));
    }
  };

  const base = scale(baseline);
  return (
    <div
      ref={boxRef}
      className={styles.lines}
      onPointerDown={event => {
        event.currentTarget.setPointerCapture(event.pointerId);
        seek(event);
      }}
      onPointerMove={seek}
    >
      {size && (
        <svg width={width} height={height} aria-hidden="true">
          <clipPath id={boxId}>
            <rect width={width} height={height} />
          </clipPath>
          <clipPath id={clipId}>
            <rect ref={playedRef} y={0} width={0} height={height} />
          </clipPath>
          {range && (
            <>
              <linearGradient
                id={fadeId}
                gradientUnits="userSpaceOnUse"
                x1={0}
                x2={0}
                y1={0}
                y2={height}
              >
                <stop offset={0} className={styles.lessSure} stopOpacity={cutHigh ? 0 : 1} />
                <stop offset={cutHigh ? 0.25 : 0} className={styles.lessSure} />
                <stop offset={cutLow ? 0.75 : 1} className={styles.lessSure} />
                <stop offset={1} className={styles.lessSure} stopOpacity={cutLow ? 0 : 1} />
              </linearGradient>
              <path d={lessSure} fill={`url(#${fadeId})`} clipPath={`url(#${boxId})`} />
            </>
          )}
          <path className={styles.gap} d={sure} clipPath={`url(#${boxId})`} />
          <line className={styles.without} x1={0} x2={width} y1={base} y2={base} />
          {besidePath !== undefined && <path className={styles.beside} d={besidePath} />}
          <path className={styles.ahead} d={path} />
          <path className={styles.played} d={path} clipPath={`url(#${clipId})`} />
          <g ref={headRef}>
            <line className={styles.head} y1={0} y2={height} />
            <circle ref={dotRef} className={styles.dot} r={4} />
          </g>
        </svg>
      )}
    </div>
  );
}
