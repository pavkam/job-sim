import type { CheckRecord, FactRecord, SourceRecord } from './provenance';

export const isOwn = ({ publisher }: Pick<SourceRecord, 'publisher'>) =>
  publisher.startsWith('If AI Works');

export interface Size {
  readonly amount: number;
  readonly in: '%' | 'points';
}

interface Comparison {
  /** The other number in our unit. */
  readonly theirs?: number;
  /** Compared with the number that we show or with the one the check names, not with one we don't know. */
  readonly like: boolean;
  readonly size?: Size;
}

/** These compare a whole table by one number of it, so that number says nothing about the single part. */
const WHOLE = /^Top tenth of income:|partners in common|^IRR, /;
const POINTS = /percentage points|absolute terms|\bpoints?\b/i;
const isShare = ({ unit }: Pick<FactRecord, 'unit'>) => unit === 'share' || unit === 'share_of_gdp';

/**
 * The checks note a difference in percent, in points or in parts of 1, and the second number as its publisher prints it, such as
 * 54.07 for a share of 0.54. So the difference is worked out again from the two numbers. Only where that gives what the check
 * noted were these two numbers compared with each other.
 */
export function compare(
  record: Pick<FactRecord, 'value' | 'unit'>,
  { secondValue: second, comparedValue, differencePct, note }: CheckRecord,
): Comparison {
  const value = comparedValue ?? record.value;
  const noted = differencePct === undefined ? undefined : Math.abs(differencePct);
  const inPoints = POINTS.test(note);
  const recorded: Size | undefined =
    noted === undefined || (isShare(record) && !inPoints && !/%|percent|^Same flow in/i.test(note))
      ? undefined
      : { amount: noted, in: inPoints ? 'points' : '%' };
  if (second === undefined || WHOLE.test(note)) {
    return { like: false, ...(recorded && { size: recorded }) };
  }
  const percent = (other: number) =>
    value === 0 ? (other === 0 ? 0 : Infinity) : Math.abs(other / value - 1) * 100;
  const points = (other: number) => Math.abs(other - value) * 100;
  if (noted === undefined) {
    return {
      theirs: second,
      like: true,
      size: isShare(record)
        ? { amount: points(second), in: 'points' }
        : { amount: percent(second), in: '%' },
    };
  }
  const near = (found: number, least = 0.3) => Math.abs(found - noted) <= least + noted * 0.05;
  const scaled =
    isShare(record) || record.unit === 'index'
      ? second / 100
      : second / 10 ** Math.round(Math.log10(Math.abs(second / value)) || 0);
  for (const other of [second, scaled]) {
    const asPercent =
      near(percent(other)) || (other !== 0 && near(Math.abs(value / other - 1) * 100));
    const asPoints =
      isShare(record) && (near(points(other)) || near(Math.abs(other - value), 0.006));
    if (asPercent || asPoints) {
      return {
        theirs: other,
        like: true,
        // Percent of a percentage confuses, and says "59% more" where 1.2% stands against 1.9%.
        size: isShare(record)
          ? { amount: points(other), in: 'points' }
          : { amount: percent(other), in: '%' },
      };
    }
  }
  // Of another year, or another thing altogether. As many people as a percentage has are no number of people.
  const isKin = (other: number) => other / value > 0.2 && other / value < 5;
  const theirs = [second, ...(isShare(record) && second <= 1 ? [] : [scaled])].find(isKin);
  return {
    like: false,
    ...(theirs !== undefined && { theirs }),
    ...(recorded && { size: recorded }),
  };
}

/** Which year the other number is of, where the note says it plainly. */
const YEARS: readonly RegExp[] = [
  /second source year (\d{4})/i,
  /^Same flow in (\d{4})/,
  /\b(\d{4}) \((?:the last year the UN has|latest WHO year)/,
  /end one year earlier: (\d{4})/,
  /\(national currency, (\d{4})\)/,
  /CIA World Factbook [\d.]+ \((\d{4})\)/,
  /^WIOD (\d{4}) against/,
  /medium variant, (\d{4})/,
  /\b[A-Z]{2}(?:\.[A-Z0-9]+){2,} (\d{4})\./,
  /same year (\d{4})/i,
];

export function yearOf(note: string, ours: number): number | undefined {
  for (const pattern of YEARS) {
    const year = pattern.exec(note)?.[1];
    if (year) {
      return Number(year);
    }
  }
  return /\bsame year\b/i.test(note) ? ours : undefined;
}

/** Why a second source says something else, in one sentence about that source. The note of each check has the details. */
export const REASONS: Readonly<Record<string, string>> = {
  'employment_by_occupation team_labour_groups':
    'It is only what the shares of the United States would give',
  'employment_by_occupation bls_oews_2025':
    'It counts only the jobs of employees, without the self-employed',
  'average_pay ilostat_earnings':
    'It is a survey that can leave out informal work or count part-time and net pay. Which of these it is here, we haven’t found out',
  'average_pay team_labour_groups':
    'The second source counts the full cost of employing a worker, including what the company pays on top of wages',
  'suicide_rate eurostat_causes_of_death': 'It counts only the deaths registered as suicide',
  'participation_rate worldbank_wdi_via_data360': 'It is an earlier edition of the same estimates',
  'employment worldbank_wdi_via_data360': 'It is an earlier edition of the same estimates',
  'employment ilostat_lfs_isco2': 'It is a survey that covers other ages or areas',
  'employment_by_isic_section worldbank_wdi_via_data360':
    'It is an earlier edition of the same estimates',
  'unemployment_rate worldbank_wdi_via_data360': 'It is an earlier edition of the same estimates',
  'workforce worldbank_wdi_via_data360': 'It is an earlier edition of the same estimates',
  'tax_revenue imf_weo': 'It counts all income of the state, not only taxes',
  'pay_by_group bls_oews_2025': 'It puts the occupations together in another way',
};

export interface SourceGap {
  readonly source: SourceRecord;
  readonly other: number;
  readonly difference: number;
  readonly size: Size;
}

/** A sensitivity check, deliberately separate from PublishedRange and from standard errors.
 * Two tables may repeat the same survey. Keep the largest observed gap between like figures
 * for this year, and never let agreement imply that either is exact. */
export function sourceGap(record: FactRecord): SourceGap | undefined {
  const { source, error, range, checks, quality, value, year } = record;
  if (
    !source ||
    error ||
    range ||
    quality === 'estimated' ||
    isOwn(source) ||
    record.method?.id === 'm_quintile_to_decile' ||
    record.counts === 'lowered'
  ) {
    return undefined;
  }
  let largest: SourceGap | undefined;
  for (const check of checks) {
    const other = check.secondSource;
    const when = check.secondYear ?? yearOf(check.note, year) ?? year;
    if (
      check.check !== 'second_source' ||
      (check.result !== 'agrees' && check.result !== 'differs_open') ||
      !other ||
      isOwn(other) ||
      other.id === source.id ||
      other.publisher.trim().toLowerCase() === source.publisher.trim().toLowerCase() ||
      when !== year ||
      check.seenValue !== undefined ||
      (check.comparedValue !== undefined && check.comparedValue !== value) ||
      REASONS[record.indicator + ' ' + other.id] ||
      /same (?:underlying |original )?(?:source|survey|series|estimate|data)|earlier edition|different (?:ages|definition|coverage|unit|year)|national currency|republish|reprint/i.test(
        check.note,
      )
    ) {
      continue;
    }
    const { like, theirs, size } = compare(record, check);
    if (
      !like ||
      !size ||
      theirs === undefined ||
      !Number.isFinite(theirs) ||
      !Number.isFinite(size.amount) ||
      // A recorded difference can also match an unconverted percentage. A part
      // of a whole cannot exceed one. A ratio to GDP can.
      (Math.abs(theirs) > 1 &&
        (record.unit === 'share' ||
          (record.unit === 'share_of_gdp' && check.differencePct === undefined)))
    ) {
      continue;
    }
    const difference = Math.abs(theirs - value);
    if (difference > (largest?.difference ?? 0)) {
      largest = {
        source: other,
        other: theirs,
        difference,
        size,
      };
    }
  }
  return largest;
}
