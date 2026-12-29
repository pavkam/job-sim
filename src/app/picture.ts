/** From one picture of the whole page to the next, without a moment in which there is none. */
import './picture.css';

/**
 * How the old picture goes and the new one comes, see picture.css.
 * - fade: one becomes the other.
 * - grow: the small chart of a question becomes the large one.
 * - shape: the country moves aside, and its people walk into the cards of their groups. unshape: they walk back.
 * - enter: from the world into a country, while the map flies. leave: back to the world.
 */
export type Way = 'fade' | 'grow' | 'shape' | 'unshape' | 'enter' | 'leave';

interface Change {
  /** Puts the next page in place. */
  readonly build: () => void | Promise<void>;
  /** The new picture has taken over, or another change came before that. Not called where nothing moves. */
  readonly end?: () => void;
}

/** The new page is being built while the browser holds the old picture. */
let isHeld = false;
let latest: ViewTransition | null = null;

/** Whether pictures can change over at all here. Elsewhere the next page simply takes the place of the present one. */
export const canChange = () =>
  !isHeld && 'startViewTransition' in document && document.visibilityState !== 'hidden';

/** Builds the next page behind a picture of the present one, then lets the two change over. */
export function changePicture(way: Way, { build, end }: Change): void {
  if (!canChange()) {
    // Also within another change, which already holds the picture.
    void build();
    return;
  }
  const page = document.documentElement;
  page.dataset.way = way;
  isHeld = true;
  const transition = document.startViewTransition(async () => {
    try {
      await build();
    } finally {
      isHeld = false;
    }
  });
  latest = transition;
  const finish = () => {
    end?.();
    if (latest === transition) {
      latest = null;
      delete page.dataset.way;
    }
  };
  transition.finished.then(finish, finish);
  // Another change came before this one could be seen.
  transition.ready.catch(() => undefined);
}
