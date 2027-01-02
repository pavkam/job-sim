/**
 * Who gets what of a failed company whose things are worth a fixed sum, by the order that a law sets. For comparing laws in a made-up case:
 * the things don't change with the order. What lenders are *seen* to get back belongs to `lossesOf` in leftUnpaid.ts instead, since it was
 * measured after everybody before them. See docs/model/estate.md.
 */

/** Where a claim stands. A smaller number is paid first, the same number shares alike. */
export type Rank = number | 'unknown';
/** One heap of things: a pledged building, or all that nobody has a pledge on. */
export interface Pool {
  readonly id: string;
  readonly worth: number;
}
export interface EstateClaim {
  readonly id: string;
  readonly owed: number;
  /** Its rank in each pool that it may be paid from. A pool that isn't named pays it nothing. */
  readonly ranks: Readonly<Record<string, Rank>>;
}
export interface Shared {
  /** By claim, what was paid and what stays open. */
  readonly paid: Readonly<Record<string, number>>;
  readonly open: Readonly<Record<string, number>>;
  /** What is over once everybody is paid. It is the owners'. */
  readonly left: number;
}

/**
 * Pools pay in the order given, and what is over in one goes into the last. So pledged things come first and the free ones last. Costs of
 * the proceeding are claims like others, with the rank that the law gives them.
 */
export function shareOut(pools: readonly Pool[], claims: readonly EstateClaim[]): Shared {
  if (!pools.every(({ worth }) => worth >= 0) || !claims.every(({ owed }) => owed >= 0)) {
    throw new Error('Things and claims are worth 0 or more');
  }
  if (new Set(claims.map(({ id }) => id)).size !== claims.length) {
    throw new Error('A claim stands there twice');
  }
  const open = new Map(claims.map(({ id, owed }) => [id, owed]));
  const last = pools.length - 1;
  let over = 0;
  pools.forEach(({ id: pool, worth }, k) => {
    let money = worth + (k === last ? over : 0);
    const here = claims.flatMap(({ id, ranks }) => {
      const rank = ranks[pool];
      if (rank === 'unknown') {
        throw new Error(`Nobody knows the rank of ${id}: ask for the bounds`);
      }
      return rank === undefined ? [] : [{ id, rank }];
    });
    for (const rank of [...new Set(here.map(one => one.rank))].sort((a, b) => a - b)) {
      const alike = here.filter(one => one.rank === rank);
      const due = alike.reduce((sum, { id }) => sum + open.get(id)!, 0);
      const part = due > 0 ? Math.min(1, money / due) : 0;
      for (const { id } of alike) {
        open.set(id, open.get(id)! * (1 - part));
      }
      money -= due * part;
    }
    if (k === last) {
      over = money;
    } else {
      over += money;
    }
  });
  return {
    paid: Object.fromEntries(claims.map(({ id, owed }) => [id, owed - open.get(id)!])),
    open: Object.fromEntries(open),
    left: pools.length > 0 ? over : 0,
  };
}

/** All ways to pick one of each list. */
function* picks(lists: readonly (readonly number[])[]): Generator<readonly number[]> {
  const [first, ...rest] = lists;
  if (!first) {
    yield [];
    return;
  }
  for (const tail of picks(rest)) {
    for (const one of first) {
      yield [one, ...tail];
    }
  }
}
const MOST_ORDERS = 50_000;

export interface Bounds {
  readonly least: number;
  readonly most: number;
}
/**
 * What each claim may get where the rank of some isn't known: the least and the most over every order that is possible, with ties. The
 * middle places are tried too: with two pools the most that a claim can get may need another one to stand between two others. Claims named
 * in `before`, such as the costs of the proceeding, are known to come before every claim of unknown rank.
 */
export function boundsOf(
  pools: readonly Pool[],
  claims: readonly EstateClaim[],
  before: readonly string[] = [],
): Readonly<Record<string, Bounds>> {
  const open: {
    readonly claim: string;
    readonly pool: string;
    readonly places: readonly number[];
  }[] = [];
  for (const { id: pool } of pools) {
    const unknown = claims.filter(({ ranks }) => ranks[pool] === 'unknown');
    const ranksOf = (some: readonly EstateClaim[]) =>
      some.map(({ ranks }) => ranks[pool]).filter(rank => typeof rank === 'number');
    const ahead = Math.max(-Infinity, ...ranksOf(claims.filter(({ id }) => before.includes(id))));
    const known = [...new Set(ranksOf(claims))].filter(rank => rank > ahead).sort((a, b) => a - b);
    const floor = Number.isFinite(ahead) ? ahead : (known[0] ?? 0) - 1;
    // As many places in each gap as there are unknown claims, and a tie with each known one.
    const places = [floor, ...known].flatMap((rank, k, all) => {
      const next = all[k + 1] ?? rank + 1;
      const between = unknown.map(
        (_, n) => rank + ((next - rank) * (n + 1)) / (unknown.length + 1),
      );
      return k === 0 ? between : [rank, ...between];
    });
    open.push(...unknown.map(({ id }) => ({ claim: id, pool, places })));
  }
  if (open.some(({ claim }) => before.includes(claim))) {
    throw new Error('A claim of unknown rank can’t be known to come first');
  }
  if (open.reduce((orders, { places }) => orders * places.length, 1) > MOST_ORDERS) {
    throw new Error(`Too many ranks are unknown: ${open.map(({ claim }) => claim).join(', ')}`);
  }
  const found = new Map<string, Bounds>();
  for (const pick of picks(open.map(({ places }) => places))) {
    const placed = claims.map(claim => ({
      ...claim,
      ranks: {
        ...claim.ranks,
        ...Object.fromEntries(
          open.flatMap((one, k) => (one.claim === claim.id ? [[one.pool, pick[k]!]] : [])),
        ),
      },
    }));
    for (const [id, paid] of Object.entries(shareOut(pools, placed).paid)) {
      const so = found.get(id);
      found.set(id, {
        least: Math.min(so?.least ?? paid, paid),
        most: Math.max(so?.most ?? paid, paid),
      });
    }
  }
  return Object.fromEntries(found);
}

/** Where a law puts a claim, in the words of insolvency law, best first. */
export const CLASSES = [
  'before pledges',
  'cost of the proceeding',
  'preferred',
  'ordinary',
  'after all others',
] as const;
export type ClaimClass = (typeof CLASSES)[number] | 'unclassified';
/** What a law says of one kind of claim, from one day to another. */
export interface RankByLaw {
  readonly iso3: string;
  readonly claim: string;
  readonly class: ClaimClass;
  /** Days such as 2026-08-01. `until` is the last day that it held. */
  readonly from: string;
  readonly until?: string;
  /** The most of it that has this rank, for each worker, in the money of the country. What is over is an ordinary claim. */
  readonly upTo?: number;
  readonly where: string;
}
/** The rank in the free things on a day, or that nobody has classified it. Two rules for one day are an error in the records. */
export function rankOn(laws: readonly RankByLaw[], iso3: string, claim: string, day: string): Rank {
  const held = laws.filter(
    law =>
      law.iso3 === iso3 &&
      law.claim === claim &&
      law.from <= day &&
      (law.until === undefined || day <= law.until),
  );
  if (held.length > 1) {
    throw new Error(`${iso3} has two ranks for ${claim} on ${day}`);
  }
  const found = held[0]?.class ?? 'unclassified';
  return found === 'unclassified' ? 'unknown' : CLASSES.indexOf(found);
}

/**
 * The money that a company still had is a free thing: it joins them and so counts once. Name only what is left of it, not what it used up
 * before. A new owner who runs the place on takes its workers over: claims in `goWithStaff` then ask for nothing from the estate.
 */
export function settle(
  how: 'closes' | 'a new owner runs it on',
  {
    reserves,
    pools,
    claims,
    goWithStaff = [],
  }: {
    readonly reserves: number;
    readonly pools: readonly Pool[];
    readonly claims: readonly EstateClaim[];
    readonly goWithStaff?: readonly string[];
  },
): Shared & { readonly takenOver: number } {
  const stay = claims.filter(({ id }) => how === 'closes' || !goWithStaff.includes(id));
  const sumOf = (of: readonly EstateClaim[]) => of.reduce((sum, { owed }) => sum + owed, 0);
  const free = pools.at(-1);
  if (!free) {
    throw new Error('Name the free things, if only with 0');
  }
  const shared = shareOut([...pools.slice(0, -1), { ...free, worth: free.worth + reserves }], stay);
  return { ...shared, takenOver: sumOf(claims) - sumOf(stay) };
}
