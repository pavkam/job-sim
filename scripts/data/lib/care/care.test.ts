import { describe, expect, it } from 'vitest';
import { finland } from '../../../../model/countries/finland.ts';
import { norway } from '../../../../model/countries/norway.ts';
import { usa } from '../../../../model/countries/usa.ts';
import { byState, LARGE, type Service, SERVICES } from './funding.ts';
import funding from './funding.json' with { type: 'json' };
import { divide, NORWAY, partOfChildren } from './two_kinds.ts';
import { CENSUS, ILO, ways } from './us_census.ts';
import { PENDING, SALES_2024, shares, YEARS } from './us_providers.ts';

const FINLAND = {
  all: 212_305,
  children: 61_362,
  health: 150_943,
  ofChildren: [42_798, 18_564],
  ofHealth: [98_342, 37_466, 15_135],
};

describe('two kinds of carers', () => {
  it('has the parts of Finland and Norway', () => {
    expect(partOfChildren(FINLAND)).toBeCloseTo(0.289, 3);
    expect(partOfChildren(NORWAY.jobs)).toBeCloseTo(0.372, 3);
  });

  it('refuses rows that do not add up, as with a masked count', () => {
    expect(() => partOfChildren({ ...FINLAND, ofHealth: [98_342, 37_466, 0] })).toThrow('add up');
  });

  it('leaves all carers of the country as they were', () => {
    for (const all of [0.079059, 0.092838, 0.1]) {
      const { child_carers, health_carers } = divide(all, 0.28902758);
      expect(child_carers + health_carers).toBeCloseTo(all, 12);
    }
  });

  it('stands in the model for Finland, and brings no rule on training with it', () => {
    const carers = JSON.stringify(finland.jobs.workers);
    expect(carers).toContain('child_carers');
    expect(JSON.stringify([finland.jobs.trainingByLaw, finland.jobs.openByLaw])).not.toMatch(
      /child_carers|health_carers/,
    );
  });

  it('keeps the dated Norway counts together and the incompatible US count separate', () => {
    const jobs=JSON.stringify(norway.jobs.workers);
    expect(jobs).toContain('child_carers');
    expect(jobs).toContain('health_carers');
    expect(JSON.stringify([norway.jobs.trainingByLaw,norway.jobs.openByLaw])).not.toMatch(/child_carers|health_carers/);
    const split=divide(0.092838,partOfChildren(NORWAY.jobs));
    expect(split.child_carers+split.health_carers).toBeCloseTo(0.092838,13);
    expect(NORWAY.previous.children/NORWAY.previous.all).toBeCloseTo(0.371,3);
    expect(CENSUS.active).toBe(false);
    expect(JSON.stringify(usa.jobs.workers)).not.toContain('child_carers');
  });

  it('does not use a fractional job or a zero total as a survey split',()=>{
    expect(()=>partOfChildren({...NORWAY.jobs,all:0})).toThrow();
    expect(()=>partOfChildren({...NORWAY.jobs,ofChildren:[92810.5,12937.5]})).toThrow();
    expect(()=>divide(0.1,Number.NaN)).toThrow();
  });
});

describe('carers in the United States, by the census and by the ILO', () => {
  it('are twice as many in the census, and the scaling of the model is not why', () => {
    const [all] = ways();
    expect(all!.ofAll).toBeCloseTo(0.0409, 4);
    // The model's 2.0865% is the part in the survey itself.
    expect(ILO.carers / ILO.all).toBeCloseTo(0.020865, 5);
  });

  it('give no steady part for child care, however the line is drawn', () => {
    const parts = ways().map(({ ofChildren }) => ofChildren);
    expect(parts[0]).toBeCloseTo(0.418, 3);
    expect(parts[1]).toBeCloseTo(0.197, 3);
    expect(Math.max(...parts) - Math.min(...parts)).toBeGreaterThan(0.3);
  });
});

describe('child care as a part of social care in the United States', () => {
  it('has the parts of both years, and employees alone apart', () => {
    const [before, now] = [shares(YEARS[2023]), shares(YEARS[2024])];
    expect([before.jobs, before.aloneInChildCare].map(one => (100 * one).toFixed(2))).toEqual([
      '19.99',
      '33.80',
    ]);
    expect(
      [now.jobs, now.aloneInChildCare, now.employeesOnly].map(one => (100 * one).toFixed(2)),
    ).toEqual(['19.80', '33.06', '14.86']);
  });

  it('has the sales of 2024, and is not used yet', () => {
    expect(SALES_2024.employers + SALES_2024.alone).toBeCloseTo(SALES_2024.children, 3);
    expect((100 * SALES_2024.children) / SALES_2024.care).toBeCloseTo(11.47, 2);
    expect(PENDING.active).toBe(false);
  });
});

describe('what the state pays of health and care in the United States', () => {
  const of = (year: '2024' | '2025', titles: readonly string[]): Service[] => {
    const services: Readonly<Record<string, Service>> = funding.amounts[year];
    return titles.map(title => services[title]!);
  };
  const percent = (...given: Parameters<typeof byState>): string =>
    (100 * byState(...given).share).toFixed(2);

  it('is the same added up and taken off, in both years', () => {
    for (const [year, most] of [
      ['2024', 2],
      ['2025', 1],
    ] as const) {
      expect(byState(of(year, Object.values(SERVICES).flat())).apart, year).toBeLessThanOrEqual(
        most,
      );
    }
  });

  it('has the parts of the note', () => {
    expect(percent(of('2024', SERVICES.health))).toBe('46.71');
    expect(percent(of('2025', SERVICES.health))).toBe('46.54');
    expect(percent(of('2024', SERVICES.social_care))).toBe('70.80');
    expect(percent(of('2025', SERVICES.social_care))).toBe('70.97');
  });

  it('is less without the smaller programmes, and never adds care at home twice', () => {
    expect(percent(of('2025', SERVICES.social_care), LARGE)).toBe('63.00');
    expect(new Set(Object.values(SERVICES).flat()).size).toBe(7);
    expect(() => byState([{ all: 1, payers: {} }])).toThrow('No line');
  });
});
