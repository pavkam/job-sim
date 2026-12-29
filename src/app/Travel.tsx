import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Route, Routes, useLocation, type Location } from 'react-router';
import { hundredNow } from '../charts/standing';
import { prepare, prepareRest } from './ahead';
import { canChange, changePicture, type Way } from './picture';
import { MAP, placeAt, SHAPE, TABLES } from './screens';
import { useSimulator } from './simulator';
import { VisitContext } from './visit';
import { atCards, cardsNow, walk } from './walk';

/** How one screen becomes the other. Null when it does so by itself. */
function wayBetween(from: Location, to: Location): Way | null {
  const [old, next] = [placeAt(from.pathname), placeAt(to.pathname)];
  if (old.screen === TABLES && next.screen === TABLES) {
    return null;
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return 'fade';
  }
  if (old.screen === MAP && next.screen === MAP) {
    // Between two countries the map flies and nothing else moves.
    return old.iso3 && next.iso3 ? null : next.iso3 ? 'enter' : 'leave';
  }
  const isSameCountry = old.iso3 !== undefined && old.iso3 === next.iso3;
  if (isSameCountry && old.screen === MAP && next.screen === SHAPE) {
    return 'shape';
  }
  return isSameCountry && old.screen === SHAPE && next.screen === MAP ? 'unshape' : 'fade';
}

/**
 * Around all screens. When the address changes, by a link or by the way back, the present screen stays until the next one
 * can stand complete. Then they change over.
 */
export function Travel({ children }: { readonly children: ReactNode }) {
  const simulator = useSimulator();
  const wanted = useLocation();
  const [shown, setShown] = useState(wanted);
  const shownRef = useRef(wanted);
  /** Who waits for the next screen to stand, with its canvases drawn. */
  const waitingRef = useRef<(() => void)[]>([]);
  useEffect(() => {
    for (const tell of waitingRef.current.splice(0)) {
      tell();
    }
  }, [shown]);

  useEffect(() => prepareRest(), []);

  useEffect(() => {
    const from = shownRef.current;
    if (wanted === from) {
      return;
    }
    let isWanted = true;
    const show = () =>
      new Promise<void>(resolve => {
        if (isWanted) {
          shownRef.current = wanted;
          waitingRef.current.push(resolve);
          setShown(wanted);
        } else {
          resolve();
        }
      });
    void prepare(simulator, wanted).then(() => {
      if (!isWanted) {
        return;
      }
      const way = wayBetween(from, wanted);
      if (!way || !canChange()) {
        void show();
        return;
      }
      let endWalk: (() => void) | undefined;
      changePicture(way, {
        build: async () => {
          const [rows, cards] = [hundredNow(), cardsNow()];
          await show();
          if (way === 'shape') {
            endWalk = walk(rows, atCards(rows, cardsNow()));
          } else if (way === 'unshape') {
            const seats = hundredNow();
            endWalk = walk(atCards(seats, cards), seats);
          }
        },
        end: () => endWalk?.(),
      });
    });
    return () => {
      isWanted = false;
    };
  }, [wanted, simulator]);

  return (
    <VisitContext value={shown}>
      <Routes location={shown}>
        <Route path="*" element={children} />
      </Routes>
    </VisitContext>
  );
}
