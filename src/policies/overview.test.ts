import { expect, test } from 'vitest';
import { emptyScenario } from '../contract';
import { toShocks } from '../curves/shape';
import { FIRST_STORY } from '../curves/stories';
import { exampleCountry, exampleRun } from '../engine/example';
import { directionUnsure, MEASURES, oneAtATime, scaleOf, table, worstEntry } from './overview';

const draft = FIRST_STORY.draft;
const scenario = { ...emptyScenario('USA', draft.from, draft.to), groups: toShocks(draft) };
const country = exampleCountry('USA');
const none = { id: 'none', name: 'Without any of them', run: exampleRun(country, scenario) };
const longer = {
  id: 'benefits',
  name: 'Longer, higher benefits',
  run: exampleRun(country, { ...scenario, benefits: 2 }),
};

test('the first row stands in plain numbers; every other row is its difference at the same month', () => {
  const entry = 60;
  const rows = table([none, longer], entry);
  expect(rows.map(row => row.answered.id)).toEqual(['none', 'benefits']);
  expect(rows[0]!.cells.every(cell => cell.change === undefined)).toBe(true);
  expect(rows[1]!.cells.map(cell => cell.measure.id)).toEqual(MEASURES.map(measure => measure.id));
  rows[1]!.cells.forEach((cell, k) => {
    expect(cell.change).toBeCloseTo(cell.value - rows[0]!.cells[k]!.value);
    expect(cell.text).toMatch(/^(the same|hardly any|[−+])/);
  });
  expect(rows[0]!.cells.map(cell => cell.text).join(' ')).not.toMatch(/NaN|undefined/);
});

test('the same run twice differs in nothing', () => {
  const rows = table([none, { ...none, id: 'again' }], 80);
  expect(rows[1]!.cells.map(cell => cell.text)).toEqual(MEASURES.map(() => 'the same'));
});

test('one scale per column puts no difference in the middle, and a range across it leaves the direction open', () => {
  const scale = scaleOf([-560_000, 120_000, -40_000]);
  expect(scale(0)).toBe(0.5);
  expect(scale(-560_000)).toBe(0);
  expect(scale(120_000)).toBeLessThan(1);
  expect(directionUnsure({ low: -3, high: 2 })).toBe(true);
  expect(directionUnsure({ low: -3, high: -1 })).toBe(false);
});

test('"the same" only where there is no difference; one that rounds to nothing is "hardly any"', () => {
  const nudged = {
    ...none,
    id: 'nudged',
    run: {
      ...none.run,
      metrics: {
        ...none.run.metrics,
        gdp: {
          ...none.run.metrics.gdp,
          values: none.run.metrics.gdp.values.map(value => value * (1 + 1e-5)),
        },
      },
    },
  };
  const economy = MEASURES.findIndex(measure => measure.id === 'economy');
  expect(table([none, nudged], 80)[1]!.cells[economy]!.text).toBe('hardly any');
  expect(table([none, { ...none, id: 'again' }], 80)[1]!.cells[economy]!.text).toBe('the same');
});

test('the table stands at the month in which most people are out of work without any answer', () => {
  const entry = worstEntry(none.run);
  const outOfWork = MEASURES[0]!;
  for (let k = 0; k <= none.run.months; k++) {
    expect(outOfWork.read(none.run, k)).toBeLessThanOrEqual(outOfWork.read(none.run, entry));
  }
  expect(entry).toBeGreaterThan(0);
});

test('five columns only where they fit: a tablet and a phone show one at a time', () => {
  // The panel at 768, 1024 and 390 wide, then at 1280 and 1440.
  expect([344, 392, 390].map(oneAtATime)).toEqual([true, true, true]);
  expect([640, 780].map(oneAtATime)).toEqual([false, false]);
});
