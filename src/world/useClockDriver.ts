import { useEffect } from 'react';
import type { StageClock } from '../stage/clock';

/** Moves the clock on with the frames while it plays. The people canvas does this itself; the map has no canvas of its own for it. */
export function useClockDriver(clock: StageClock): void {
  useEffect(() => {
    let frame = 0;
    let last: number | null = null;
    const request = () => {
      frame ||= requestAnimationFrame(step);
    };
    const step = (now: number) => {
      frame = 0;
      if (clock.state().playing) {
        clock.advance(last === null ? 0 : now - last);
        last = now;
        request();
      } else {
        last = null;
      }
    };
    const stop = clock.subscribe(request);
    request();
    return () => {
      stop();
      cancelAnimationFrame(frame);
    };
  }, [clock]);
}
