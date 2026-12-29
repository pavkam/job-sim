import { beforeAll, describe, expect, test } from 'vitest';
import { emptyScenario, GROUP_IDS, NODE_COUNT } from '../contract';
import type { GroupId, Run, Taxonomy } from '../contract';
import { toShocks } from '../curves/shape';
import { STORIES } from '../curves/stories';
import { exampleHost } from '../engine/example';
import { LAST_STEPS_MONTHS, restAt } from './choreography';
import { seatAt } from './layout';
import { legAt, newSpot, place } from './moment';
import { teamsOf } from './open';
import { castFor, openCast } from './scene';
import type { Cast } from './scene';

let taxonomy: Taxonomy;
const runs: Run[] = [];

beforeAll(async () => {
  const host = exampleHost();
  taxonomy = host.taxonomy();
  for (const { draft } of [STORIES[0]!, STORIES[5]!]) {
    runs.push(
      await host.run({
        ...emptyScenario('USA', draft.from, draft.to),
        groups: toShocks(draft),
        lossesWithin: 'exposure',
      }),
    );
  }
});

const picture = ({ plan, layout }: Cast, time: number) =>
  Array.from({ length: plan.figures }, (_, figure) => {
    const spot = newSpot();
    place(plan, layout, figure, legAt(plan, figure, time, plan.legs[figure]!), time, spot);
    return spot;
  });

const eachGroup = (check: (id: GroupId, run: Run, closed: Cast, open: Cast) => void) => {
  for (const run of runs) {
    const closed = castFor(run, 1440, 608);
    for (const id of GROUP_IDS) {
      check(id, run, closed, openCast(closed, id, teamsOf(run, taxonomy.occupations, id)));
    }
  }
};

describe('a group opened into its occupations', () => {
  test('has the largest ones and everyone else, who add up to the group', () => {
    for (const run of runs) {
      GROUP_IDS.forEach((id, g) => {
        const teams = teamsOf(run, taxonomy.occupations, id);
        expect(teams.length).toBeLessThanOrEqual(6);
        for (const month of [0, 50, run.months]) {
          const sum = teams.reduce((all, { people }) => all + people[month]!, 0);
          expect(sum).toBe(run.people[g]![month]);
        }
      });
    }
  });

  test('everyone else on the stage stays exactly where they are, at every moment', () => {
    const moved: string[] = [];
    eachGroup((id, run, closed, open) => {
      const g = GROUP_IDS.indexOf(id);
      for (let time = 0.35; time <= run.months + LAST_STEPS_MONTHS; time += 23.3) {
        const [before, after] = [picture(closed, time), picture(open, time)];
        before.forEach((old, figure) => {
          const now = after[figure]!;
          const same =
            old.node === g
              ? now.node >= NODE_COUNT && (old.doing !== 'walk' || now.progress === old.progress)
              : now.node === old.node &&
                now.seat === old.seat &&
                now.doing === old.doing &&
                now.progress === old.progress;
          if (!same) {
            moved.push(`${id} at ${time}: ${figure}`);
          }
        });
      }
    });
    expect(moved).toEqual([]);
  });

  test('two people never share a seat, and rows have hardly any holes', () => {
    eachGroup((id, run, _, open) => {
      const holes: number[] = [];
      for (let time = 0; time <= run.months + LAST_STEPS_MONTHS; time += 3.7) {
        const seats = open.plan.startSeats.map((): number[] => []);
        picture(open, time).forEach(({ doing, node, seat }) => {
          if (doing !== 'walk') {
            seats[node]!.push(seat);
          }
        });
        seats.slice(NODE_COUNT).forEach(taken => {
          expect(new Set(taken).size).toBe(taken.length);
          holes.push(Math.max(-1, ...taken) + 1 - taken.length);
        });
      }
      expect(holes.reduce((a, b) => a + b) / holes.length, id).toBeLessThan(0.3);
    });
  });

  test('the figures of each occupation stay close to its people', () => {
    eachGroup((id, run, { peoplePerFigure }, open) => {
      const teams = teamsOf(run, taxonomy.occupations, id);
      for (let month = 0; month <= run.months; month += 24) {
        const here = new Array<number>(teams.length).fill(0);
        const { node } = restAt(open.plan, month);
        node.forEach(at => at >= NODE_COUNT && (here[at - NODE_COUNT]! += 1));
        teams.forEach(({ people }, k) => {
          expect(Math.abs(here[k]! - people[month]! / peoplePerFigure), `${id} ${k}`).toBeLessThan(
            4,
          );
        });
      }
    });
  });

  test('nobody leaves before having arrived', () => {
    eachGroup((_, _run, _closed, { plan }) => {
      for (let figure = 0; figure < plan.figures; figure += 1) {
        for (let leg = plan.legs[figure]! + 1; leg < plan.legs[figure + 1]!; leg += 1) {
          expect(plan.depart[leg]!).toBeGreaterThanOrEqual(plan.arrive[leg - 1]! - 1e-4);
        }
      }
    });
  });

  test.each([
    [1440, 608],
    [1920, 760],
    [1280, 504],
  ])('everyone and every word has room at %i x %i', (width, height) => {
    for (const run of runs) {
      const closed = castFor(run, width, height);
      for (const id of GROUP_IDS) {
        const { layout, plan } = openCast(closed, id, teamsOf(run, taxonomy.occupations, id));
        const { words, rule } = layout.opened!;
        words.forEach(({ height: room }) => expect(room).toBeGreaterThanOrEqual(33));
        expect(layout.seating[NODE_COUNT]!.seatWidth, id).toBeGreaterThan(
          closed.layout.seatWidth * 0.75,
        );
        const card = layout.plates[GROUP_IDS.indexOf(id)]!;
        expect(rule.y + rule.height).toBeLessThanOrEqual(card.y + card.height + 0.01);
        plan.mostSeats.forEach((most, node) => {
          if (node < GROUP_IDS.length || node >= NODE_COUNT) {
            const plate = layout.plates[node]!;
            for (let seat = 0; seat < most; seat += 1) {
              const [x, y] = seatAt(layout, node, seat);
              expect(x).toBeGreaterThan(plate.x);
              expect(x).toBeLessThan(plate.x + plate.width);
              expect(y).toBeGreaterThan(plate.y);
              expect(y).toBeLessThanOrEqual(plate.y + plate.height + 0.01);
            }
          }
        });
        expect(layout.plates[7]!.y + layout.plates[7]!.height).toBeLessThanOrEqual(layout.unitY);
      }
    }
  });
});
