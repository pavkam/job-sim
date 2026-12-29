/** How sharp the people are drawn while they walk. On a slow computer they lose pixels before they start to stutter. */

/** A frame that comes later than this has missed its turn, on a screen with 60 or more a second. */
const LATE_MS = 22;
/** So many frames decide together. One late frame can have any reason. */
const WATCHED = 24;
/** Longer than this is a hidden tab or a break, not a slow frame. */
const BREAK_MS = 400;
/** Fewer pixels were worth it if frames now take less than this part of the time. */
const WORTH = 0.85;

const middle = (values: readonly number[]) =>
  [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)]!;

export class Detail {
  /** Pixels for each point, the sharpest first. */
  private readonly levels: readonly number[];
  private level = 0;
  private gaps: number[] = [];
  /** The time of a frame when it was still drawn in full. */
  private slowest = 0;
  private gaveUp = false;

  constructor(full: number) {
    this.levels = [
      full,
      ...[1.5, 1].filter(ratio => ratio < full - 0.2),
      ...(full <= 1 ? [0.75] : []),
    ];
  }

  /** For people who stand still nothing has to be fast. */
  get full(): number {
    return this.levels[0]!;
  }

  get moving(): number {
    return this.levels[this.level]!;
  }

  /** Milliseconds since the frame before. True when people are to be drawn with other pixels from now on. */
  passed(ms: number): boolean {
    if (this.gaveUp || ms > BREAK_MS) {
      return false;
    }
    this.gaps.push(ms);
    if (this.gaps.length < WATCHED) {
      return false;
    }
    const usual = middle(this.gaps);
    this.gaps = [];
    if (usual <= LATE_MS) {
      return false;
    }
    if (this.level === 0) {
      this.slowest = usual;
    }
    if (this.level < this.levels.length - 1) {
      this.level += 1;
      return true;
    }
    // Some browsers draw only 30 frames a second to save power. Then people had better stay sharp.
    this.gaveUp = true;
    if (usual > this.slowest * WORTH) {
      this.level = 0;
      return true;
    }
    return false;
  }
}
