/** Words, numbers and scales for the comparison with real crises. */
import type { ComparedFigure, CrisisComparison, Explanation, FactRecord } from '../contract';

export interface Scale {
  readonly from: number;
  readonly to: number;
}

/** Two numbers that count: "28", "9.6", "−7.7". A change also says its direction. */
export function comparedNumber(kind: ComparedFigure['kind'], value: number): string {
  const size = Math.abs(value * 100);
  const words = size.toFixed(size < 9.95 ? 1 : 0);
  if (kind === 'level' || Number(words) === 0) {
    return words;
  }
  return `${value < 0 ? '−' : '+'}${words}`;
}

/** What the model says, from a lost job that takes its output with it to one that doesn't. */
export function modelNumber({ kind, model, modelOutputKept }: ComparedFigure): string {
  const [first, last] = [model, modelOutputKept]
    .sort((a, b) => a - b)
    .map(value => comparedNumber(kind, value));
  return first === last ? first! : `${first} to ${last}`;
}

/** What the number is a part of. */
export function comparedOf({ id, kind, of }: ComparedFigure): string {
  if (kind === 'level') {
    return `share of ${of}`;
  }
  if (id === 'gdp') {
    return 'in %';
  }
  if (of.startsWith('GDP')) {
    return `in % of ${of}`;
  }
  return of.startsWith('the scale')
    ? 'points, from 0 (all equal) to 100'
    : `points, share of ${of}`;
}

/** One scale for all crises, so that the same length means the same everywhere. Zero is always on it. */
export function scaleOf(crises: readonly CrisisComparison[], kind: ComparedFigure['kind']): Scale {
  if (kind === 'level') {
    return { from: 0, to: 1 };
  }
  const values = crises
    .flatMap(({ figures }) => figures.filter(figure => figure.kind === kind))
    .flatMap(({ real = 0, model, modelOutputKept }) => [real, model, modelOutputKept]);
  const [low, high] = [Math.min(0, ...values), Math.max(0, ...values)];
  const rim = (high - low) * 0.05;
  return { from: low - rim, to: high + rim };
}

/** One row for each figure that any crisis has. Some records are missing in some countries, and then the whole figure is. */
export function rowsOf(
  crises: readonly CrisisComparison[],
  kind: ComparedFigure['kind'],
): ComparedFigure[] {
  const byLength = [...crises].sort((a, b) => b.figures.length - a.figures.length);
  const all = byLength.flatMap(({ figures }) => figures.filter(figure => figure.kind === kind));
  return [...new Map(all.map(figure => [figure.id, figure])).values()];
}

export const placeOn = ({ from, to }: Scale, value: number) => ((value - from) / (to - from)) * 100;

export const sheetOf = (
  title: string,
  what: string,
  steps: readonly string[],
  facts: Explanation['facts'] = [],
): Explanation => ({
  title,
  what,
  quality: 'measured',
  steps: steps.map(text => ({ text })),
  facts,
  effects: [],
  causes: [],
  limits: '',
});

/** How the model came to its number: src/engine/compare.ts, followJobs. */
const modelSteps = ({ from, to }: CrisisComparison, figure: ComparedFigure) => [
  `The model starts from the country as it was in ${from}, as far as there are records.`,
  `We gave it job losses, the same share in every kind of work, until its number of jobs followed the real one up to ${to}.`,
  'Everything else is what the model makes of that.',
  'It ran twice: once each lost job takes its output with it, once companies produce as much as before.',
  `The two runs give ${modelNumber(figure)}.`,
  ...(figure.fitted
    ? ['We set one of our own rules so that this fits, so it proves nothing about the model.']
    : []),
];

/** What one other publisher says of the same thing in each of the years. */
interface Second {
  readonly who: string;
  readonly values: readonly number[];
}

/** Every second source that has all these years. One year from one publisher and the next from another prove nothing. */
function secondsOf(
  records: readonly FactRecord[],
  indicator: string | undefined,
  ...years: readonly number[]
): Second[] {
  const byYear = years.map(year =>
    (
      records.find(record => record.indicator === indicator && record.year === year)?.checks ?? []
    ).filter(({ check, secondValue }) => check === 'second_source' && secondValue !== undefined),
  );
  return (byYear[0] ?? []).flatMap(({ secondSource: source }) => {
    const values = byYear.map(
      checks => checks.find(({ secondSource }) => secondSource?.id === source?.id)?.secondValue,
    );
    return source && values.every(value => value !== undefined)
      ? { who: houseOf(source.publisher), values }
      : [];
  });
}

/** "ILO (ILOSTAT)" and "U.S. Bureau of Labor Statistics, Current Population Survey" by the name of the house alone. */
const houseOf = (publisher: string) => publisher.replace(/\s*\([^()]*\)/g, '').split(', ')[0]!;

/** At the start of a sentence: "Eurostat", "The OECD", "The U.S. Bureau of Labor Statistics". */
const named = (who: string) => (/^(Eurostat|CEIC)/.test(who) ? who : `The ${who}`);

/** What really happened by each second source, worked out as src/engine/compare.ts does it from ours. */
export function realBySeconds(
  { id, kind, of, records }: ComparedFigure,
  { from, to }: Pick<CrisisComparison, 'from' | 'to'>,
): { value: number; who: string }[] {
  const own = records.find(({ indicator }) => id === 'gdp' || indicator !== 'gdp')?.indicator;
  if (kind === 'level') {
    return secondsOf(records, own, to).map(({ who, values }) => ({ who, value: values[0]! }));
  }
  const [gdp] = secondsOf(records, 'gdp', from, to);
  const inOldGdp = id !== 'gdp' && of.startsWith('GDP');
  return secondsOf(records, own, from, to).flatMap(({ who, values }) => {
    const [before, after] = [values[0]!, values[1]!];
    if (id === 'gdp') {
      return { who, value: after / before - 1 };
    }
    if (!inOldGdp) {
      return { who, value: after - before };
    }
    return gdp ? { who, value: (after * gdp.values[1]!) / gdp.values[0]! - before } : [];
  });
}

/** For the sheet of the jobs gone in a crisis, which the model is given. */
export function behindJobs(crisis: CrisisComparison): Explanation {
  const { name, from, to, jobs, jobRecords } = crisis;
  const [second] = secondsOf(jobRecords, 'employment', from, to);
  const percent = (share: number) => `${(Math.abs(share) * 100).toFixed(1)}%`;
  return sheetOf(
    `Jobs gone, ${name}`,
    `Jobs lost, minus new jobs. In ${to}, ${Math.round(Math.abs(jobs) * 100)}% fewer people had work than in ${from}. The model was given this. It is not one of its results.${
      second
        ? ` By our record ${percent(jobs)} of the jobs went. ${named(second.who)} says ${percent(second.values[1]! / second.values[0]! - 1)}. The model was given ours.`
        : ''
    }`,
    ['The number of people with work in the last year, against the first year.'],
    jobRecords,
  );
}

/** For the sheet of "14 of 26 numbers fit". */
export const behindFitting = (fitting: number, all: number, also: number, set: number) =>
  sheetOf(
    'What fits',
    `${fitting} of ${all} numbers of the model agree with what really happened.`,
    [
      'Each number in the table has two ends, one for each run of the model.',
      'It fits when the real number lies between them, rounded as the table shows them.',
      'Where there is no record of what really happened, nothing is counted.',
      `Then we did the same with what the second sources say really happened. ${also} of the ${fitting} fit by every one that we have.`,
      ...(set > 0
        ? [
            `For ${set} of them, marked with *, we had set one of our own rules so that they fit. They prove nothing.`,
          ]
        : []),
    ],
  );

/** For the sheet of the counts of checks. */
export const behindCoverage = () =>
  sheetOf(
    'How well the numbers are checked',
    'Counted from all our records and their checks when this app was built.',
    [
      'Every record says who published it, or that it is our own estimate.',
      'Every check says what was compared and what came out.',
      'We count the records by the best check that each of them has.',
      'The records of the real crises are not in this count. Each of them shows its own checks.',
    ],
  );

/** For the sheet: the records behind what really happened, and how the model came to its number. */
export function behindReal(crisis: CrisisComparison, figure: ComparedFigure): Explanation {
  const { name, from, to } = crisis;
  const { kind, real } = figure;
  const said = (...ends: readonly number[]) => moved(figure.id, kind, ends.map(shown));
  const inTable = `${comparedNumber(kind, real ?? 0)} and ${modelNumber(figure)}`;
  const when = kind === 'level' ? `In ${to}` : `From ${from} to ${to}`;
  const { other } = judge(crisis, figure) ?? {};
  const really = figure.id === 'gdp' ? `${when}:` : `${when}, ${comparedOf(figure)}:`;
  return sheetOf(
    `${figure.name}, ${name}`,
    real === undefined
      ? `There is no complete record of what really happened. The model says ${modelNumber(figure)}.`
      : `${really} ${said(real)} in reality, ${said(figure.model, figure.modelOutputKept)} in the model.${kind === 'change' ? ` The table writes this as ${inTable}.` : ''}${other ? ` ${other}` : ''}`,
    modelSteps(crisis, figure),
    figure.records,
  );
}

/** A line under "What fits" or "What doesn't". */
export interface Verdict {
  readonly id: string;
  readonly text: string;
  readonly fits: boolean;
  /** One of our own rules was set so that it fits. */
  readonly fitted: boolean;
  /** The model moves the other way than the country did. */
  readonly isOpposite: boolean;
  /** It fits what every second source we have says really happened. */
  readonly fitsSecond: boolean;
  /** Said beside it where the second source leads to another verdict. */
  readonly other?: string;
  readonly crisis: CrisisComparison;
  readonly figure: ComparedFigure;
}

/** As exact as the table shows it, so that nobody sees two equal numbers under "What doesn't". */
const shown = (value: number) => {
  const size = value * 100;
  return Number(size.toFixed(Math.abs(size) < 9.95 ? 1 : 0));
};

export const NAMED: Readonly<Record<string, string>> = { USA: 'the United States' };

/** Whether a real value lies in the range of the model, and whether a second source would say the same. */
function judge(crisis: CrisisComparison, figure: ComparedFigure) {
  const { id, kind, real, model, modelOutputKept } = figure;
  if (real === undefined) {
    return undefined;
  }
  const ends = [shown(model), shown(modelOutputKept)].sort((a, b) => a - b);
  const [low, high] = [ends[0]!, ends[1]!];
  const against = (value: number) => ({
    really: shown(value),
    fits: low <= shown(value) && shown(value) <= high,
    isOpposite:
      kind === 'change' &&
      shown(value) !== 0 &&
      ends.every(end => Math.sign(end) === -Math.sign(shown(value))),
  });
  const ours = against(real);
  const seconds = realBySeconds(figure, crisis).map(({ who, value }) => ({
    who,
    ...against(value),
  }));
  const other = seconds.find(
    second => second.fits !== ours.fits || (ours.isOpposite && !second.isOpposite),
  );
  const whose = houseOf(figure.records[0]?.source?.publisher ?? '');
  const setBy =
    figure.fitted && whose ? `This is what the ${whose} says, and we set the model by it. ` : '';
  return {
    low,
    high,
    ...ours,
    fitsSecond: seconds.length > 0 && seconds.every(({ fits }) => fits),
    ...(other && {
      other: `${setBy}${named(other.who)} says ${moved(id, kind, [other.really])}. By that measure ${otherVerdict(other, low)}.`,
    }),
  };
}

function otherVerdict(
  { really, fits, isOpposite }: { really: number; fits: boolean; isOpposite: boolean },
  low: number,
): string {
  if (fits) {
    return 'the model fits';
  }
  if (isOpposite || Math.min(really, low) < 0) {
    return 'the model doesn’t fit';
  }
  return `the model is too ${really < low ? 'high' : 'low'}`;
}

/** Whether each real value lies in the range of the model. Nobody decides that by hand. */
export function verdictsOf(crises: readonly CrisisComparison[]): Verdict[] {
  return crises
    .flatMap(crisis =>
      crisis.figures.flatMap(figure => {
        const { iso3, name: place } = crisis;
        const { id, name, kind, fitted } = figure;
        const judged = judge(crisis, figure);
        if (judged === undefined) {
          return [];
        }
        const { low, high, really, ...verdict } = judged;
        return {
          id: `${iso3} ${id}`,
          text: `${name} in ${NAMED[iso3] ?? place}: really ${moved(id, kind, [really])}, in the model ${moved(id, kind, [low, high])}.`,
          ...verdict,
          fitted,
          miss: Math.max(low - really, really - high),
          crisis,
          figure,
        };
      }),
    )
    .sort((a, b) => Number(b.isOpposite) - Number(a.isOpposite) || b.miss - a.miss);
}

/** "2.5% lower", "1.2 to 2.0% lower", "0.2 points lower to 0.4 points higher". */
function moved(id: string, kind: ComparedFigure['kind'], ends: readonly number[]): string {
  const unit = kind === 'level' || id === 'gdp' ? '%' : ' points';
  const size = (value: number) => comparedNumber('level', Math.abs(value) / 100);
  const way = (value: number) =>
    kind === 'level' || value === 0 ? '' : value < 0 ? ' lower' : ' higher';
  const [first, last] = [...ends].sort((a, b) => Math.abs(a) - Math.abs(b));
  if (last === undefined || size(first!) === size(last)) {
    return `${size(first!)}${unit}${way(first!)}`;
  }
  return way(first!) === way(last)
    ? `${size(first!)} to ${size(last)}${unit}${way(last)}`
    : `${size(first!)}${unit}${way(first!)} to ${size(last)}${unit}${way(last)}`;
}
