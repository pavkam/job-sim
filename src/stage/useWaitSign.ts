import { useEffect, useRef, useState } from 'react';

/** Longer than this nobody waits without a sign. A quicker run shows none, so nothing flashes. */
export const SIGN_AFTER = 500;
/** Once it is there it stays long enough to be read. */
export const SIGN_LEAST = 800;

/** Whether to show that something is being worked out: only after a while, and then for a moment at least. */
export function useWaitSign(waiting: boolean, after: number = SIGN_AFTER): boolean {
  const [shown, setShown] = useState(false);
  const sinceRef = useRef(0);
  useEffect(() => {
    if (waiting === shown) {
      return;
    }
    const wait = waiting ? after : SIGN_LEAST - (performance.now() - sinceRef.current);
    const timer = setTimeout(
      () => {
        sinceRef.current = performance.now();
        setShown(waiting);
      },
      Math.max(0, wait),
    );
    return () => clearTimeout(timer);
  }, [waiting, shown, after]);
  return shown;
}
