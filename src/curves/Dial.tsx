import type { CSSProperties, ReactNode } from 'react';
import styles from './curves.module.css';

interface Props {
  readonly label: string;
  /** The value in words. */
  readonly words: string;
  /** The value is our estimate, and marked so. */
  readonly isGuess?: boolean | undefined;
  /** What the value means, in one short sentence below. */
  readonly meaning?: string;
  /** The (i), behind the meaning. */
  readonly info?: ReactNode;
  readonly value: number;
  readonly min: number;
  readonly max: number;
  readonly step: number;
  /** A value to find again, such as today's. It has a tick on the track. */
  readonly tick?: number;
  readonly onGrab?: () => void;
  readonly onChange: (value: number) => void;
}

export function Dial({
  label,
  words,
  isGuess = false,
  meaning,
  info,
  value,
  min,
  max,
  step,
  tick,
  onGrab,
  onChange,
}: Props) {
  const spoken = [`${isGuess ? 'Our estimate: ' : ''}${words}`, meaning?.replace(/≈ /g, 'about ')];
  const partOf = (one: number) => (one - min) / (max - min);
  return (
    <div className={styles.dial}>
      <label>
        <span>
          {label}{' '}
          <b title={isGuess ? 'Our estimate. The (i) shows how we made it.' : undefined}>
            {isGuess && <span aria-hidden="true">≈ </span>}
            {words}
          </b>
        </span>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-valuetext={spoken.filter(Boolean).join('. ')}
          data-tick={tick === undefined ? undefined : true}
          style={
            {
              '--filled': partOf(value),
              ...(tick !== undefined && { '--tick': partOf(tick) }),
            } as CSSProperties
          }
          onPointerDown={onGrab}
          onKeyDown={onGrab}
          onChange={event => onChange(event.currentTarget.valueAsNumber)}
        />
      </label>
      {meaning !== undefined && (
        <p>
          {meaning}
          {info}
        </p>
      )}
    </div>
  );
}
