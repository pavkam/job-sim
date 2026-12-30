import { describe, expect, test } from 'vitest';
import { choices, NOTHING_WATCHED, unwatch, watch } from './futures';
import { historyReducer, startHistory } from './history';
import { STORIES } from './stories';

const DIALS = { outputKept: 0.8, benefits: 1 };
const [desk, inTime, robots] = STORIES.map(({ draft }) => startHistory(draft));
const own = historyReducer(desk!, { type: 'change', change: draft => ({ ...draft }) });

describe('two futures', () => {
  test('the run before stands beside the new one', () => {
    let state = watch(NOTHING_WATCHED, desk!, DIALS);
    expect(state.other).toBeNull();
    state = watch(state, inTime!, DIALS);
    expect(state.other?.name).toBe('Software takes the desk work');
    expect(watch(state, inTime!, DIALS)).toBe(state);
    expect(watch(state, desk!, DIALS).other?.name).toBe('New jobs come in time');
  });

  test('a run that nobody waited for is not compared with the next one', () => {
    const left = (state: typeof NOTHING_WATCHED, { draft }: typeof own) =>
      unwatch(state, { ...DIALS, draft });
    const first = left(watch(NOTHING_WATCHED, desk!, DIALS), desk!);
    expect(watch(first, inTime!, DIALS).other).toBeNull();
    const seen = watch(NOTHING_WATCHED, desk!, DIALS);
    const second = left(watch(seen, inTime!, DIALS), inTime!);
    expect(second.other).toBeNull();
    expect(watch(second, robots!, DIALS).other?.name).toBe('Software takes the desk work');
    // The one before is on the screen again, alone.
    expect(watch(second, desk!, DIALS).other).toBeNull();
    expect(unwatch(seen, { ...DIALS, draft: own.draft })).toBe(seen);
  });

  test('one that was picked by hand stays, until it is watched itself', () => {
    let state = watch(NOTHING_WATCHED, desk!, DIALS);
    const picked = choices(state, undefined, STORIES).find(
      ({ name }) => name === 'Robots in the factories',
    )!;
    state = { ...state, other: picked, picked: true };
    state = watch(state, inTime!, DIALS);
    expect(state.other).toBe(picked);
    expect(watch(state, robots!, DIALS).other?.name).toBe('New jobs come in time');
  });

  test('curves of an earlier visit are offered for the same country and years, and only once', () => {
    const state = watch(NOTHING_WATCHED, own, DIALS);
    const setup = { ...DIALS, draft: robots!.draft };
    const older = { ...DIALS, draft: { ...own.draft }, benefits: 1.5 };
    const row = (one: typeof setup, iso3 = 'USA') => ({ setup: one, iso3, date: '2026-12-24' });
    const other = { ...older, benefits: 0.5 };
    const longer = { ...older, draft: { ...own.draft, to: own.draft.to + 1 } };
    const kept = [row(setup), row(older), row(other), row(older, 'FRA'), row(longer)];
    const names = choices(state, { kept, iso3: 'USA' }, STORIES).map(({ name }) => name);
    expect(names.slice(STORIES.length)).toEqual([
      'Your own, 24 December',
      'Your own, 24 December 2',
    ]);
  });

  test('names tell the futures apart, and nobody can compare a run with itself', () => {
    let state = watch(NOTHING_WATCHED, desk!, DIALS);
    state = watch(state, own, DIALS);
    state = watch(state, { ...own, draft: { ...own.draft } }, DIALS);
    state = watch(state, desk!, { ...DIALS, benefits: 2 });
    expect(state.watched.map(({ name }) => name)).toEqual([
      'Software takes the desk work',
      'Your own',
      'Your own 2',
      'Software takes the desk work 2',
    ]);
    const names = choices(state).map(({ name }) => name);
    // The first stories are offered only to those who came with one.
    expect(names).toEqual(['Your own 2', 'Your own', 'Software takes the desk work']);
    expect(names).not.toContain('Software takes the desk work 2');
  });
});
