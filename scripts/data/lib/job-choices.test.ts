import { expect, it } from 'vitest';
import { records } from '../../world/records.mjs';
import { surveysOf } from './hours-bands.mjs';
import { CARE_BEFORE, lentWeek, sameYears } from './job-choices.mjs';
import { JAPAN } from './places/open_places.ts';
import { readTable } from './tables.mjs';

const care = [...CARE_BEFORE, ...JAPAN['health and care']];

it('compares Japan’s health and care with all work over the same years', () => {
  const recent = sameYears(JAPAN.all, care, 2021, 2025);
  expect(recent.all).toBeCloseTo(2.049, 3);
  expect(recent.kind).toBeCloseTo(2.206, 3);
  const whole = sameYears(JAPAN.all, care, 2017, 2025);
  expect(whole.all).toBeCloseTo(1.972, 3);
  expect(whole.kind).toBeCloseTo(1.857, 3);
  // Which of the two takes longer depends on the years.
  expect(recent.gap).toBeGreaterThan(0);
  expect(whole.gap).toBeLessThan(0);
  expect(() => sameYears(JAPAN.all, JAPAN['health and care'], 2017, 2025)).toThrow();
});

it('falls back on all countries with fewer than four alike', () => {
  const weeks = [1.1, 1.2, 1.3, 1, 1.5].map((week, i) => ({ iso3: String(i), income: i < 4 ? 'a' : 'b', week }));
  expect(lentWeek(weeks, 'a')).toMatchObject({ countries: 4, all: false });
  expect(lentWeek(weeks, 'a').week).toBeCloseTo(1.15, 12);
  expect(lentWeek(weeks, 'b')).toEqual({ countries: 5, week: 1.2, all: true });
});

it('tells how many gave no hours, and takes 2020 last', () => {
  const bands = { 'H01-14': 5, 'H15-29': 5, 'H30-34': 5, 'H35-39': 5, 'H40-48': 15, HGE49: 5 };
  const survey = (time: string, silent: number, status = '') =>
    Object.entries({ ...bands, X: silent, TOTAL: 40 + silent }).map(([band, people]) => ({
      ref_area: 'AAA', source: 's', time, classif1: 'HOW_BANDS_' + band, obs_value: String(people), obs_status: band === 'HGE49' ? status : '',
    }));
  const own = surveysOf([...survey('2020', 0), ...survey('2019', 60), ...survey('2023', 0, 'U'), ...survey('2011', 0)]).get('AAA')!;
  expect(own.map(one => one.id)).toEqual(['2019|s', '2020|s']);
  expect(own[0]!.unknown).toBeCloseTo(0.6, 12);
  expect(own[0]!.ratio).toBeCloseTo((187.5 + 630 + 280) / 25 / ((40 + 110 + 160 + 187.5 + 630 + 280) / 40), 12);
});

it('moves sixteen borrowed weeks by a thousandth or two without Iraq and the Comoros', async () => {
  const income = new Map(readTable('data/taxonomy/countries.csv').map(r => [r.iso3, r.income_level]));
  const facts = (await records('facts')).filter(f => f.indicator === 'full_time_hours');
  const weeks = facts
    .filter(f => f.method_id === 'm_full_time_hours_by_bands')
    .map(f => ({ iso3: f.iso3!, income: income.get(f.iso3)!, week: Number(f.value) }));
  const left = weeks.filter(({ iso3 }) => !['IRQ', 'COM'].includes(iso3));
  const lent = facts.filter(f => f.method_id === 'm_full_time_hours_fill').map(f => income.get(f.iso3)!);
  const moved = lent.filter(level => Math.abs(lentWeek(left, level).week - lentWeek(weeks, level).week) > 0.0005);
  expect([lent.length, moved.length]).toEqual([26, 16]);
  for (const level of new Set(lent)) {
    const [now, then] = [lentWeek(weeks, level), lentWeek(left, level)];
    expect(now.countries - then.countries).toBe(moved.includes(level) ? 1 : 0);
    expect(then.all).toBe(false);
    expect(Math.abs(now.week - then.week)).toBeLessThan(0.003);
  }
});
