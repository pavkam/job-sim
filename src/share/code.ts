/**
 * Everything that makes a run, except country and month, as a short text for an address: years, dials and the curves of
 * all groups. A link names the ready-made scenario it began with and says only what is different from it. Numbers have fixed
 * widths, so a link that was cut or changed on its way doesn't fit and is refused.
 */
import { FIRST_YEAR, GROUP_IDS, LAST_YEAR, type GroupId } from '../contract';
import { BENEFITS_MOST, OUTPUT_MOST } from '../curves/dialWords';
import type { Future } from '../curves/futures';
import {
  DIAL_STEPS,
  lengthOf,
  PAY_MAX,
  rounded,
  SHARE_STEPS,
  WEIGHT_STEPS,
  type CurveDraft,
  type GroupCurves,
  type Line,
  type Span,
} from '../curves/shape';
import { STORIES, type StoryId } from '../curves/stories';

/** Everything that makes a run, except the country. */
export type Setup = Omit<Future, 'name'>;

export const sameSetup = (a: Setup, b: Setup) => inFull(a) === inFull(b);

/** The first format, with every number written out. Such links are still around and must open. */
const IN_FULL = '1';
/** Changes when the format does. Old links must still open then. */
const VERSION = '2';
/** Their places are their numbers in links that people have sent, so a new story comes last and none is ever changed. */
const NUMBERED: readonly StoryId[] = ['desk', 'inTime', 'robots', 'badYear', 'drain', 'hardYears'];
/** As they stand when the app opens, so a link needn't say them. */
const OUTPUT_KEPT = 0.8;
const BENEFITS = 1;
const SAME = '.';
/** Occupations that can have a weight. Their places are their places in links that people have sent: a new one comes last. */
const WEIGHED = (
  'farm_market forest_fish subsistence farm_labour metal_mach craft_print food_garment ' +
  'plant_ops assemblers build_trades elec_trades drivers labourers refuse_other sales ' +
  'personal_serv fast_food cleaners health_pro health_assoc teachers care_personal protect ' +
  'armed clerks_gen clerks_cust clerks_num clerks_other sci_eng ict_pro bus_pro legal_culture ' +
  'tech_sci bus_assoc ict_tech mgr_top mgr_admin mgr_prod mgr_hosp'
).split(' ');
/** Behind the version: the jobs go where software can do more of the work. Without it, evenly, as in every older link. */
const EXPOSED = '~';
/** Before the part of the jobs that robots take, only where two setups are told apart. */
const ROBOTS = '*';
const DIGITS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

const SHARE_WIDTH = 3;
const DIAL_WIDTH = 2;

function write(value: number, width: number): string {
  let rest = Math.round(value);
  let text = '';
  for (let k = 0; k < width; k += 1) {
    text = DIGITS[rest % 64]! + text;
    rest = Math.floor(rest / 64);
  }
  return text;
}

class Damaged extends Error {}

class Reader {
  private readonly text: string;
  private at = 0;

  constructor(text: string) {
    this.text = text;
  }

  /** A whole number that must lie between the two. */
  number(width: number, low: number, high: number): number {
    let value = 0;
    for (let k = 0; k < width; k += 1) {
      const digit = DIGITS.indexOf(this.text.charAt(this.at) || '?');
      if (digit < 0) {
        throw new Damaged();
      }
      value = value * 64 + digit;
      this.at += 1;
    }
    if (value < low || value > high) {
      throw new Damaged();
    }
    return value;
  }

  skip(mark: string): boolean {
    const found = this.text.startsWith(mark, this.at);
    this.at += found ? mark.length : 0;
    return found;
  }

  end(): void {
    if (this.at !== this.text.length) {
      throw new Damaged();
    }
  }
}

const writeWeights = (weights: Readonly<Record<string, number>>): string =>
  WEIGHED.map(id => write((weights[id] ?? 0) * WEIGHT_STEPS, 1)).join('');

const readWeights = (reader: Reader): Record<string, number> =>
  Object.fromEntries(
    WEIGHED.map(id => [id, reader.number(1, 0, WEIGHT_STEPS) / WEIGHT_STEPS] as const).filter(
      ([, weight]) => weight > 0,
    ),
  );

/** One digit for each group and year, or one for a group in which every year is the same. */
const writeRobots = (parts: NonNullable<CurveDraft['robotShare']>, span: Span): string =>
  GROUP_IDS.map(id =>
    writeValues(parts[id] ?? Array<number>(lengthOf(span)).fill(0), WEIGHT_STEPS, 1),
  ).join('');

const readRobots = (reader: Reader, span: Span): NonNullable<CurveDraft['robotShare']> =>
  Object.fromEntries(
    GROUP_IDS.map(
      id =>
        [
          id,
          readValues(reader, lengthOf(span), 1, WEIGHT_STEPS).map(value => value / WEIGHT_STEPS),
        ] as const,
    ).filter(([, parts]) => parts.some(part => part > 0)),
  );

function writeLine({ start, end, values }: Line, { from }: Span): string {
  const active = values.slice(start - from, end - from + 1);
  return [
    write(start - from, 1),
    write(end - from, 1),
    ...active.map(value => write(value * SHARE_STEPS, SHARE_WIDTH)),
  ].join('');
}

function readLine(reader: Reader, span: Span): Line {
  const last = lengthOf(span) - 1;
  const start = reader.number(1, 0, last);
  const end = reader.number(1, start, last);
  const values = Array.from({ length: last + 1 }, (_, k) =>
    k < start || k > end ? 0 : reader.number(SHARE_WIDTH, 0, SHARE_STEPS) / SHARE_STEPS,
  );
  return { start: span.from + start, end: span.from + end, values };
}

/** What a setup is as text, every number written out: two that say the same are the same. */
function inFull({ draft, outputKept, benefits }: Setup): string {
  const groups = GROUP_IDS.map(id => {
    const { lost, created, pay } = draft.groups[id];
    return [
      writeLine(lost, draft),
      writeLine(created, draft),
      ...pay.map(value => write(value * DIAL_STEPS, DIAL_WIDTH)),
    ].join('');
  });
  return [
    IN_FULL,
    draft.lossesWithin === 'exposure' ? EXPOSED : '',
    write(draft.from - FIRST_YEAR, 1),
    write(draft.to - FIRST_YEAR, 1),
    write(outputKept * DIAL_STEPS, DIAL_WIDTH),
    write(benefits * DIAL_STEPS, DIAL_WIDTH),
    ...groups.map((text, k) => (text === groups[k - 1] ? SAME : text)),
    // Only to tell two setups apart. No link was ever sent in this format with weights.
    draft.lossesByOccupation ? writeWeights(draft.lossesByOccupation) : '',
    draft.robotShare ? `${ROBOTS}${writeRobots(draft.robotShare, draft)}` : '',
  ].join('');
}

/** What a link has to say besides the story. */
const SAYS = {
  exposed: 1,
  outputKept: 2,
  benefits: 4,
  groups: 8,
  weights: 16,
  robots: 32,
} as const;
const SAYS_ALL = Object.values(SAYS).reduce((sum, one) => sum + one, 0);
/** What a group has that its story doesn't have, or that it is the same as the group before. */
const OWN = { lost: 1, created: 2, pay: 4, asBefore: 8 } as const;
const EACH = 0;
const ALL_THE_SAME = 1;

/** One number when all are the same, as pay often is. */
function writeValues(values: readonly number[], steps: number, width: number): string {
  const each = values.map(value => write(value * steps, width));
  return each.every(text => text === each[0])
    ? write(ALL_THE_SAME, 1) + (each[0] ?? '')
    : write(EACH, 1) + each.join('');
}

function readValues(reader: Reader, count: number, width: number, high: number): number[] {
  const one = () => reader.number(width, 0, high);
  if (reader.number(1, EACH, ALL_THE_SAME) === ALL_THE_SAME) {
    return Array<number>(count).fill(one());
  }
  return Array.from({ length: count }, one);
}

const packLine = ({ start, end, values }: Line, { from }: Span) =>
  write(start - from, 1) +
  write(end - from, 1) +
  writeValues(values.slice(start - from, end - from + 1), SHARE_STEPS, SHARE_WIDTH);

function unpackLine(reader: Reader, span: Span): Line {
  const last = lengthOf(span) - 1;
  const start = reader.number(1, 0, last);
  const end = reader.number(1, start, last);
  const active = readValues(reader, end - start + 1, SHARE_WIDTH, SHARE_STEPS);
  const values = Array.from({ length: last + 1 }, (_, k) => (active[k - start] ?? 0) / SHARE_STEPS);
  return { start: span.from + start, end: span.from + end, values };
}

function packGroup(curves: GroupCurves, story: GroupCurves | undefined, span: Span): string {
  const lost = packLine(curves.lost, span);
  const created = packLine(curves.created, span);
  const pay = writeValues(curves.pay, DIAL_STEPS, DIAL_WIDTH);
  const own = {
    lost: !story || lost !== packLine(story.lost, span),
    created: !story || created !== packLine(story.created, span),
    pay: !story || pay !== writeValues(story.pay, DIAL_STEPS, DIAL_WIDTH),
  };
  return [
    write((own.lost ? OWN.lost : 0) + (own.created ? OWN.created : 0) + (own.pay ? OWN.pay : 0), 1),
    own.lost ? lost : '',
    own.created ? created : '',
    own.pay ? pay : '',
  ].join('');
}

function unpackGroup(
  reader: Reader,
  { before, story, span }: { before?: GroupCurves; story?: GroupCurves; span: Span },
): GroupCurves {
  const own = reader.number(1, 0, OWN.asBefore);
  const taken = own === OWN.asBefore ? before : story;
  const line = (which: 'lost' | 'created') =>
    own & OWN[which] ? unpackLine(reader, span) : taken?.[which];
  const lost = line('lost');
  const created = line('created');
  const pay =
    own & OWN.pay
      ? readValues(reader, lengthOf(span), DIAL_WIDTH, PAY_MAX * DIAL_STEPS).map(
          value => value / DIAL_STEPS,
        )
      : taken?.pay;
  if (!lost || !created || !pay) {
    throw new Damaged();
  }
  return { lost, created, pay };
}

function pack({ draft, outputKept, benefits }: Setup, id: StoryId | undefined): string {
  const story = STORIES.find(one => one.id === id)?.draft;
  const groups = GROUP_IDS.map(group =>
    packGroup(draft.groups[group], story?.groups[group], draft),
  );
  const none = write(0, 1);
  const says = {
    exposed: draft.lossesWithin === 'exposure',
    outputKept: rounded(outputKept, DIAL_STEPS) !== OUTPUT_KEPT,
    benefits: rounded(benefits, DIAL_STEPS) !== BENEFITS,
    groups: groups.some(text => text !== none),
    weights: draft.lossesByOccupation !== undefined,
    robots: draft.robotShare !== undefined,
  };
  return [
    VERSION,
    write(id ? NUMBERED.indexOf(id) + 1 : 0, 1),
    write(
      (says.exposed ? SAYS.exposed : 0) +
        (says.outputKept ? SAYS.outputKept : 0) +
        (says.benefits ? SAYS.benefits : 0) +
        (says.groups ? SAYS.groups : 0) +
        (says.weights ? SAYS.weights : 0) +
        (says.robots ? SAYS.robots : 0),
      1,
    ),
    story ? '' : write(draft.from - FIRST_YEAR, 1) + write(draft.to - FIRST_YEAR, 1),
    says.outputKept ? write(outputKept * DIAL_STEPS, DIAL_WIDTH) : '',
    says.benefits ? write(benefits * DIAL_STEPS, DIAL_WIDTH) : '',
    draft.lossesByOccupation ? writeWeights(draft.lossesByOccupation) : '',
    draft.robotShare ? writeRobots(draft.robotShare, draft) : '',
    ...(says.groups
      ? groups.map((text, k) =>
          text === groups[k - 1] && text.length > 1 && sameBefore(draft, k)
            ? write(OWN.asBefore, 1)
            : text,
        )
      : []),
  ].join('');
}

/** Beside a story the same text can stand for different curves, because it leaves out what the story has. */
function sameBefore(draft: CurveDraft, k: number): boolean {
  const [now, before] = [draft.groups[GROUP_IDS[k]!], draft.groups[GROUP_IDS[k - 1]!]];
  return (
    packLine(now.lost, draft) === packLine(before.lost, draft) &&
    packLine(now.created, draft) === packLine(before.created, draft) &&
    writeValues(now.pay, DIAL_STEPS, DIAL_WIDTH) === writeValues(before.pay, DIAL_STEPS, DIAL_WIDTH)
  );
}

/** The shortest text that says it, beside the story that is most like it. */
export function encode(setup: Setup): string {
  const { from, to } = setup.draft;
  const near = STORIES.filter(({ draft }) => draft.from === from && draft.to === to);
  return near
    .map(({ id }) => pack(setup, id))
    .reduce((best, text) => (text.length < best.length ? text : best), pack(setup, undefined));
}

/** What a link says, or undefined when it is damaged. Nothing in it is trusted. */
export function decode(text: string): Setup | undefined {
  const reader = new Reader(text);
  try {
    if (reader.skip(IN_FULL)) {
      return readInFull(reader);
    }
    return reader.skip(VERSION) ? unpack(reader) : undefined;
  } catch (error) {
    if (error instanceof Damaged) {
      return undefined;
    }
    throw error;
  }
}

function readYears(reader: Reader): Span {
  const years = LAST_YEAR - FIRST_YEAR;
  const from = reader.number(1, 0, years);
  const to = reader.number(1, from, years);
  return { from: FIRST_YEAR + from, to: FIRST_YEAR + to };
}

const readOutputKept = (reader: Reader) =>
  reader.number(DIAL_WIDTH, 0, OUTPUT_MOST * DIAL_STEPS) / DIAL_STEPS;
const readBenefits = (reader: Reader) =>
  reader.number(DIAL_WIDTH, 0, BENEFITS_MOST * DIAL_STEPS) / DIAL_STEPS;

function setupOf(
  { from, to }: Span,
  within: Pick<CurveDraft, 'lossesWithin' | 'lossesByOccupation' | 'robotShare'>,
  groups: Partial<Record<GroupId, GroupCurves>>,
  dials: Pick<Setup, 'outputKept' | 'benefits'>,
): Setup {
  const draft: CurveDraft = {
    from,
    to,
    ...within,
    groups: groups as Record<GroupId, GroupCurves>,
  };
  return { draft: storyLike(draft) ?? draft, ...dials };
}

function unpack(reader: Reader): Setup {
  const number = reader.number(1, 0, NUMBERED.length);
  const story = STORIES.find(({ id }) => id === NUMBERED[number - 1])?.draft;
  const says = reader.number(1, 0, SAYS_ALL);
  const span = story ?? readYears(reader);
  const outputKept = says & SAYS.outputKept ? readOutputKept(reader) : OUTPUT_KEPT;
  const benefits = says & SAYS.benefits ? readBenefits(reader) : BENEFITS;
  const within = {
    ...(says & SAYS.exposed && { lossesWithin: 'exposure' as const }),
    ...(says & SAYS.weights && { lossesByOccupation: readWeights(reader) }),
    ...(says & SAYS.robots && { robotShare: readRobots(reader, span) }),
  };
  const groups: Partial<Record<GroupId, GroupCurves>> = { ...story?.groups };
  if (says & SAYS.groups) {
    let before: GroupCurves | undefined;
    for (const id of GROUP_IDS) {
      before = unpackGroup(reader, {
        ...(before && { before }),
        ...(story && { story: story.groups[id] }),
        span,
      });
      groups[id] = before;
    }
  } else if (!story) {
    throw new Damaged();
  }
  reader.end();
  return setupOf(span, within, groups, { outputKept, benefits });
}

function readInFull(reader: Reader): Setup {
  const exposed = reader.skip(EXPOSED);
  const span = readYears(reader);
  const outputKept = readOutputKept(reader);
  const benefits = readBenefits(reader);
  let before: GroupCurves | undefined;
  const groups: Partial<Record<GroupId, GroupCurves>> = {};
  for (const id of GROUP_IDS) {
    const same: GroupCurves | undefined = reader.skip(SAME) ? before : undefined;
    before = same ?? {
      lost: readLine(reader, span),
      created: readLine(reader, span),
      pay: Array.from(
        { length: lengthOf(span) },
        () => reader.number(DIAL_WIDTH, 0, PAY_MAX * DIAL_STEPS) / DIAL_STEPS,
      ),
    };
    groups[id] = before;
  }
  reader.end();
  return setupOf(span, exposed ? { lossesWithin: 'exposure' } : {}, groups, {
    outputKept,
    benefits,
  });
}

/** The curves alone, to tell whether two are the same. */
export const curvesOf = (draft: CurveDraft) => inFull({ draft, outputKept: 0, benefits: 0 });

/** A story that nobody changed is that story again, with its name, and not somebody's own curves. */
export function storyLike(draft: CurveDraft): CurveDraft | undefined {
  const text = curvesOf(draft);
  return STORIES.find(story => curvesOf(story.draft) === text)?.draft;
}
