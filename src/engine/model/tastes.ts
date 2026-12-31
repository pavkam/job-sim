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
}

/** By group, some who could come: how many have no job, how many of them came already, and which part of those without a job thinks of it now. */
export interface Come {
  readonly idle: ArrayLike<number>;
  readonly came: ArrayLike<number>;
}
/** Who can choose, and who has nothing else and so comes whatever they like. */
export interface From {
  readonly choose: Come;
  readonly must: Come;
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

export function beginTastes({ spread, alone }: Tastes) {
  if (!(spread >= 0)) {
    throw new RangeError(`People can't be ${spread} apart`);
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
  /** Who comes this month in a group, if it is worth `less` to the last one: without a choice, and because they like it enough. Below 0 who goes. */
  function comes({ choose, must, could, held }: From, g: number, less: number) {
    const like = (from: Come, by: number, able: number): number => {
      const more = (from.idle[g]! + from.came[g]!) * part(g, by) - from.came[g]!;
      return more > 0 ? able * more : more;
    };
    return {
      must: could[g]! * must.idle[g]!,
      choose: like(choose, less, could[g]!),
      held: held ? like(held, less - held.further, held.could[g]!) : 0,
    };
  }
  /** How many are there then, all groups together. */
  function wouldCome(from: From, less: number): number {
    let sum = 0;
    for (let g = 0; g < from.could.length; g++) {
      const now = comes(from, g, less);
      sum += from.must.came[g]! + from.choose.came[g]! + now.must + now.choose;
      if (from.held) {
        sum += from.held.came[g]! + now.held;
      }
    }
    return sum;
  }
  return {
    part,
    comes,
    wouldCome,
    /** Whether nobody differs from anybody. */
    alike: !(spread > 0),
    /**
     * How much less it is worth to the last one who comes than to who works alone already, a part of what a job pays. `there`: how many
     * there is room for if it is worth so much less to all who come. `last`: what it was a month ago, where the search begins.
     */
    lessOf(from: From, there: (less: number) => number, last = 0): number {
      const over = (less: number): number => there(less) - wouldCome(from, less);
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
