import { useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

export interface Size {
  readonly width: number;
  readonly height: number;
}

/** The room inside an element, without its padding. */
function roomIn(element: Element): Size {
  const style = getComputedStyle(element);
  const inside = (all: number, ...sides: string[]) =>
    sides.reduce((left, side) => left - (Number.parseFloat(side) || 0), all);
  return {
    width: inside(element.clientWidth, style.paddingLeft, style.paddingRight),
    height: inside(element.clientHeight, style.paddingTop, style.paddingBottom),
  };
}

/** The size of an element in CSS pixels, known before the first picture. */
export function useSize<T extends Element>(): [RefObject<T | null>, Size | null] {
  const ref = useRef<T>(null);
  const [size, setSize] = useState<Size | null>(null);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    const keep = ({ width, height }: Size) =>
      setSize(old => (old?.width === width && old.height === height ? old : { width, height }));
    const first = roomIn(element);
    if (first.width > 0) {
      keep(first);
    }
    const observer = new ResizeObserver(([entry]) => keep(entry!.contentRect));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [ref, size];
}
