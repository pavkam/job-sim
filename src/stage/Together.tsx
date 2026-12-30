import { useId, useMemo, useState } from 'react';
import { withArticle } from '../app/names';
import { WORLD } from '../contract';
import type { MetricId, Ranges, Run, SimulatedFigure } from '../contract';
import { SignSwitch } from '../design/SignSwitch';
import { useSheet } from '../provenance/openSheet';
import { AboutSign } from './AboutSign';
import { useAsked } from './asked';
import type { StageClock } from './clock';
import { Explain } from './Explain';
import { LineGraph } from './LineGraph';
import { RoughSign } from './MoneyChart';
import { NumberButton } from './NumberButton';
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
  /** On a tablet the rows stand closer. On a phone and beside a second graph each says one thing, the change or the amount, so that the lines keep room. */
  readonly size?: 'wide' | 'tablet' | 'compact' | 'phone';
}

const SIGNS = [
  { id: 'change', sign: '%', inWords: 'Each against its start, in percent' },
  { id: 'money', sign: '$', inWords: 'All in dollars' },
] as const;

const ROWS = { wide: 26, tablet: 24, compact: 24, phone: 24 };
/** From the end of a line to its name. */
const REACHES = { wide: 20, tablet: 14, compact: 10, phone: 10 };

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
  const nameId = useId();
  const own = useMemo(() => linesIn(run, inWhat), [run, inWhat]);
  const theirs = useMemo(() => other && linesIn(other.run, inWhat), [other, inWhat]);
  const lines = useMemo(
    () => TOGETHER.map(id => ({ id, values: own[id], theirs: theirs?.[id] })),
    [own, theirs],
  );
  const isDebtAsked = front === 'publicDebt';
  const reach = useMemo(
    () => reachTogether(theirs ? [own, theirs] : [own], inWhat, isDebtAsked),
    [own, theirs, inWhat, isDebtAsked],
  );
  const band = useMemo(() => {
    const range = front && ranges && rangeOf(ranges, seriesFor(front, inWhat));
    if (!range) {
      return undefined;
    }
    const as = drawnAs(run, front, inWhat);
    return { low: Array.from(range.low, as), high: Array.from(range.high, as) };
  }, [front, ranges, run, inWhat]);
  const isWorld = asked.inWorld === WORLD;
  return (
    <section
      className={styles.together}
      data-compared={other !== null}
      data-size={room}
      aria-labelledby={nameId}
    >
      <header>
        <h3 id={nameId}>
          {isWorld ? 'The economy and the states of the world' : 'The economy and the state'}
          <span className={styles.which}>
            {front && ranges ? (
              <Far run={run} clock={clock} ranges={ranges} id={front} inWhat={inWhat} />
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
      <LineGraph
        lines={lines}
        reach={reach}
        start={0}
        band={band}
        clock={clock}
        front={front}
        onLeave={() => setFront(null)}
        row={row}
        far={far}
        names={tops =>
          TOGETHER.map((id, at) => (
            <Name
              key={id}
              id={id}
              run={run}
              clock={clock}
              inWhat={inWhat}
              top={(tops[at] ?? 0) - row / 2}
              row={row}
              says={
                room === 'wide' || room === 'tablet'
                  ? 'both'
                  : inWhat === 'money'
                    ? 'amount'
                    : 'change'
              }
              isBehind={front !== null && front !== id}
              onFront={setFront}
            />
          ))
        }
      />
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

/** The same in the run beside it: how far from the start, and of the debt how much of GDP it is. */
function thereWords({ run }: OtherFuture, id: MetricId, entry: number): string {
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
  inWhat,
}: Omit<Props, 'ranges' | 'size'> & {
  readonly ranges: Ranges;
  readonly id: TogetherId;
  readonly inWhat: InWhat;
}) {
  const entry = useEntry(clock);
  const { short } = shownSeries(run, id, undefined);
  const series = seriesFor(id, inWhat);
  const { values, baseline } = run.metrics[series];
  const range = rangeOf(ranges, series);
  const far =
    range &&
    roughFrom(run, id, entry) === undefined &&
    togetherRange(series, range, baseline, entry);
  const change = togetherChange(series, values[entry]!, baseline);
  return `, ${[short, change, far].filter(Boolean).join(' ')}`;
}

interface NameProps extends Omit<Props, 'ranges' | 'size'> {
  readonly id: TogetherId;
  readonly inWhat: InWhat;
  readonly top: number;
  readonly row: number;
  readonly says: 'both' | 'change' | 'amount';
  readonly isBehind: boolean;
  readonly onFront: (id: TogetherId | null) => void;
}

/** At the end of its line: the name, how much it is now, and how far that is from the start. */
function Name({ id, inWhat, run, clock, top, row, says, isBehind, onFront }: NameProps) {
  const entry = useEntry(clock);
  const asked = useAsked(run);
  const open = useSheet();
  const inPlace = usePlaceIn();
  const other = useOther();
  /** In dollars the row of the debt is about what the state owes, as its line is. */
  const series = seriesFor(id, inWhat);
  const isShare = series === 'publicDebt';
  const figure: SimulatedFigure = { of: 'metric', id: series };
  const spoken = useSpoken({ of: 'metric', id });
  const { short } = shownSeries(run, id, undefined);
  const { name, values, baseline } = useMemo(
    () => shownSeries(run, series, undefined),
    [run, series],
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
      <NumberButton
        of={short}
        does="Why it moved"
        className={styles.number}
        onClick={() =>
          open({
            question: { kind: 'simulated', ...asked, month: entry, figure },
            name: inPlace(name),
            tab: 'why',
            beside: true,
          })
        }
      >
        {(says !== 'change' || isShare) && (
          <strong>
            {!isRough && <AboutSign run={run} id={series} />}
            {isRough ? roughMoney(value) : togetherWords(series, value)}
          </strong>
        )}{' '}
        {(says === 'both' || (says === 'change' && !isShare)) && (
          <span>
            {isRough && <RoughSign />}
            {isRough
              ? roughChange(value, baseline)
              : togetherChange(series, value, baseline, entry < lastChange || !isWhole(run))}
          </span>
        )}
      </NumberButton>
      {other && (
        <span className={styles.there}>
          <span className={styles.hidden}>{whereWords(other, '', Infinity).trim()}: </span>
          {thereWords(other, series, entry)}
        </span>
      )}
    </li>
  );
}
