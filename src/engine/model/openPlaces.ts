/**
 * One kind of business as places that shut, close and open as a whole. Places need the same smallest staff and rooms, and differ in how
 * well they sell. The least able shut first, and their customers go to the others. A shut place keeps its lease and opens again if
 * customers come back in time. It closes for good when its lease ends, when its money is gone, or for reasons of its own. New ones open
 * until one more would just earn what it costs to set up. No dice, and nothing here knows how large the country is: all are parts of
 * what was there at the start. Not tied into the run yet. The rule and its reasons: docs/model/closing.md.
 */

/** What a place pays in a year for each dollar that an average one sells at the start. */
export interface PlaceCosts {
  /** What follows customers: goods bought, and the staff above the smallest. */
  readonly followsSales: number;
  /** What ends when the doors shut: the smallest staff, and upkeep. */
  readonly endsWithDoor: number;
  /** Rent, which runs until the lease ends. */
  readonly rent: number;
  /** Interest and repayment on what the business owes. */
  readonly debts: number;
}

export interface PlaceKind {
  readonly costs: PlaceCosts;
  readonly leaseYears: number;
  /** Money that a place has for bad times, as a part of what it pays in a year for its smallest staff, upkeep and rent. */
  readonly reserves: number;
  /** Part of all places that closes in a normal year. */
  readonly closing: number;
  /** The part of all places that closes in any year for reasons that have nothing to do with money. */
  readonly otherReasons: number;
  /** Part of the places whose luck changes in a year. */
  readonly newLuck: number;
  /** Months in which most of a gap in places is closed. */
  readonly buildMonths: number;
  /** What those who pay for a new place want to earn on it, a share a year. */
  readonly asked: number;
}

export interface PlacesNews {
  /** What customers want to buy this month and what companies expect to sell for good, at prices of the start and against it. */
  readonly customers: number;
  readonly expected: number;
  /** What a sale brings, what each cost is, and what a new place costs to set up, all against the start. */
  readonly price: number;
  readonly dearer: PlaceCosts;
  readonly setUp: number;
}

/** What is paid and to whom, dollars a year for each dollar sold in a year at the start. */
export interface PlaceBooks {
  readonly sales: number;
  readonly followsSales: number;
  readonly endsWithDoor: number;
  /** Rent on all leases that still run, and the part of it that nobody pays, since the tenant ran out of money. */
  readonly rentDue: number;
  readonly rentLost: number;
  /** What is left for lenders, tax and owners. Below 0 for all places together, more is lost than earned. */
  readonly left: number;
}

export interface OpenPlacesNow {
  /** Places with open doors, against those at the start. */
  readonly open: number;
  /** Places that have a lease, open or shut, against the same number. */
  readonly leased: number;
  /** What a place sells against the start, and at how much of that a new one would just pay. */
  readonly eachSells: number;
  readonly enough: number;
  /** What the open places could sell if each sold what it did at the start. */
  readonly couldSell: number;
  /** Places that close for good this month by reason, and those that open, against those at the start. */
  readonly closed: { readonly lease: number; readonly money: number; readonly other: number };
  readonly opened: number;
  /** Part of all debts of this kind whose owner can't pay any more this month: of places that close, and of those a new owner runs on. */
  readonly debtsFail: { readonly closed: number; readonly runOn: number };
  readonly books: PlaceBooks;
}

export interface OpenPlaces {
  /** How far places differ: the width of the logarithm of what they sell, so that as many close in a normal year as really do. */
  readonly spread: number;
  /** Closings in a year at the start. */
  readonly closing: number;
  /** Part of the places that loses money in a normal year, and what a new one costs, in years of sales of an average one. Both follow. */
  readonly losing: number;
  readonly newPlaceCosts: number;
  /** Months in order. */
  step(news: PlacesNews): OpenPlacesNow;
}

/**
 * Steps of luck, how many of them lie below the line where a place just pays its staff and its rent, and how many spreads they reach.
 * Near that line steps are fine, further off wide. NARROW is the distance from it, in spreads, at which they begin to widen.
 */
const STEPS = 100;
const BELOW = 40;
const REACH = 4.5;
const NARROW = 0.01;
const NO_CHANGE: PlaceCosts = { followsSales: 1, endsWithDoor: 1, rent: 1, debts: 1 };

/** The sum over all steps of luck, each counted by `by`. */
const sumBy = (places: Float64Array, by: (k: number) => number): number =>
  places.reduce((sum, count, k) => sum + count * by(k), 0);

/** Where a rising function crosses zero between two ends, or the end that is nearest to it. */
function crossing(f: (x: number) => number, from: number, to: number): number {
  let [low, high] = [from, to];
  let [atLow, atHigh] = [f(low), f(high)];
  if (atLow >= 0) {
    return low;
  }
  if (atHigh <= 0) {
    return high;
  }
  // Straight between the two ends. An end that stays twice counts half, so that it can't stay for ever.
  let stayed = 0;
  for (let k = 0; k < 100 && high - low > 1e-15 * high; k++) {
    const x = (low * atHigh - high * atLow) / (atHigh - atLow);
    const y = f(x);
    if (Math.abs(y) < 1e-14) {
      return x;
    }
    if (y < 0) {
      [low, atLow] = [x, y];
      atHigh *= stayed === -1 ? 0.5 : 1;
      stayed = -1;
    } else {
      [high, atHigh] = [x, y];
      atLow *= stayed === 1 ? 0.5 : 1;
      stayed = 1;
    }
  }
  return (low + high) / 2;
}

type Three = readonly [number, number, number];
const farthest = (off: Three): number => Math.max(...off.map(Math.abs));

/** Where three things are 0 together, by Newton's steps, each cut until it helps. Nothing where that finds no place. */
function solved(f: (x: Three) => Three, from: Three): Three | undefined {
  const [NEAR, SMALL] = [1e-12, 1e-6];
  let x = from;
  let off = f(x);
  for (let round = 0; round < 40; round++) {
    if (farthest(off) < NEAR) {
      return x;
    }
    // How each of the three moves with each number.
    const slope = [0, 1, 2].map(i => {
      const moved = f([
        x[0] + (i === 0 ? SMALL : 0),
        x[1] + (i === 1 ? SMALL : 0),
        x[2] + (i === 2 ? SMALL : 0),
      ]);
      return [
        (moved[0] - off[0]) / SMALL,
        (moved[1] - off[1]) / SMALL,
        (moved[2] - off[2]) / SMALL,
      ] as Three;
    }) as [Three, Three, Three];
    const [a, b, c] = slope;
    const all = volume(a, b, c);
    if (all === 0) {
      return undefined;
    }
    const step: Three = [volume(off, b, c) / all, volume(a, off, c) / all, volume(a, b, off) / all];
    let part = Math.min(1, 0.5 / farthest(step));
    for (;;) {
      const next: Three = [x[0] - part * step[0], x[1] - part * step[1], x[2] - part * step[2]];
      const nextOff = f(next);
      if (farthest(nextOff) < farthest(off)) {
        [x, off] = [next, nextOff];
        break;
      }
      part /= 2;
      if (part < 1e-6) {
        return undefined;
      }
    }
  }
  return undefined;
}
const volume = (a: Three, b: Three, c: Three): number =>
  a[0] * (b[1] * c[2] - b[2] * c[1]) -
  b[0] * (a[1] * c[2] - a[2] * c[1]) +
  c[0] * (a[1] * b[2] - a[2] * b[1]);

/** Where a rising function crosses zero, if that can't have moved far since last month. */
function crossingNear(f: (x: number) => number, last: number): number {
  let [low, high] = [last / 1.01, last * 1.01];
  for (let k = 0; k < 20 && f(low) > 0; k++) {
    low /= 1 + 0.02 * 2 ** k;
  }
  for (let k = 0; k < 20 && f(high) < 0; k++) {
    high *= 1 + 0.02 * 2 ** k;
  }
  return crossing(f, low, high);
}

/** The part of step k that lies above a line, see lineOf. */
const above = (line: number, k: number): number => Math.max(0, Math.min(1, k + 1 - line));

/** What a place earns and pays this month, a year's worth, for each dollar of normal sales. */
interface Terms {
  /** What is left of a sale after the costs that follow it. */
  readonly perSale: number;
  readonly door: number;
  readonly rent: number;
  readonly debts: number;
}

const termsOf = (costs: PlaceCosts, price: number, dearer: PlaceCosts): Terms => ({
  perSale: price - costs.followsSales * dearer.followsSales,
  door: costs.endsWithDoor * dearer.endsWithDoor,
  rent: costs.rent * dearer.rent,
  debts: costs.debts * dearer.debts,
});

/**
 * Places by their luck at the start. A lease isn't renewed below one line of luck, so there places are fewer at once. One step ends
 * just there, and the steps beside it are fine: a wide step across the line would mix who leaves with who stays, month after month.
 */
interface Row {
  /** What a place of average luck sells, and how far places differ. */
  readonly level: number;
  readonly spread: number;
  /** Where a luck lies, counted in steps from the first. */
  readonly stepAt: (luck: number) => number;
  /** For each step: what a place sells, and which part of new places draws it. */
  readonly sells: Float64Array;
  readonly drawn: Float64Array;
}
function rowOf(spread: number, level: number, justPays: number, finer: number): Row {
  const [steps, below] = [STEPS * finer, BELOW * finer];
  const edge = Math.max(0.5 - REACH, Math.min(REACH - 0.5, Math.log(justPays / level) / spread));
  const widens = [
    Math.asinh((REACH + edge) / NARROW) / below,
    Math.asinh((REACH - edge) / NARROW) / (steps - below),
  ] as const;
  const luckAt = (step: number): number =>
    edge + NARROW * Math.sinh((step - below) * widens[step < below ? 0 : 1]);
  const ends = Float64Array.from({ length: steps + 1 }, (_, k) => luckAt(k));
  const luck = Float64Array.from({ length: steps }, (_, k) => (ends[k]! + ends[k + 1]!) / 2);
  const bell = luck.map((x, k) => (ends[k + 1]! - ends[k]!) * Math.exp((-x * x) / 2));
  const all = bell.reduce((sum, one) => sum + one, 0);
  return {
    level,
    spread,
    stepAt: x => below + Math.asinh((x - edge) / NARROW) / widens[x < edge ? 0 : 1],
    sells: luck.map(x => level * Math.exp(spread * x)),
    drawn: bell.map(one => one / all),
  };
}

/** Chances of a month to close for good, by reason, and to lose the business to a new owner who runs it on. */
interface Chances {
  readonly lease: Float64Array;
  readonly money: Float64Array;
  readonly other: number;
  readonly runOn: Float64Array;
}

/**
 * Throws where the facts can't all be true at once, as with leases of 15 years, money for months and a quarter of all places closing in
 * a normal year. Whoever ties this in checks every kind in every country. `finer` multiplies the steps of luck, to prove they are enough.
 */
export function beginOpenPlaces(kind: PlaceKind, finer = 1): OpenPlaces {
  const steps = STEPS * finer;
  const luckMoves = kind.newLuck / 12;
  const leaseEnds = 1 / (12 * kind.leaseYears);
  const other = Math.min(kind.otherReasons, kind.closing) / 12;

  /**
   * Where the luck lies at which what is left of the sales just pays `cost`, if an average place sells `each`. Counted in steps from
   * the first, so the part of step k that lies above it is k + 1 - line, from 0 to 1. Within a step places are spread evenly: the
   * line glides and never jumps.
   */
  function lineOf(row: Row, cost: number, each: number, now: Terms): number {
    const brings = now.perSale * each * row.level;
    if (!(brings > 0)) {
      return Infinity;
    }
    return row.stepAt(Math.log(cost / brings) / row.spread);
  }

  /**
   * What an average place sells when customers go to those that are open, and what these could sell if each sold what it did at the
   * start. The least able shut first. The more one place sells, the more places are open, so there is one line and no other.
   */
  function openDoors(places: Float64Array, row: Row, customers: number, now: Terms) {
    const { sells } = row;
    /** What step k and all better ones could sell. */
    const from = new Float64Array(steps + 1);
    for (let k = steps - 1; k >= 0; k--) {
      from[k] = from[k + 1]! + places[k]! * sells[k]!;
    }
    const servedAbove = (line: number): number => {
      const k = Math.floor(line);
      if (k < 0 || k >= steps) {
        return k < 0 ? from[0]! : 0;
      }
      return from[k + 1]! + (k + 1 - line) * (from[k]! - from[k + 1]!);
    };
    const servedAt = (each: number): number => servedAbove(lineOf(row, now.door, each, now));
    if (from[0]! <= 0) {
      return { served: 0, each: 0, line: 0 };
    }
    // Nobody sells less than if all were open.
    const least = customers / from[0]!;
    if (!(customers > 0 && now.perSale > 0) || servedAt(least) >= from[0]!) {
      return { served: from[0]!, each: least, line: lineOf(row, now.door, least, now) };
    }
    let most = Math.max(1, least);
    while (most * servedAt(most) < customers) {
      most *= 2;
    }
    const line = lineOf(
      row,
      now.door,
      crossing(one => (one * servedAt(one)) / customers - 1, least, most),
      now,
    );
    const served = servedAbove(line);
    // The last digit, so that all sales add up to what customers buy.
    return { served, each: customers / served, line };
  }

  /** `each` is what an average place sells now, `expected` what it is expected to sell for good. Open is what lies above `line`. */
  function chancesOf(row: Row, line: number, each: number, expected: number, now: Terms): Chances {
    const lease = new Float64Array(steps);
    const money = new Float64Array(steps);
    const runOn = new Float64Array(steps);
    const reserves = 12 * kind.reserves * (now.door + now.rent);
    const goes = (loss: number): number => Math.min(1, Math.max(0, loss) / reserves);
    const pays = lineOf(row, now.door + now.rent, each, now);
    const willPay = lineOf(row, now.door + now.rent, expected, now);
    const whenShut = goes(now.rent + now.debts);
    for (let k = 0; k < steps; k++) {
      const open = above(line, k);
      const fine = Math.min(open, above(pays, k));
      const short = goes(now.debts + now.door + now.rent - now.perSale * each * row.sells[k]!);
      lease[k] = Math.min(leaseEnds * (1 - above(willPay, k)), 1 - other);
      money[k] = Math.min((open - fine) * short + (1 - open) * whenShut, 1 - other - lease[k]!);
      runOn[k] = fine * short;
    }
    return { lease, money, other, runOn };
  }

  /** Places at rest, where a place of average luck sells `level` and all sell 1 together: as many open as close, luck by luck. */
  function atRest(start: Terms, spread: number, level: number) {
    const justPays = (start.door + start.rent) / start.perSale;
    const row = rowOf(spread, level, justPays, finer);
    const line = lineOf(row, start.door, 1, start);
    const chances = chancesOf(row, line, 1, 1, start);
    const raw = row.drawn.map(
      (drawn, k) =>
        drawn / (1 - (1 - luckMoves) * (1 - chances.lease[k]! - chances.money[k]! - other)),
    );
    const all = raw.reduce((sum, one) => sum + one, 0);
    const places = raw.map(one => one / all);
    return {
      row,
      places,
      line,
      open: sumBy(places, k => above(line, k)),
      sold: sumBy(places, k => above(line, k) * row.sells[k]!),
      closed: sumBy(places, k => chances.lease[k]! + chances.money[k]!) + other,
      money: sumBy(places, k => chances.money[k]!),
    };
  }
  // Three things are known of a normal year: how many places close, that all sell 1 together, and what the open ones pay together to keep
  // their doors open. They give three numbers: how far places differ, what one of average luck sells, and what one open place pays.
  // For one spread there can be two levels, since a better level keeps more of those who sell little. The search begins at a small
  // spread and takes the first answer.
  const normalYear = ([wide, high, door]: Three) => {
    const costs = { ...kind.costs, endsWithDoor: kind.costs.endsWithDoor * Math.exp(door) };
    const start = termsOf(costs, 1, NO_CHANGE);
    const rest = atRest(start, Math.exp(wide), Math.exp(high));
    const off: Three = [
      (rest.closed * 12) / kind.closing - 1,
      rest.sold - 1,
      Math.exp(door) * rest.open - 1,
    ];
    return { costs, start, rest, off };
  };
  const found = [0.1, 0.2, 0.4, 0.8]
    .map(spread => solved(at => normalYear(at).off, [Math.log(spread), 0, 0]))
    .find(answer => answer !== undefined);
  if (!found) {
    throw new Error(
      `With these leases and reserves no spread of places closes ${kind.closing} of them in a normal year`,
    );
  }
  const { costs, start, rest } = normalYear(found);
  const { row } = rest;
  const { sells, drawn } = row;
  const open0 = rest.open;
  const newSells = sumBy(drawn, k => sells[k]!);

  /** What a new place is worth to all who pay for it, if one sells `each` for good. It learns its luck once it is open. */
  function worthOfNew(each: number, now: Terms): number {
    const line = lineOf(row, now.door, each, now);
    const chances = chancesOf(row, line, each, each, now);
    const later = 1 / (1 + kind.asked / 12);
    // The worth with each luck is a + b times the worth before the luck is known.
    let [a, b] = [0, 0];
    for (let k = 0; k < steps; k++) {
      const earns = above(line, k) * (now.perSale * each * sells[k]! - now.door) - now.rent;
      const stays = later * (1 - chances.lease[k]! - chances.money[k]! - other);
      const kept = 1 - stays * (1 - luckMoves);
      a += (drawn[k]! * later * (earns / 12)) / kept;
      b += (drawn[k]! * stays * luckMoves) / kept;
    }
    return a / (1 - b);
  }
  const newPlaceCosts = worthOfNew(1, start);

  let places = rest.places;
  // Leases that nobody pays run on until they end, also in normal times.
  let leftBehind = rest.money / leaseEnds;
  const known = { terms: start, setUp: 1, enough: 1 };
  /** How much one place must sell so that a new one just earns what it costs. Kept while nothing about it moved. */
  function enoughFor(now: Terms, setUp: number): number {
    const same =
      setUp === known.setUp &&
      now.perSale === known.terms.perSale &&
      now.door === known.terms.door &&
      now.rent === known.terms.rent &&
      now.debts === known.terms.debts;
    if (!same) {
      known.enough = crossingNear(
        each => worthOfNew(each, now) - newPlaceCosts * setUp,
        known.enough,
      );
      [known.terms, known.setUp] = [now, setUp];
    }
    return known.enough;
  }

  return {
    spread: row.spread,
    closing: rest.closed * 12,
    losing: 1 - sumBy(rest.places, k => above(lineOf(row, start.door + start.rent, 1, start), k)),
    newPlaceCosts,
    step({ customers, expected, price, dearer, setUp }) {
      const now = termsOf(costs, price, dearer);
      const { line, served, each } = openDoors(places, row, customers, now);
      const later = openDoors(places, row, expected, now);
      const chances = chancesOf(row, line, each, later.each, now);
      const enough = enoughFor(now, setUp);

      const before = places;
      const lease = sumBy(before, k => chances.lease[k]!);
      const money = sumBy(before, k => chances.money[k]!);
      const all = sumBy(before, () => 1);
      const kept = all - lease - money - other * all;
      // As many as close in normal times, and what closes the gap to as many as can live from the sales that are expected.
      const gap = (expected / enough - later.served) / newSells / kind.buildMonths;
      const opened = Math.max(0, rest.closed * all + gap);
      places = before.map(
        (count, k) =>
          count * (1 - chances.lease[k]! - chances.money[k]! - other) * (1 - luckMoves) +
          (kept * luckMoves + opened) * drawn[k]!,
      );
      leftBehind = leftBehind * (1 - leaseEnds) + money;

      const open = sumBy(before, k => above(line, k));
      const sold = sumBy(before, k => above(line, k) * each * sells[k]!);
      return {
        open: open / open0,
        leased: all / open0,
        eachSells: each,
        enough,
        couldSell: served,
        closed: { lease: lease / open0, money: money / open0, other: (other * all) / open0 },
        opened: opened / open0,
        debtsFail: { closed: money, runOn: sumBy(before, k => chances.runOn[k]!) },
        books: {
          sales: price * sold,
          followsSales: costs.followsSales * dearer.followsSales * sold,
          endsWithDoor: now.door * open,
          rentDue: now.rent * (all + leftBehind),
          rentLost: now.rent * leftBehind,
          left: sumBy(
            before,
            k => above(line, k) * (now.perSale * each * sells[k]! - now.door) - now.rent,
          ),
        },
      };
    },
  };
}
