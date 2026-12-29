/** The size of the window for the style sheets and for whoever draws by it. A larger window shows more, at the same text size (DESIGN.md). */

/** Heights below which parts of the page draw closer together, for :root[data-low~='820'] in the style sheets. */
const LOW = [940, 820, 799, 760];

/** From this width of the page on, for :root[data-wide]: what stood in two columns may stand in four. */
const WIDE = 1800;

/** Writes the size on the root and keeps it there. Called once, before anything is drawn. */
export function followWindow(): void {
  const follow = () => {
    const { dataset } = document.documentElement;
    dataset.low = LOW.filter(least => window.innerHeight <= least).join(' ');
    dataset.wide = String(window.innerWidth >= WIDE);
  };
  follow();
  // Before anyone else hears of the new size.
  window.addEventListener('resize', follow, { capture: true });
}

export const windowSize = () => ({ width: window.innerWidth, height: window.innerHeight });

/** How many pixels of the screen one pixel of the page has, for a sharp canvas. */
export const pixelRatio = () => window.devicePixelRatio;

/** Where an element is in the window. */
export const placeOf = (element: Element) => element.getBoundingClientRect();

/** Where the pointer is inside an element. */
export function pointIn(
  element: Element,
  { clientX, clientY }: { readonly clientX: number; readonly clientY: number },
): { x: number; y: number } {
  const { left, top } = element.getBoundingClientRect();
  return { x: clientX - left, y: clientY - top };
}
