// What other choices would give for two numbers about jobs. Nothing here changes a record.
import { median, monthsEmpty } from './jobs-again.mjs';

/**
 * Health and care in Japan before 2021, in thousands: open places at the end of June and people who started in the year.
 * Survey on Employment Trends, the same table as the later years. 2018 is taken from the report of 2019, as its own is a picture.
 */
export const CARE_BEFORE = [
  { year: 2017, open: 91.1, started: 1091.3 },
  { year: 2018, open: 153, started: 1191.5 },
  { year: 2019, open: 163.2, started: 1210.5 },
  { year: 2020, open: 141.6, started: 1117.5 },
];

/** Months that a place stays empty in all work and in one kind of it, over the same years. */
export function sameYears(all, kind, from, to) {
  const inside = list => list.filter(({ year }) => year >= from && year <= to);
  const [a, b] = [inside(all), inside(kind)];
  if (a.length !== to - from + 1 || a.map(one => one.year).join() !== b.map(one => one.year).join()) {
    throw new Error('Both need every year from ' + from + ' to ' + to);
  }
  return { all: monthsEmpty(a), kind: monthsEmpty(b), gap: monthsEmpty(b) - monthsEmpty(a) };
}

/** The middle of the countries with the same income. With fewer than the least number of them it is the middle of all. */
export function lentWeek(weeks, income, least = 4) {
  const same = weeks.filter(one => one.income === income);
  const used = same.length >= least ? same : weeks;
  return { countries: used.length, week: median(used.map(one => one.week)), all: used !== same };
}
