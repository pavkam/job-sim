import { expect, test } from 'vitest';
import { numbers } from '../../../model/past/policyRate';
import { CRISES } from '../../../src/engine/crises';
import { emptyPolicyFile, observe, atYearEnd, missingRates, requireMonth } from './policyPeriods';

const point = (area: string, date: string, value: string, freq = 'M: Monthly') =>
  [
    'dataflow',
    'BIS:WS_CBPOL(1.0): Central bank policy rates',
    'I',
    freq,
    area + ': Example',
    date,
    value,
    '368: Per cent per year',
    '0: Units',
  ].join(',');
test('converts only a December monthly percentage to a fraction for that year', () => {
  const release = emptyPolicyFile();
  for (const [date, value] of [
    ['2009-01', '3.5'],
    ['2008-11', '1.75'],
    ['2008-12', '0.125'],
    ['2007-12', '4.25'],
    ['2010-12', '5'],
  ] as const) {
    observe(release, point('US', date, value), '2009-12');
  }
  expect(atYearEnd(release, 'US', 2008)).toBeCloseTo(0.00125, 12);
  expect(atYearEnd(release, 'US', 2007)).toBeCloseTo(0.0425);
  expect(atYearEnd(release, 'US', 2009)).toBeUndefined();
  expect(atYearEnd(release, 'US', 2010)).toBeUndefined();
  expect(release.monthly.get('US')?.period).toEqual('2009-01');
  expect(() => observe(release, point('US', '2008-12', '3'), '2009-12')).toThrow(/Conflicting/);
  expect(() =>
    observe(release, point('XM', '2008-12', '3').replace('0: Units', '2: Hundreds'), '2009-12'),
  ).toThrow(/units/);
});
test('a later day, missing number or a partial month cannot release an update', () => {
  const release = emptyPolicyFile();
  const last = '2026-12';
  const areas = ['CA', 'US'];
  const read = (line: string) => observe(release, line, last);
  read(point('CA', '2026-11', '2.5'));
  read(point('CA', last + '-18', '2.75', 'D: Daily'));
  for (const v of ['NaN', '', ' ']) {
    read(point('CA', last, v));
  }
  expect(missingRates(release, last, areas)).toEqual(areas);
  expect(release.daily.get('CA')?.value).toBe(2.75);
  read(point('US', last, '0'));
  expect(() => requireMonth(release, last, areas)).toThrow(/CA/);
  read(point('CA', last, '2.75'));
  expect(() => requireMonth(release, last, areas)).not.toThrow();
  expect(atYearEnd(release, 'US', 2026)).toBe(0);
});
test('six complete comparisons, the Thai gap and the independent Nigerian series', () => {
  const all = (iso: string) => numbers.filter(r => r.country === iso);
  for (const { iso3, from, to } of CRISES) {
    for (let year = from; year <= to; year++) {
      expect(all(iso3).filter(r => r.year === year)).toHaveLength(iso3 === 'THA' ? 0 : 1);
    }
  }
  expect(all('USA').map(r => r.value)).toEqual([0.0425, 0.00125, 0.00125]);
  expect(all('SAU').map(r => r.value)).toEqual([0.02, 0.02, 0.03]);
  expect(all('ESP').map(r => r.value)).toEqual([0.04, 0.025, 0.01, 0.01, 0.01, 0.0075, 0.0025]);
  expect(all('GRC').map(r => r.value)).toEqual(
    all('ESP')
      .slice(1)
      .map(r => r.value),
  );
  expect(all('DEU')).toHaveLength(5);
  expect(all('BRA')).toHaveLength(6);
  expect(all('NGA').map(r => r.value)).toEqual([0.13, 0.11, 0.14, 0.14, 0.14]);
});
