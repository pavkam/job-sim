/** The months of a world that are handed on before the last one is worked out. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { emptyScenario, WORLD, type Scenario, type WorldRun } from '../contract';
import { createSimulator, type Port, type PortEvents } from './client';
import { openLibrary } from './data/library';
import type { Request, Response } from './messages';
import { beginRun } from './model/run';
import { byGroup } from './proofs/cases';
import { TAXONOMY } from './taxonomy';
import { beginWorld } from './world';

const library = openLibrary(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);

/** Three hard years: with unrest, long unemployment and countries outside the range of the model. */
const SCENARIO: Scenario = {
  ...emptyScenario(WORLD, 2027, 2030),
  groups: byGroup(() => ({ lost: [0.1, 0.1, 0.1], created: [0, 0.02, 0.02], pay: [1, 1, 1] })),
};
const MONTHS = 36;

/** Every list of months in it, by its place, as the first months of the whole one have it. */
function firstMonths(value: unknown, entries: number, countries: number): unknown {
  if (value instanceof Float32Array) {
    // One list after another, a country each.
    const all = value.length / countries;
    return Array.from({ length: countries }, (_, c) => [
      ...value.slice(c * all, c * all + entries),
    ]);
  }
  if (value instanceof Float64Array) {
    return [...value.slice(0, entries)];
  }
  if (Array.isArray(value)) {
    return value.map(one => firstMonths(one, entries, countries));
  }
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(
      Object.entries(value).map(([key, one]) => [key, firstMonths(one, entries, countries)]),
    );
  }
  return value;
}

/** What is told in months instead of listed by month: only what has begun by then, and it lasts no longer. */
function begunBy(world: WorldRun, months: number) {
  const started = <T extends { readonly from: number }>(one: T | undefined) =>
    one && one.from <= months ? one : undefined;
  const { beyond, beyondAll, beyondStudies } = world.total;
  return {
    unrest: world.unrest.map(times =>
      times
        .filter(({ from }) => from <= months)
        .map(({ from, to }) => ({ from, to: Math.min(to, months) })),
    ),
    beyond: world.beyond.map(started),
    total: [
      started(beyond),
      (beyondAll ?? []).filter(started),
      (beyondStudies ?? []).filter(started),
    ],
  };
}

describe('the first months of a world', () => {
  it('are those of the whole one, and taking them changes nothing in it', async () => {
    const [effects, countries] = await Promise.all([library.effects(), library.all()]);
    const begin = () =>
      beginWorld(SCENARIO, countries, (country, scenario, abroad) =>
        beginRun(country, scenario, effects, TAXONOMY, abroad),
      );
    const [undisturbed, work] = [begin(), begin()];
    const parts: WorldRun[] = [];
    for (let month = 1; month <= MONTHS; month++) {
      undisturbed.step(month);
      work.step(month);
      if (month === 12 || month === 24) {
        parts.push(work.part(month));
      }
    }
    const whole = work.finish();
    const other = undisturbed.finish();
    expect(whole.world).toEqual(other.world);
    expect(whole.abroad).toEqual(other.abroad);
    // What is kept holds each country's bank too, which is a rule and not a number. What the countries told are numbers.
    expect(whole.kept.told).toEqual(other.kept.told);
    expect(whole.world.unrest.flat().length).toBeGreaterThan(0);

    for (const part of parts) {
      const { months } = part.total;
      const lists = ({ series, informal, total }: WorldRun) => {
        const { people, metrics, groups, fifths, unrestRange, longOut, occupations, sectors } =
          total;
        return firstMonths(
          {
            series,
            informal,
            people,
            metrics,
            groups,
            fifths,
            unrestRange,
            longOut,
            occupations,
            sectors,
          },
          months + 1,
          countries.length,
        );
      };
      expect(part.total.longOut).toHaveLength(months + 1);
      expect(part.total.scenario).toBe(SCENARIO);
      expect(lists(part)).toEqual(lists(whole.world));
      expect(begunBy(part, months)).toEqual(begunBy(whole.world, months));
      for (const { from, to, people } of part.total.flows) {
        const same = whole.world.total.flows.find(flow => flow.from === from && flow.to === to);
        expect(people).toEqual(same?.people.slice(0, months + 1));
      }
    }
  });
});

describe('who hears of them', () => {
  /** A worker that says what the test tells it to. */
  function stand() {
    const asked: Request[] = [];
    let hear: (event: PortEvents['message']) => void = () => undefined;
    const port: Port = {
      postMessage: request => asked.push(request),
      addEventListener: (type, listener) => {
        if (type === 'message') {
          hear = listener;
        }
      },
      terminate: () => undefined,
    };
    return { asked, say: (data: Response) => hear({ data }), simulator: createSimulator(port) };
  }
  const months = (count: number) => ({ total: { months: count } }) as unknown as WorldRun;

  it('everyone who asks for the same world, also later, but nobody after a cancel', async () => {
    const { asked, say, simulator } = stand();
    const [first, late, never] = [vi.fn(), vi.fn(), vi.fn()];
    const answer = simulator.world(SCENARIO, undefined, first);
    const { id } = asked[0]!;
    say({ id, part: months(12) });
    void simulator.world(SCENARIO, undefined, late);
    expect(asked).toHaveLength(1);
    expect(late).toHaveBeenLastCalledWith(months(12));
    say({ id, part: months(36) });
    expect(first.mock.calls).toEqual([[months(12)], [months(36)]]);
    expect(late).toHaveBeenLastCalledWith(months(36));

    simulator.cancel(SCENARIO);
    say({ id, part: months(108) });
    expect(first).toHaveBeenCalledTimes(2);
    await expect(answer).resolves.toBeUndefined();

    const other = { ...SCENARIO, to: 2031 };
    void simulator.world(other, undefined, never);
    say({ id, part: months(108) });
    expect(never).not.toHaveBeenCalled();
  });
});
