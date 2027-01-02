/** How many months a place stays empty, from places open on one day and the people who start in a whole year. */
export interface YearOf {
  readonly year: number;
  /** Both in thousands, for the same employers. */
  readonly open: number;
  readonly started: number;
}
export const monthsOf = ({ open, started }: YearOf): number => open / (started / 12);

/** Each year counts once. */
export const meanMonths = (years: readonly YearOf[]): number =>
  years.reduce((sum, one) => sum + monthsOf(one), 0) / years.length;

const row = ([year, open, started]: readonly [number, number, number]): YearOf => ({
  year,
  open,
  started,
});
/**
 * Japan, Survey on Employment Trends: places not filled at the end of June (half-year report) and people who started in the year (yearly
 * report), employers with five or more regular employees. Half a year of starts never stands for a year, so 2026 isn't in.
 */
export const JAPAN = {
  all: (
    [
      [2017, 1207.8, 7881.5],
      [2018, 1357.5, 7667.2],
      [2019, 1379.4, 8435.4],
      [2020, 934.5, 7103.4],
      [2021, 929.3, 7200.6],
      [2022, 1330.2, 7798],
      [2023, 1489.4, 8501.2],
      [2024, 1481.5, 7473.7],
      [2025, 1359.5, 7526.8],
    ] as const
  ).map(row),
  /** Published for both together. So it is one finding, though two of our kinds of business read it. */
  'health and care': (
    [
      [2021, 121.1, 1120.8],
      [2022, 228.2, 1138.1],
      [2023, 221.6, 1266.5],
      [2024, 269.5, 1158.6],
      [2025, 246.9, 1215.2],
    ] as const
  ).map(row),
} as const;

/** What a survey says of the people who come in, and of open places. */
export interface Month {
  /** As 2025-04. */
  readonly month: string;
  /** Places, not a rate: the rate of open places and that of hires have different denominators. */
  readonly open?: number;
  /** People hired from outside (채용). */
  readonly hired?: number;
  /** Others who came in (기타입직): moved within the company, or back from leave. They fill no open place. */
  readonly otherwise?: number;
  /** The survey, its universe and its revision. Both counts of a month come from the same one. */
  readonly series: string;
}
/** Months of hiring that the open places stand for. Undefined where there is no whole year of one series: nothing is filled in. */
export function fromHires(months: readonly Month[]): number | undefined {
  const whole = months.flatMap(({ open, hired }) =>
    open !== undefined && hired !== undefined && hired > 0 ? [open / hired] : [],
  );
  const one = new Set(months.map(({ series }) => series)).size === 1;
  return one && whole.length === months.length && whole.length >= 12
    ? whole.reduce((sum, value) => sum + value, 0) / whole.length
    : undefined;
}
/** docs/research/vacancy_comparison.md has the definitions. */
export const KOREA = {
  active: false,
  survey: 'Labour Force Survey at Establishments, Ministry of Employment and Labor',
  months: [] as readonly Month[],
  missing:
    'Monthly counts of open places and of people hired from outside since 2015, of one revision, from a page with terms that allow it. The survey page names none, and the statistics service gives its tables to programs only with a key',
} as const;
