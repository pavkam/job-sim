/** In which facts a country lies furthest from the others. Worked out once, when the data is built, because it needs all countries. */
import type { Country, Fact, Iso3 } from '../contract';
import { THINGS, type Thing } from './things.ts';

export interface Difference {
  readonly id: Thing['id'];
  readonly isMore: boolean;
  /** 1 is the highest where it is more, the lowest where it is less. */
  readonly rank: number;
  /** So many countries have a published figure. */
  readonly of: number;
  /** Of the country in the middle. */
  readonly middle: number;
  /** So many countries have the very same, which says something only where there is no more or less. */
  readonly alike: number;
}

/** What the page loads. */
export type DifferencesFile = Readonly<Record<Iso3, readonly Difference[]>>;

/** Fewer published figures than these say little about where a country stands. */
const LEAST = 40;
const LEAST_PEERS = 12;
const FEWEST = 3;
const MOST = 5;
/** After the first three only what really stands out. */
const ENOUGH = 0.45;
const NOT_KNOWN_FOR = 0.75;
const NOT_READ = 0.8;

/** An estimate of ours is often the middle of similar countries, so it can't make a country different. Nor can another count. */
const isPublished = (fact: Fact | undefined): fact is Fact =>
  fact !== undefined && fact.quality !== 'estimated' && fact.counts === undefined;

/** From -1, the lowest, to 1, the highest. Equal values share the middle of their places. */
function placeOf(all: readonly number[], value: number): number {
  const lower = all.filter(one => one < value).length;
  const same = all.filter(one => one === value).length;
  return ((lower + same / 2) / all.length) * 2 - 1;
}
const at = (sorted: readonly number[], part: number): number =>
  sorted[Math.min(sorted.length - 1, Math.floor(part * sorted.length))]!;

interface Judged {
  readonly thing: Thing;
  readonly difference: Difference;
  readonly score: number;
}

function judge(thing: Thing, countries: readonly Country[]): ReadonlyMap<Iso3, Judged> {
  const known = countries.flatMap(country => {
    const fact = thing.read(country);
    const { iso3, incomeLevel } = country;
    return isPublished(fact) ? [{ iso3, incomeLevel, value: fact.value }] : [];
  });
  if (known.length < LEAST) {
    return new Map();
  }
  const all = known.map(({ value }) => value).sort((a, b) => a - b);
  const middle = at(all, 0.5);
  const spread = at(all, 0.75) - at(all, 0.25) || 1;
  return new Map(
    known.flatMap(({ iso3, incomeLevel, value }) => {
      const place = placeOf(all, value);
      const isMore = place > 0;
      if (!(isMore ? thing.more : thing.less) || thing.fits?.(value, isMore) === false) {
        return [];
      }
      const peers = known.filter(one => one.incomeLevel === incomeLevel).map(one => one.value);
      const among = peers.length < LEAST_PEERS ? place : placeOf(peers, value);
      // Different from most countries, and not only as rich or poor ones are.
      const ranked = Math.max(0, ((place + among) / 2) * (isMore ? 1 : -1));
      const far = Math.min(1, Math.abs(value - middle) / spread / 3);
      const score =
        (0.6 * ranked + 0.4 * far) *
        (thing.isKnownFor ? 1 : NOT_KNOWN_FOR) *
        (thing.isRead ? 1 : NOT_READ);
      const rank = 1 + all.filter(one => (isMore ? one > value : one < value)).length;
      const alike = all.filter(one => one === value).length;
      const difference = { id: thing.id, isMore, rank, of: all.length, middle, alike };
      return [[iso3, { thing, difference, score }] as const];
    }),
  );
}

export function chooseDifferences(countries: readonly Country[]): DifferencesFile {
  const judged = THINGS.map(thing => judge(thing, countries));
  return Object.fromEntries(
    countries.map(({ iso3 }) => {
      const themes = new Set<string>();
      const chosen = judged
        .flatMap(one => one.get(iso3) ?? [])
        .sort((a, b) => b.score - a.score)
        .filter(({ thing: { theme } }) => !themes.has(theme) && themes.add(theme))
        .slice(0, MOST)
        .filter(({ score }, k) => k < FEWEST || score >= ENOUGH);
      return [iso3, chosen.map(({ difference }) => difference)];
    }),
  );
}
