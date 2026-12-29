/** How quality, checks and effects are said in plain words, the same everywhere. */
import {
  dateOf,
  yearCount,
  isGroup,
  type CheckRecord,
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
import { oddsWords } from '../stage/words';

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

export interface CheckWords {
  readonly good: boolean;
  readonly text: string;
}

function difference(percent: number | undefined, note: string): string {
  if (percent === undefined) {
    return '';
  }
  const size = Math.abs(percent);
  // Shares are often compared in points, and the note of such a check says so.
  const unit = /difference in percentage points/i.test(note) ? ' percentage points' : '%';
  return size < 0.05
    ? 'exactly'
    : `within ${size.toLocaleString('en-US', { maximumFractionDigits: 1 })}${unit}`;
}

/** Further apart than this, two sources don't agree in plain words, even if the check allows for it. */
const CLOSE_PCT = 10;

/** Why a second source says something else, in one line about that source. The note of each check has the details. */
const REASONS: Readonly<Record<string, string>> = {
  'income_share_by_band wid':
    'it counts income before tax and adds what surveys miss of the richest',
  'employment_by_occupation team_labour_groups':
    'it is only what the shares of the United States would give',
  'employment_by_occupation bls_oews_2025':
    'it counts only the jobs of employees, without the self-employed',
  'average_pay ilostat_earnings':
    'it is a survey that can leave out informal work or count part-time and net pay. Which of these it is here, we haven’t found out',
  'average_pay team_labour_groups':
    'it is what a worker costs the company, which is more than the pay',
  'religion cia_factbook': 'it is older or leaves a part of the people unassigned',
  'suicide_rate who_gho_suicide': 'it is a later edition of the same estimates',
  'suicide_rate eurostat_causes_of_death': 'it counts only the deaths registered as suicide',
  'participation_rate worldbank_wdi_via_data360': 'it is an earlier edition of the same estimates',
  'employment worldbank_wdi_via_data360': 'it is an earlier edition of the same estimates',
  'employment ilostat_lfs_isco2': 'it is a survey that covers other ages or areas',
  'employment_by_isic_section worldbank_wdi_via_data360':
    'it is an earlier edition of the same estimates',
  'unemployment_rate worldbank_wdi_via_data360': 'it is an earlier edition of the same estimates',
  'workforce worldbank_wdi_via_data360': 'it is an earlier edition of the same estimates',
  'homicide_rate who_gho_homicide':
    'it estimates killings from death records, while ours are counted by the police and the courts',
  'life_expectancy who_gho_life_expectancy': 'it estimates deaths in another way',
  'prison_population world_prison_brief':
    'it is often of another year, and countries count people in custody differently',
  'tax_revenue imf_weo': 'it counts all income of the state, not only taxes',
  'pay_by_group bls_oews_2025': 'it puts the occupations together in another way',
};

type Words = Readonly<Partial<Record<CheckRecord['check'], string>>>;
const AGAIN: Words = {
  source_reread: 'Read again at the source',
  recalculated: 'Worked out again',
};
const ODD: Words = {
  total: 'Doesn’t add up with the other parts',
  range: 'Looks unusual',
};

/** With the name of the indicator it also says why the two differ, where that is known. */
export function checkWords(
  { check, result, differencePct, secondSource, note, own }: CheckRecord,
  indicator = '',
): CheckWords {
  const size =
    differencePct === undefined
      ? ''
      : ` by ${difference(differencePct, note).replace('within ', '')}`;
  const again = AGAIN[check];
  const done = again && `${again}${own ? '' : ' by someone else'}`;
  if (done && (result === 'agrees' || result.startsWith('differs'))) {
    const why = result === 'differs_open' ? 'reason not found' : 'for a known reason';
    return result === 'agrees'
      ? { good: true, text: `${done}: the same` }
      : { good: false, text: `${done}: differs${size}, ${why}` };
  }
  const odd = ODD[check];
  if (odd && result.startsWith('differs')) {
    const why = result === 'differs_open' ? 'reason not found' : 'for a known reason';
    return { good: false, text: `${odd}, ${why}` };
  }
  const reason = REASONS[`${indicator} ${secondSource?.id}`];
  switch (result) {
    case 'agrees':
      if (check === 'second_source' && Math.abs(differencePct ?? 0) > CLOSE_PCT) {
        return {
          good: false,
          text: `Differs from a second source${size}${reason ? `: ${reason}` : ', within what this check allows'}`,
        };
      }
      return {
        good: true,
        text:
          check === 'total'
            ? 'Adds up with the other parts'
            : check === 'range'
              ? 'Lies in a plausible range'
              : `Second source agrees ${difference(differencePct, note)}`.trim(),
      };
    case 'differs_explained':
      return {
        good: false,
        text: `Differs from a second source${size}${reason ? `: ${reason}` : ', for a known reason'}`,
      };
    case 'differs_open':
      return { good: false, text: `Differs from a second source${size}, reason not found` };
    case 'no_second_source':
      return { good: false, text: 'No second source found' };
    case 'unchecked':
      return { good: false, text: 'Not checked a second time yet' };
  }
}

/**
 * The one check to show at first sight: the comparison with a second source says most. Somebody who found none doesn't hide the
 * comparison of somebody who did.
 */
export function mainCheck(checks: readonly CheckRecord[], indicator = ''): CheckWords {
  const found = checks.filter(({ result }) => result !== 'no_second_source');
  const second = found.filter(({ check }) => check === 'second_source');
  const again = found.filter(({ check }) => check in AGAIN);
  const isOpen = ({ result }: CheckRecord) => result === 'differs_open';
  // A difference that nobody could explain is never hidden behind a check that agrees.
  if (second.some(isOpen) && second.some(({ result }) => result === 'agrees')) {
    return { good: false, text: 'One source agrees, another differs, reason not found' };
  }
  const main =
    [...second, ...again, ...found].find(isOpen) ??
    second[0] ??
    again.find(({ own }) => !own) ??
    checks.find(({ check }) => check === 'second_source') ??
    again[0] ??
    checks[0];
  return main
    ? checkWords(main, indicator)
    : { good: false, text: 'Not checked a second time yet' };
}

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
  return /^https?:\/\//i.test(url) ? url : undefined;
}

/**
 * The gist of a method. Its text may count "Step 1: … Step 2: …". Of each step the first sentence is kept, without what
 * stands in brackets, such as names of files and codes.
 */
export function shortSteps(text: string): string[] {
  return text
    .split(/\bStep \d+:\s*/)
    .map(step => {
      const plain = step.replace(/\s*\([^()]*\)/g, '').trim();
      const sentence = /^.*?[.!?](?=\s+[A-Z]|$)/s.exec(plain)?.[0] ?? plain;
      return sentence.charAt(0).toUpperCase() + sentence.slice(1);
    })
    .filter(step => step !== '');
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
      return 'averagePay';
    case 'gap':
      return 'gini';
    case 'sectorSales':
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

/** Three numbers aren't said in their unit: resentment is "85 of 100", the chance of unrest "5.6 in 100" and the Gini "23.1", as on the stage. */
const OF_100: Readonly<Partial<Record<MetricId, string>>> = {
  resentment: 'of 100',
  unrestChance: 'in 100',
  gini: '',
};

const of100 = (value: number, id: MetricId) =>
  (value * 100).toLocaleString('en-US', { maximumFractionDigits: id === 'resentment' ? 0 : 1 });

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
    return `${of100(value, id)} ${OF_100[id]}`.trim();
  }
  return unit === 'index' ? from100(value) : formatValue(value, unit);
}

/** The start of a sum, as finely as its parts, so that a reader can add them up. */
export const sayStart = (value: number, unit: Unit, id: MetricId | undefined): string =>
  id === 'resentment' ? from100(value) : sayValue(value, unit, id);

export function sayChange(value: number, unit: Unit, id: MetricId | undefined): string {
  return formatChange(value, part =>
    id && OF_100[id] !== undefined ? from100(part) : sayValue(part, unit, undefined),
  );
}

/** How far one of these moved: "24 points more". */
export const pointsMoved = (change: number, id: MetricId) =>
  `${of100(Math.abs(change), id)} points ${change > 0 ? 'more' : 'fewer'}`;

/** "1 in 200 to 1 in 3" */
export function betweenWords({
  low,
  high,
}: {
  readonly low: number;
  readonly high: number;
}): string {
  const [from, to] = [oddsWords(low), oddsWords(high)];
  return from === to ? from : `${from} to ${to}`;
}

/**
 * What a second source says, in our unit. Some checks noted it as the publisher prints it, such as 54.07 for a share of 0.54.
 * It is moved by a power of ten only where that, and not the number as it stands, gives the difference that the check found.
 */
export function inOurUnit(
  value: number,
  second: number,
  differencePct: number | undefined,
): number {
  if (value === 0 || second === 0 || differencePct === undefined) {
    return second;
  }
  const found = Math.abs(differencePct);
  const isClose = (other: number) =>
    Math.abs(Math.abs(other / value - 1) * 100 - found) <= 1 + found * 0.2;
  const scaled = second / 10 ** Math.round(Math.log10(Math.abs(second / value)));
  return !isClose(second) && isClose(scaled) ? scaled : second;
}

const DAY = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });

/** "29 December 2026" */
export function day(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? iso : DAY.format(date);
}
