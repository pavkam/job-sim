import { useEffect, useRef, useState } from 'react';

/** Text that follows `text`, but changes at most once every `ms`, so a sentence can be read before it goes. */
export function useSteady(text: string, ms = 4000): string {
  const [shown, setShown] = useState(text);
  const changedAtRef = useRef(-Infinity);
  useEffect(() => {
    if (text === shown) {
      return;
    }
    const wait = Math.max(0, changedAtRef.current + ms - performance.now());
    const timer = window.setTimeout(() => {
      changedAtRef.current = performance.now();
      setShown(text);
    }, wait);
    return () => window.clearTimeout(timer);
  }, [text, shown, ms]);
  return shown;
}
