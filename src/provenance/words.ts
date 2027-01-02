/** How quality, checks and effects are said in plain words, the same everywhere. */
import {
  dateOf,
  yearCount,
  isGroup,
  type Confidence,
  type Explanation,
  type MetricId,
  type Quality,
  type Question,
  type SimulatedFigure,
  type SourceRecord,
  type Unit,
} from '../contract';
import { formatChange, formatValue } from '../app/format';
import { sayLevel, sayPercent } from '../design/values';
import { publicationOnly } from './publication';

export const QUALITY_WORDS: Readonly<Record<Quality, string>> = {
  measured: 'Published',
  modelled: 'Modelled by the publisher',
  estimated: 'Our estimate',
};

export const CONFIDENCE_WORDS: Readonly<Record<Confidence, string>> = {
  high: 'Quite sure',
  medium: 'Fairly sure',
  low: 'Not sure',
};

const MONTH = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });

/** "December 2033" for a number out of a run: the month under way on the stage after so many whole months. */
export function whenOf(question: Question): string | undefined {
  if (question.kind !== 'simulated') {
    return undefined;
  }
  const { scenario } = question;
  const { year, month } = dateOf(scenario, Math.min(yearCount(scenario) * 12, question.month + 1));
  return MONTH.format(new Date(Date.UTC(year, month - 1, 1)));
}

/** Behind the exact change, where a number elsewhere is only called "about as before". */
export const TOO_CLOSE =
  '. That is too close to say more or less: it hangs on our guess of how much of the profits reaches the owners.';

/** "10.4% lower than without the shock". Differences of a share are given in points. */
export function changeWords(value: number, baseline: number, isShare: boolean): string {
  if (baseline === 0) {
    return value === 0 ? 'none so far' : 'none without the shock';
  }
  const change = value - baseline;
  const size = isShare ? Math.abs(change) * 100 : Math.abs(change / baseline) * 100;
  if (size < 0.05) {
    return 'the same as without the shock';
  }
  const amount = size.toLocaleString('en-US', { maximumFractionDigits: size < 10 ? 1 : 0 });
  const unit = isShare ? ` percentage point${amount === '1' ? '' : 's'}` : '%';
  return `${amount}${unit} ${change > 0 ? 'higher' : 'lower'} than without the shock`;
}

/** Links to sources open in a new tab. Anything but a web address stays plain text. */
export function webAddress(url: string): string | undefined {
  return /^https?:\/\//i.test(url) && URL.canParse(url) && !publicationOnly(url) ? url : undefined;
}

/** "people_without_work" of an effect as "people without work". */
export function effectWords(id: string): string {
  return id === 'gini' ? 'inequality (Gini)' : id.replaceAll('_', ' ');
}

/** Smaller parts of a movement than this say nothing, and some are only a rest of rounding. */
export const LEAST_PART = 0.005;

/** The steps of a sum: the first, the result, and every line between them that counts. */
export function worthSaying<T extends { readonly value?: number; readonly whole?: true }>(
  steps: readonly T[],
): T[] {
  const between = steps.slice(1, -1);
  const all = between.reduce((sum, { value = 0 }) => sum + Math.abs(value), 0);
  return steps.filter(
    (step, index) =>
      step.whole === true ||
      index === 0 ||
      index === steps.length - 1 ||
      step.value === undefined ||
      Math.abs(step.value) >= all * LEAST_PART,
  );
}

/** What a number would be without the shock. The causes add up to the difference, else the first step says it. */
export function baselineOf({ value, causes, steps }: Explanation): number | undefined {
  return value !== undefined && causes.length > 0
    ? value - causes.reduce((sum, { amount }) => sum + amount, 0)
    : steps[0]?.value;
}

/** The series that explains a number which has no causes of its own. */
export function seriesBehind(figure: SimulatedFigure, hasLosses = false): MetricId {
  switch (figure.of) {
    case 'metric':
      return figure.id;
    case 'people':
      // Who died doesn't come back when others find work again.
      return isGroup(figure.id)
        ? 'employed'
        : figure.id === 'diedEarly' && hasLosses
          ? 'jobsLostShock'
          : 'unemploymentRate';
    case 'occupation':
      return 'employed';
    case 'pay':
    case 'earn':
      return figure.id === 'belowPovertyLine' ? 'gini' : 'averagePay';
    case 'gap':
      return 'gini';
    case 'money':
      return figure.id === 'policyRate' ? 'gdp' : 'unemploymentRate';
    case 'sectorSales':
    case 'cheapPlaces':
    case 'dearPlaces':
      return 'gdp';
    case 'sectorPeople':
      return 'jobsLostKnockOn';
  }
}

/** The change in its own unit: "$1.1 trillion less in a year", "20 million fewer", "3 percentage points more". */
export function amountWords(change: number, unit: Unit): string {
  const more = change > 0;
  switch (unit) {
    case 'share':
    case 'share_of_gdp': {
      const points = Math.abs(change) * 100;
      const text = points.toLocaleString('en-US', { maximumFractionDigits: points < 10 ? 1 : 0 });
      if (text === '0') {
        return 'almost the same';
      }
      return `${text} percentage point${text === '1' ? '' : 's'} ${more ? 'more' : 'less'}`;
    }
    case 'people':
    case 'count':
      return `${formatValue(Math.abs(change), unit)} ${more ? 'more' : 'fewer'}`;
    case 'usd_per_year':
      return `${formatValue(Math.abs(change), unit)} ${more ? 'more' : 'less'} in a year`;
    default:
      return `${formatValue(Math.abs(change), unit)} ${more ? 'more' : 'less'}`;
  }
}

/** "Sullivan and von Wachter 2009" for a study. Without authors, whoever published it. */
export function shortTitle({
  title,
  publisher,
}: Pick<SourceRecord, 'title' | 'publisher'>): string {
  const [, authors, year = /\((\d{4})\)\. /.exec(title)?.[1]] =
    /^((?:(?! of ).){3,160}?) \((\d{4})\)\./.exec(title) ?? [];
  if (!authors) {
    return [publisher, year].filter(Boolean).join(' ');
  }
  const more = / et al\.?$/.test(authors);
  // The last name with the small words before it, as in "von Wachter".
  const names = authors
    .replace(/ et al\.?$/, '')
    .split(/, | and | & /)
    .map(name => name.replace(/(?: [A-Z])+$/, ''))
    .map(name => /(?:\b(?:von|van|de|der|den|di|da|la|le) )*\S+$/.exec(name)?.[0] ?? name);
  if (more || names.length > 2) {
    return `${names[0]} and others ${year}`;
  }
  return `${names.join(' and ')} ${year}`;
}

/** Two numbers stand on a scale of our own from 0 to 100. They are parts of nothing, so "15% more" of them says nothing. */
export const onOwnScale = (id: SimulatedFigure['id'] | undefined): boolean =>
  id === 'resentment' || id === 'worry';

/** These numbers aren't said in their unit: resentment and worry are "85%" of their scale, the chance of unrest "5.6%" and the Gini "23.1", as on the stage. */
const OF_100: Readonly<Partial<Record<MetricId, (value: number) => string>>> = {
  resentment: sayLevel,
  worry: sayLevel,
  unrestChance: share => sayPercent(share),
  gini: value => of100(value, 'gini'),
};

const of100 = (value: number, id: MetricId) =>
  (value * 100).toLocaleString('en-US', { maximumFractionDigits: onOwnScale(id) ? 0 : 1 });

/** Which of the two a question is about. */
export const said100 = (question: Question): MetricId | undefined =>
  question.kind === 'simulated' &&
  question.figure.of === 'metric' &&
  OF_100[question.figure.id] !== undefined
    ? question.figure.id
    : undefined;

/** House prices and sales start at 100, on the stage and in the sheet. */
const from100 = (value: number) =>
  (value * 100).toLocaleString('en-US', { maximumFractionDigits: 1 }).replace('-', '−');

/** A number of the sheet, said as on the stage. */
export function sayValue(value: number, unit: Unit, id: MetricId | undefined): string {
  if (id && OF_100[id] !== undefined) {
    return OF_100[id](value);
  }
  return unit === 'index' ? from100(value) : formatValue(value, unit);
}

/** The start of a sum, as finely as its parts, so that a reader can add them up. */
export const sayStart = (value: number, unit: Unit, id: MetricId | undefined): string =>
  onOwnScale(id) ? `${from100(value)}%` : sayValue(value, unit, id);

export function sayChange(value: number, unit: Unit, id: MetricId | undefined): string {
  return formatChange(value, part =>
    id && OF_100[id] !== undefined ? from100(part) : sayValue(part, unit, undefined),
  );
}

/** How far one of these moved: "24 points more". */
export const pointsMoved = (change: number, id: MetricId) =>
  `${of100(Math.abs(change), id)} points ${change > 0 ? 'more' : 'fewer'}`;

const DAY = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });

/** "29 December 2026" */
export function day(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? iso : DAY.format(date);
}
