/**
 * One kind of business as places that shut, close and open as a whole. Places need the same smallest staff and rooms, and differ in how
 * well they sell. The least able shut first, and their customers go to the others. A shut place keeps its lease and opens again if
 * customers come back in time. It closes for good when its lease ends, when its money is gone, or for reasons of its own. New ones open
 * until one more would just earn what it costs to set up. No dice, and nothing here knows how large the country is: all are parts of
 * what was there at the start. Not tied into the run yet. The rule and its reasons: docs/model/closing.md.
 */

import { areaBelow, belowAt, belowNear } from './bell.ts';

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
  /** Part of the places whose lasting luck changes in a year. */
  readonly newLuck: number;
  /** The part of all differences between places that lasts. The rest is the year that a place has. Above 0, up to 1. */
  readonly lasts: number;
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
  /** Price of a new lease, and old bills the place cannot collect this month, per dollar of normal sales. */
  readonly asking?: number;
  readonly shortfall?: number;
  /**
   * Part of the places with a lease that something else takes this month, whatever they sell: a flood, or a story in which places go with
   * what they made. Their leases go with them. 0 where nothing is said.
   */
  readonly gone?: number;
  /** Places that opened last month but found nobody for the door, against those open at the start. They never opened. 0 where nothing is said. */
  readonly unstaffed?: number;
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

/** What places had and owed that something else took whole. Dollars for each dollar that the kind sold in a year at the start. */
export interface TakenLeave {
  /** Part of all debts of the kind at the start. */
  readonly debts: number;
  /** Rent until their leases end, and the money that they had for bad times. */
  readonly rent: number;
  readonly reserves: number;
  /** Those with open doors, against the open places at the start, and what they sold in a year. Shut ones have no staff. */
  readonly withStaff: { readonly places: number; readonly sold: number };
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
  /**
   * Places that close for good this month by reason, and those that open, against those at the start. `taken` are those that the news
   * of the month took: they are gone from its first day.
   */
  readonly closed: {
    readonly lease: number;
    readonly money: number;
    readonly other: number;
    readonly taken: number;
  };
  /**
   * Of those whose money is gone, the ones that had their doors open until then, against the open places at the start, and what they sold in
   * a year. The others were shut, and their staff had left before.
   */
  readonly withStaff: { readonly places: number; readonly sold: number };
  readonly opened: number;
  /**
   * Part of all debts of this kind at the start whose owner can't pay any more this month: of places that close, and of those a new owner
   * runs on. `writtenDown` is what those can't bear, so what is gone of `runOn`.
   */
  readonly debtsFail: {
    readonly closed: number;
    readonly runOn: number;
    readonly writtenDown: number;
  };
  /** What the places leave behind that the news of the month took. All 0 where it took none. */
  readonly takenLeave: TakenLeave;
  readonly books: PlaceBooks;
}

/** One kind of business in one country at the start: worked out once, for as many runs as begin with it. */
export interface PlacesOf {
  /** How far places differ in a year: the width of the logarithm of what they sell, so that as many close in a normal year as really do. */
  readonly spread: number;
  /** Closings in a year at the start. */
  readonly closing: number;
  /** Part of the places that loses money in a normal year, before its debts, and what a new one costs, in years of sales of an average one. Both follow. */
  readonly losing: number;
  readonly newPlaceCosts: number;
  /** The same when `more` is paid as well, such as interest and wear, in a year for each dollar that an average place sells. */
  losingAfter(more: number): number;
  /** A run of its own, from the start. Runs know nothing of each other. */
  begin(): PlacesRun;
}

export interface PlacesRun {
  /** Months in order. */
  step(news: PlacesNews): OpenPlacesNow;
}

export type OpenPlaces = PlacesOf & PlacesRun;

/**
 * Steps of luck, how many of them lie below the line where a place just pays its staff and its rent, and how many spreads they reach.
 * Near that line steps are fine, further off wide. NARROW is the distance from it, in spreads, at which they begin to widen.
 */
const STEPS = 50;
const BELOW = 20;
const REACH = 4.5;
const NARROW = 0.01;
const NO_CHANGE: PlaceCosts = { followsSales: 1, endsWithDoor: 1, rent: 1, debts: 1 };

/** The sum over all steps of luck, each counted by `by`. */
function sumOf(places: Float64Array, by: Float64Array): number {
  let sum = 0;
  for (let k = 0; k < places.length; k++) {
    sum += places[k]! * by[k]!;
  }
  return sum;
}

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
    if (all === 0 || !Number.isFinite(all)) {
      return undefined;
    }
    const step: Three = [volume(off, b, c) / all, volume(a, off, c) / all, volume(a, b, off) / all];
    // A flat or inconsistent account can yield an undefined gradient.
    // Halving a non-finite step never reaches the stopping condition.
    if (!step.every(Number.isFinite)) {
      return undefined;
    }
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

/**
 * The same with the slope of last month, which is mended on the way. Nothing where that doesn't settle in a few steps, as beside a step in
 * the function.
 */
function settles(
  f: (x: number) => number,
  known: { readonly enough: number; slope: number },
): number | undefined {
  let x = known.enough;
  let off = f(x);
  for (let turn = 0; turn < 8; turn++) {
    const step = -off / known.slope;
    if (!(Math.abs(step) < 0.1 * x)) {
      return undefined;
    }
    x += step;
    if (Math.abs(step) < 1e-9 * x) {
      return x;
    }
    const next = f(x);
    const slope = (next - off) / step;
    if (slope > 0 && Math.abs(step) > 1e-7 * x) {
      known.slope = slope;
    }
    off = next;
  }
  return undefined;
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
 * Places by their lasting luck at the start. A lease isn't renewed below one line of luck, so there places are fewer at once. One step ends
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
  /** The logarithm of what a place sells, at the ends of the steps. */
  readonly ends: Float64Array;
  /** How far the years of one place differ, as the width of the logarithm of its sales, and what they make of its sales on average. */
  readonly year: number;
  readonly yearly: number;
}
function rowOf(spread: number, level: number, justPays: number, finer: number, year: number): Row {
  const [steps, below] = [STEPS * finer, BELOW * finer];
  const edge = Math.max(0.5 - REACH, Math.min(REACH - 0.5, Math.log(justPays / level) / spread));
  const widens = [
    Math.asinh((REACH + edge) / NARROW) / below,
    Math.asinh((REACH - edge) / NARROW) / (steps - below),
  ] as const;
  const luckAt = (step: number): number =>
    edge + NARROW * Math.sinh((step - below) * widens[step < below ? 0 : 1]);
  const [sells, drawn] = [new Float64Array(steps), new Float64Array(steps)];
  const ends = new Float64Array(steps + 1);
  let from = luckAt(0);
  let all = 0;
  ends[0] = Math.log(level) + spread * from;
  for (let k = 0; k < steps; k++) {
    const to = luckAt(k + 1);
    const luck = (from + to) / 2;
    sells[k] = level * Math.exp(spread * luck);
    drawn[k] = (to - from) * Math.exp((-luck * luck) / 2);
    ends[k + 1] = Math.log(level) + spread * to;
    all += drawn[k]!;
    from = to;
  }
  for (let k = 0; k < steps; k++) {
    drawn[k]! /= all;
  }
  return {
    level,
    spread,
    stepAt: x => below + Math.asinh((x - edge) / NARROW) / widens[x < edge ? 0 : 1],
    sells,
    drawn,
    ends,
    year,
    yearly: Math.exp(year ** 2 / 2),
  };
}

/** For each step of luck: the part of its years above a line, and what a place sells in them if an average one sells 1. */
interface Years {
  readonly part: Float64Array;
  readonly sold: Float64Array;
}

/** Chances of a month to close for good, by reason, and to have no money left for debts where staff and rent are paid. */
interface Chances {
  readonly lease: Float64Array;
  readonly money: Float64Array;
  readonly other: number;
  readonly runOn: Float64Array;
  /** The part of `money` whose doors are open, and what those sell in a year. */
  readonly open: Float64Array;
  readonly openSold: Float64Array;
  /** When the doors are open. */
  readonly door: Years;
}

/** The facts of a kind can't all be true at once. Any other error is a fault in the code. */
export class NoSuchPlaces extends Error {}

/**
 * Throws `NoSuchPlaces` where the facts can't all be true at once, as with leases of 15 years, money for months and a quarter of all places closing in
 * a normal year. Whoever ties this in checks every kind in every country. `finer` multiplies the steps of luck, to prove they are enough.
 */
export function openPlacesOf(kind: PlaceKind, finer = 1): PlacesOf {
  if (!(kind.lasts > 0 && kind.lasts <= 1)) {
    throw new Error(`The part of luck that lasts must be above 0 and at most 1, not ${kind.lasts}`);
  }
  const steps = STEPS * finer;
  const luckMoves = kind.newLuck / 12;
  const leaseEnds = 1 / (12 * kind.leaseYears);
  const other = Math.min(kind.otherReasons, kind.closing) / 12;

  // The two parts of the differences add up as squares do.
  const [wideLasting, wideYear] = [Math.sqrt(kind.lasts), Math.sqrt(1 - kind.lasts)];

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
   * For each step of luck, the part of the year in which a place brings more than `cost`, if an average one sells `each`: the part of
   * its years that lie above the line. In `sold` each year counts by what is sold in it.
   */
  function yearsAbove(row: Row, cost: number, each: number, now: Terms): Years {
    const { year, ends, sells, yearly } = row;
    const part = new Float64Array(steps);
    const sold = new Float64Array(steps);
    const sales = now.perSale * each;
    if (!(sales > 0)) {
      return { part, sold };
    }
    if (!(year > 0) || !(cost > 0)) {
      const line = cost > 0 ? lineOf(row, cost, each, now) : -Infinity;
      for (let k = 0; k < steps; k++) {
        part[k] = above(line, k);
        sold[k] = part[k]! * sells[k]! * yearly;
      }
      return { part, sold };
    }
    const line = Math.log(cost / sales);
    const from = (ends[0]! - line) / year;
    let area = areaBelow(from);
    let areaSold = areaBelow(from + year);
    for (let k = 0; k < steps; k++) {
      const to = (ends[k + 1]! - line) / year;
      const next = areaBelow(to);
      const nextSold = areaBelow(to + year);
      const wide = year / (ends[k + 1]! - ends[k]!);
      part[k] = (next - area) * wide;
      sold[k] = (nextSold - areaSold) * wide * sells[k]! * yearly;
      area = next;
      areaSold = nextSold;
    }
    return { part, sold };
  }

  /**
   * What sales have to leave in a usual year so that the place just pays its rent over good and bad years. In years too bad to open it
   * pays the rent alone.
   */
  const paysOver = (now: Terms, year: number): number => {
    const all = now.door + now.rent;
    if (!(year > 0 && now.door > 0)) {
      return all / Math.exp(year ** 2 / 2);
    }
    const left = (brings: number): number => {
      const x = Math.log(brings / now.door) / year;
      return (
        brings * Math.exp(year ** 2 / 2) * belowAt(x + year) - now.door * belowAt(x) - now.rent
      );
    };
    return crossing(left, now.rent / Math.exp(year ** 2 / 2), all);
  };

  /**
   * What an average place sells when customers go to those that are open, and what these could sell if each sold what it did at the
   * start. The least able shut first. The more one place sells, the more places are open, so there is one line and no other.
   */
  function openDoors(places: Float64Array, row: Row, customers: number, now: Terms, near: number) {
    const { sells, yearly, year, ends } = row;
    const servedAt = (each: number): number =>
      sumOf(places, yearsAbove(row, now.door, each, now).sold);
    const everybody = sumOf(places, sells) * yearly;
    if (everybody <= 0) {
      return { served: 0, each: 0 };
    }
    // Nobody sells less than if all were open.
    const least = customers / everybody;
    let each = year > 0 && now.door > 0 && least > 0 && now.perSale > 0 ? doorsNear() : undefined;
    if (each === undefined && (!(least > 0 && now.perSale > 0) || servedAt(least) >= everybody)) {
      return { served: everybody, each: least };
    }
    if (each === undefined) {
      let most = Math.max(1, least);
      while (most * servedAt(most) < customers) {
        most *= 2;
      }
      each = crossing(one => (one * servedAt(one)) / customers - 1, least, most);
    }
    // What is served times what each sells is what customers buy, to the last digit.
    return { served: customers / each, each };

    /** Newton's steps from last month's answer, with the slope from the bell curve itself. Nothing where they don't settle. */
    function doorsNear(): number | undefined {
      const line0 = Math.log(now.door / now.perSale);
      let log = Math.log(Math.max(near, least));
      for (let turn = 0; turn < 12; turn++) {
        let served = 0;
        let grows = 0;
        const from = (ends[0]! - line0 + log) / year + year;
        let [area, height] = [areaBelow(from), belowNear(from)];
        for (let k = 0; k < steps; k++) {
          const to = (ends[k + 1]! - line0 + log) / year + year;
          const [nextArea, nextHeight] = [areaBelow(to), belowNear(to)];
          const weight = (places[k]! * sells[k]!) / (ends[k + 1]! - ends[k]!);
          served += weight * (nextArea - area);
          grows += weight * (nextHeight - height);
          area = nextArea;
          height = nextHeight;
        }
        served *= yearly * year;
        if (!(served > 0)) {
          return undefined;
        }
        const step = (Math.log(customers / served) - log) / (1 + (grows * yearly) / served);
        log += step;
        // The next step would be this one squared, and a part of it as small as the table is coarse.
        if (Math.abs(step) < 1e-8) {
          return Math.exp(log);
        }
      }
      return undefined;
    }
  }

  /**
   * `each` is what an average place sells now, `expected` what it is expected to sell for good. The lease is renewed by what a place
   * earns over good and bad years. Its money goes in the bad ones. `overYears` hangs on the costs alone, so one is enough for a month.
   */
  function chancesOf(
    row: Row,
    each: number,
    expected: number,
    now: Terms,
    overYears = paysOver(now, row.year),
    shortfall = 0,
  ): Chances {
    const reserves = 12 * kind.reserves * (now.door + now.rent);
    const pays = now.door + now.rent + shortfall;
    const owes = pays + now.debts;
    const whenShut = Math.min(1, (now.rent + now.debts + shortfall) / reserves);
    const willPay = lineOf(row, overYears, expected, now);
    const brings = now.perSale * each;
    // Who loses more in a month than there is money closes in that month. Above that line it goes by what is missing.
    const allGone = owes - reserves;
    const [door, fine, paid] = [now.door, pays, owes].map(cost =>
      yearsAbove(row, cost, each, now),
    ) as [Years, Years, Years];
    const [goneAtDoor, goneAtFine] = [now.door, pays].map(from =>
      allGone > from
        ? yearsAbove(row, Math.min(allGone, from === pays ? owes : pays), each, now)
        : undefined,
    );
    /** From one line to the next: in that part of the year sales leave less than is owed. Below the line `all` no money is left. */
    const lost = (from: Years, all: Years | undefined, to: Years, k: number): number => {
      const first = all ?? from;
      const missing =
        owes * (first.part[k]! - to.part[k]!) - brings * (first.sold[k]! - to.sold[k]!);
      return from.part[k]! - first.part[k]! + Math.max(0, missing) / reserves;
    };
    const lease = new Float64Array(steps);
    const money = new Float64Array(steps);
    const runOn = new Float64Array(steps);
    const open = new Float64Array(steps);
    const openSold = new Float64Array(steps);
    for (let k = 0; k < steps; k++) {
      const goneOpen = lost(door, goneAtDoor, fine, k);
      const gone = goneOpen + (1 - door.part[k]!) * whenShut;
      runOn[k] = lost(fine, goneAtFine, paid, k);
      lease[k] = Math.min(leaseEnds * (1 - above(willPay, k)), 1 - other);
      money[k] = Math.min(gone, 1 - other - lease[k]!);
      open[k] = gone > 0 ? (money[k]! * goneOpen) / gone : 0;
      // They lie between the line where a place opens and the one where it pays its rent, and sell what is sold there on average.
      const between = door.part[k]! - fine.part[k]!;
      openSold[k] = between > 0 ? (open[k]! * each * (door.sold[k]! - fine.sold[k]!)) / between : 0;
    }
    return { lease, money, other, runOn, open, openSold, door };
  }

  /** Places at rest, where a place of average luck sells `level` and all sell 1 together: as many open as close, luck by luck. */
  function atRest(start: Terms, spread: number, level: number) {
    const year = spread * wideYear;
    const justPays = paysOver(start, year) / start.perSale;
    const row = rowOf(spread * wideLasting, level, justPays, finer, year);
    const chances = chancesOf(row, 1, 1, start);
    const raw = row.drawn.map(
      (drawn, k) =>
        drawn / (1 - (1 - luckMoves) * (1 - chances.lease[k]! - chances.money[k]! - other)),
    );
    const all = raw.reduce((sum, one) => sum + one, 0);
    const places = raw.map(one => one / all);
    return {
      row,
      places,
      open: sumOf(places, chances.door.part),
      sold: sumOf(places, chances.door.sold),
      closed: sumOf(places, chances.lease) + sumOf(places, chances.money) + other,
      money: sumOf(places, chances.money),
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
  // A nearly flat closing curve can give a singular Newton step even when a solution exists.
  // Keep the first solution and try the half steps in log spread only if the coarse grid missed it.
  const coarse = [0.1, 0.2, 0.4, 0.8];
  let found: Three | undefined;
  for (const spread of [...coarse, ...coarse.map(x => x * Math.SQRT2)]) {
    found = solved(at => normalYear(at).off, [Math.log(spread), 0, 0]);
    if (found) {
      break;
    }
  }
  if (!found) {
    throw new NoSuchPlaces(
      `With these costs, leases and reserves no spread of places closes ${kind.closing} of them in a normal year`,
    );
  }
  const { costs, start, rest } = normalYear(found);
  const { row } = rest;
  const { drawn } = row;
  const open0 = rest.open;
  const newSells = sumOf(drawn, row.sells) * row.yearly;

  /** What a new place is worth to all who pay for it, if one sells `each` for good. It learns its luck once it is open. */
  function worthOfNew(each: number, now: Terms, overYears: number): number {
    const chances = chancesOf(row, each, each, now, overYears);
    const later = 1 / (1 + kind.asked / 12);
    // The worth with each luck is a + b times the worth before the luck is known.
    let [a, b] = [0, 0];
    for (let k = 0; k < steps; k++) {
      const { part, sold } = chances.door;
      const earns = now.perSale * each * sold[k]! - now.door * part[k]! - now.rent;
      const stays = later * (1 - chances.lease[k]! - chances.money[k]! - other);
      const kept = 1 - stays * (1 - luckMoves);
      a += (drawn[k]! * later * (earns / 12)) / kept;
      b += (drawn[k]! * stays * luckMoves) / kept;
    }
    return a / (1 - b);
  }
  const overYears0 = paysOver(start, row.year);
  const newPlaceCosts = worthOfNew(1, start, overYears0);

  const losingAfter = (more: number): number => {
    return 1 - sumOf(rest.places, yearsAbove(row, start.door + start.rent + more, 1, start).part);
  };

  /**
   * The loans of places that go on. Who pays all debts over good and bad years gets through a bad one: the place is worth more to its owner
   * than what is missing, so the owner puts it in or the lender waits. Whose luck is too bad for that fails when the money is gone. The
   * place is then sold for what it can bear, and owes no more than that until its luck changes. So it doesn't fail again and again.
   */
  function loansOf({ runOn }: Chances, expected: number, now: Terms) {
    const withDebts = { ...now, rent: now.rent + now.debts };
    const bridged = lineOf(row, paysOver(withDebts, row.year), expected, now);
    const door = yearsAbove(row, now.door, expected, now);
    const fails = runOn.map((gone, k) => (1 - above(bridged, k)) * gone);
    const bears = runOn.map((_, k) => {
      const earns = now.perSale * expected * door.sold[k]! - now.door * door.part[k]! - now.rent;
      return now.debts > 0 ? Math.max(0, Math.min(1, earns / now.debts)) : 1;
    });
    return { fails, bears };
  }
  const stayOf = (chances: Chances, k: number): number =>
    1 - chances.lease[k]! - chances.money[k]! - other;
  const chances0 = chancesOf(row, 1, 1, start);
  const loans0 = loansOf(chances0, 1, start);
  /** Places at the start that owe only what they can bear: as many come as go. */
  const light0 = rest.places.map((count, k) => {
    const [stays, fails] = [stayOf(chances0, k) * (1 - luckMoves), loans0.fails[k]!];
    return (count * fails * stays) / (1 - stays * (1 - fails));
  });
  /** What all of them owe, counted in what one owes that has all its debts. */
  const debts0 = rest.places.reduce(
    (sum, count, k) => sum + count - light0[k]! * (1 - loans0.bears[k]!),
    0,
  );

  const slope0 = (worthOfNew(1.001, start, overYears0) - newPlaceCosts) / 0.001;

  function begin(): PlacesRun {
    let places = rest.places;
    /** Those of them that owe only what they can bear, after their loans failed. */
    let light = light0;
    let lastDoor = chances0.door;
    let lastBears = loans0.bears;
    /** What each sold last month, where the search for this month begins. */
    const near = { now: 1, later: 1 };
    // Leases that nobody pays run on until they end, also in normal times.
    let leftBehind = rest.money / leaseEnds;
    const known = {
      terms: start,
      setUp: 1,
      enough: 1,
      slope: slope0,
    };
    /** How much one place must sell so that a new one just earns what it costs. Kept while nothing about it moved. */
    function enoughFor(now: Terms, setUp: number, overYears: number): number {
      const same =
        setUp === known.setUp &&
        now.perSale === known.terms.perSale &&
        now.door === known.terms.door &&
        now.rent === known.terms.rent &&
        now.debts === known.terms.debts;
      if (!same) {
        const more = (each: number): number =>
          worthOfNew(each, now, overYears) - newPlaceCosts * setUp;
        known.enough = settles(more, known) ?? crossingNear(more, known.enough);
        [known.terms, known.setUp] = [now, setUp];
      }
      return known.enough;
    }

    return {
      step({
        customers,
        expected,
        price,
        dearer,
        setUp,
        gone = 0,
        unstaffed = 0,
        asking,
        shortfall,
      }) {
        const now = termsOf(costs, price, dearer);
        if (unstaffed > 0) {
          // They never opened, so nobody signed a lease or a loan for them. The gap stays, and is tried again.
          places = places.map((count, k) => Math.max(0, count - unstaffed * open0 * drawn[k]!));
          light = light.map((few, k) => Math.min(few, places[k]!));
        }
        // The claims predate the shock. There may be nobody left to sell after it.
        const taken = gone > 0 ? gone * places.reduce((sum, one) => sum + one, 0) : 0;
        const takenLeave: TakenLeave = {
          debts:
            taken > 0
              ? (gone *
                  places.reduce(
                    (sum, count, k) => sum + count - light[k]! * (1 - lastBears[k]!),
                    0,
                  )) /
                debts0
              : 0,
          // A lease ends by chance, so each runs as long on average as a new one.
          rent: now.rent * kind.leaseYears * taken,
          reserves: kind.reserves * (now.door + now.rent) * taken,
          withStaff: {
            places: taken > 0 ? (gone * sumOf(places, lastDoor.part)) / open0 : 0,
            sold: taken > 0 ? gone * near.now * sumOf(places, lastDoor.sold) : 0,
          },
        };
        if (gone > 0) {
          // Good and bad ones alike.
          places = places.map(count => count * (1 - gone));
          light = light.map(count => count * (1 - gone));
        }
        const { served, each } = openDoors(places, row, customers, now, near.now);
        const later = openDoors(places, row, expected, now, near.later);
        [near.now, near.later] = [each, later.each];
        const overYears = paysOver(now, row.year);
        // An old customer failing now depletes cash once. A new company has no such bill to collect.
        const chances = chancesOf(row, each, later.each, now, overYears, shortfall);
        const entry =
          asking !== undefined && asking !== dearer.rent
            ? termsOf(costs, price, { ...dearer, rent: asking })
            : now;
        const enough = enoughFor(
          entry,
          setUp,
          entry === now ? overYears : paysOver(entry, row.year),
        );

        const before = places;
        const lease = sumOf(before, chances.lease);
        const money = sumOf(before, chances.money);
        const all = before.reduce((sum, one) => sum + one, 0);
        const kept = all - lease - money - other * all;
        // As many as close in normal times, and what closes the gap to as many as can live from the customers that newcomers count on. Who
        // may wait with opening loses nothing by it, so they count nobody who isn't there yet, and nobody who isn't expected to stay.
        const [counted, serves] =
          customers < expected ? [customers, served] : [expected, later.served];
        const gap = (counted / enough - serves) / newSells / kind.buildMonths;
        const opened = Math.max(0, rest.closed * all + gap);
        places = before.map(
          (count, k) =>
            count * (1 - chances.lease[k]! - chances.money[k]! - other) * (1 - luckMoves) +
            (kept * luckMoves + opened) * drawn[k]!,
        );
        leftBehind = leftBehind * (1 - leaseEnds) + money;
        const { fails, bears } = loansOf(chances, later.each, now);
        lastBears = bears;
        lastDoor = chances.door;
        const debtsFail = { closed: 0, runOn: 0, writtenDown: 0 };
        light = light.map((few, k) => {
          const failed = (before[k]! - few) * fails[k]!;
          debtsFail.closed += (chances.money[k]! * (before[k]! - few * (1 - bears[k]!))) / debts0;
          debtsFail.runOn += failed / debts0;
          debtsFail.writtenDown += (failed * (1 - bears[k]!)) / debts0;
          return (few + failed) * stayOf(chances, k) * (1 - luckMoves);
        });

        const open = sumOf(before, chances.door.part);
        const sold = each * served;
        return {
          open: open / open0,
          leased: all / open0,
          eachSells: each,
          enough,
          couldSell: served,
          closed: {
            lease: lease / open0,
            money: money / open0,
            other: (other * all) / open0,
            taken: taken / open0,
          },
          withStaff: {
            places: sumOf(before, chances.open) / open0,
            sold: sumOf(before, chances.openSold),
          },
          opened: opened / open0,
          debtsFail,
          takenLeave,
          books: {
            sales: price * sold,
            followsSales: costs.followsSales * dearer.followsSales * sold,
            endsWithDoor: now.door * open,
            rentDue: now.rent * (all + leftBehind),
            rentLost: now.rent * leftBehind,
            left: now.perSale * sold - now.door * open - now.rent * all,
          },
        };
      },
    };
  }

  return {
    spread: row.spread / wideLasting,
    closing: rest.closed * 12,
    losing: losingAfter(0),
    losingAfter,
    newPlaceCosts,
    begin,
  };
}

/** The setup and one run from it, for whoever needs just one. */
export function beginOpenPlaces(kind: PlaceKind, finer = 1): OpenPlaces {
  const places = openPlacesOf(kind, finer);
  return { ...places, ...places.begin() };
}
