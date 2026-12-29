/** Where a figure is at a moment. A pure function: the same moment always gives the same picture. */
import { works } from './choreography';
import type { Choreography } from './choreography';
import { gapsBeside, seatAt } from './layout';
import type { StageLayout } from './layout';

export interface Moment {
  /** Months since the start, with fractions. */
  readonly time: number;
  /** 1 after scrubbing, when nobody walks and everyone has a seat. It falls to 0 as the play goes on. */
  readonly rest: number;
  /** The month that was scrubbed to. */
  readonly restTime: number;
}

export type Doing = 'stand' | 'walk' | 'fade' | 'slide';

/** Written by `place` instead of returned, so that thousands of figures a frame leave nothing to clean up. */
export interface Spot {
  doing: Doing;
  /** Seat where it stands or arrives. */
  node: number;
  seat: number;
  fromNode: number;
  fromSeat: number;
  x: number;
  y: number;
  /** Size compared with a figure at work. */
  scale: number;
  /** 0 to 1 on the way. */
  progress: number;
  /** Below 1, a walker is still fading in after a scrub, and its seat fades out. */
  risen: number;
  restNode: number;
  restSeat: number;
}

export const newSpot = (): Spot => ({
  doing: 'stand',
  node: 0,
  seat: 0,
  fromNode: 0,
  fromSeat: 0,
  x: 0,
  y: 0,
  scale: 1,
  progress: 1,
  risen: 1,
  restNode: 0,
  restSeat: 0,
});

const smooth = (x: number) => x * x * (3 - 2 * x);
const mix = (a: number, b: number, x: number) => a + (b - a) * x;

/** Finds the last leg that has begun, starting from `near` because time mostly moves in small steps. */
export function legAt(plan: Choreography, figure: number, time: number, near: number): number {
  const first = plan.legs[figure]!;
  const end = plan.legs[figure + 1]!;
  let leg = Math.min(end - 1, Math.max(first - 1, near));
  while (leg + 1 < end && plan.depart[leg + 1]! <= time) {
    leg += 1;
  }
  while (leg >= first && plan.depart[leg]! > time) {
    leg -= 1;
  }
  return leg;
}

/** Fills `spot` for a figure that is on `leg` (from legAt). */
export function place(
  plan: Choreography,
  layout: StageLayout,
  figure: number,
  leg: number,
  time: number,
  spot: Spot,
  /** How far people have changed over to the passage, 0 to 1. */
  around = layout.passage?.open ? 1 : 0,
): void {
  spot.progress = 1;
  spot.risen = 1;
  spot.doing = 'stand';
  if (leg < plan.legs[figure]!) {
    spot.node = plan.startNode[figure]!;
    spot.seat = plan.startSeat[figure]!;
    return;
  }
  spot.node = plan.toNode[leg]!;
  spot.seat = plan.toSeat[leg]!;
  const left = plan.depart[leg]!;
  const progress = (time - left) / (plan.arrive[leg]! - left);
  if (progress >= 1) {
    return;
  }
  spot.fromNode = plan.fromNode[leg]!;
  spot.fromSeat = plan.fromSeat[leg]!;
  const walks = plan.walks[leg] === 1;
  const slides = spot.fromNode === spot.node;
  spot.progress = progress;
  spot.doing = walks ? 'walk' : slides ? 'slide' : 'fade';
  if (slides) {
    const [ax, ay] = seatAt(layout, spot.fromNode, spot.fromSeat);
    const [bx, by] = seatAt(layout, spot.node, spot.seat);
    const p = smooth(progress);
    spot.x = mix(ax, bx, p);
    spot.y = mix(ay, by, p);
  } else if (walks) {
    walkTo(layout, spot, plan.lane[leg]!);
    if (around > 0 && layout.passage && (works(spot.fromNode) || works(spot.node))) {
      const { x, y } = spot;
      walkAround(layout, layout.passage.y, spot, plan.lane[leg]!);
      spot.x = mix(x, spot.x, around);
      spot.y = mix(y, spot.y, around);
    }
  }
}

/** Corners are cut this long before and after. */
const CORNER = 14;
/** Room to the sides of a lane in a gap, and above and below in the passage. */
const IN_GAP = 4;
const IN_PASSAGE = 12;

type Point = readonly [x: number, y: number];

/** A point on the way through these corners, `far` from its start. */
function along(way: readonly Point[], far: number): Point {
  let left = far;
  for (let k = 1; k < way.length; k += 1) {
    const [ax, ay] = way[k - 1]!;
    const [bx, by] = way[k]!;
    const long = Math.hypot(bx - ax, by - ay);
    if (left <= long && long > 0) {
      return [mix(ax, bx, left / long), mix(ay, by, left / long)];
    }
    left -= long;
  }
  return way.at(-1)!;
}

const lengthOf = (way: readonly Point[]) =>
  way.reduce((sum, [x, y], k) => {
    const [px, py] = way[Math.max(0, k - 1)]!;
    return sum + Math.hypot(x - px, y - py);
  }, 0);

/** The way from seat to seat outside the middle column. */
function walkAround(layout: StageLayout, passageY: number, spot: Spot, lane: number): void {
  const from = seatAt(layout, spot.fromNode, spot.fromSeat);
  const to = seatAt(layout, spot.node, spot.seat);
  const [left, right] = gapsBeside(layout).map(x => x + lane * IN_GAP) as [number, number];
  const across = passageY + lane * IN_PASSAGE;
  /** From a seat to the passage, or only to the gap beside it. */
  const out = (node: number, [x, y]: Point): readonly Point[] => {
    if (works(node)) {
      return [
        [x, y],
        [left, y],
      ];
    }
    const low = aisle(layout, node, y, across);
    return [
      [x, y],
      [x, low],
      [right, low],
    ];
  };
  const back = [...out(spot.node, to)].reverse();
  const way =
    works(spot.fromNode) && works(spot.node)
      ? [...out(spot.fromNode, from), ...back]
      : [
          ...out(spot.fromNode, from),
          [works(spot.fromNode) ? left : right, across] as const,
          [works(spot.node) ? left : right, across] as const,
          ...back,
        ];
  const long = lengthOf(way);
  const far = long * smooth(spot.progress);
  const cut = Math.min(CORNER, far, long - far);
  const [ax, ay] = along(way, far - cut);
  const [bx, by] = along(way, far + cut);
  spot.x = (ax + bx) / 2;
  spot.y = (ay + by) / 2;
}

/** A place is entered and left from below its people, this many seats down, so that nobody walks through a row. */
const BELOW = 4;

/** Height at which someone crosses a place on the way to or from a seat at `y`. */
function aisle(layout: StageLayout, node: number, y: number, wanted: number): number {
  const plate = layout.plates[node]!;
  const lowest = plate.y + plate.height - 2;
  return Math.min(lowest, Math.max(wanted, y + BELOW * layout.seating[node]!.seatHeight));
}

const bend = (a: number, b: number, c: number, d: number, p: number) => {
  const q = 1 - p;
  return q ** 3 * a + 3 * q * q * p * b + 3 * q * p * p * c + p ** 3 * d;
};

/** The way from seat to seat: soft at both ends, level at both ends, through the country in its own lane. */
function walkTo(layout: StageLayout, spot: Spot, lane: number): void {
  const [ax, ay] = seatAt(layout, spot.fromNode, spot.fromSeat);
  const [bx, by] = seatAt(layout, spot.node, spot.seat);
  const p = smooth(spot.progress);
  const { seating, map } = layout;
  const base = layout.seatWidth;
  spot.scale =
    mix(seating[spot.fromNode]!.seatWidth, seating[spot.node]!.seatWidth, p) / Math.max(1, base);
  if (!works(spot.fromNode) && !works(spot.node)) {
    // Down from the seat, across below the others, and up to the new seat.
    const lower = Math.max(ay, by);
    const plate = layout.plates[spot.node]!;
    const low = aisle(layout, spot.node, lower, lower + (plate.y + plate.height - lower) * 0.6);
    spot.x = bend(ax, ax, bx, bx, p);
    spot.y = bend(ay, low, low, by, p);
    return;
  }
  if (layout.phone) {
    // Through the rows, and into a place from below its people.
    const placeAt = works(spot.fromNode) ? spot.node : spot.fromNode;
    const plate = layout.plates[placeAt]!;
    const door = plate.y + plate.height + layout.seating[placeAt]!.seatHeight;
    const side = lane * map.width * 0.12;
    if (works(placeAt)) {
      const out = Math.min(map.x + map.width - 8, Math.max(ax, bx) + 24 + side);
      spot.x = bend(ax, out, out, bx, p);
      spot.y = mix(ay, by, p);
    } else if (works(spot.fromNode)) {
      spot.x = bend(ax, ax + side, bx, bx, p);
      spot.y = bend(ay, mix(ay, door, 0.5), door, by, p);
    } else {
      spot.x = bend(ax, ax, bx + side, bx, p);
      spot.y = bend(ay, door, mix(by, door, 0.5), by, p);
    }
    return;
  }
  const lanes = map.y + map.height / 2 + lane * map.height * 0.33;
  const [placeNode, placeY] = works(spot.fromNode) ? [spot.node, by] : [spot.fromNode, ay];
  const inAisle = works(placeNode) ? lanes : aisle(layout, placeNode, placeY, lanes);
  // Never higher than the country, because the words stand above it.
  const crossY = Math.max(inAisle, map.y);
  const crossX = map.x + map.width * (0.5 + lane * 0.06);
  const throughCountry = (crossX - ax) * (bx - crossX) > 0;
  if (throughCountry) {
    const middle = (crossX - ax) / (bx - ax);
    const [node, seatX, seatY, s] =
      p < middle
        ? [spot.fromNode, ax, ay, 1 - p / middle]
        : [spot.node, bx, by, (p - middle) / (1 - middle)];
    // At work straight to the seat. In a place along the aisle, then up, and as fast at the crossing as on its other side.
    spot.x = works(node)
      ? mix(ax, bx, p)
      : bend(crossX, mix(crossX, seatX, 1 / 3), seatX, seatX, s);
    spot.y = works(node) ? mix(crossY, seatY, smooth(s)) : bend(crossY, crossY, inAisle, seatY, s);
    return;
  }
  // From one row of work to another: out to the edge of the country and back.
  const outX = map.x + map.width * (0.12 + 0.1 * lane);
  const q = 1 - p;
  spot.x = q ** 3 * ax + 3 * q * p * outX + p ** 3 * bx;
  spot.y = mix(ay, by, smooth(p));
}

/** After a scrub everyone has a seat. As the play goes on, those who sit move over and those on the way appear there. */
export function riseFrom(
  layout: StageLayout,
  node: number,
  seat: number,
  rest: number,
  spot: Spot,
): void {
  if (rest >= 1) {
    spot.doing = 'stand';
    spot.node = node;
    spot.seat = seat;
    return;
  }
  const risen = smooth(1 - rest);
  if (spot.doing === 'walk') {
    spot.risen = risen;
    spot.restNode = node;
    spot.restSeat = seat;
    return;
  }
  if (spot.node !== node) {
    // It got up and sat down again within the blink of an eye.
    spot.doing = 'fade';
    spot.fromNode = node;
    spot.fromSeat = seat;
    spot.progress = risen;
    return;
  }
  if (spot.doing === 'stand' && spot.seat === seat) {
    return;
  }
  const [ax, ay] = seatAt(layout, node, seat);
  const [bx, by] = spot.doing === 'slide' ? [spot.x, spot.y] : seatAt(layout, node, spot.seat);
  spot.doing = 'slide';
  spot.x = mix(ax, bx, risen);
  spot.y = mix(ay, by, risen);
}
