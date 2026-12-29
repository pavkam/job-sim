import { beforeAll, describe, expect, test } from 'vitest';
import { toShocks } from '../curves/shape';
import { FIRST_STORY } from '../curves/stories';
import { emptyScenario, GROUP_IDS, NODE_COUNT, nodeIndex, trackFigures } from '../contract';
import type { FigureTrack, Run } from '../contract';
import { exampleHost } from '../engine/example';
import { choreograph, LAST_STEPS_MONTHS, restAt } from './choreography';
import type { Choreography } from './choreography';
import { StageClock } from './clock';
import { LEAST_SEAT, layOut, packRows, seatAt, withPassage } from './layout';
import type { StageLayout } from './layout';
import { legAt, newSpot, place, riseFrom } from './moment';
import { bandAround, extentOf, rangeInWords } from './ranges';
import { castFor } from './scene';
import { oddsWords } from './words';

let run: Run;
let plan: Choreography;
let layout: StageLayout;
let peoplePerFigure: number;

beforeAll(async () => {
  const { draft } = FIRST_STORY;
  run = await exampleHost().run({
    ...emptyScenario('USA', draft.from, draft.to),
    groups: toShocks(draft),
  });
  ({ plan, layout, peoplePerFigure } = castFor(run, 1440, 608));
});

function picture(time: number) {
  return Array.from({ length: plan.figures }, (_, figure) => {
    const spot = newSpot();
    place(plan, layout, figure, legAt(plan, figure, time, plan.legs[figure]!), time, spot);
    if (spot.doing === 'stand' || spot.doing === 'fade') {
      [spot.x, spot.y] = seatAt(layout, spot.node, spot.seat);
    }
    return spot;
  });
}
const isFine = (node: number) => node >= GROUP_IDS.length + 4;
const bySeat = (node: number, seat: number) => node * 10_000 + seat;

describe('people and seats', () => {
  test('two people never have the same seat', () => {
    for (let month = 0; month <= run.months + LAST_STEPS_MONTHS; month += 0.7) {
      const seats = picture(month)
        .filter(({ doing }) => doing !== 'walk')
        .map(({ node, seat }) => bySeat(node, seat));
      expect(new Set(seats).size).toBe(seats.length);
    }
  });

  test('rows and places have no holes, except for moments when nobody is free to slide over', () => {
    const holes: number[] = [];
    for (let month = 0; month <= run.months + LAST_STEPS_MONTHS; month += 0.7) {
      const seats: number[][] = Array.from({ length: NODE_COUNT }, () => []);
      picture(month).forEach(({ doing, node, seat }) => {
        if (doing !== 'walk') {
          seats[node]!.push(seat);
        }
      });
      seats.forEach((taken, node) => {
        if (!isFine(node)) {
          holes.push(Math.max(-1, ...taken) + 1 - taken.length);
        }
      });
    }
    expect(holes.reduce((a, b) => a + b) / holes.length).toBeLessThan(0.1);
    expect(Math.max(...holes)).toBeLessThan(10);
    const end = picture(run.months + LAST_STEPS_MONTHS);
    expect(end.every(({ doing }) => doing === 'stand')).toBe(true);
  });

  test('after a scrub everyone sits, without gaps, and going back gives the same seats', () => {
    for (const month of [0, 40, 97, run.months]) {
      const { node, seat } = restAt(plan, month);
      const taken = Array.from(node, (n, figure) => bySeat(n, seat[figure]!)).sort((a, b) => a - b);
      const counts = new Array<number>(NODE_COUNT).fill(0);
      node.forEach(n => (counts[n]! += 1));
      expect(taken).toEqual(
        counts.flatMap((count, n) => Array.from({ length: count }, (_, k) => bySeat(n, k))),
      );
      counts.forEach((count, n) => expect(count).toBeLessThanOrEqual(plan.mostSeats[n]!));
      expect(restAt(plan, month)).toEqual({ node, seat });
    }
  });

  test('figures stay close to the exact counts', () => {
    const here = new Array<number>(NODE_COUNT).fill(0);
    picture(run.months + LAST_STEPS_MONTHS).forEach(({ node }) => (here[node]! += 1));
    GROUP_IDS.forEach((_, g) => {
      const exact = run.people[g]!.at(-1)! / peoplePerFigure;
      expect(Math.abs(here[g]! - exact)).toBeLessThan(6);
    });
  });

  test('a place that fills looks as full while it plays as the count beside it says', () => {
    for (const id of ['noIncome', 'leftWorkforce'] as const) {
      const node = nodeIndex(id);
      for (let month = 12; month <= run.months; month += 12) {
        const seated = picture(month).filter(spot => spot.node === node && spot.doing !== 'walk');
        const exact = run.people[node]![month]! / peoplePerFigure;
        expect(seated.length).toBeGreaterThan(exact * 0.6 - 3);
      }
    }
  });

  test('nobody leaves before having arrived', () => {
    for (let figure = 0; figure < plan.figures; figure += 1) {
      for (let leg = plan.legs[figure]! + 1; leg < plan.legs[figure + 1]!; leg += 1) {
        expect(plan.depart[leg]!).toBeGreaterThanOrEqual(plan.arrive[leg - 1]! - 1e-4);
      }
    }
  });

  test('a place at rest has no holes, and who came first leaves first', () => {
    const months = 60;
    const work = 0;
    const benefits = GROUP_IDS.length;
    const moves = [
      { month: 1, from: work, to: benefits, count: 30 },
      { month: 20, from: benefits, to: work, count: 10 },
    ];
    const offsets = new Uint32Array(months + 2);
    const all = moves.flatMap(({ count, ...move }) => Array.from({ length: count }, () => move));
    for (let m = 1; m < offsets.length; m += 1) {
      offsets[m] = all.filter(({ month }) => month < m).length;
    }
    const rest = choreograph({
      origin: new Uint8Array(40),
      offsets,
      from: Uint8Array.from(all, ({ from }) => from),
      to: Uint8Array.from(all, ({ to }) => to),
    } as FigureTrack);
    const seats: number[][] = [[], []];
    const firstLeft = new Set<number>();
    for (let figure = 0; figure < 40; figure += 1) {
      const last = rest.legs[figure + 1]! - 1;
      const moved = last >= rest.legs[figure]!;
      const node = moved ? rest.toNode[last]! : rest.startNode[figure]!;
      seats[node === benefits ? 1 : 0]!.push(moved ? rest.toSeat[last]! : rest.startSeat[figure]!);
      if (moved && node === work) {
        firstLeft.add(figure);
      }
    }
    seats.forEach(taken =>
      expect(taken.sort((a, b) => a - b)).toEqual(Array.from(taken, (_, seat) => seat)),
    );
    expect(firstLeft.size).toBeGreaterThanOrEqual(10);
  });

  test('the same run gives the same walk', () => {
    expect(choreograph(trackFigures(run, peoplePerFigure))).toEqual(
      choreograph(trackFigures(run, peoplePerFigure)),
    );
  });
});

describe('moving', () => {
  test('nobody jumps from one frame to the next', () => {
    const step = 0.05;
    const longest = layout.width * 1.5 * (step / 4) * 1.6;
    let furthest = 0;
    let before = picture(60);
    for (let time = 60 + step; time < 72; time += step) {
      const after = picture(time);
      after.forEach((spot, figure) => {
        const old = before[figure]!;
        if (spot.doing !== 'fade' && old.doing !== 'fade') {
          furthest = Math.max(furthest, Math.hypot(spot.x - old.x, spot.y - old.y));
        }
      });
      before = after;
    }
    expect(furthest).toBeGreaterThan(0);
    expect(furthest).toBeLessThan(longest);
  });

  test('going back shows the same picture', () => {
    const near = new Int32Array(plan.figures);
    const cursor = (time: number) => {
      for (let figure = 0; figure < plan.figures; figure += 1) {
        near[figure] = legAt(plan, figure, time, near[figure]!);
      }
      return near.slice();
    };
    const first = cursor(80);
    cursor(200);
    cursor(3);
    expect(cursor(80)).toEqual(first);
  });

  test('walkers go around the people who stand in a place', () => {
    const { plan: many, layout: wide } = castFor(run, 1920, 760);
    let walkers = 0;
    let through = 0;
    let arriving = 0;
    for (let time = 0; time <= run.months; time += 0.7) {
      const spots = Array.from({ length: many.figures }, (_, figure) => {
        const spot = newSpot();
        place(many, wide, figure, legAt(many, figure, time, many.legs[figure]!), time, spot);
        return spot;
      });
      const standing = spots
        .filter(({ doing, node }) => doing === 'stand' && node >= GROUP_IDS.length && !isFine(node))
        .map(({ node, seat }) => seatAt(wide, node, seat));
      for (const { doing, x, y, fromNode } of spots) {
        if (doing === 'walk') {
          walkers += 1;
          if (standing.some(([a, b]) => Math.abs(a - x) < 4 && Math.abs(b - y) < 6)) {
            through += 1;
            arriving += Number(fromNode < GROUP_IDS.length);
          }
        }
      }
    }
    expect(walkers).toBeGreaterThan(500);
    expect(arriving / walkers).toBeLessThan(0.01);
    // Whoever came first leaves first, and has to get past the others. Straight ways would make this 0.1.
    expect(through / walkers).toBeLessThan(0.06);
  });

  test('while the list of answers is open, nobody walks across its words', () => {
    const wide = layOut(1440, 600, plan, { pill: true });
    const open = withPassage(wide, { below: 92, open: true });
    const { middle } = wide;
    const list = {
      left: middle.x,
      right: middle.x + middle.width,
      top: middle.y,
      bottom: open.passage!.y - 30,
    };
    let walkers = 0;
    let across = 0;
    for (let time = 1; time < run.months; time += 3.3) {
      for (let figure = 0; figure < plan.figures; figure += 1) {
        const leg = legAt(plan, figure, time, plan.legs[figure]!);
        const spot = newSpot();
        place(plan, open, figure, leg, time, spot);
        if (spot.doing === 'walk') {
          walkers += 1;
          across += Number(
            spot.x > list.left && spot.x < list.right && spot.y > list.top && spot.y < list.bottom,
          );
        }
      }
    }
    expect(walkers).toBeGreaterThan(200);
    expect(across).toBe(0);
  });

  test('people stand on the stage of every tablet, and nothing lies on the rows', () => {
    for (const [width, height] of [
      [641, 420],
      [720, 440],
      [768, 510],
      [834, 600],
      [1024, 396],
      [1024, 460],
    ] as const) {
      const cast = castFor(run, width, height);
      const rows = cast.layout.plates.slice(0, GROUP_IDS.length);
      expect(cast.plan.figures, `${width} x ${height}`).toBeGreaterThan(80);
      expect(rows[0]!.width).toBeGreaterThan(70);
      const right = rows[0]!.x + rows[0]!.width;
      expect(Math.min(...cast.layout.plates.slice(GROUP_IDS.length).map(({ x }) => x))).toBe(
        right + 48,
      );
      const last = rows.at(-1)!;
      expect(last.y + last.height).toBeLessThanOrEqual(cast.layout.unitY + 0.01);
    }
  });

  test('comparing in a low window leaves people on the stage, and the boxes inside it', () => {
    for (const [width, height] of [
      [1024, 432],
      [768, 440],
      [1366, 400],
      [1280, 372],
    ] as const) {
      const { plan: shown, layout } = castFor(run, width, height, { compared: true });
      expect(shown.figures, `${width} x ${height}`).toBeGreaterThan(150);
      const last = layout.plates.at(-1)!;
      expect(last.y + last.height).toBeLessThanOrEqual(height - 8 + 0.01);
    }
  });

  test('in a low window people stand in two rows before fewer of them are drawn', () => {
    // Germany with one figure for 200,000 people, on the stage of a window of 1366 x 650.
    const mostSeats = [4, 20, 22, 31, 39, 26, 61, 10, 28, 8, 8, 0, 0, 0];
    const { seat, rows } = packRows(
      { startSeats: mostSeats, mostSeats },
      { inner: 338, free: 304, least: 38 },
    );
    expect(seat).toBeGreaterThanOrEqual(LEAST_SEAT);
    expect(rows[6]).toBe(2);
  });

  test('on a low phone one row of small people is better than a few that stand for a million', () => {
    expect(castFor(run, 360, 330).plan.figures).toBeGreaterThan(150);
  });

  test('the way around the list begins and ends at the seats', () => {
    const open = withPassage(layOut(1440, 600, plan, { pill: true }), { below: 92, open: true });
    const leg = plan.walks.indexOf(1);
    const figure = plan.legs.findIndex((first, f) => first <= leg && leg < plan.legs[f + 1]!);
    const at = (progress: number) => {
      const spot = newSpot();
      const [depart, arrive] = [plan.depart[leg]!, plan.arrive[leg]!];
      place(plan, open, figure, leg, depart + (arrive - depart) * progress, spot);
      return [spot.x, spot.y];
    };
    const near = ([x, y]: readonly number[], [seatX, seatY]: readonly [number, number]) =>
      Math.hypot(x! - seatX, y! - seatY);
    expect(near(at(0.001), seatAt(open, plan.fromNode[leg]!, plan.fromSeat[leg]!))).toBeLessThan(1);
    expect(near(at(0.999), seatAt(open, plan.toNode[leg]!, plan.toSeat[leg]!))).toBeLessThan(1);
  });

  test('a run hurries through its quiet months, but only from its beginning', () => {
    const play = (clock: StageClock, ms: number) => {
      for (let passed = 0; passed < ms; passed += 16) {
        clock.advance(16);
      }
      return clock.now();
    };
    const from = new StageClock(200, { playing: true, quiet: 24 });
    expect(play(from, 1000)).toBeCloseTo(24, 0);
    play(from, 700);
    const slowed = from.now();
    expect(play(from, 1000) - slowed).toBeCloseTo(3, 0);
    from.seek(0);
    expect(play(from, 1000)).toBeCloseTo(3, 0);
    const calm = new StageClock(200, { playing: true, quiet: 24, calm: true });
    expect(calm.entry()).toBe(24);
    const pulled = new StageClock(200, { playing: true, quiet: 24 });
    pulled.seek(0);
    pulled.goOn();
    expect(play(pulled, 1000)).toBeCloseTo(3, 0);
    const still = new StageClock(200, { playing: true });
    expect(play(still, 1000)).toBeCloseTo(3, 0);
  });

  test('after a scrub, playing on brings everyone back to the play without a jump', () => {
    const clock = new StageClock(run.months, { speed: 'normal', playing: true });
    clock.seek(100);
    const rest = restAt(plan, 100);
    let before: { x: number; y: number }[] | null = null;
    for (let frame = 0; frame < 30; frame += 1) {
      const { time, rest: share } = clock.moment();
      const now = Array.from({ length: plan.figures }, (_, figure) => {
        const spot = newSpot();
        place(plan, layout, figure, legAt(plan, figure, time, plan.legs[figure]!), time, spot);
        if (share > 0) {
          riseFrom(layout, rest.node[figure]!, rest.seat[figure]!, share, spot);
        }
        const [x, y] =
          spot.doing === 'stand' ? seatAt(layout, spot.node, spot.seat) : [spot.x, spot.y];
        return { x, y, still: spot.doing === 'stand' || spot.doing === 'slide' };
      });
      now.forEach(({ x, y, still }, figure) => {
        const old = before?.[figure] as (typeof now)[number] | undefined;
        if (old && still && old.still) {
          expect(Math.hypot(x - old.x, y - old.y)).toBeLessThan(layout.width * 0.12);
        }
      });
      before = now;
      clock.advance(16);
    }
    expect(clock.moment().rest).toBe(0);
  });
});

describe('how sure', () => {
  test('only the part up to the nearer end is sure, and nothing if even the direction is open', () => {
    const range = { low: Float32Array.of(100, 60, 80), high: Float32Array.of(100, 90, 110) };
    const values = [100, 80, 95];
    expect(bandAround(values, 100, range, 1).sure).toEqual([100, 90, 100]);
    // Before the range is there, everything up to the line is filled.
    expect(bandAround(values, 100, undefined, 0).sure).toEqual(values);
    expect(bandAround(values, 100, range, 0).sure).toEqual(values);
    const half = bandAround(values, 100, range, 0.5);
    expect([half.low[1], half.high[1]]).toEqual([70, 85]);
  });

  test('a wide range never makes the line flat, and says so where it is cut', () => {
    const values = [100, 97, 94];
    const wide = extentOf(values, 100, { low: [100, 90, 60], high: [100, 99, 97] });
    expect((100 - 94) / (wide.high - wide.low)).toBeCloseTo(0.45);
    expect(wide).toMatchObject({ high: 100, cutLow: true, cutHigh: false });
    const narrow = extentOf(values, 100, { low: [100, 95, 92], high: [100, 99, 97] });
    expect(narrow).toEqual({ low: 92, high: 100, cutLow: false, cutHigh: false });
  });

  test('the filled part stays inside the chart, also without a range and with one that belongs to another run', () => {
    const values = [100, 97, 90];
    const none = undefined;
    const own = { low: Float32Array.of(100, 90, 40), high: Float32Array.of(100, 99, 96) };
    const foreign = { low: Float32Array.of(1, 1, 1), high: Float32Array.of(9, 9, 9) };
    for (const range of [none, own, foreign]) {
      const band = bandAround(values, 100, range, 1);
      const { low, high } = extentOf(values, 100, band);
      for (const drawn of [...values, ...band.sure, 100]) {
        expect(drawn).toBeGreaterThanOrEqual(low - 1e-9);
        expect(drawn).toBeLessThanOrEqual(high + 1e-9);
      }
    }
  });

  test('both ends in words', () => {
    const at = (low: number, high: number) =>
      rangeInWords({ low: Float32Array.of(low), high: Float32Array.of(high) }, 100, 0);
    expect(at(86, 96.5)).toBe('(3.5% to 14%)');
    expect(at(99, 104)).toBe('(−1% to 4%)');
    expect(at(100, 100)).toBe('');
  });
});

describe('words', () => {
  test('a chance reads as people would say it', () => {
    expect([0.0001, 0.0049, 0.013, 0.125, 0.5, 0.7, 0.99].map(oddsWords)).toEqual([
      'under 1 in 1,000',
      '1 in 200',
      '1 in 80',
      '1 in 8',
      '1 in 2',
      '7 in 10',
      'over 9 in 10',
    ]);
  });
});

describe('layout', () => {
  test.each([
    [1440, 608],
    [1920, 760],
    [1280, 508],
  ])('everyone fits on a plate at %i x %i, in readable size', (width, height) => {
    const cast = castFor(run, width, height);
    expect(cast.layout.seatWidth).toBeGreaterThanOrEqual(LEAST_SEAT);
    cast.plan.mostSeats.slice(0, 12).forEach((most, node) => {
      const plate = cast.layout.plates[node]!;
      for (let seat = 0; seat < most; seat += 1) {
        const [x, y] = seatAt(cast.layout, node, seat);
        expect(x).toBeGreaterThan(plate.x);
        expect(x).toBeLessThan(plate.x + plate.width);
        expect(y).toBeGreaterThan(plate.y);
        expect(y).toBeLessThanOrEqual(plate.y + plate.height + 0.01);
      }
    });
  });

  test('the same height for all rows keeps the seats equal', () => {
    expect(layOut(1440, 608, plan).seatWidth).toBe(layout.seatWidth);
  });
});
