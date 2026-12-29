/**
 * How far each figure moved in the real crises that we compare the model with, read from their records in data/episodes when the
 * engine is built. Beyond the largest of these moves nothing behind the model was ever measured.
 */
import economyCsv from '../../../data/episodes/economy.csv?raw';
import labourCsv from '../../../data/episodes/labour.csv?raw';
import crisesCsv from '../../../data/episodes/labour_crises.csv?raw';
import type { BeyondMeasure, BeyondWhy, IndicatorId } from '../../contract';
import { CRISES, CRISIS_NAMES, type Crisis } from '../crises';
import { parseCsv } from '../csv';

/** The records of one year of a crisis, by indicator. */
type Year = (indicator: IndicatorId) => number | undefined;

/** The records of a crisis, by year. */
type Years = (year: number) => Year;

export interface LimitRule {
  readonly why: BeyondWhy;
  readonly measure: BeyondMeasure;
  /**
   * What year `year` of a crisis shows, against `start`, the last year before it. Undefined without the records. Most rules read
   * only the two years, `before` and `after`; pay also reads the prices of the years between.
   */
  readonly moved: (
    before: Year,
    after: Year,
    years: Years,
    start: number,
    year: number,
  ) => number | undefined;
}

const both = (a: number | undefined, b: number | undefined, f: (a: number, b: number) => number) =>
  a === undefined || b === undefined ? undefined : f(a, b);

/** Each figure and how a crisis moved it. */
export const LIMIT_RULES: readonly LimitRule[] = [
  {
    why: 'jobs',
    measure: 'fall',
    // Jobs gone, as a share of all who worked or looked for work before.
    moved: (before, after) =>
      both(before('employment'), after('employment'), (a, b) => a - b) !== undefined &&
      before('workforce') !== undefined
        ? (before('employment')! - after('employment')!) / before('workforce')!
        : undefined,
  },
  {
    why: 'unemployment',
    measure: 'rise',
    moved: (before, after) =>
      both(before('unemployment_rate'), after('unemployment_rate'), (a, b) => b - a),
  },
  {
    why: 'gdp',
    measure: 'fall',
    moved: (before, after) => both(before('gdp'), after('gdp'), (a, b) => 1 - b / a),
  },
  {
    why: 'consumption',
    measure: 'fall',
    // Household spending is recorded as a share of GDP.
    moved: (before, after) => {
      const [a, b] = [before('household_consumption'), after('household_consumption')];
      return both(a, b, () => 0) === undefined
        ? undefined
        : both(before('gdp'), after('gdp'), (ga, gb) => 1 - (b! * gb) / (a! * ga));
    },
  },
  {
    why: 'pay',
    measure: 'fall',
    // Pay is recorded in money of the day, and the model's pay is what it buys. So the rise in prices of each year is taken out,
    // and a crisis without a record of prices for every year gives no limit for pay.
    moved: (before, after, years, start, year) => {
      let prices = 1;
      for (let y = start + 1; y <= year; y++) {
        const rise = years(y)('inflation');
        if (rise === undefined) {
          return undefined;
        }
        prices *= 1 + rise;
      }
      return both(before('average_pay'), after('average_pay'), (a, b) => 1 - b / a / prices);
    },
  },
  {
    why: 'prices',
    measure: 'change',
    // How far yearly inflation moved from the year before the crisis, either way.
    moved: (before, after) =>
      both(before('inflation'), after('inflation'), (a, b) => Math.abs(b - a)),
  },
  {
    why: 'badLoans',
    measure: 'rise',
    moved: (before, after) => both(before('bad_loans'), after('bad_loans'), (a, b) => b - a),
  },
  {
    why: 'publicDebt',
    measure: 'rise',
    moved: (before, after) => both(before('public_debt'), after('public_debt'), (a, b) => b - a),
  },
];

export interface Limit {
  readonly why: BeyondWhy;
  readonly measure: BeyondMeasure;
  readonly limit: number;
  readonly crisis: Crisis;
  /** The year of the largest move. */
  readonly year: number;
  readonly measuredIn: string;
}

/**
 * The largest move of each figure over the crises and their years, from the records given. A figure gets a limit only where every
 * crisis has records of it: the largest move of some crises alone would be smaller than what was seen, and so no limit at all.
 */
export function limitsOf(
  records: readonly Readonly<Record<string, string>>[],
  crises: readonly Crisis[] = CRISES,
): Limit[] {
  return LIMIT_RULES.flatMap(rule => {
    const { best, without } = largestMove(rule, records, crises);
    return best === undefined || without.length > 0 ? [] : [best];
  });
}

/** For each figure without a limit, the crises that have no records of it. */
export function missingOf(
  records: readonly Readonly<Record<string, string>>[],
  crises: readonly Crisis[] = CRISES,
): { readonly why: BeyondWhy; readonly without: readonly string[] }[] {
  return LIMIT_RULES.flatMap(rule => {
    const { without } = largestMove(rule, records, crises);
    return without.length > 0 ? [{ why: rule.why, without }] : [];
  });
}

function largestMove(
  { why, measure, moved }: LimitRule,
  records: readonly Readonly<Record<string, string>>[],
  crises: readonly Crisis[],
): { best: Limit | undefined; without: string[] } {
  const value = new Map<string, number>();
  for (const { iso3 = '', indicator = '', year = '', value: text = '' } of records) {
    const key = `${iso3}|${indicator}|${year}`;
    if (!value.has(key) && text !== '') {
      value.set(key, Number(text));
    }
  }
  const yearOf =
    (iso3: string, year: number): Year =>
    indicator =>
      value.get(`${iso3}|${indicator}|${year}`);
  let best: Limit | undefined;
  const without: string[] = [];
  for (const crisis of crises) {
    let seen = false;
    for (let year = crisis.from + 1; year <= crisis.to; year++) {
      const years: Years = y => yearOf(crisis.iso3, y);
      const move = moved(years(crisis.from), years(year), years, crisis.from, year);
      if (move === undefined || !Number.isFinite(move)) {
        continue;
      }
      seen = true;
      if (best === undefined || move > best.limit) {
        const name = CRISIS_NAMES[crisis.iso3] ?? crisis.iso3;
        best = {
          why,
          measure,
          limit: move,
          crisis,
          year,
          measuredIn: `${name}, ${crisis.from} to ${year}`,
        };
      }
    }
    if (!seen) {
      without.push(crisis.iso3);
    }
  }
  return { best, without };
}

/** The limits of the records that ship with the engine. */
const RECORDS = [...parseCsv(labourCsv), ...parseCsv(crisesCsv), ...parseCsv(economyCsv)];

/** One record of the real crises in data/episodes. Throws when there is none, so a rule never runs on a number that isn't there. */
export function episodeRecord(iso3: string, indicator: IndicatorId, year: number): number {
  const found = RECORDS.find(
    one => one.iso3 === iso3 && one.indicator === indicator && one.year === String(year),
  );
  if (found?.value === undefined || found.value === '') {
    throw new Error(`No ${indicator} for ${iso3} in ${year} in data/episodes`);
  }
  return Number(found.value);
}
export const LIMITS: readonly Limit[] = limitsOf(RECORDS);

/** The figures that have no limit yet, and the crises whose records they wait for. */
export const MISSING_LIMITS = missingOf(RECORDS);
