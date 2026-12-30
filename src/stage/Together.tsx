import { line as linePath } from 'd3-shape';
import { useCallback, useEffect, useId, useMemo, useRef, useState, type PointerEvent } from 'react';
import { pointIn } from '../app/bigScreen';
import { withArticle } from '../app/names';
import { WORLD } from '../contract';
import type { Ranges, Run, SimulatedFigure } from '../contract';
import { useGlide } from '../curves/useGlide';
import { useSize } from '../curves/useSize';
import { SignSwitch } from '../design/SignSwitch';
import { useSheet } from '../provenance/openSheet';
import { AboutSign } from './AboutSign';
import { useAsked } from './asked';
import type { StageClock } from './clock';
import { Explain } from './Explain';
import { RoughSign } from './MoneyChart';
import { useOther, whereWords, type OtherFuture } from './other';
import { usePlaceIn } from './place';
import { rangeOf } from './ranges';
import { roughChange, roughFrom, roughMoney } from './rough';
import { shownSeries } from './shownSeries';
import { useSpoken } from './spoken';
import {
  drawnAs,
  reachTogether,
  seriesFor,
  standApart,
  TOGETHER,
  togetherChange,
  togetherRange,
  togetherWords,
  useInWhat,
  type InWhat,
  type TogetherId,
} from './fourLines';
import styles from './Together.module.css';
import { useEntry } from './useClock';
import { isWhole } from './whole';
import { metricChange } from './words';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  readonly ranges?: Ranges | undefined;
  /** On a tablet the rows stand closer. On a phone each says one thing, the change or the amount, so that the lines keep room. */
  readonly size?: 'wide' | 'tablet' | 'phone';
}

const SIGNS = [
  { id: 'change', sign: '%', inWords: 'Each against its start, in percent' },
  { id: 'money', sign: '$', inWords: 'All in dollars' },
] as const;

/** Room above and below the lines, for their width and the dot. */
const PAD = 7;
const ROWS = { wide: 26, tablet: 24, phone: 24 };
/** From the end of a line to its name. */
const REACHES = { wide: 20, tablet: 14, phone: 10 };

/** GDP, tax income, welfare costs and state debt in one graph, because each moves the others. */
export function Together({ run, clock, ranges, size: room = 'wide' }: Props) {
  const [row, far] = [ROWS[room], REACHES[room]];
  const other = useOther();
  /** Only the change of another country can be compared, never its dollars. */
  const isPair = other?.iso3 !== undefined;
  const { inWhat: chosen, choose } = useInWhat();
  const inWhat = isPair ? 'change' : chosen;
  const asked = useAsked(run);
  const [front, setFront] = useState<TogetherId | null>(null);
  const [boxRef, size] = useSize<HTMLDivElement>();
  const width = size?.width ?? 0;
  const height = size?.height ?? 0;
  const { months } = clock;
  const clipId = useId();
  const boxId = useId();

  const lines = useMemo(() => linesIn(run, inWhat), [run, inWhat]);
  const theirs = useMemo(() => other && linesIn(other.run, inWhat), [other, inWhat]);
  const isDebtAsked = front === 'publicDebt';
  const reach = useMemo(
    () => reachTogether(theirs ? [lines, theirs] : [lines], inWhat, isDebtAsked),
    [lines, theirs, inWhat, isDebtAsked],
  );
  const [low = 0, high = 0] = useGlide(reach, false);
  const y = useCallback(
    (value: number) =>
      PAD + (1 - (value - low) / Math.max(1e-12, high - low)) * Math.max(0, height - 2 * PAD),
    [low, high, height],
  );
  const x = useCallback((month: number) => (month / months) * width, [months, width]);

  const [paths, theirPaths] = useMemo(() => {
    const path = linePath<number>(
      (_, k) => x(k),
      value => y(value),
    );
    const all = (of: Lines) => TOGETHER.map(id => path(Array.from(of[id])) ?? '');
    return [all(lines), theirs && all(theirs)];
  }, [lines, theirs, x, y]);
  const last = lines.gdp.length - 1;
  const names = useMemo(
    () =>
      standApart(
        TOGETHER.map(id => Math.min(height, Math.max(0, y(lines[id][last]!)))),
        row,
        height,
      ),
    [lines, last, y, height, row],
  );
  /** Where the debt leaves the graph. */
  const gone = useMemo(() => {
    const k = lines.publicDebt.findIndex(value => y(value) < 0 || y(value) > height);
    return k > 0 ? { x: x(k), isUp: y(lines.publicDebt[k]!) < 0 } : undefined;
  }, [lines, x, y, height]);
  const band = useMemo(() => {
    const range = front && ranges && rangeOf(ranges, seriesFor(front, inWhat));
    if (!range) {
      return undefined;
    }
    const as = drawnAs(run, front, inWhat);
    const edge = linePath<number>(
      (_, k) => x(k),
      value => y(as(value)),
    );
    const back = linePath<number>(
      (_, k) => x(range.low.length - 1 - k),
      value => y(as(value)),
    );
    const there = edge(Array.from(range.high));
    const andBack = back(Array.from(range.low).reverse());
    return there && andBack && `${there}L${andBack.slice(1)}Z`;
  }, [front, ranges, run, inWhat, x, y]);

  const playedRef = useRef<SVGRectElement>(null);
  const headRef = useRef<SVGGElement>(null);
  useEffect(() => {
    const move = () => {
      const time = clock.now();
      const k = Math.max(0, Math.min(last - 1, Math.floor(time)));
      playedRef.current?.setAttribute('width', String(x(time)));
      headRef.current?.setAttribute('transform', `translate(${x(time)} 0)`);
      headRef.current?.querySelectorAll('circle').forEach((dot, at) => {
        const line = lines[TOGETHER[at]!];
        const cy = y(line[k]! + (line[k + 1]! - line[k]!) * (time - k));
        dot.setAttribute('cy', String(cy));
        // A line that has left the graph has no dot in it.
        dot.style.visibility = cy < 0 || cy > height ? 'hidden' : '';
      });
    };
    move();
    return clock.subscribe(move);
  }, [clock, lines, last, x, y, height]);

  const seek = (event: PointerEvent<HTMLDivElement>) => {
    if (event.buttons === 1) {
      clock.seek(Math.round((pointIn(event.currentTarget, event).x / Math.max(1, width)) * months));
    }
  };
  const isWorld = asked.inWorld === WORLD;
  return (
    <section
      className={styles.together}
      data-compared={other !== null}
      data-size={room}
      aria-labelledby={`${clipId}name`}
    >
      <header>
        <h3 id={`${clipId}name`}>
          {isWorld ? 'The economy and the states of the world' : 'The economy and the state'}
          <span className={styles.which}>
            {front && ranges ? (
              <Far run={run} clock={clock} ranges={ranges} id={front} />
            ) : inWhat === 'change' ? (
              ', each against its start'
            ) : (
              ', in dollars at the prices of the start'
            )}
          </span>
        </h3>
        {other && (
          <span className={styles.key}>
            <svg width={22} height={4} aria-hidden="true">
              <line x2={22} y1={2} y2={2} />
            </svg>
            {isPair ? withArticle(other.name) : 'the other'}
          </span>
        )}
        {!isPair && (
          <SignSwitch label="Show the lines in" signs={SIGNS} chosen={inWhat} onChoose={choose} />
        )}
      </header>
      <div className={styles.body}>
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
            <svg width={width + far} height={height} aria-hidden="true">
              <clipPath id={boxId}>
                <rect width={width} height={height} />
              </clipPath>
              <clipPath id={clipId}>
                <rect ref={playedRef} width={0} height={height} />
              </clipPath>
              <g clipPath={`url(#${boxId})`}>
                {band && <path className={styles.band} d={band} />}
                <line className={styles.start} x1={0} x2={width} y1={y(0)} y2={y(0)} />
                {TOGETHER.map((id, at) => (
                  <g key={id} data-line={id} data-behind={front !== null && front !== id}>
                    {theirPaths && <path className={styles.theirs} d={theirPaths[at]} />}
                    <path className={styles.ahead} d={paths[at]} />
                    <path className={styles.played} d={paths[at]} clipPath={`url(#${clipId})`} />
                  </g>
                ))}
              </g>
              {gone && (
                <path
                  className={styles.gone}
                  data-line="publicDebt"
                  d={gone.isUp ? 'M-5 7 0 0 5 7' : 'M-5-7 0 0 5-7'}
                  transform={`translate(${gone.x} ${gone.isUp ? 0 : height})`}
                />
              )}
              {TOGETHER.map((id, at) => {
                const end = Math.min(height - 1, Math.max(1, y(lines[id][last]!)));
                return (
                  <g key={id} data-line={id} data-behind={front !== null && front !== id}>
                    <path
                      className={styles.leader}
                      d={`M${x(last)} ${end}L${width + far} ${names[at]}`}
                    />
                  </g>
                );
              })}
              <g ref={headRef}>
                <line className={styles.head} y1={0} y2={height} />
                {TOGETHER.map(id => (
                  <circle
                    key={id}
                    data-line={id}
                    data-behind={front !== null && front !== id}
                    r={4}
                  />
                ))}
              </g>
            </svg>
          )}
        </div>
        <ul className={styles.names} onPointerLeave={() => setFront(null)}>
          {TOGETHER.map((id, at) => (
            <Name
              key={id}
              id={id}
              run={run}
              clock={clock}
              top={(names[at] ?? 0) - row / 2}
              row={row}
              says={room !== 'phone' ? 'both' : inWhat === 'money' ? 'amount' : 'change'}
              isBehind={front !== null && front !== id}
              onFront={setFront}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

type Lines = Readonly<Record<TogetherId, Float64Array>>;

function linesIn(run: Run, inWhat: InWhat): Lines {
  const drawn = (id: TogetherId) =>
    Float64Array.from(run.metrics[seriesFor(id, inWhat)].values, drawnAs(run, id, inWhat));
  return {
    gdp: drawn('gdp'),
    taxRevenue: drawn('taxRevenue'),
    welfareCost: drawn('welfareCost'),
    publicDebt: drawn('publicDebt'),
  };
}

/** The same in the run beside it: how far from the start, and of the debt how much it is. */
function thereWords({ run }: OtherFuture, id: TogetherId, entry: number): string {
  const { values, baseline } = shownSeries(run, id, undefined);
  const value = values[entry]!;
  if (roughFrom(run, id, entry) !== undefined) {
    return roughChange(value, baseline);
  }
  return id === 'publicDebt'
    ? togetherWords(id, value)
    : metricChange(id, value, baseline, undefined, false);
}

/** How far the line that was brought forward may be off, in the month that is shown: ", GDP 12.4% lower (8.5% to 19%)". */
function Far({
  run,
  clock,
  ranges,
  id,
}: Omit<Props, 'ranges' | 'size'> & { readonly ranges: Ranges; readonly id: TogetherId }) {
  const entry = useEntry(clock);
  const { short, values, baseline } = shownSeries(run, id, undefined);
  const range = rangeOf(ranges, id);
  const far =
    range && roughFrom(run, id, entry) === undefined && togetherRange(id, range, baseline, entry);
  const change = togetherChange(id, values[entry]!, baseline);
  return `, ${[short, change, far].filter(Boolean).join(' ')}`;
}

interface NameProps extends Omit<Props, 'ranges' | 'size'> {
  readonly id: TogetherId;
  readonly top: number;
  readonly row: number;
  readonly says: 'both' | 'change' | 'amount';
  readonly isBehind: boolean;
  readonly onFront: (id: TogetherId | null) => void;
}

/** At the end of its line: the name, how much it is now, and how far that is from the start. */
function Name({ id, run, clock, top, row, says, isBehind, onFront }: NameProps) {
  const entry = useEntry(clock);
  const asked = useAsked(run);
  const open = useSheet();
  const inPlace = usePlaceIn();
  const other = useOther();
  const figure: SimulatedFigure = { of: 'metric', id };
  const spoken = useSpoken(figure);
  const { name, short, values, baseline } = useMemo(
    () => shownSeries(run, id, undefined),
    [run, id],
  );
  const value = values[entry]!;
  const isRough = roughFrom(run, id, entry) !== undefined;
  const lastChange = useMemo(
    () => values.findLastIndex(one => Math.abs(one / baseline - 1) >= 0.0005),
    [values, baseline],
  );
  return (
    <li
      style={{ top, height: row }}
      data-line={id}
      data-spoken={spoken}
      data-behind={isBehind}
      onPointerEnter={() => onFront(id)}
      onFocus={() => onFront(id)}
      onBlur={() => onFront(null)}
    >
      <i aria-hidden="true" />
      <span className={styles.name}>
        <span title={name}>{short}</span>
        <Explain run={run} entry={entry} figure={figure} name={name} />
      </span>
      <button
        type="button"
        aria-haspopup="dialog"
        title="Why it moved"
        onClick={() =>
          open({
            question: { kind: 'simulated', ...asked, month: entry, figure },
            name: inPlace(name),
            tab: 'why',
            beside: true,
          })
        }
      >
        {(says !== 'change' || id === 'publicDebt') && (
          <strong>
            {!isRough && <AboutSign run={run} id={id} />}
            {isRough ? roughMoney(value) : togetherWords(id, value)}
          </strong>
        )}{' '}
        {(says === 'both' || (says === 'change' && id !== 'publicDebt')) && (
          <span>
            {isRough && <RoughSign />}
            {isRough
              ? roughChange(value, baseline)
              : togetherChange(id, value, baseline, entry < lastChange || !isWhole(run))}
          </span>
        )}
      </button>
      {other && (
        <span className={styles.there}>
          <span className={styles.hidden}>{whereWords(other, '', Infinity).trim()}: </span>
          {thereWords(other, id, entry)}
        </span>
      )}
    </li>
  );
}
