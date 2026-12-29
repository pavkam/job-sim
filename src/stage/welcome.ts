/** Whether someone is here for the first time. Only this browser knows it. */
import { windowSize } from '../app/bigScreen';
import { isNarrow } from './layout';

const KEY = 'visited';
export const WELCOME = '/welcome';

/** A browser that keeps nothing would show the first visit every time, so it counts as visited. */
function visited(): boolean {
  try {
    return localStorage.getItem(KEY) !== null;
  } catch {
    return true;
  }
}

export function markVisited(): void {
  try {
    localStorage.setItem(KEY, 'yes');
  } catch {
    // Nothing to remember it in, and nothing depends on it.
  }
}

/** The first visit needs the room of the whole stage. */
export const hasRoom = () => !isNarrow(windowSize().width);

/** Before the router starts: the front door leads a newcomer to the short story. Links to any other page go there. */
export function openFirstVisit(): void {
  if (['', '#', '#/'].includes(window.location.hash) && hasRoom() && !visited()) {
    window.history.replaceState(null, '', `#${WELCOME}`);
  }
}
