/** Whether the window is as narrow as a phone (640 and below, DESIGN.md). Follows the window as it turns. */
import { useSyncExternalStore } from 'react';
import { windowSize } from '../app/bigScreen';
import { isPhone } from '../stage/phone';

const QUERY = '(max-width: 640px)';

function follow(changed: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener('change', changed);
  return () => query.removeEventListener('change', changed);
}

export const usePhone = () =>
  useSyncExternalStore(
    follow,
    () => isPhone(window.innerWidth),
    () => false,
  );

const TABLET = '(max-width: 1024px)';

/** Whether the window is a tablet or narrower (1024 and below, DESIGN.md "Tablet"). Follows the window as it turns. */
export const useTablet = () =>
  useSyncExternalStore(
    changed => {
      const query = window.matchMedia(TABLET);
      query.addEventListener('change', changed);
      return () => query.removeEventListener('change', changed);
    },
    () => window.matchMedia(TABLET).matches,
    () => false,
  );

/** The notice, the list, the sentence and the menu below it need 864. */
const LOW = 884;

/** Whether the column beside the map has no room for more than the date and the list. */
export const useLowWindow = () =>
  useSyncExternalStore(
    changed => {
      window.addEventListener('resize', changed);
      return () => window.removeEventListener('resize', changed);
    },
    () => windowSize().height <= LOW,
    () => false,
  );
