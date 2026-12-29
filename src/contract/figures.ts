/**
 * The small human figures on the stage, derived from the exact counts of a run.
 *
 * Every figure stands for the same number of people, has an ID and an origin for life, and is always in exactly one node.
 * None is created or lost. A figure walks from A to B when enough people for one figure have made that move. Counters show the
 * exact people from `run.people`, never figures times people.
 *
 * On ordinary moves a figure walks once half a figure's worth has moved, which keeps figures and counts closest together.
 * Between two places people go both ways all the time. Only the difference walks: otherwise most of the figures would always be on
 * their way, and a place that fills would look empty.
 * Into the fine places (crime, died early) it walks only when a whole one has. Those places show their own finer
 * count instead, see `src/stage/fine.ts`.
 */
import { GROUP_IDS, NODE_COUNT, nodeIndex, type PlaceId } from './ids';
import type { Run } from './run';

export const FINE_PLACES: readonly PlaceId[] = ['crime', 'diedEarly'];
/** One mark in a fine place stands for this many times fewer people than a figure. */
export const FINE_FACTOR = 100;

export interface FigureTrack {
  readonly peoplePerFigure: number;
  /** For each figure its node at the start, which is also its colour for life. */
  readonly origin: Uint8Array;
  /** Moves in order of time. All moves of month m are at `offsets[m]` up to `offsets[m + 1]`. */
  readonly offsets: Uint32Array;
  readonly figure: Uint32Array;
  readonly from: Uint8Array;
  readonly to: Uint8Array;
}

/** A round number (1, 2 or 5 with zeros) that gives at most `most` figures, and at least 40% of that. */
export function peoplePerFigure(total: number, most = 2400): number {
  let power = 1;
  for (;;) {
    for (const step of [1, 2, 5]) {
      if (total / (step * power) <= most) {
        return step * power;
      }
    }
    power *= 10;
  }
}

export function trackFigures(run: Run, perFigure = peoplePerFigure(run.total)): FigureTrack {
  const start = shareOut(
    run.people.map(node => node[0]!),
    Math.round(run.total / perFigure),
  );
  const origin = new Uint8Array(start.reduce((a, b) => a + b, 0));
  // In a place, who came first leaves first: benefits run out for those who waited longest. At work, who came last leaves
  // first, so that a row of figures shrinks from its end.
  const queues: number[][] = Array.from({ length: NODE_COUNT }, () => []);
  let next = 0;
  start.forEach((count, node) => {
    for (let k = 0; k < count; k++) {
      origin[next] = node;
      queues[node]!.push(next++);
    }
  });

  const fine = FINE_PLACES.map(nodeIndex);
  const isPlace = (node: number) => node >= GROUP_IDS.length && !fine.includes(node);
  /** For a flow between two places the one that goes the other way, or -1. */
  const back = run.flows.map(({ from, to }) =>
    isPlace(from) && isPlace(to)
      ? run.flows.findIndex(other => other.from === to && other.to === from)
      : -1,
  );
  // With 0.5 both ways, a figure that has just walked would turn round at once.
  const waiting = run.flows.map(({ to }, f) => (fine.includes(to) ? 0 : back[f]! >= 0 ? 0.4 : 0.5));
  const offsets = new Uint32Array(run.months + 2);
  const figure: number[] = [];
  const from: number[] = [];
  const to: number[] = [];
  for (let m = 1; m <= run.months; m++) {
    offsets[m] = figure.length;
    run.flows.forEach((flow, f) => {
      const other = back[f]!;
      const returned = other >= 0 ? run.flows[other]!.people[m]! : 0;
      waiting[f]! += (flow.people[m]! - returned) / perFigure;
      const queue = queues[flow.from]!;
      while (waiting[f]! >= 1 && queue.length > 0) {
        const id = (flow.from < GROUP_IDS.length ? queue.pop() : queue.shift())!;
        waiting[f]! -= 1;
        if (other >= 0) {
          waiting[other]! += 1;
        }
        queues[flow.to]!.push(id);
        figure.push(id);
        from.push(flow.from);
        to.push(flow.to);
      }
    });
  }
  offsets[run.months + 1] = figure.length;
  return {
    peoplePerFigure: perFigure,
    origin,
    offsets,
    figure: Uint32Array.from(figure),
    from: Uint8Array.from(from),
    to: Uint8Array.from(to),
  };
}

/** Node of every figure at the end of a month. Works for any month, so the timeline can be scrubbed both ways. */
export function figuresAt(track: FigureTrack, month: number): Uint8Array {
  const nodes = track.origin.slice();
  const end = track.offsets[Math.min(month + 1, track.offsets.length - 1)]!;
  for (let k = 0; k < end; k++) {
    nodes[track.figure[k]!] = track.to[k]!;
  }
  return nodes;
}

/** Splits a whole number in proportion to the weights. The parts always add up to it (largest remainder). */
export function shareOut(weights: ArrayLike<number>, whole: number): number[] {
  const count = weights.length;
  let sum = 0;
  for (let k = 0; k < count; k++) {
    sum += weights[k]!;
  }
  const parts: number[] = [];
  const rests: number[] = [];
  let missing = whole;
  for (let k = 0; k < count; k++) {
    const exact = sum > 0 ? (weights[k]! / sum) * whole : k === 0 ? whole : 0;
    parts.push(Math.floor(exact));
    rests.push(exact - parts[k]!);
    missing -= parts[k]!;
  }
  for (; missing > 0; missing--) {
    let first = 0;
    for (let k = 1; k < count; k++) {
      if (rests[k]! > rests[first]!) {
        first = k;
      }
    }
    if (count > 0) {
      parts[first]!++;
      rests[first] = -1;
    }
  }
  return parts;
}
