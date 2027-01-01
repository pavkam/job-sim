/**
 * How differently people like to be their own master, and so who comes next when jobs get worse. Who likes it most works alone already, so the
 * country's own facts say how far down that line it is: one number for how far apart people are is all that theory leaves open. A pure
 * part. Design: docs/model/own-business.md, "Who likes it, and who doesn't".
 */
import { belowAt } from './bell';
import { sumOf } from './numbers';
import { where } from './where';

export interface Tastes {
  /** How far apart people are in what it is worth to them to be their own master, a part of what a job pays. 0 where all are alike. */
  readonly spread: number;
  /** By group, the part of all at work who work alone at the start. */
  readonly alone: readonly number[];
  /** The same for those who work alone already, when they would give up. A number of its own, since nobody says that both are one. */
  readonly ofThose?: number;
}

/** By group, some who could come: how many have no job, how many of them came already, and how many of these gave up again. They know what they sell. */
export interface Come {
  readonly idle: ArrayLike<number>;
  readonly came: ArrayLike<number>;
  readonly tried?: ArrayLike<number>;
}
/** For so many there is room, and of those who came before this part stays. All of them without it. */
export interface Room {
  readonly there: number;
  readonly stay?: number;
}
/** Who can choose. Who has nothing else isn't asked what they like (startingOwn.ts). */
export interface From {
  readonly choose: Come;
  /** By group, the part of those without a job who have the thought and the money this month. */
  readonly could: ArrayLike<number>;
  /** Who has a job. Nobody of them without it. */
  readonly held?: Held | undefined;
}
/** Who has a job, on the same line. A job is worth more than looking for one, so they are further down it. */
export interface Held extends Come {
  readonly could: ArrayLike<number>;
  /** How much more a month without the business is worth to them than to who has no job, a part of what a job pays. */
  readonly further: number;
}

const anyOf = (held: Held | undefined): number => (held ? sumOf(held.idle) + sumOf(held.came) : 0);

/** Right to a hundred thousandth of itself, far closer than anybody knows how people differ. */
const NEAR = 1e-5;
/** Where the search begins: so much above and below what it was a month ago. */
const [ABOVE, BELOW] = [1.03, 0.97];
/** So many times the spread away nobody is left. */
const FAR = 32;

/** The width of the bell above which a part of all lies. */
export function lineAbove(part: number): number {
  if (!(part > 0 && part < 1)) {
    throw new RangeError(`Some of them have to work alone, and not all: ${part}`);
  }
  let [low, high] = [-7, 7];
  for (let i = 0; i < 60; i++) {
    const middle = (low + high) / 2;
    [low, high] = belowAt(-middle) > part ? [middle, high] : [low, middle];
  }
  return (low + high) / 2;
}

export function beginTastes({ spread, alone, ofThose = spread }: Tastes) {
  if (!(spread >= 0 && ofThose >= 0)) {
    throw new RangeError(`People can't be ${Math.min(spread, ofThose)} apart`);
  }
  const lines = alone.map(part => (part > 0 && part < 1 ? lineAbove(part) : undefined));
  /**
   * Of those who had a job, the part to whom it is worth no more than `less` below what it is worth to the last one who works alone. None of
   * them where nobody works alone: then nobody knows what they like.
   */
  function part(group: number, less: number): number {
    const line = lines[group];
    if (line === undefined || !(less > 0)) {
      return 0;
    }
    return spread > 0 ? 1 - belowAt(line - less / spread) / belowAt(line) : 1;
  }
  /**
   * Who comes this month in a group, if it is worth `less` to the last one: because they like it enough. Below 0 who goes.
   * Whoever came and gave up doesn't come again, so for the next one it goes further down the line.
   */
  function comes({ choose, could, held }: From, g: number, less: number) {
    const like = (from: Come, by: number, able: number): number => {
      const were = from.came[g]! + (from.tried?.[g] ?? 0);
      const more = (from.idle[g]! + were) * part(g, by) - were;
      return more > 0 ? able * more : Math.max(more, -from.came[g]!);
    };
    return {
      choose: like(choose, less, could[g]!),
      held: held ? like(held, less - held.further, held.could[g]!) : 0,
    };
  }
  /** How many are there then, all groups together. */
  function wouldCome(from: From, less: number, stay = 1): number {
    let sum = 0;
    for (let g = 0; g < from.could.length; g++) {
      const now = comes(from, g, less);
      sum += stay * from.choose.came[g]! + now.choose;
      if (from.held) {
        sum += stay * from.held.came[g]! + now.held;
      }
    }
    return sum;
  }
  /**
   * Those who work alone already stand above the last one of them. In so many equal parts, the last ones first: how much more it is worth to
   * them than to that one, a part of what a job pays. Nothing where all are alike, or where nobody or everybody works alone.
   */
  function moreThanLast(group: number, parts: number): number[] {
    const line = lines[group];
    if (line === undefined || !(ofThose > 0)) {
      return Array.from({ length: parts }, () => 0);
    }
    const share = belowAt(-line);
    const high = (x: number): number => Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI);
    const heights = Array.from({ length: parts }, (_, i) =>
      high(lineAbove(share * (1 - i / parts))),
    );
    return heights.map(
      (one, i) => ofThose * (((one - (heights[i + 1] ?? 0)) * parts) / share - line),
    );
  }
  /** Of those who work alone already, the part to whom it is worth no more than `by` more than to the last one. */
  function within(group: number, by: number): number {
    const line = lines[group];
    if (!(by > 0) || line === undefined) {
      return 0;
    }
    return ofThose > 0 ? 1 - belowAt(-line - by / ofThose) / belowAt(-line) : 1;
  }
  return {
    part,
    comes,
    moreThanLast,
    within,
    wouldCome,
    /** Whether nobody differs from anybody. */
    alike: !(spread > 0),
    /**
     * How much less it is worth to the last one who comes than to who works alone already, a part of what a job pays. `there`: how many
     * there is room for if it is worth so much less to all who come, and which part of those who came before stays then. `last`: what it was
     * a month ago, where the search begins.
     */
    lessOf(from: From, room: (less: number) => Room, last = 0): number {
      const over = (less: number): number => {
        const { there, stay } = room(less);
        return there - wouldCome(from, less, stay);
      };
      if (
        !(spread > 0) ||
        !(sumOf(from.choose.idle) + sumOf(from.choose.came) + anyOf(from.held) > 0) ||
        !(over(0) > 0)
      ) {
        return 0;
      }
      let [low, high] = [0, last > 0 ? ABOVE * last : spread / 64];
      if (last > 0 && over(BELOW * last) > 0) {
        low = BELOW * last;
      }
      while (over(high) > 0) {
        [low, high] = [high, 2 * high];
        if (high > FAR * spread) {
          return high;
        }
      }
      return where(over, 0, low, high, NEAR);
    },
  };
}
