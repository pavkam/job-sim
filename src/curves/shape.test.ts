import { describe, expect, test } from 'vitest';
import { PRESET_IDS } from '../contract';
import { historyReducer, startHistory } from './history';
import {
  drawLine,
  emptyLine,
  onTrail,
  possibleLosses,
  presetLine,
  pullLine,
  resample,
  respanDraft,
  shiftLine,
  stretchLine,
  totalOf,
} from './shape';
import { FIRST_STORY } from './stories';

const span = { from: 2027, to: 2050 };
const line = presetLine(emptyLine(span, 2030, 2040), 'lost', span, 'wave');
const at = (year: number) => year - span.from;

describe('presets', () => {
  test.each(PRESET_IDS)('%s keeps the total and stays between start and end', preset => {
    const next = presetLine(line, 'lost', span, preset);
    expect(totalOf(next.values)).toBeCloseTo(totalOf(line.values));
    expect(next.values[at(2029)]).toBe(0);
    expect(next.values[at(2041)]).toBe(0);
  });
});

describe('pulling', () => {
  test('puts the pulled year on the target and takes near years along', () => {
    const next = pullLine(line, span, 2035, 0.3, 1.5);
    const moved = (year: number) => Math.abs(next.values[at(year)]! - line.values[at(year)]!);
    expect(next.values[at(2035)]).toBeCloseTo(0.3);
    expect(moved(2036)).toBeGreaterThan(moved(2038));
  });

  test('never leaves 0 to 1', () => {
    const next = pullLine(pullLine(line, span, 2035, 5, 2), span, 2032, -5, 2);
    expect(Math.min(...next.values)).toBeGreaterThanOrEqual(0);
    expect(Math.max(...next.values)).toBeLessThanOrEqual(1);
  });

  test('outside its years extends the line', () => {
    const next = pullLine(line, span, 2045, 0.05, 1);
    expect([next.start, next.end]).toEqual([2030, 2045]);
    expect(next.values[at(2045)]).toBeCloseTo(0.05);
  });
});

describe('drawing sideways', () => {
  test('lays the drawn years flat and leaves the others as they are', () => {
    const years = [2032, 2033, 2034, 2035, 2036];
    const next = drawLine(line, span, new Map(years.map(year => [year, 0.05])));
    expect(years.map(year => next.values[at(year)])).toEqual(years.map(() => 0.05));
    expect(next.values[at(2031)]).toBe(line.values[at(2031)]);
    expect(next.values[at(2037)]).toBe(line.values[at(2037)]);
  });

  test('beyond its years extends the line', () => {
    const next = drawLine(line, span, new Map([[2045, 0.05]]));
    expect([next.start, next.end]).toEqual([2030, 2045]);
  });

  test('a fast hand leaves no gaps', () => {
    const trail = onTrail(new Map([[2030, 0.02]]), 2030, 2034, 0.06);
    expect([...trail.keys()]).toEqual([2030, 2031, 2032, 2033, 2034]);
    expect(trail.get(2032)).toBeCloseTo(0.04);
    expect([...onTrail(trail, 2034, 2032, 0.06).values()].at(-1)).toBe(0.06);
  });
});

describe('start and end', () => {
  test.each([1, 5, 11, 20, 24])('resampling to %i years keeps the total', count => {
    const next = resample(line.values, count);
    expect(next).toHaveLength(count);
    expect(totalOf(next)).toBeCloseTo(totalOf(line.values));
  });

  test('a hill stays one smooth hill, however far it is stretched at once', () => {
    const hill = [0.01, 0.02, 0.035, 0.05, 0.06, 0.065, 0.06, 0.05, 0.035, 0.02, 0.01];
    for (const count of [14, 21, 24]) {
      const next = resample(hill, count);
      const changes = next.slice(1).map((value, k) => value - next[k]!);
      const turns = changes.filter((by, k) => k > 0 && by * changes[k - 1]! < 0);
      expect(turns.length).toBeLessThanOrEqual(1);
      // No stairs: on the way up and down no two years are alike.
      expect(changes.filter(by => Math.abs(by) < 0.0002).length).toBeLessThanOrEqual(3);
    }
  });

  test('stretching keeps the total', () => {
    const next = stretchLine(line, span, 2028, 2049);
    expect([next.start, next.end]).toEqual([2028, 2049]);
    expect(totalOf(next.values)).toBeCloseTo(totalOf(line.values));
  });

  test('shifting stops at the edge and keeps the shape', () => {
    const next = shiftLine(line, span, 99);
    expect(next.end).toBe(2050);
    expect(next.values[at(2045)]).toBe(line.values[at(2035)]);
    expect(totalOf(next.values)).toBeCloseTo(totalOf(line.values));
  });

  test('another span keeps the years inside it as they were', () => {
    const draft = FIRST_STORY.draft;
    const next = respanDraft(draft, { from: 2026, to: 2035 });
    expect(next.groups.office.lost.values).toHaveLength(10);
    expect(next.groups.office.lost.values[4]).toBe(draft.groups.office.lost.values[3]);
    expect(next.groups.office.pay).toHaveLength(10);
  });
});

test('losses stop when no starting job is left', () => {
  const taken = possibleLosses([0.5, 0.4, 0.3, 0.2]);
  expect(totalOf(taken)).toBeCloseTo(1);
  expect(taken[2]).toBeCloseTo(0.1);
  expect(taken[3]).toBe(0);
});

test('one drag is one step to undo, and redo brings it back', () => {
  const first = FIRST_STORY.draft;
  const second = { ...first, to: 2046 };
  const third = { ...first, to: 2047 };
  let state = historyReducer(startHistory(first), { type: 'mark' });
  state = historyReducer(state, { type: 'change', change: () => second });
  state = historyReducer(state, { type: 'change', change: () => third });
  state = historyReducer(state, { type: 'undo' });
  expect(state.draft).toBe(first);
  expect(historyReducer(state, { type: 'redo' }).draft).toBe(third);
});
