import { beforeAll, describe, expect, test } from 'vitest';
import { GROUP_IDS, nodeIndex } from '../contract';
import type { Run } from '../contract';
import { scenarioFor } from '../curves/useScenario';
import { STORIES } from '../curves/stories';
import { exampleHost } from '../engine/example';
import { findMoments, momentAt, pickMoments } from './captions';

let runs: Run[];

beforeAll(async () => {
  const host = exampleHost();
  runs = await Promise.all(
    STORIES.map(({ draft }) =>
      host.run(scenarioFor('USA', { draft, outputKept: 0.8, benefits: 1 })),
    ),
  );
});

describe('captions', () => {
  test('every story has something to say, in short sentences', () => {
    for (const run of runs) {
      const found = findMoments(run);
      // Where new jobs come in time, one sentence may be all there is to say.
      expect(found.length).toBeGreaterThan(0);
      for (const { text, entry } of found) {
        expect(text.split(' ').length, text).toBeLessThanOrEqual(16);
        expect(text).toMatch(/\.$/);
        expect(text).not.toMatch(/unrest|crime|die/i);
        expect(entry).toBeGreaterThan(0);
        expect(entry).toBeLessThanOrEqual(run.months);
      }
    }
  });

  test('each has 4 seconds at the chosen speed, and there are never more than ten', () => {
    for (const run of runs) {
      for (const speed of [1, 3, 12]) {
        const picked = pickMoments(findMoments(run), speed);
        expect(picked.length).toBeLessThanOrEqual(10);
        picked.slice(1).forEach(({ entry }, k) => {
          expect(entry - picked[k]!.entry).toBeGreaterThanOrEqual(4 * speed);
        });
        // On the screen itself, not only from one start to the next. At the end of the run the last one stays.
        for (const moment of picked) {
          let shown = 0;
          while (momentAt(picked, moment.entry + shown, speed) === moment && shown < 200) {
            shown += 1;
          }
          const atEnd = moment.entry + shown > run.months;
          expect(atEnd || shown >= 4 * speed, moment.text).toBe(true);
        }
      }
    }
  });

  test('a group is only said to have lost people when it has', () => {
    for (const run of runs) {
      for (const { text, entry, mark } of findMoments(run)) {
        const part = { '10%': 0.9, '25%': 0.75, half: 0.5 }[
          /lost more than (.*) of its people/.exec(text)?.[1] ?? ''
        ];
        if (part !== undefined) {
          const row = run.people[nodeIndex(mark.id as (typeof GROUP_IDS)[number])]!;
          expect(row[entry]!).toBeLessThanOrEqual(row[0]! * part);
          expect(row[entry - 1]!).toBeGreaterThan(row[0]! * part);
        }
      }
    }
  });

  test('worry about jobs is spoken of only while it is high', () => {
    const told = runs.flatMap(run =>
      findMoments(run)
        .filter(({ text }) => text.includes('fear for their jobs'))
        .map(({ entry, until }) => ({ worry: run.metrics.worry.values, entry, until: until! })),
    );
    expect(told.length).toBeGreaterThan(0);
    for (const { worry, entry, until } of told) {
      expect(worry[entry]).toBeGreaterThanOrEqual(0.15);
      expect(worry[entry - 1]).toBeLessThan(0.15);
      // Still clearly more than before.
      expect(worry[Math.min(until, worry.length - 1)]).toBeGreaterThanOrEqual(0.05);
    }
  });

  test('a run in which nothing happens says nothing', () => {
    const [run] = runs;
    const still = (values: Float64Array) => values.map(() => values[0]!);
    const calm: Run = {
      ...run!,
      people: run!.people.map(still),
      flows: [],
      informal: still(run!.informal),
      groups: Object.fromEntries(
        GROUP_IDS.map(id => [id, { pay: still(run!.groups[id].pay) }]),
      ) as Run['groups'],
      metrics: Object.fromEntries(
        Object.entries(run!.metrics).map(([id, series]) => [
          id,
          { ...series, values: series.values.map(() => series.baseline) },
        ]),
      ) as Run['metrics'],
    };
    expect(findMoments(calm)).toEqual([]);
  });

  test('people are only said to stay without work when all losses are over and they do', () => {
    let said = 0;
    for (const run of runs) {
      const without = (entry: number) =>
        run.people[nodeIndex('benefits')]![entry]! + run.people[nodeIndex('noIncome')]![entry]!;
      const lost = run.metrics.jobsLostShock.values;
      for (const { text, entry } of findMoments(run)) {
        if (text.includes('stay without work')) {
          said += 1;
          expect(lost[run.months]! / lost[entry]!).toBeCloseTo(1, 4);
          expect(without(run.months)).toBeGreaterThanOrEqual(
            Math.max(...Array.from({ length: run.months + 1 }, (_, k) => without(k))) / 2,
          );
        }
      }
    }
    expect(said).toBeGreaterThan(0);
  });

  test('nobody hears of benefits running out while fewer people are out of work than at the start', () => {
    const [run] = runs;
    const start = run!.metrics.employed.baseline * 0.03;
    /** Benefits end for most of them, while `others` tells how many are out of work without any. */
    const says = (others: (entry: number) => number) => {
      const people = [...run!.people];
      people[nodeIndex('benefits')] = run!.people[0]!.map(
        (_, k) => start * Math.max(0.5, 1 - k / 100),
      );
      people[nodeIndex('noIncome')] = run!.people[0]!.map((_, k) => others(k));
      // Whoever took informal work lost their job too, and here nobody did.
      const informal = run!.informal.map(() => 0);
      return findMoments({ ...run!, people, informal }).find(({ text }) =>
        text.startsWith('Benefits run out'),
      );
    };
    expect(says(() => start * 0.9)).toBeUndefined();
    const more = says(k => start * (0.9 + k / 100));
    expect(more?.entry).toBeGreaterThan(5);
  });

  test('informal work is no news while fewer people are out of work than at the start', () => {
    const [run] = runs;
    const informal = run!.informal.map((_, k) =>
      k < 24 ? 0 : run!.metrics.employed.baseline * 0.006,
    );
    const people = [...run!.people];
    for (const id of ['benefits', 'noIncome'] as const) {
      const start = run!.people[nodeIndex(id)]![0]!;
      people[nodeIndex(id)] = run!.people[nodeIndex(id)]!.map((_, k) =>
        k < 12 ? start : start * 0.2,
      );
    }
    const texts = findMoments({ ...run!, people, informal }).map(({ text }) => text);
    expect(texts.filter(text => text.includes('informal'))).toEqual([]);
  });

  test('informal work is spoken of once a tenth of those who lost their job live from it', () => {
    const [run] = runs;
    const start = run!.metrics.employed.baseline;
    /** So many lost their job from month 24 on, and this part of them took informal work. */
    const speaks = (lost: number, part: number) =>
      findMoments({
        ...run!,
        informal: run!.informal.map((_, k) => (k < 24 ? 0 : start * lost * part)),
        metrics: {
          ...run!.metrics,
          employed: {
            ...run!.metrics.employed,
            values: run!.informal.map((_, k) => (k < 24 ? start : start * (1 - lost * (1 - part)))),
          },
        },
      }).filter(({ text }) => text.includes('informal'));
    // As in the United States: more than half a percent of the workers, but few of those who lost their job.
    expect(speaks(0.18, 0.035)).toEqual([]);
    expect(speaks(0.01, 0.4)).toEqual([]);
    expect(speaks(0.18, 0.35)).toMatchObject([
      { entry: 24, text: 'Some people who lost their job here take informal work, for less pay.' },
    ]);
    expect(speaks(0.1, 0.85).map(({ text }) => text)).toEqual([
      'Most people who lost their job here take informal work, for less pay.',
    ]);
  });

  test('no sentence stands beside a number that says something else', () => {
    let checked = 0;
    for (const run of runs) {
      const { consumption, gdp } = run.metrics;
      for (const speed of [1, 3, 12]) {
        const picked = pickMoments(findMoments(run), speed);
        for (let entry = 0; entry <= run.months; entry += 1) {
          const { text = '', figure } = momentAt(picked, entry, speed) ?? {};
          const said = /(?:over|more than) (\d+)% (?:less|more|lower)/.exec(text)?.[1];
          if (said !== undefined && figure) {
            const change =
              figure.of === 'pay'
                ? run.groups[figure.id].pay[entry]! / run.groups[figure.id].pay[0]!
                : figure.id === 'gdp'
                  ? gdp.values[entry]! / gdp.baseline
                  : consumption.values[entry]! / consumption.baseline;
            expect(Math.abs(change - 1) * 100, text).toBeGreaterThanOrEqual(Number(said) - 1e-6);
            expect(change > 1, text).toBe(text.includes('% more than without'));
            checked += 1;
          }
        }
      }
    }
    expect(checked).toBeGreaterThan(20);
  });

  test('a sentence that can wait comes once there is room, if it is still true', () => {
    const [one] = findMoments(runs[0]!);
    const early = { ...one!, entry: 2, until: 200, weight: 10 };
    const next = { ...one!, entry: 5, until: 40, weight: 9 };
    expect(pickMoments([early, next], 3)).toEqual([early]);
    const waits = { ...next, canWait: true } as const;
    expect(pickMoments([early, waits], 3)).toEqual([early, { ...waits, entry: 14 }]);
    expect(pickMoments([early, { ...waits, until: 25 }], 3)).toEqual([early]);
  });

  test('the caption is the last moment before the month', () => {
    const picked = pickMoments(findMoments(runs[0]!), 3);
    const [one, two] = picked;
    expect(momentAt(picked, 0, 3)).toBeNull();
    expect(momentAt(picked, two!.entry, 3)).toBe(two);
    expect(momentAt(picked, two!.entry - 1, 100)).toBe(one);
    expect(momentAt([one!, { ...two!, entry: one!.entry + 60 }], one!.entry + 25, 3)).toBeNull();
    // What lasts may stay at the end of the run, an event may not.
    const lasting = { ...one!, until: 200 };
    expect(momentAt([lasting], one!.entry + 60, 3)).toBe(lasting);
    expect(momentAt([lasting], 201, 3)).toBeNull();
    expect(momentAt([one!], one!.entry + 60, 3)).toBeNull();
  });
});
