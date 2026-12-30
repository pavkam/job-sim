import type { ReactNode } from 'react';
import type { Run } from '../contract';
import { LookCloserButton } from '../deep/LookCloserButton';
import { SPEED_IDS, SPEEDS } from './clock';
import type { StageClock } from './clock';
import { useOther } from './other';
import styles from './phone.module.css';
import { Futures } from './InOther';
import { PlayButton, Timeline } from './Transport';
import { usePlaying } from './useClock';
import { isWhole } from './whole';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  readonly date: ReactNode;
  readonly mood: ReactNode;
  /** Too low for the lines of the charts. */
  readonly low: boolean;
  readonly closer: boolean;
  readonly onCloser: () => void;
  /** The charts. */
  readonly children: ReactNode;
  /** "What could be done?", under the timeline. */
  readonly pill?: ReactNode;
}

/** The lower part of Watch on a phone: play, date, speed, the timeline, and the numbers to swipe through. */
export function PhoneBand({
  run,
  clock,
  date,
  mood,
  low,
  closer,
  onCloser,
  children,
  pill,
}: Props) {
  const { speed } = usePlaying(clock);
  const next = SPEED_IDS[(SPEED_IDS.indexOf(speed) + 1) % SPEED_IDS.length]!;
  const { from, to } = run.scenario;
  return (
    <section
      className={styles.band}
      data-ground="deep"
      data-low={low}
      data-pill={pill !== undefined}
      data-compared={useOther() !== null}
      aria-label="The money"
    >
      <div className={styles.controls}>
        <PlayButton clock={clock} />
        {date}
        <button
          type="button"
          className={styles.speed}
          aria-label={`Speed: ${SPEEDS[speed].name}`}
          onClick={() => clock.setSpeed(next)}
        >
          {SPEEDS[speed].name}
        </button>
        <LookCloserButton open={closer} onToggle={onCloser} isReady={isWhole(run)} />
      </div>
      <div className={styles.time}>
        <span>{from}</span>
        <Timeline run={run} clock={clock} />
        <span>{to}</span>
      </div>
      {pill}
      <Futures />
      <div className={styles.swipe} role="group" aria-label="Numbers, swipe for more" tabIndex={0}>
        {children}
        {mood}
      </div>
    </section>
  );
}
