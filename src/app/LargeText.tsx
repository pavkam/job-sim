import { useSyncExternalStore } from 'react';
import { hasLargeText, scaleFor, setLargeText } from './bigScreen';
import { MenuIcon } from './MenuIcon';
import styles from './TopBar.module.css';

function followWindow(changed: () => void) {
  window.addEventListener('resize', changed);
  return () => window.removeEventListener('resize', changed);
}

/** In a window that is too small for larger text the switch would do nothing, so it isn't there. */
const stateNow = () => (scaleFor(window) === 1 ? 'no room' : hasLargeText() ? 'on' : 'off');

/** For whoever shows the page on a wall: the whole page larger, so that the back row can read it. */
export function LargeText() {
  const state = useSyncExternalStore(followWindow, stateNow);
  if (state === 'no room') {
    return null;
  }
  const isOn = state === 'on';
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      className={`${styles.link} ${styles.large}`}
      onClick={() => setLargeText(!isOn)}
    >
      <MenuIcon name="letters" />
      Large text
      <span aria-hidden="true" />
    </button>
  );
}
