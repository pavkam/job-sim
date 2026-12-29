import { useLayoutEffect, useMemo, useRef } from 'react';
import type { Run } from '../contract';
import type { StageClock } from './clock';
import { Detail } from './detail';
import { StagePainter } from './painter';
import type { Cast } from './scene';
import styles from './stage.module.css';
import { useTour } from './tour';
import { usePixelRatio } from './usePixelRatio';

export interface MarkUnits {
  readonly crime: number;
  readonly deaths: number;
}

interface Props {
  readonly cast: Cast;
  readonly run: Run;
  readonly clock: StageClock;
  readonly onUnits: (units: MarkUnits) => void;
}

/** The people. It draws only while something moves. */
export function StageCanvas({ cast, run, clock, onUnits }: Props) {
  const standingRef = useRef<HTMLCanvasElement>(null);
  const movingRef = useRef<HTMLCanvasElement>(null);
  const painterRef = useRef<StagePainter | null>(null);
  const ratio = usePixelRatio();
  /** Kept from scene to scene: the computer stays as fast as it is. */
  const detail = useMemo(() => new Detail(ratio), [ratio]);
  const inTour = useTour() !== null;
  // Crime and early deaths have no room for marks on a phone.
  const bare = inTour || cast.layout.phone === true;

  // Before the browser paints, so that the people appear together with their plates.
  useLayoutEffect(() => {
    // The same painter for all scenes: it knows where people were, and lets them go from there.
    painterRef.current ??= new StagePainter(standingRef.current!, movingRef.current!);
    const painter = painterRef.current;
    let pixels = clock.state().playing ? detail.moving : detail.full;
    onUnits(painter.setScene(cast, run, pixels, bare, clock.calm));
    const draw = (wanted: number, now: number) => {
      if (wanted !== pixels && !painter.isGliding()) {
        pixels = wanted;
        painter.setScene(cast, run, pixels, bare, clock.calm);
      }
      return painter.draw(clock.moment(), now);
    };
    let frame = 0;
    let last: number | null = null;
    const request = () => {
      frame ||= requestAnimationFrame(show);
    };
    const show = (now: number) => {
      frame = 0;
      if (clock.state().playing) {
        const passed = last === null ? 0 : now - last;
        if (last !== null) {
          detail.passed(passed);
        }
        clock.advance(passed);
        last = now;
        request();
      } else {
        last = null;
      }
      if (draw(clock.state().playing ? detail.moving : detail.full, now)) {
        request();
      }
    };
    painter.draw(clock.moment(), performance.now());
    const stop = clock.subscribe(request);
    request();
    return () => {
      stop();
      cancelAnimationFrame(frame);
    };
  }, [cast, run, clock, detail, bare, onUnits]);

  const size = { width: cast.layout.width, height: cast.layout.height };
  return (
    <>
      <canvas ref={standingRef} className={styles.standing} style={size} aria-hidden="true" />
      <canvas ref={movingRef} className={styles.moving} style={size} aria-hidden="true" />
    </>
  );
}
