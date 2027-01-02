import { describe, expect, it } from 'vitest';
import { byLaw, type Place, scope, type Use } from './europe.ts';
import file from './europe.json' with { type: 'json' };

const places = Object.entries(file.places as Readonly<Record<string, Place>>);
const of = (geo: string): Place => Object.fromEntries(places)[geo]!;
const USES: readonly Use[] = ['HC3', 'HC34', 'HCR1', 'HP2'];
const percent = (part?: number): string => (100 * part!).toFixed(1);

describe('care in Europe in 2024', () => {
  it('has child care among market producers in 33 places, 32 of them with the labour force survey', () => {
    const market = places.filter(
      ([, place]) => scope(place).marketOnly.childrenOfJobs !== undefined,
    );
    expect(market).toHaveLength(33);
    expect(market.every(([, place]) => scope(place).marketOnly.childrenOfSales !== undefined)).toBe(
      true,
    );
    const paired = market.filter(([, place]) => scope(place).jobsOverWorkers !== undefined);
    expect(paired).toHaveLength(32);
    expect(market.filter(one => !paired.includes(one)).map(([geo]) => geo)).toEqual(['UA']);
    expect(paired.filter(([, place]) => scope(place).jobsOverWorkers! < 0.9)).toHaveLength(30);
  });

  it('has the five countries of the note', () => {
    const rows = ['DE', 'ES', 'FR', 'NL', 'SE'].map(geo => {
      const { marketOnly, jobsOverWorkers } = scope(of(geo));
      return [
        (100 * marketOnly.childrenOfJobs!).toFixed(2),
        (100 * marketOnly.childrenOfSales!).toFixed(2),
        percent(jobsOverWorkers),
      ];
    });
    expect(rows).toEqual([
      ['2.18', '1.53', '80.3'],
      ['1.93', '1.33', '59.2'],
      ['20.77', '15.76', '20.7'],
      ['14.89', '12.20', '102.0'],
      ['1.19', '1.05', '43.3'],
    ]);
    expect(of('FR').flags).toContain('b');
  });

  it('has 117 parts that the law makes people pay, and both halves of 105 add up', () => {
    const all = places.flatMap(([, { money }]) => USES.flatMap(use => money[use] ?? []));
    expect(all).toHaveLength(117);
    const halves = all.filter(({ state, schemes }) => state !== undefined && schemes !== undefined);
    expect(halves).toHaveLength(105);
    for (const one of halves) {
      expect(Math.abs(one.byLaw - one.state! - one.schemes!)).toBeLessThanOrEqual(1);
    }
    expect(all.filter(({ flags }) => flags !== '')).toHaveLength(20);
    expect(places.filter(([, { money }]) => USES.every(use => money[use]))).toHaveLength(22);
  });

  it('keeps help with everyday life apart from care for health, and a missing one missing', () => {
    expect(USES.map(use => percent(byLaw(of('BE').money[use])))).toEqual([
      '82.3',
      '92.5',
      '8.5',
      '75.1',
    ]);
    expect(byLaw(of('DE').money.HCR1)).toBeUndefined();
    expect(byLaw()).toBeUndefined();
    expect(scope({ flags: '', money: {}, homes: { jobs: 5 } }).jobsOverWorkers).toBeUndefined();
  });
});
