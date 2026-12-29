import { useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { create } from 'zustand';
import { WORLD } from '../contract';
import { fromSearch } from '../share/address';
import { useArrival } from '../share/arrival';
import { linkTo } from '../share/link';
import { withArticle } from './names';
import { useCountries } from './simulator';
import styles from './TopBar.module.css';

/** The last screen of the app itself: the map, a country or its run. */
const useLastPlace = create<{ readonly to: string }>()(() => ({ to: '/' }));

/** Pages to read or play beside the app. They are opened from anywhere. */
const isBeside = (pathname: string) =>
  /^\/(tables|questions|how-it-works|sources)(\/|$)/.test(pathname);

/** A run comes back with its curves and at its month, as from a link that someone copied there. */
function addressOf(pathname: string, search: string): string {
  if (!/^\/country\/\w+\/./.test(pathname) || fromSearch(search) === 'damaged') {
    return pathname;
  }
  const month = /\/(scenario|shape)$/.test(pathname) ? 0 : useArrival.getState().month;
  const link = linkTo(pathname, search, month);
  return link.slice(link.indexOf('#') + 1);
}

/** In the top bar of the pages beside the app: the way back to where someone was, or to the map if they came from outside. */
export function BackToApp() {
  const { pathname, search } = useLocation();
  const { to } = useLastPlace();
  const { value: countries = [] } = useCountries();
  const beside = isBeside(pathname);

  useEffect(
    () =>
      beside
        ? undefined
        : // On leaving, because the month moves on until then.
          () => useLastPlace.setState({ to: addressOf(pathname, search) }),
    [beside, pathname, search],
  );

  if (!beside) {
    return null;
  }
  const iso3 = /^\/country\/(\w+)/.exec(to)?.[1];
  const name = countries.find(country => country.iso3 === iso3)?.name;
  const place = iso3 === WORLD ? 'the world' : name && withArticle(name);
  const whole = `Back to ${place ?? 'the map'}`;
  return (
    <Link to={to} className={styles.back} aria-label={whole}>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M13 8H3m4.5-4.5L3 8l4.5 4.5" />
      </svg>
      <span className={styles.wide}>{whole}</span>
      <span className={styles.brief}>Back</span>
    </Link>
  );
}
