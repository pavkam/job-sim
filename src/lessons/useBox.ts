import { useLayoutEffect, useRef, useState, type RefObject } from 'react';

export interface Box {
  readonly width: number;
  readonly height: number;
}

/** The size of an element, known before the first picture, so that nothing appears a moment later. */
export function useBox<T extends HTMLElement>(): [RefObject<T | null>, Box | undefined] {
  const ref = useRef<T>(null);
  const [box, setBox] = useState<Box>();
  useLayoutEffect(() => {
    const element = ref.current!;
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = element;
      setBox(old => (old?.width === width && old.height === height ? old : { width, height }));
    };
    measure();
    const watcher = new ResizeObserver(measure);
    watcher.observe(element);
    return () => watcher.disconnect();
  }, []);
  return [ref, box];
}
