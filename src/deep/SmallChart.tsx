import type { ReactNode } from 'react';
import type { Run, SimulatedFigure } from '../contract';
import type { StageClock } from '../stage/clock';
import { ChartLines } from '../stage/MoneyChart';
import { movesLater } from '../stage/words';
import { changeInWords } from './change';
import styles from './deep.module.css';
import { Explain } from '../stage/Explain';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  readonly entry: number;
  /** What the (i) calls it, and the title where nothing shorter is given. */
  readonly name: string;
  /** A shorter title, for a narrow chart. */
  readonly title?: string;
  readonly figure: SimulatedFigure;
  readonly values: Float64Array;
  readonly baseline: number;
  /** The value in words: "$1.2 trillion". */
  readonly words: (value: number) => string;
  /** A small picture before the value, such as a scale. */
  readonly picture?: (value: number) => ReactNode;
  /** Null for places that start empty, where a change against zero means nothing. */
  readonly change?: ((value: number) => string) | null;
  /** What must be read with the value, in place of `change`. A low screen hides that line, but never this. */
  readonly caution?: string | undefined;
  /** Smaller, for four charts in one column. */
  readonly compact?: boolean;
}

/** A chart as in the money band: with the shock in yellow, without it pale. */
export function SmallChart({
  run,
  clock,
  entry,
  name,
  title = name,
  figure,
  values,
  baseline,
  words,
  change,
  caution,
  picture,
  compact = false,
}: Props) {
  const value = values[entry] ?? 0;
  return (
    <div className={compact ? styles.chartCompact : styles.chart}>
      <h3>
        <span>{title}</span> <Explain run={run} entry={entry} figure={figure} name={name} />
      </h3>
      <p>
        <strong>
          {picture && <span className={styles.picture}>{picture(value)}</span>}
          {words(value)}
        </strong>
        {caution !== undefined ? (
          <span data-caution="true">{caution}</span>
        ) : (
          change !== null && (
            <span>
              {change
                ? change(value)
                : changeInWords(
                    figure,
                    value,
                    baseline,
                    words,
                    movesLater(values, baseline, entry),
                  )}
            </span>
          )
        )}
      </p>
      <ChartLines values={values} baseline={baseline} clock={clock} />
    </div>
  );
}
