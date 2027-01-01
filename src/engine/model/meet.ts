/** Where what everybody goes by is what comes out of it: who looks for work where, and prices at which buyers want just what there is. */

/** How near what people believe has to be to what they find, the most turns to get there, and a small step to see what moves. */
const NEAR = 1e-12;
const TURNS = 500;
const SMALL = 1e-7;

type Table = number[][];

/** The table that undoes `matrix`, by elimination with the largest number first. `matrix` is used up. */
function undoes(matrix: Table): Table {
  const size = matrix.length;
  const undo = matrix.map((_, k) => matrix.map((__, h) => (h === k ? 1 : 0)));
  for (let k = 0; k < size; k++) {
    let best = k;
    for (let j = k + 1; j < size; j++) {
      best = Math.abs(matrix[j]![k]!) > Math.abs(matrix[best]![k]!) ? j : best;
    }
    for (const table of [matrix, undo]) {
      [table[k], table[best]] = [table[best]!, table[k]!];
    }
    const pivot = matrix[k]![k]!;
    for (let i = 0; i < size; i++) {
      matrix[k]![i]! /= pivot;
      undo[k]![i]! /= pivot;
    }
    for (let j = 0; j < size; j++) {
      const times = matrix[j]![k]!;
      if (j === k || times === 0) {
        continue;
      }
      for (let i = 0; i < size; i++) {
        matrix[j]![i]! -= times * matrix[k]![i]!;
        undo[j]![i]! -= times * undo[k]![i]!;
      }
    }
  }
  return undo;
}
const dot = (a: readonly number[], b: readonly number[]): number => {
  let all = 0;
  for (let k = 0; k < a.length; k++) {
    all += a[k]! * b[k]!;
  }
  return all;
};

/** Mends a table of steps by what one step really did (Broyden): `moved` in what people believe closed the gap by `closed`. */
function mend(undo: Table, moved: readonly number[], closed: readonly number[]): void {
  const foreseen = undo.map(row => dot(row, closed));
  const all = dot(moved, foreseen);
  if (!(Math.abs(all) > 0)) {
    return;
  }
  const by = moved.map((_, i) => undo.reduce((sum, row, k) => sum + moved[k]! * row[i]!, 0));
  undo.forEach((row, k) => {
    const part = (moved[k]! - foreseen[k]!) / all;
    for (let i = 0; i < row.length; i++) {
      row[i]! += part * by[i]!;
    }
  });
}

/** The last finite trial allows a caller with a more specific bracket to retry a difficult corner. */
export class DidNotMeet extends Error {
  readonly trial: readonly number[];
  constructor(trial: readonly number[], distance: number) {
    super("What is believed and what comes out don't meet, " + String(distance) + ' apart');
    this.trial = trial;
  }
}

/** What one search leaves to the next: which step closes which gap. */
export interface Kept {
  undo?: Table;
}

/**
 * Where what people believe is what comes out of it. Newton's steps, each cut until it brings the two nearer. Where a kind just fills up
 * no such step may help: then each kind goes a part of the way to what came out, and half as far as before if that was too far. `kept` saves
 * time where one search is like the last. The answer doesn't hang on it.
 */
export function meet(
  comesOut: (believed: readonly number[]) => readonly number[],
  from: readonly number[],
  kept: Kept = {},
): readonly number[] {
  const gapAt = (x: readonly number[]): number[] => comesOut(x).map((one, k) => one - x[k]!);
  const size = (by: readonly number[]): number => Math.max(...by.map(Math.abs));
  let x = from;
  let gap = gapAt(x);
  let steps: readonly number[] = x.map(() => 1);
  for (let turn = 0; turn < TURNS && size(gap) > NEAR; turn++) {
    const [start, before] = [x, gap];
    if (kept.undo) {
      const moved = kept.undo.map(row => dot(row, before));
      const next = start.map((one, k) => one + moved[k]!);
      const nextGap = gapAt(next);
      if (size(nextGap) < 0.2 * size(before)) {
        const closed = before.map((one, k) => one - nextGap[k]!);
        mend(kept.undo, moved, closed);
        [x, gap] = [next, nextGap];
        continue;
      }
    }
    const moves = start.map((_, h) => gapAt(start.map((one, k) => one + (k === h ? SMALL : 0))));
    kept.undo = undoes(before.map((one, k) => moves.map(moved => (one - moved[k]!) / SMALL)));
    const newton = kept.undo.map(row => dot(row, before));
    for (let part = 1; part > 0.01 && x === start; part /= 2) {
      const next = start.map((one, k) => one + part * newton[k]!);
      const nextGap = gapAt(next);
      if (size(nextGap) < (1 - part / 4) * size(before)) {
        [x, gap] = [next, nextGap];
      }
    }
    if (x === start) {
      const by = steps;
      x = start.map((one, k) => one + by[k]! * before[k]!);
      gap = gapAt(x);
      const after = gap;
      steps = by.map((one, k) => (after[k]! * before[k]! < 0 ? one / 2 : Math.min(1, one * 1.2)));
    }
  }
  if (!(size(gap) <= NEAR)) {
    throw new DidNotMeet(x, size(gap));
  }
  return x;
}
