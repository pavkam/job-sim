import { placeOf } from '../app/bigScreen';

const MOVE_MS = 400;

/** Moves a page up until the end of something below the window is in sight, with a little room under it. */
export function reveal(page: HTMLElement, target: Element, room = 24): void {
  const hidden = placeOf(target).bottom + room - placeOf(page).bottom;
  if (hidden <= 0) {
    return;
  }
  const from = page.scrollTop;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    page.scrollTop = from + hidden;
    return;
  }
  const start = performance.now();
  let set = from;
  const move = (now: number) => {
    // Whoever moves the page meanwhile has it.
    if (Math.abs(page.scrollTop - set) > 2) {
      return;
    }
    const part = Math.min(1, Math.max(0, (now - start) / MOVE_MS));
    page.scrollTop = from + hidden * (1 - (1 - part) ** 3);
    set = page.scrollTop;
    if (part < 1) {
      requestAnimationFrame(move);
    }
  };
  requestAnimationFrame(move);
}
