import { useEffect, useRef, useSyncExternalStore } from 'react';
import type { CSSProperties } from 'react';
import type { Run } from '../contract';
import { beyondFrom } from './beyond';
import { SPEED_IDS, SPEEDS } from './clock';
import type { StageClock } from './clock';
import { useSize } from '../curves/useSize';
import { LookCloserButton } from '../deep/LookCloserButton';
import { LessSure } from './LessSure';
import styles from './stage.module.css';
import { useEntry, usePlaying } from './useClock';
import { isWhole, wholeMonths } from './whole';
import { dateWords } from './words';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  /** Whether the charts show how sure they are, now or in some seconds. */
  readonly ranged?: { readonly there: boolean } | undefined;
  /** Whether the closer look is open, and how to open or close it. Without it, there is no button. */
  readonly closer?: { readonly open: boolean; readonly onToggle: () => void };
}

export function PlayButton({ clock }: Pick<Props, 'clock'>) {
  const { playing } = usePlaying(clock);
  return (
    <button
      type="button"
      className={styles.play}
      aria-label={playing ? 'Pause' : 'Play'}
      onClick={() => clock.toggle()}
    >
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
        <path d={playing ? 'M5 3h3.5v14H5zM11.5 3H15v14h-3.5z' : 'M6 2.5v15l12-7.5z'} />
      </svg>
    </button>
  );
}

/** Where the run is. Pull it to go to another month. */
export function Timeline({ run, clock }: Pick<Props, 'run' | 'clock'>) {
  const { playing } = usePlaying(clock);
  const entry = useEntry(clock);
  const { month, year } = dateWords(run, entry);
  const outside = beyondFrom(run);
  const isBeyond = outside !== undefined && entry >= outside;
  const sliderRef = useRef<HTMLInputElement>(null);
  /** Playing goes on after the hand lets go of the timeline. */
  const resumeRef = useRef(false);
  const { from, to } = run.scenario;
  const months = wholeMonths(run);
  const isLater = (year: number) => (year - from) * 12 >= run.months;
  const [timelineRef, size] = useSize<HTMLDivElement>();
  const room = (size?.width ?? 0) / (to - from + 1);
  const every = room >= 40 ? 1 : room >= 20 ? 2 : 5;

  // The knob follows every frame, which React need not know about.
  useEffect(() => {
    const move = () => {
      const slider = sliderRef.current;
      if (slider) {
        slider.value = String(clock.now());
        slider.style.setProperty('--played', String(clock.now() / clock.months));
      }
    };
    move();
    return clock.subscribe(move);
  }, [clock]);

  return (
    <div ref={timelineRef} className={styles.timeline}>
      <input
        ref={sliderRef}
        type="range"
        min={0}
        max={months}
        step="any"
        defaultValue={0}
        aria-label="Month"
        aria-valuetext={`${month} ${year}${isBeyond ? ', too extreme for this model' : ''}${isWhole(run) ? '' : '. Later months are still being worked out'}`}
        style={
          {
            '--beyond': outside !== undefined ? outside / months : undefined,
            '--ready': isWhole(run) ? undefined : run.months / months,
          } as CSSProperties
        }
        onPointerDown={() => {
          resumeRef.current = playing;
          clock.pause();
        }}
        onPointerUp={() => {
          if (resumeRef.current) {
            clock.goOn();
          }
        }}
        onKeyDown={event => {
          const by = {
            ArrowRight: 1,
            ArrowUp: 1,
            ArrowLeft: -1,
            ArrowDown: -1,
            PageUp: 12,
            PageDown: -12,
          }[event.key];
          if (by !== undefined) {
            event.preventDefault();
            clock.seek(clock.entry() + by);
          }
        }}
        onChange={event => clock.seek(event.currentTarget.valueAsNumber)}
      />
      <ol aria-hidden="true">
        {size &&
          Array.from({ length: to - from + 1 }, (_, k) => from + k)
            .filter(value => (value - from) % every === 0)
            .map(value => (
              <li
                key={value}
                data-later={isLater(value)}
                style={{ left: `${((value - from) / (to - from + 1)) * 100}%` }}
              >
                {value}
              </li>
            ))}
      </ol>
      {!isWhole(run) && (
        <Coming
          clock={clock}
          isShort={(size?.width ?? 0) * (1 - run.months / months) < ROOM_FOR_LATER}
        />
      )}
    </div>
  );
}

/** The long words, the knob, and some of the line between them. */
const ROOM_FOR_LATER = 220;

/** Over the months that nobody can go to yet. Stronger while the play waits for them. */
function Coming({ clock, isShort }: Pick<Props, 'clock'> & { readonly isShort: boolean }) {
  const waits = useSyncExternalStore(clock.subscribe, clock.waits);
  return (
    <span className={styles.coming} data-waits={waits} aria-hidden="true">
      {isShort ? 'Working it out' : 'Working out the later months'}
    </span>
  );
}

/** Play, speed and the timeline. */
export function Transport({ run, clock, ranged, closer }: Props) {
  const { speed } = usePlaying(clock);
  return (
    <div className={styles.transport}>
      <PlayButton clock={clock} />
      <div className={styles.speeds} role="radiogroup" aria-label="Speed">
        {SPEED_IDS.map(id => (
          <label key={id}>
            <input
              type="radio"
              name="speed"
              checked={speed === id}
              onChange={() => clock.setSpeed(id)}
            />
            <span>{SPEEDS[id].name}</span>
          </label>
        ))}
      </div>
      <Timeline run={run} clock={clock} />
      {ranged && <LessSure run={run} clock={clock} there={ranged.there} />}
      {closer && (
        <LookCloserButton open={closer.open} onToggle={closer.onToggle} isReady={isWhole(run)} />
      )}
    </div>
  );
}
