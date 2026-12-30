import { useId, useMemo, useState } from 'react';
import { formatPercent } from '../app/format';
import type { Ranges, Run } from '../contract';
import { SignSwitch } from '../design/SignSwitch';
import { useSheet } from '../provenance/openSheet';
import { AboutSign } from './AboutSign';
import { useAsked } from './asked';
import type { StageClock } from './clock';
import {
  drawnFrom,
  EARNED,
  EARNED_NAMES,
  earnedIn,
  figureOf,
  reachEarned,
  useEarnedIn,
  type EarnedId,
} from './earnLines';
import { Explain } from './Explain';
import { LineGraph } from './LineGraph';
import { NumberButton } from './NumberButton';
import { usePlaceIn } from './place';
import { rangeInWords, rangeOf } from './ranges';
import { useSpoken } from './spoken';
import styles from './Together.module.css';
import { useEntry } from './useClock';
import { isWhole } from './whole';
import { metricChange, metricWords } from './words';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  readonly ranges?: Ranges | undefined;
  readonly size?: 'wide' | 'compact' | 'phone';
}

const SIGNS = [
  { id: 'change', sign: '%', inWords: 'Each against its start, in percent' },
  { id: 'money', sign: '$', inWords: 'All in dollars a year' },
] as const;
const ROW = { wide: 26, compact: 24, phone: 24 };
const FAR = { wide: 20, compact: 10, phone: 10 };

/** Where the best paid tenth begins, average pay, the person in the middle and the poverty line, in one graph. */
export function Earned({ run, clock, ranges, size = 'wide' }: Props) {
  const { inWhat, choose } = useEarnedIn();
  const [front, setFront] = useState<EarnedId | null>(null);
  const nameId = useId();
  const lines = useMemo(() => {
    const all = earnedIn(run);
    return all && EARNED.map(id => ({ id, values: drawnFrom(all[id], inWhat) }));
  }, [run, inWhat]);
  const reach = useMemo(
    () =>
      reachEarned(
        (lines ?? []).map(({ values }) => values),
        inWhat,
      ),
    [lines, inWhat],
  );
  const range = front === 'averagePay' && ranges ? rangeOf(ranges, front) : undefined;
  const band = useMemo(() => {
    const { averagePay } = run.metrics;
    const as = (value: number) => (inWhat === 'money' ? value : value / averagePay.baseline - 1);
    return range && { low: Array.from(range.low, as), high: Array.from(range.high, as) };
  }, [range, run, inWhat]);
  const row = ROW[size];
  return (
    lines && (
      <section
        className={styles.together}
        data-graph="earned"
        data-size={size}
        aria-labelledby={nameId}
      >
        <header>
          <h3 id={nameId}>
            What people earn in a year
            <span className={styles.which}>
              {range ? (
                <Far run={run} clock={clock} range={range} />
              ) : inWhat === 'change' ? (
                ', each against its start'
              ) : (
                ', at the prices of the start'
              )}
            </span>
          </h3>
          <SignSwitch label="Show pay in" signs={SIGNS} chosen={inWhat} onChoose={choose} />
        </header>
        <LineGraph
          lines={lines}
          reach={reach}
          band={band}
          clock={clock}
          front={front}
          onLeave={() => setFront(null)}
          row={row}
          far={FAR[size]}
          names={tops =>
            EARNED.map((id, at) => (
              <Name
                key={id}
                id={id}
                run={run}
                clock={clock}
                top={(tops[at] ?? 0) - row / 2}
                row={row}
                says={size === 'wide' ? 'both' : inWhat === 'money' ? 'amount' : 'change'}
                below={
                  size === 'wide'
                    ? 'too'
                    : size === 'compact' && inWhat === 'change'
                      ? 'instead'
                      : undefined
                }
                isBehind={front !== null && front !== id}
                onFront={setFront}
              />
            ))
          }
        />
      </section>
    )
  );
}

/** How far average pay may be off in the month that is shown. */
function Far({
  run,
  clock,
  range,
}: {
  readonly run: Run;
  readonly clock: StageClock;
  readonly range: NonNullable<ReturnType<typeof rangeOf>>;
}) {
  const entry = useEntry(clock);
  const { values, baseline } = run.metrics.averagePay;
  const change = metricChange('averagePay', values[entry]!, baseline);
  return [', average', change, rangeInWords(range, baseline, entry)].filter(Boolean).join(' ');
}

interface NameProps {
  readonly id: EarnedId;
  readonly run: Run;
  readonly clock: StageClock;
  readonly top: number;
  readonly row: number;
  readonly says: 'both' | 'change' | 'amount';
  /** Whether the poverty line says how many live below it, beside how much it is or instead: it has no change to tell. */
  readonly below: 'too' | 'instead' | undefined;
  readonly isBehind: boolean;
  readonly onFront: (id: EarnedId | null) => void;
}

/** At the end of its line: the name, how much it is now, and how far that is from the start. */
function Name({
  id,
  run,
  clock,
  top,
  row,
  says,
  below: isBelowSaid,
  isBehind,
  onFront,
}: NameProps) {
  const entry = useEntry(clock);
  const asked = useAsked(run);
  const open = useSheet();
  const inPlace = usePlaceIn();
  const figure = figureOf(id);
  const spoken = useSpoken(figure);
  const { short, name } = EARNED_NAMES[id];
  const { values, baseline } = useMemo(() => earnedIn(run)![id], [run, id]);
  const value = values[entry]!;
  const lastChange = useMemo(
    () => values.findLastIndex(one => Math.abs(one / baseline - 1) >= 0.0005),
    [values, baseline],
  );
  const isLine = id === 'povertyLine';
  const below = isLine && isBelowSaid ? run.earn?.belowPovertyLine : undefined;
  const isShort = below !== undefined && isBelowSaid === 'instead';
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
      <span className={styles.says}>
        <NumberButton
          of={short}
          does={id === 'averagePay' ? 'Why it moved' : 'What this number is'}
          className={styles.number}
          onClick={() =>
            open({
              question: { kind: 'simulated', ...asked, month: entry, figure },
              name: inPlace(name),
              // The others have no causes of their own.
              tab: id === 'averagePay' ? 'why' : 'origin',
              beside: true,
            })
          }
        >
          {(says !== 'change' || (isLine && !isShort)) && (
            <strong>
              <AboutSign run={run} id={id} />
              {id === 'topTenthPay' && 'from '}
              {metricWords('averagePay', value).replace(' a year', '')}
            </strong>
          )}{' '}
          {says !== 'amount' && !isLine && (
            <span>
              {metricChange(
                'averagePay',
                value,
                baseline,
                undefined,
                entry < lastChange || !isWhole(run),
              )}
            </span>
          )}
        </NumberButton>
        {below && (
          <span>
            <AboutSign run={run} id="belowPovertyLine" />
            {formatPercent(below.values[entry]!)} {isShort ? 'below it' : 'live below it'}
            <Explain
              run={run}
              entry={entry}
              figure={{ of: 'earn', id: 'belowPovertyLine' }}
              name="People below the poverty line"
            />
          </span>
        )}
      </span>
    </li>
  );
}
