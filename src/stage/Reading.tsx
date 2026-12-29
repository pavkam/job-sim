import { useEffect, useRef } from 'react';
import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import { useSheetState } from '../provenance/openSheet';
import type { StageClock } from './clock';
import styles from './stage.module.css';
import { useTour } from './tour';

interface Props {
  readonly clock: StageClock;
  readonly style: CSSProperties;
  readonly children: ReactNode;
}

/** Reading takes time, so the run waits while someone looks behind a number, and goes on from there afterwards. */
export function Reading({ clock, style, children }: Props) {
  const { open } = useSheetState();
  /** The story stays paused after someone read, until they go on with it. */
  const inStory = useTour() !== null;
  /** Where it stopped for the reader. Null when it stood still before. */
  const stoppedRef = useRef<number | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }
    return () => {
      const stopped = stoppedRef.current;
      stoppedRef.current = null;
      // Whoever went to another month meanwhile wants to see that one.
      if (stopped === clock.now() && stopped < clock.months && !clock.state().playing) {
        clock.play();
      }
    };
  }, [open, clock]);

  const stop = ({ target }: MouseEvent) => {
    if (!(target instanceof Element) || !target.closest('[aria-haspopup="dialog"]')) {
      return;
    }
    if (clock.state().playing) {
      stoppedRef.current = inStory ? null : clock.now();
      clock.pause();
    } else if (!open) {
      stoppedRef.current = null;
    }
  };

  return (
    <div className={styles.all} style={style} onClickCapture={stop}>
      {children}
    </div>
  );
}
