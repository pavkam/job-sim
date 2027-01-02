import { expect, test } from 'vitest';
import {
  calendarMonths,
  describeSchedule,
  monthsAt,
  omanRates,
  russianRates,
  thaiRates,
} from '../data/lib/benefit-schedules.mjs';
import { durationShare, inflowCounts } from '../data/lib/benefit-eligibility.mjs';

test('Oman keeps paying after the comparison threshold, including months 7 and 10', () => {
  const salaries = [900, ...monthsAt(12, 300), ...monthsAt(12, 500)];
  const rates = omanRates(salaries);
  expect(describeSchedule(rates)).toEqual({
    second: 0.6,
    threshold: 6,
    paid: 12,
    steps: [
      [1, 0.6],
      [7, 0.5],
      [10, 0.4],
      [13, 0],
    ],
  });
  expect([6, 7, 9, 10, 12, 13].map(m => (rates[m - 1] ?? 0) * 400)).toEqual([
    240, 200, 200, 160, 160, 0,
  ]);
  expect(omanRates(monthsAt(24, 325))).toEqual(rates);
  expect(omanRates(monthsAt(24, 150))).toEqual(monthsAt(12, 115 / 150));
  expect(omanRates(monthsAt(24, 100))).toEqual(monthsAt(12, 1));
  expect(() => omanRates(monthsAt(23, 325))).toThrow();
});
test('Thai contribution months retain their own ceilings and a short history is ineligible', () => {
  const high = monthsAt(15, 20000);
  for (const [month, base] of [
    [1, 15000],
    [2, 15000 + 2500 / 3],
    [3, 17500 - 2500 / 3],
    [4, 17500],
  ] as const) {
    expect(thaiRates(high, month, 20000)[1]).toBeCloseTo((0.6 * base) / 20000, 12);
  }
  expect(thaiRates([20000, ...monthsAt(10, 0), ...monthsAt(5, 20000)], 4, 20000)).toEqual([]);
  expect(thaiRates([20000, ...monthsAt(9, 0), ...monthsAt(5, 20000)], 4, 20000)).toHaveLength(6);
  expect(thaiRates([...monthsAt(12, 17000), ...monthsAt(3, 12000)], 7, 17000)[0]).toBeCloseTo(
    0.6,
    12,
  );
  expect(describeSchedule(thaiRates(monthsAt(15, 15853), 7, 15853))).toEqual({
    second: 0.6,
    threshold: 6,
    paid: 6,
    steps: [
      [1, 0.6],
      [6, 0.5507],
      [7, 0],
    ],
  });
});
test('Russian district coefficient scales both limits and leaves uncapped replacement alone', () => {
  const pay = 103014;
  const rates = russianRates(pay);
  expect(rates.slice(0, 3)).toEqual(monthsAt(3, 15886 / pay));
  expect(rates.slice(3)).toEqual(monthsAt(3, 6209 / pay));
  expect(describeSchedule(rates)).toMatchObject({
    threshold: 3,
    paid: 6,
    steps: [
      [1, 0.1542],
      [4, 0.0603],
      [7, 0],
    ],
  });
  expect(russianRates(103014, 1.5)[0]).toBeCloseTo((15886 * 1.5) / 103014);
  expect(russianRates(103014, 1.5)[3]).toBeCloseTo((6209 * 1.5) / 103014);
  expect(russianRates(3000, 1.5)[3]).toBeCloseTo((1863 * 1.5) / 3000);
  expect(russianRates(10000)[0]).toBe(0.75);
  expect(russianRates(10000)[3]).toBe(0.6);
});
test('weekly and daily payments sum to their days before rounding', () => {
  const egypt = calendarMonths([28, 0.75], [28, 0.65], [28, 0.55], [112, 0.45]);
  expect(describeSchedule(egypt)).toMatchObject({ second: 0.6341, threshold: 2, paid: 7 });
  const za = calendarMonths([238, 0.4368], [127, 0.2]);
  expect(describeSchedule(za)).toMatchObject({ threshold: 8, paid: 12 });
  expect((za.reduce((a: number, b: number) => a + b, 0) * 365) / 12).toBeCloseTo(
    238 * 0.4368 + 127 * 0.2,
    12,
  );
});
test('the eligibility calculation interpolates within known duration bands and rejects missing rows', () => {
  const data = new Map([
    ['DUR_AGGREGATE_MLT6', 60],
    ['DUR_AGGREGATE_MGE6LT12', 30],
    ['DUR_AGGREGATE_MGE12', 10],
  ]);
  expect(durationShare(data, 4)).toBeCloseTo(0.4);
  expect(durationShare(data, 9)).toBeCloseTo(0.75);
  expect(durationShare(data, 12)).toBeCloseTo(0.9);
  data.delete('DUR_AGGREGATE_MGE12');
  expect(durationShare(data, 12)).toBeUndefined();
});
test('German inflows compare the insurance column against the total for the same month', () => {
  const table =
    '5.4 Zugang in und Abgang aus Arbeitslosigkeit Deutschland 12.000 1.200 Deutschland 10.000 900 Deutschland 2.000 300 ';
  expect(inflowCounts(table)).toEqual([1200, 900, 300]);
  expect(() => inflowCounts(table.replace('900', '800'))).toThrow();
});
