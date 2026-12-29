/**
 * A large window shows more, not everything larger. Whoever teaches can turn on large text: then the page fills a big screen,
 * so that it can be read from the back row of a classroom (DESIGN.md).
 *
 * The page is zoomed as a whole. Inside it sizes are as if the window were smaller, but the browser reports the pointer and
 * getBoundingClientRect in pixels of the window. Whoever mixes the two asks here.
 */

/** The page is drawn for a window of this size. A larger one enlarges it. */
const DRAWN_FOR = { width: 1440, height: 810 };
/** When the visitor zooms, the page never gets less room than this. */
const LEAST_ROOM = { width: 1280, height: 640 };
/** Less than this isn't worth it. */
const LEAST_SCALE = 1.1;

export interface Glass {
  readonly innerWidth: number;
  readonly innerHeight: number;
  readonly outerWidth: number;
  readonly outerHeight: number;
}

/** How far the visitor has zoomed the browser itself. Its window then holds fewer, larger pixels. */
function browserZoom({ innerWidth, innerHeight, outerWidth, outerHeight }: Glass): number {
  const zoom = outerWidth / innerWidth;
  // A bar at the side also takes width, but no height. Then the page would be higher than its own window.
  return zoom > 1 && innerHeight * zoom <= outerHeight + 1 ? zoom : 1;
}

/** How much larger the page is drawn in this window. What the visitor zoomed in the browser comes on top. */
export function scaleFor(glass: Glass): number {
  const { innerWidth: width, innerHeight: height } = glass;
  const zoom = browserZoom(glass);
  const scale = Math.min(
    (width * zoom) / DRAWN_FOR.width,
    (height * zoom) / DRAWN_FOR.height,
    width / LEAST_ROOM.width,
    height / LEAST_ROOM.height,
  );
  return scale >= LEAST_SCALE ? scale : 1;
}

/** Heights below which parts of the page draw closer together, for :root[data-low~='820'] in the style sheets. */
const LOW = [940, 820, 799, 760];

/** From this width of the page on, for :root[data-wide]: what stood in two columns may stand in four. */
const WIDE = 1800;

const KEY = 'large-text';
let scale = 1;
/** What was chosen on this page, for a browser that keeps nothing. */
let chosen: boolean | null = null;

/** Whether this browser asked for large text. Without storage nobody did. */
export function hasLargeText(): boolean {
  if (chosen !== null) {
    return chosen;
  }
  try {
    return localStorage.getItem(KEY) === 'yes';
  } catch {
    return false;
  }
}

/** Turns large text on or off, at once and for every later visit. */
export function setLargeText(on: boolean): void {
  chosen = on;
  try {
    if (on) {
      localStorage.setItem(KEY, 'yes');
    } else {
      localStorage.removeItem(KEY);
    }
  } catch {
    // Then it holds until the page is closed.
  }
  // For everyone who draws by the size of the window it now has another size.
  window.dispatchEvent(new Event('resize'));
}

/**
 * Keeps the page as large as its window asks for. Called once, before anything is drawn.
 *
 * Media queries still count the pixels of the window, so the height of the page itself is written on the root.
 */
export function followWindow(): void {
  const follow = () => {
    const next = hasLargeText() ? scaleFor(window) : 1;
    const { dataset, style } = document.documentElement;
    const height = window.innerHeight / next;
    dataset.low = LOW.filter(least => height <= least).join(' ');
    dataset.wide = String(window.innerWidth / next >= WIDE);
    if (next === scale) {
      return;
    }
    scale = next;
    if (scale === 1) {
      style.removeProperty('zoom');
      style.removeProperty('--scale');
    } else {
      style.setProperty('zoom', String(scale));
      // For lengths in vw and vh, which the browser doesn't correct.
      style.setProperty('--scale', String(scale));
    }
  };
  follow();
  // Before anyone else hears of the new size.
  window.addEventListener('resize', follow, { capture: true });
}

/** The size of the window in pixels of the page. */
export const windowSize = () => ({
  width: window.innerWidth / scale,
  height: window.innerHeight / scale,
});

/** How many pixels of the screen one pixel of the page has, for a sharp canvas. */
export const pixelRatio = () => window.devicePixelRatio * scale;

/** Where an element is in the window, in pixels of the page. */
export function placeOf(element: Element) {
  const { left, top, right, bottom, width, height } = element.getBoundingClientRect();
  return {
    left: left / scale,
    top: top / scale,
    right: right / scale,
    bottom: bottom / scale,
    width: width / scale,
    height: height / scale,
  };
}

/** Where the pointer is inside an element, in pixels of the page. */
export function pointIn(
  element: Element,
  { clientX, clientY }: { readonly clientX: number; readonly clientY: number },
): { x: number; y: number } {
  const { left, top } = element.getBoundingClientRect();
  return { x: (clientX - left) / scale, y: (clientY - top) / scale };
}
