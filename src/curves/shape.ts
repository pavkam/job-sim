import { GROUP_IDS, PRESET_IDS, presetYears } from '../contract';
import type { GroupId, GroupShock, PresetId, Yearly } from '../contract';

/** The years a scenario covers, both included. */
export interface Span {
  readonly from: number;
  readonly to: number;
}

/** A curve the user models: something happens from `start` to `end`, nothing outside. */
export interface Line {
  readonly start: number;
  readonly end: number;
  /** One share for each year of the span. */
  readonly values: Yearly;
}

export type LineId = 'lost' | 'created';
export type CurveId = LineId | 'pay';

export interface GroupCurves {
  readonly lost: Line;
  readonly created: Line;
  /** Pay of new jobs against the old pay, for each year of the span. Only the years of `created` count. */
  readonly pay: Yearly;
}

export interface CurveDraft extends Span {
  /** Which occupations of a group lose the drawn jobs. Without it, all of them lose the same share. */
  readonly lossesWithin?: 'exposure' | undefined;
  /** How much each occupation loses against the others of its group, 0 to 1. Goes before `lossesWithin`. */
  readonly lossesByOccupation?: Readonly<Record<string, number>> | undefined;
  /** Which part of the jobs a group loses in each year of the span robots take over, 0 to 1. AI takes the rest, and all of a group that isn't here. */
  readonly robotShare?: Readonly<Partial<Record<GroupId, Yearly>>> | undefined;
  readonly groups: Readonly<Record<GroupId, GroupCurves>>;
}

/** Steps of a weight in `lossesByOccupation` and of a part in `robotShare`: one digit in a link. */
export const WEIGHT_STEPS = 63;
/** New jobs may pay up to one and a half times the old ones. */
export const PAY_MAX = 1.5;
/** Total of a preset put on a line that is still empty. */
const FIRST_TOTAL: Readonly<Record<LineId, number>> = { lost: 0.2, created: 0.1 };

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));
export const lengthOf = (span: Span) => span.to - span.from + 1;
export const totalOf = (values: Yearly) => values.reduce((sum, value) => sum + value, 0);

/** Keeps the values inside start and end, so that nothing happens outside. */
function trimmed(line: Line, span: Span): Line {
  return {
    ...line,
    values: line.values.map((value, k) =>
      span.from + k < line.start || span.from + k > line.end ? 0 : value,
    ),
  };
}

/**
 * Pulls the curve to `target` at `year`. Years nearby follow, less the further away they are, like soft clay.
 * `reach` is the distance in years at which a neighbour still follows by about 37%. 0 moves only that year.
 */
export function pullValues(
  values: Yearly,
  at: number,
  target: number,
  reach: number,
  max: number,
): number[] {
  const change = target - (values[at] ?? 0);
  return values.map((value, k) => {
    const distance = k - at;
    const follows = distance === 0 ? 1 : reach > 0 ? Math.exp(-((distance / reach) ** 2)) : 0;
    return clamp(value + change * follows, 0, max);
  });
}

/** Years and the values that a hand has given them, without gaps. */
export type Trail = ReadonlyMap<number, number>;

/** The hand went from one year to another. The years it jumped over lie on the way between. */
export function onTrail(trail: Trail, last: number, year: number, value: number): Trail {
  const from = trail.get(last) ?? value;
  const steps = Math.abs(year - last);
  const next = new Map(trail);
  for (let k = 1; k <= steps; k += 1) {
    next.set(last + Math.sign(year - last) * k, from + ((value - from) * k) / steps);
  }
  return next.set(year, value);
}

/** Every drawn year gets exactly the height of the hand, and the others stay as they are. */
export function drawLine(line: Line, span: Span, trail: Trail): Line {
  return trimmed(
    {
      start: Math.min(line.start, ...trail.keys()),
      end: Math.max(line.end, ...trail.keys()),
      values: line.values.map((value, k) => clamp(trail.get(span.from + k) ?? value, 0, 1)),
    },
    span,
  );
}

/** One step up or down to the next round value, so that a drawn 4.7 becomes 5 and whole numbers are reached. */
export function stepped(value: number, by: 1 | -1, stepsInOne: number): number {
  const at = value * stepsInOne;
  return (by > 0 ? Math.floor(at + 1e-6) + 1 : Math.ceil(at - 1e-6) - 1) / stepsInOne;
}

/** How far a pull reaches. A long curve is softer, or shaping 30 years would take 30 pulls. */
export const softReach = (line: Line) => Math.max(1.6, (line.end - line.start) / 8);

/** Pulls a line at a year. Pulling outside its years extends it to there. */
export function pullLine(
  line: Line,
  span: Span,
  year: number,
  target: number,
  reach: number,
): Line {
  const reached = { ...line, start: Math.min(line.start, year), end: Math.max(line.end, year) };
  return trimmed(
    { ...reached, values: pullValues(line.values, year - span.from, target, reach, 1) },
    span,
  );
}

/** Points looked at within one year of a stretched line. */
const PARTS = 8;

/** The same shape spread over `count` years, with the same total. */
export function resample(values: Yearly, count: number): number[] {
  if (values.length === 0 || count <= 0) {
    return [];
  }
  if (values.length === count) {
    return [...values];
  }
  /** Between two years the curve runs straight, or a longer line would get a stair for every old year. */
  const at = (place: number) => {
    const from = clamp(Math.floor(place), 0, values.length - 1);
    const to = Math.min(values.length - 1, from + 1);
    return values[from]! + (values[to]! - values[from]!) * clamp(place - from, 0, 1);
  };
  const width = values.length / count;
  // Each new year takes the average of the part of the old curve that it covers.
  const next = Array.from({ length: count }, (_, k) => {
    const parts = Array.from({ length: PARTS }, (_, i) =>
      at((k + (i + 0.5) / PARTS) * width - 0.5),
    );
    return totalOf(parts) / PARTS;
  });
  // Nothing is lost or added.
  const total = totalOf(next);
  return total === 0 ? next : next.map(value => (value * totalOf(values)) / total);
}

/** Gives a line another start and end. The shape stretches and the total stays. */
export function stretchLine(line: Line, span: Span, start: number, end: number): Line {
  const first = clamp(Math.min(start, end), span.from, span.to);
  const last = clamp(Math.max(start, end), span.from, span.to);
  const active = line.values.slice(line.start - span.from, line.end - span.from + 1);
  const next = resample(active, last - first + 1);
  return {
    start: first,
    end: last,
    values: line.values.map((_, k) => Math.min(1, next[span.from + k - first] ?? 0)),
  };
}

/** Moves a line in time, as far as the span allows. */
export function shiftLine(line: Line, span: Span, years: number): Line {
  const by = clamp(years, span.from - line.start, span.to - line.end);
  return {
    start: line.start + by,
    end: line.end + by,
    values: line.values.map((_, k) => line.values[k - by] ?? 0),
  };
}

/** A ready-made shape over the line's years. It keeps the total, so only the timing changes. */
export function presetLine(line: Line, which: LineId, span: Span, preset: PresetId): Line {
  const total = totalOf(line.values) || FIRST_TOTAL[which];
  const shape = presetYears(preset, span, line.start, line.end, 1);
  const scale = total / totalOf(shape);
  return { ...line, values: shape.map(value => Math.min(1, value * scale)) };
}

/** What can be put on a line with one click: nothing, or one of the ready-made shapes. */
export const READY_IDS = ['none', ...PRESET_IDS] as const;
export type ReadyId = (typeof READY_IDS)[number];

export const readyLine = (line: Line, which: LineId, span: Span, id: ReadyId): Line =>
  id === 'none' ? clearLine(line) : presetLine(line, which, span, id);

/** Losses stop when the group's starting jobs are used up. Same rule as effectiveShares in the contract. */
export function possibleLosses(values: Yearly): number[] {
  let left = 1;
  return values.map(value => {
    const taken = Math.min(value, left);
    left -= taken;
    return taken;
  });
}

function respan(values: Yearly, old: Span, span: Span, outside: (k: number) => number): number[] {
  return Array.from({ length: lengthOf(span) }, (_, k) => {
    return values[span.from + k - old.from] ?? outside(span.from + k);
  });
}

/** Nothing happens any more. Start and end stay, so that pulling begins where it was. */
export function clearLine(line: Line): Line {
  return { ...line, values: line.values.map(() => 0) };
}

/** Another first and last year for the whole simulation. Curves stay where they are and are cut at the edge. */
export function respanDraft(draft: CurveDraft, span: Span): CurveDraft {
  const line = (old: Line): Line => {
    const start = clamp(old.start, span.from, span.to);
    return trimmed(
      {
        start,
        end: clamp(old.end, start, span.to),
        values: respan(old.values, draft, span, () => 0),
      },
      span,
    );
  };
  const { robotShare } = draft;
  return {
    ...draft,
    ...span,
    ...(robotShare && {
      robotShare: Object.fromEntries(
        Object.entries(robotShare).map(([id, parts]) => [
          id,
          // Jobs that a hand lets go after the last year go as they did in it.
          respan(parts, draft, span, year => (year < draft.from ? 0 : parts.at(-1)!)),
        ]),
      ),
    }),
    groups: mapGroups(id => {
      const { lost, created, pay } = draft.groups[id];
      return {
        lost: line(lost),
        created: line(created),
        pay: respan(pay, draft, span, year => (year < draft.from ? pay[0]! : pay.at(-1)!)),
      };
    }),
  };
}

export function mapGroups<T>(make: (id: GroupId) => T): Record<GroupId, T> {
  return Object.fromEntries(GROUP_IDS.map(id => [id, make(id)])) as Record<GroupId, T>;
}

export function emptyLine(span: Span, start: number, end: number): Line {
  return { start, end, values: Array<number>(lengthOf(span)).fill(0) };
}

/** Steps in one whole: shares of jobs to a thousandth of a percent, pay and dials to a tenth of a percent. */
export const SHARE_STEPS = 100_000;
export const DIAL_STEPS = 1000;
export const rounded = (value: number, steps: number) => Math.round(value * steps) / steps;

/** What the engine gets, as exact as a link can say it, so that sender and receiver see the same run. */
export function toShocks(draft: CurveDraft): Record<GroupId, GroupShock> {
  return mapGroups(id => {
    const { lost, created, pay } = draft.groups[id];
    const shares = (values: Yearly) => values.map(value => rounded(value, SHARE_STEPS));
    return {
      lost: shares(lost.values),
      created: shares(created.values),
      pay: pay.map(value => rounded(value, DIAL_STEPS)),
    };
  });
}
