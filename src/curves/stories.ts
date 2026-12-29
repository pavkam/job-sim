/** Ready-made scenarios to start from. We made them up to show different ways it can go. None is a forecast. */
import type { GroupId, PresetId } from '../contract';
import { emptyLine, lengthOf, mapGroups, presetLine, totalOf } from './shape';
import type { CurveDraft, Line, LineId } from './shape';

export type StoryId = 'desk' | 'inTime' | 'robots' | 'badYear' | 'drain' | 'hardYears';

export interface Story {
  readonly id: StoryId;
  readonly name: string;
  readonly text: string;
  /** The groups to name on its card. Without them, every group loses the same. */
  readonly hardest?: readonly [GroupId, GroupId];
  /** The same object every time, so that the curves on the screen can be recognised as this story. */
  readonly draft: CurveDraft;
}

const SPAN = { from: 2027, to: 2045 };
const YEARS = Array.from({ length: lengthOf(SPAN) }, (_, k) => SPAN.from + k);

/** A ready-made shape between two years that adds up to `total`. */
function shaped(which: LineId, preset: PresetId, start: number, end: number, total: number): Line {
  const line = presetLine(emptyLine(SPAN, start, end), which, SPAN, preset);
  const by = total / totalOf(line.values);
  return { ...line, values: line.values.map(value => value * by) };
}

/** The share for each year that is named, nothing in the others. */
function byYear(shares: Readonly<Record<number, number>>): Line {
  const years = Object.keys(shares).map(Number);
  return {
    start: Math.min(...years),
    end: Math.max(...years),
    values: YEARS.map(year => shares[year] ?? 0),
  };
}

/** Pay that changes evenly from the first to the last year. */
const payFrom = (first: number, last: number) =>
  YEARS.map((_, k) => first + ((last - first) * k) / (YEARS.length - 1));

const DESK_LOSSES: Readonly<Record<GroupId, number>> = {
  farming: 0.05,
  factory: 0.12,
  trades: 0.08,
  services: 0.12,
  care: 0.04,
  office: 0.38,
  knowledge: 0.24,
  executive: 0.08,
};

const ROBOT_LOSSES: Readonly<Record<GroupId, number>> = {
  farming: 0.12,
  factory: 0.4,
  trades: 0.32,
  services: 0.1,
  care: 0.02,
  office: 0.06,
  knowledge: 0.03,
  executive: 0.03,
};

const deskLosses = (id: GroupId) => shaped('lost', 'sCurve', 2027, 2040, DESK_LOSSES[id]);

export const STORIES: readonly Story[] = [
  {
    id: 'desk',
    name: 'Software takes the desk work',
    text: 'Office staff and professionals lose jobs until 2040. New jobs come later and pay less.',
    hardest: ['office', 'knowledge'],
    draft: {
      ...SPAN,
      // Not every desk job is one that software can do.
      lossesWithin: 'exposure',
      groups: mapGroups(id => ({
        lost: deskLosses(id),
        created: shaped('created', 'slowStart', 2030, 2045, DESK_LOSSES[id] * 0.4),
        pay: payFrom(0.6, 0.72),
      })),
    },
  },
  {
    id: 'inTime',
    name: 'New jobs come in time',
    text: 'The same losses, but as many new jobs, in the same years and at the same pay.',
    hardest: ['office', 'knowledge'],
    draft: {
      ...SPAN,
      lossesWithin: 'exposure',
      groups: mapGroups(id => ({
        lost: deskLosses(id),
        created: shaped('created', 'sCurve', 2027, 2040, DESK_LOSSES[id]),
        pay: payFrom(1, 1),
      })),
    },
  },
  {
    id: 'robots',
    name: 'Robots in the factories',
    text: 'Factories, building sites and lorries need fewer people from 2030.',
    hardest: ['factory', 'trades'],
    draft: {
      ...SPAN,
      groups: mapGroups(id => ({
        lost: shaped('lost', 'slowStart', 2030, 2045, ROBOT_LOSSES[id]),
        created: shaped('created', 'slowStart', 2033, 2045, ROBOT_LOSSES[id] * 0.3),
        pay: payFrom(0.75, 0.75),
      })),
    },
  },
  {
    id: 'badYear',
    name: 'One bad year',
    text: 'One job in twenty goes in 2027, in every group. Most come back by 2031.',
    draft: {
      ...SPAN,
      groups: mapGroups(() => ({
        lost: byYear({ 2027: 0.05 }),
        created: byYear({ 2028: 0.008, 2029: 0.014, 2030: 0.014, 2031: 0.008 }),
        pay: payFrom(0.95, 0.95),
      })),
    },
  },
  {
    id: 'drain',
    name: 'The slow drain',
    text: 'One job in a hundred goes every year, in every group. Few new ones come.',
    draft: {
      ...SPAN,
      groups: mapGroups(() => ({
        lost: shaped('lost', 'steady', 2027, 2045, 0.19),
        created: shaped('created', 'steady', 2031, 2045, 0.03),
        pay: payFrom(0.8, 0.8),
      })),
    },
  },
  {
    id: 'hardYears',
    name: 'Two hard years',
    text: '2% of jobs go in 2027, 5% in 2028. A few return from 2030, at lower pay.',
    draft: {
      ...SPAN,
      groups: mapGroups(() => ({
        lost: byYear({ 2027: 0.02, 2028: 0.05 }),
        created: byYear({ 2030: 0.01, 2031: 0.03 }),
        pay: YEARS.map(year => (year <= 2030 ? 0.5 : 0.6)),
      })),
    },
  },
];

export const FIRST_STORY = STORIES[0]!;

/** The story that these curves are, if nobody has changed them. */
export const storyOf = (draft: CurveDraft): Story | undefined =>
  STORIES.find(story => story.draft === draft);

/** Lost and new jobs of the whole country, as a share for each year. */
export function countryCurve(
  { groups }: CurveDraft,
  workers: Readonly<Record<GroupId, number>> | undefined,
): { readonly lost: number[]; readonly created: number[] } {
  const weights = mapGroups(id => workers?.[id] ?? 1);
  const everyone = Object.values(weights).reduce((sum, value) => sum + value, 0) || 1;
  const average = (which: LineId) =>
    groups.office[which].values.map(
      (_, k) =>
        (Object.keys(weights) as GroupId[]).reduce(
          (sum, id) => sum + weights[id] * groups[id][which].values[k]!,
          0,
        ) / everyone,
    );
  return { lost: average('lost'), created: average('created') };
}
