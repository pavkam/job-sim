/**
 * Turns the moves of a run into seats and departures, once, before anything plays.
 *
 * Each figure gets a list of legs: when it leaves, from which seat, to which seat. Everything on the stage follows from this
 * list and the time, so playing, pausing and scrubbing back show the same picture.
 */
import { FINE_PLACES, GROUP_IDS, NODE_COUNT, nodeIndex } from '../contract';
import type { FigureTrack } from '../contract';

/**
 * A walk takes the same months at every speed, like a film that plays faster: 4 seconds at Slow, a third of one at Fast. So
 * the seat can be chosen on arrival, nobody sits on a seat that isn't free yet, and the picture depends on the time alone.
 */
const WALK_MONTHS = 4;
/** From one place to another the way is short. */
const SHORT_WALK_MONTHS = 2.8;
/** Changing seats without walking, and sliding over to close a gap. */
export const MOVE_OVER_MONTHS = 1;
/** After the last month, everybody still arrives and closes ranks. */
export const LAST_STEPS_MONTHS = WALK_MONTHS + 2 * MOVE_OVER_MONTHS;
/** More than this many in a month change seats without walking: a crowd that size can't be followed anyway. */
export const WALKS_PER_MONTH = 80;

export interface Choreography {
  readonly figures: number;
  /** The node at the start, which gives a figure its looks for life. Opening a group changes startNode, but not this. */
  readonly origin: Uint8Array;
  readonly startNode: Uint8Array;
  readonly startSeat: Uint16Array;
  /** Legs of figure f are at `legs[f]` up to `legs[f + 1]`, in order of time. */
  readonly legs: Uint32Array;
  /** In months since the start. */
  readonly depart: Float32Array;
  readonly arrive: Float32Array;
  readonly fromNode: Uint8Array;
  readonly fromSeat: Uint16Array;
  readonly toNode: Uint8Array;
  readonly toSeat: Uint16Array;
  /** The figure's own way through the middle, -1 to 1, mostly near 0. */
  readonly lane: Float32Array;
  /** Whether it walks. Otherwise it fades from seat to seat, or slides if it stays in the same place. */
  readonly walks: Uint8Array;
  /** Seats in use at the start and at most, for each node. */
  readonly startSeats: readonly number[];
  readonly mostSeats: readonly number[];
}

/** Small seeded random source: the same run always gives the same walk. */
function randomFrom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

const isFine = (node: number) => FINE_PLACES.some(place => nodeIndex(place) === node);
/** The 8 groups. The occupations of an opened group are nodes of their own, after all others. */
export const works = (node: number) => node < GROUP_IDS.length || node >= NODE_COUNT;

/** The seats of one node. The lowest free seat is taken first, so rows and places stay filled from the start. */
export class Seats {
  /** Who sits on each seat, or undefined. The last seat is always taken. */
  readonly by: (number | undefined)[] = [];
  most = 0;

  lowest(): number {
    const free = this.by.indexOf(undefined);
    return free < 0 ? this.by.length : free;
  }

  take(seat: number, figure: number): void {
    this.by[seat] = figure;
    this.most = Math.max(this.most, this.by.length);
  }

  leave(seat: number): void {
    this.by[seat] = undefined;
    while (this.by.length > 0 && this.by.at(-1) === undefined) {
      this.by.pop();
    }
  }
}

interface Leg {
  readonly figure: number;
  readonly depart: number;
  readonly arrive: number;
  readonly fromNode: number;
  readonly fromSeat: number;
  readonly toNode: number;
  /** Chosen on arrival. */
  toSeat: number;
  readonly lane: number;
  readonly walks: boolean;
}

export function choreograph(
  track: FigureTrack,
  /** Whether enough people are left in a group for its last figure to stay. */
  keepsOne: (group: number, month: number) => boolean = () => false,
  /** Nobody walks, for people who asked their system for less motion. */
  calm = false,
): Choreography {
  const random = randomFrom(7);
  const figures = track.origin.length;
  const seats = Array.from({ length: NODE_COUNT }, () => new Seats());
  /** Who sits in each node, in the order in which they came. */
  const people: number[][] = Array.from({ length: NODE_COUNT }, () => []);
  /** With those who are still on the way: so many seats are needed when nobody walks. */
  const bound = new Array<number>(NODE_COUNT).fill(0);
  const mostBound = bound.slice();
  const seatOf = new Uint16Array(figures);
  /** When the figure has finished its last move. Nobody is called away before. */
  const settled = new Float64Array(figures);
  track.origin.forEach((node, figure) => {
    seatOf[figure] = seats[node]!.by.length;
    seats[node]!.take(seatOf[figure], figure);
    people[node]!.push(figure);
    bound[node]! += 1;
    mostBound[node]! += 1;
  });
  const startSeat = seatOf.slice();
  const startSeats = seats.map(({ most }) => most);

  const all: Leg[] = [];
  /** Moves of one length end in the order in which they began, so each length has its own queue. */
  const walking: Leg[] = [];
  const walkingShort: Leg[] = [];
  const movingOver: Leg[] = [];
  const next = [0, 0, 0];

  /** The settled figure on the last seat. */
  const lastSettled = (node: number, time: number): number | undefined =>
    seats[node]!.by.findLast(figure => figure !== undefined && settled[figure]! <= time);

  /** Whoever sits last slides into a gap at once, so that a row or a place never has holes. */
  const closeRanks = (node: number, time: number) => {
    if (isFine(node)) {
      return;
    }
    for (;;) {
      const gap = seats[node]!.lowest();
      const figure = gap < seats[node]!.by.length ? lastSettled(node, time) : undefined;
      if (figure === undefined || seatOf[figure]! < gap) {
        return;
      }
      const fromSeat = seatOf[figure]!;
      seats[node]!.leave(fromSeat);
      seats[node]!.take(gap, figure);
      seatOf[figure] = gap;
      settled[figure] = time + MOVE_OVER_MONTHS;
      const leg: Leg = {
        figure,
        depart: time,
        arrive: settled[figure],
        fromNode: node,
        fromSeat,
        toNode: node,
        toSeat: gap,
        lane: 0,
        walks: false,
      };
      all.push(leg);
      movingOver.push(leg);
    }
  };

  const sitDown = (leg: Leg) => {
    const { figure, toNode } = leg;
    leg.toSeat = seats[toNode]!.lowest();
    seats[toNode]!.take(leg.toSeat, figure);
    seatOf[figure] = leg.toSeat;
    people[toNode]!.push(figure);
  };

  /** Everyone who arrives until then, in order of time. */
  const arriveUntil = (time: number) => {
    const queues = [walking, walkingShort, movingOver];
    for (;;) {
      let first = -1;
      queues.forEach((queue, q) => {
        const leg = queue[next[q]!];
        if (
          leg &&
          leg.arrive <= time &&
          (first < 0 || leg.arrive < queues[first]![next[first]!]!.arrive)
        ) {
          first = q;
        }
      });
      if (first < 0) {
        return;
      }
      const leg = queues[first]![next[first]!]!;
      next[first]! += 1;
      if (leg.walks) {
        sitDown(leg);
      }
      closeRanks(leg.toNode, leg.arrive);
    }
  };

  /** Rows of work empty from their edge. In the other places, who came first leaves first. */
  const pick = (node: number, time: number): number | undefined => {
    const here = people[node]!;
    if (works(node) && here.length === 1 && keepsOne(node, Math.floor(time) + 1)) {
      return undefined;
    }
    const figure = works(node)
      ? lastSettled(node, time)
      : here.find(someone => settled[someone]! <= time);
    if (figure !== undefined) {
      here.splice(here.indexOf(figure), 1);
    }
    return figure;
  };

  let late: { from: number; to: number }[] = [];
  for (let month = 0; month < track.offsets.length - 2; month += 1) {
    const moves = late;
    late = [];
    for (let k = track.offsets[month + 1]!; k < track.offsets[month + 2]!; k += 1) {
      moves.push({ from: track.from[k]!, to: track.to[k]! });
    }
    // Mixed, so that all kinds of moves spread over the whole month.
    for (let i = moves.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [moves[i], moves[j]] = [moves[j]!, moves[i]!];
    }
    moves.forEach(({ from, to }, rank) => {
      const depart = month + (rank + random() * 0.8) / moves.length;
      arriveUntil(depart);
      const figure = pick(from, depart);
      if (figure === undefined) {
        late.push({ from, to });
        return;
      }
      const walks = !calm && rank < WALKS_PER_MONTH && !isFine(from) && !isFine(to);
      const short = !works(from) && !works(to);
      const takes = walks ? (short ? SHORT_WALK_MONTHS : WALK_MONTHS) : MOVE_OVER_MONTHS;
      const leg: Leg = {
        figure,
        depart,
        arrive: depart + takes,
        fromNode: from,
        fromSeat: seatOf[figure]!,
        toNode: to,
        toSeat: 0,
        lane: ((random() + random() + random()) * 2) / 3 - 1,
        walks,
      };
      settled[figure] = leg.arrive;
      seats[from]!.leave(leg.fromSeat);
      bound[from]! -= 1;
      bound[to]! += 1;
      mostBound[to] = Math.max(mostBound[to]!, bound[to]!);
      all.push(leg);
      if (walks) {
        (short ? walkingShort : walking).push(leg);
      } else {
        // Fading in on the new seat begins at once.
        sitDown(leg);
        movingOver.push(leg);
      }
      closeRanks(from, depart);
    });
  }
  arriveUntil(Infinity);

  const legs = new Uint32Array(figures + 1);
  all.forEach(({ figure }) => (legs[figure + 1]! += 1));
  for (let f = 0; f < figures; f += 1) {
    legs[f + 1]! += legs[f]!;
  }
  const position = legs.slice();
  const result = {
    figures,
    origin: track.origin,
    startNode: track.origin,
    startSeat,
    legs,
    depart: new Float32Array(all.length),
    arrive: new Float32Array(all.length),
    fromNode: new Uint8Array(all.length),
    fromSeat: new Uint16Array(all.length),
    toNode: new Uint8Array(all.length),
    toSeat: new Uint16Array(all.length),
    lane: new Float32Array(all.length),
    walks: new Uint8Array(all.length),
    startSeats,
    mostSeats: seats.map(({ most }, node) => Math.max(most, mostBound[node]!)),
  };
  for (const leg of all) {
    const at = position[leg.figure]!;
    position[leg.figure] = at + 1;
    result.depart[at] = leg.depart;
    result.arrive[at] = leg.arrive;
    result.fromNode[at] = leg.fromNode;
    result.fromSeat[at] = leg.fromSeat;
    result.toNode[at] = leg.toNode;
    result.toSeat[at] = leg.toSeat;
    result.lane[at] = leg.lane;
    result.walks[at] = leg.walks ? 1 : 0;
  }
  return result;
}

/** Where everybody is while nobody walks: on seats without gaps, in the order of the seats they have or will have. */
export interface Rest {
  readonly node: Uint8Array;
  readonly seat: Uint16Array;
}

export function restAt(plan: Choreography, time: number): Rest {
  const { figures, legs, depart, arrive } = plan;
  const node = new Uint8Array(figures);
  const seat = new Uint16Array(figures);
  const order = new Float64Array(figures);
  const here: number[][] = plan.startSeats.map(() => []);
  const ON_THE_WAY = 1e6;
  for (let figure = 0; figure < figures; figure += 1) {
    let leg = legs[figure + 1]! - 1;
    while (leg >= legs[figure]! && depart[leg]! > time) {
      leg -= 1;
    }
    const moved = leg >= legs[figure]!;
    node[figure] = moved ? plan.toNode[leg]! : plan.startNode[figure]!;
    const walking = moved && plan.walks[leg] === 1 && arrive[leg]! > time;
    order[figure] = walking
      ? ON_THE_WAY + arrive[leg]!
      : moved
        ? plan.toSeat[leg]!
        : plan.startSeat[figure]!;
    here[node[figure]!]!.push(figure);
  }
  for (const someone of here) {
    someone.sort((a, b) => order[a]! - order[b]! || a - b);
    someone.forEach((figure, k) => (seat[figure] = k));
  }
  return { node, seat };
}
