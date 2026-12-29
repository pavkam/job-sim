import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { questionOf } from '../lessons/questions';
import { NAME } from './name';
import { withArticle } from './names';
import { useCountries } from './simulator';

/** Milliseconds in which the title of a new screen has to appear. */
const PATIENCE = 4000;

/** What stands on the tab of the browser, so that several open countries can be told apart. */
function titleOf(pathname: string, nameOf: (iso3: string) => string): string {
  const [area, iso3, step] = pathname.split('/').filter(Boolean);
  const words = () => {
    if (area === 'country' && iso3) {
      const name = nameOf(iso3);
      return (
        {
          scenario: `Scenario, ${name}`,
          shape: `Curves, ${name}`,
          watch: `Watch, ${name}`,
          abroad: `Shock in ${withArticle(name)}`,
        }[step ?? ''] ?? name
      );
    }
    if (area === 'questions') {
      return questionOf(iso3)?.question ?? 'Questions';
    }
    return { tables: 'Tables', 'how-it-works': 'How it works', sources: 'Sources and licences' }[
      area ?? ''
    ];
  };
  const own = words();
  return own ? `${own} · ${NAME}` : NAME;
}

/**
 * Stands beside the screens. When the screen changes and the link that led there is gone, the focus would fall back to the
 * start of the page. So it goes to the title of the new screen: a screen reader reads it, and Tab goes on from there.
 */
export function Landing() {
  const { pathname } = useLocation();
  const { value: countries = [] } = useCountries();
  const shownRef = useRef<string>(undefined);
  const title = titleOf(
    pathname,
    iso3 => countries.find(country => country.iso3 === iso3)?.name ?? iso3,
  );

  useEffect(() => {
    document.title = title;
  }, [title]);

  useEffect(() => {
    const before = shownRef.current;
    shownRef.current = pathname;
    if (before === undefined || before === pathname) {
      return;
    }
    document.documentElement.scrollTop = 0;
    let landed: Element | undefined;
    const land = () => {
      const held = document.activeElement;
      const isFree = !held || held === document.body || held.getClientRects().length === 0;
      if (!isFree && held !== landed) {
        stop();
        return;
      }
      const main = document.querySelector('main');
      const title = main?.querySelector('h1');
      const place = title ?? main;
      if (place && place !== held) {
        landed = place;
        place.tabIndex = -1;
        place.focus({ preventScroll: true });
      }
      if (title) {
        stop();
      }
    };
    // A screen comes in parts, its title often last.
    const watcher = new MutationObserver(land);
    const timer = setTimeout(() => watcher.disconnect(), PATIENCE);
    const stop = () => {
      watcher.disconnect();
      clearTimeout(timer);
    };
    watcher.observe(document.body, { childList: true, subtree: true });
    land();
    return stop;
  }, [pathname]);

  return null;
}
