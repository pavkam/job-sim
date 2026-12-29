import { beforeAll, describe, expect, test } from 'vitest';
import { emptyScenario, GROUP_IDS, NODE_COUNT } from '../contract';
import type { Run } from '../contract';
import { mapGroups, toShocks } from '../curves/shape';
import { STORIES } from '../curves/stories';
import { exampleHost } from '../engine/example';
import { LAST_STEPS_MONTHS } from './choreography';
import { LEAST_SEAT, seatAt } from './layout';
import { legAt, newSpot, place } from './moment';
import { FOOT, layOutPhone } from './phone';
import { castFor } from './scene';

let run: Run;
beforeAll(async () => {
  const { draft } = STORIES[0]!;
  run = await exampleHost().run({
    ...emptyScenario('USA', draft.from, draft.to),
    groups: toShocks(draft),
  });
});

describe('the stage on a phone', () => {
  // The browser's bars leave 760 on a common phone, 660 with a second bar and 540 on a small one.
  test.each([
    [390, 500],
    [430, 676],
    [390, 444],
    [360, 384],
    [320, 420],
  ])('everyone has a seat inside their plate at %i x %i', (width, height) => {
    const { layout, plan } = castFor(run, width, height);
    expect(layout.phone).toBe(true);
    expect(layout.seatWidth).toBeGreaterThanOrEqual(LEAST_SEAT);
    layout.plates.slice(0, NODE_COUNT - 2).forEach((plate, node) => {
      expect(plate.x).toBeGreaterThanOrEqual(0);
      expect(plate.x + plate.width).toBeLessThanOrEqual(width);
      expect(plate.y + plate.height).toBeLessThanOrEqual(height - FOOT + 0.1);
      for (let seat = 0; seat < plan.mostSeats[node]!; seat += 1) {
        const [x, y] = seatAt(layout, node, seat);
        expect(x).toBeGreaterThan(plate.x);
        expect(x).toBeLessThan(plate.x + plate.width);
        expect(y).toBeGreaterThan(plate.y + layout.heads[node]!);
        expect(y).toBeLessThanOrEqual(plate.y + plate.height + 0.01);
      }
    });
  });

  test.each([
    [390, 500],
    [360, 384],
    [320, 420],
  ])(
    'also when most jobs are gone, nobody without work stands outside at %i x %i',
    async (width, height) => {
      const empty = emptyScenario('USA', 2027, 2045);
      const gone = await exampleHost().run({
        ...empty,
        groups: mapGroups(id => ({
          ...empty.groups[id],
          lost: empty.groups[id].lost.map(() => 0.08),
        })),
      });
      const { layout, plan } = castFor(gone, width, height);
      expect(plan.mostSeats[GROUP_IDS.length + 1]).toBeGreaterThan(plan.figures * 0.4);
      for (let node = GROUP_IDS.length; node < GROUP_IDS.length + 4; node += 1) {
        const plate = layout.plates[node]!;
        const [, y] = seatAt(layout, node, Math.max(0, plan.mostSeats[node]! - 1));
        expect(y).toBeLessThanOrEqual(plate.y + plate.height + 0.01);
      }
    },
  );

  test('a box holds three in five of all people, the most that any ready-made scenario puts there', () => {
    for (const [width, height, figures] of [
      [390, 500, 49],
      [360, 384, 49],
      [320, 420, 37],
    ] as const) {
      const { plan } = castFor(run, width, height);
      const box = GROUP_IDS.length + 1;
      const mostSeats = plan.mostSeats.map((seats, node) =>
        node === box ? Math.ceil(figures * 0.6) : seats,
      );
      const layout = layOutPhone(width, height, { startSeats: plan.startSeats, mostSeats });
      const plate = layout.plates[box]!;
      const [, y] = seatAt(layout, box, mostSeats[box]! - 1);
      expect(y).toBeLessThanOrEqual(plate.y + plate.height + 0.01);
    }
  });

  test('walkers stay on the screen and go smoothly from seat to seat', () => {
    const { layout, plan } = castFor(run, 390, 500);
    const spot = newSpot();
    // One comparison at the end: hundreds of thousands of them take seconds on a busy computer.
    const seen = { left: Infinity, right: 0, top: Infinity, bottom: 0, step: 0 };
    for (let figure = 0; figure < plan.figures; figure += 1) {
      let last: { x: number; y: number } | undefined;
      for (let time = 0; time < run.months + LAST_STEPS_MONTHS; time += 0.1) {
        place(plan, layout, figure, legAt(plan, figure, time, plan.legs[figure]!), time, spot);
        if (spot.doing !== 'walk') {
          last = undefined;
          continue;
        }
        seen.left = Math.min(seen.left, spot.x);
        seen.right = Math.max(seen.right, spot.x);
        seen.top = Math.min(seen.top, spot.y);
        seen.bottom = Math.max(seen.bottom, spot.y);
        if (last) {
          seen.step = Math.max(seen.step, Math.hypot(spot.x - last.x, spot.y - last.y));
        }
        last = { x: spot.x, y: spot.y };
      }
    }
    expect(seen.left).toBeGreaterThan(0);
    expect(seen.right).toBeLessThan(390);
    expect(seen.top).toBeGreaterThan(0);
    expect(seen.bottom).toBeLessThan(500);
    expect(seen.step).toBeGreaterThan(0);
    expect(seen.step).toBeLessThan(60);
  });
});
