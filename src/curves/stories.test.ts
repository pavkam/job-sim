import { describe, expect, test } from 'vitest';
import { GROUP_IDS } from '../contract';
import { historyReducer, startHistory } from './history';
import { clearLine, totalOf } from './shape';
import { countryCurve, FIRST_STORY, STORIES, storyOf } from './stories';

const story = (id: string) => STORIES.find(one => one.id === id)!;
const lost = (id: string) => GROUP_IDS.map(g => totalOf(story(id).draft.groups[g].lost.values));
const created = (id: string) =>
  GROUP_IDS.map(g => totalOf(story(id).draft.groups[g].created.values));

describe('stories', () => {
  test('each does what its text says', () => {
    const { office, knowledge } = story('desk').draft.groups;
    expect(totalOf(office.lost.values)).toBeCloseTo(0.38);
    expect(totalOf(knowledge.lost.values)).toBeCloseTo(0.24);
    created('inTime').forEach((value, g) => expect(value).toBeCloseTo(lost('inTime')[g]!));
    expect(lost('inTime')).toEqual(lost('desk'));
    lost('badYear').forEach(value => expect(value).toBeCloseTo(0.05));
    story('drain').draft.groups.care.lost.values.forEach(v => expect(v).toBeCloseTo(0.01));
    const { lost: hard, created: later, pay } = story('hardYears').draft.groups.trades;
    expect(hard.values.slice(0, 5)).toEqual([0.02, 0.05, 0, 0, 0]);
    expect(later.values.slice(0, 6)).toEqual([0, 0, 0, 0.01, 0.03, 0]);
    expect(pay.slice(3, 5)).toEqual([0.5, 0.6]);
  });

  test('the two groups on a card are the ones hit hardest', () => {
    for (const { hardest, draft } of STORIES) {
      if (hardest) {
        const order = [...GROUP_IDS].sort(
          (a, b) => totalOf(draft.groups[b].lost.values) - totalOf(draft.groups[a].lost.values),
        );
        expect(order.slice(0, 2)).toEqual([...hardest]);
      }
    }
  });

  test('the title follows the curves, also through undo and redo', () => {
    let curves = startHistory(FIRST_STORY.draft);
    expect(storyOf(curves.draft)).toBe(FIRST_STORY);
    curves = historyReducer(curves, { type: 'mark' });
    curves = historyReducer(curves, {
      type: 'change',
      change: old => ({
        ...old,
        groups: {
          ...old.groups,
          office: { ...old.groups.office, lost: clearLine(old.groups.office.lost) },
        },
      }),
    });
    expect(storyOf(curves.draft)).toBeUndefined();
    curves = historyReducer(curves, { type: 'undo' });
    expect(storyOf(curves.draft)).toBe(FIRST_STORY);
    expect(storyOf(historyReducer(curves, { type: 'redo' }).draft)).toBeUndefined();
  });

  test('large groups weigh more in the curve of the country', () => {
    const { draft } = story('robots');
    const equal = totalOf(countryCurve(draft, undefined).lost);
    const workers = Object.fromEntries(GROUP_IDS.map(id => [id, id === 'factory' ? 1000 : 1]));
    const heavy = totalOf(
      countryCurve(draft, workers as Record<(typeof GROUP_IDS)[number], number>).lost,
    );
    expect(heavy).toBeGreaterThan(equal);
    expect(heavy).toBeCloseTo(0.4, 1);
  });
});
