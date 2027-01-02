import { describe, expect, it } from 'vitest';
import file from './marked.json' with { type: 'json' };
import { type Edition, coverageLost } from './surveys.ts';
import { alternatives, changesOf, complete, nationalShares } from './compare.ts';

const editions = file.marked as unknown as (Edition & { before?: Edition })[];
const survey = (iso3: string) => editions.find(row => row.iso3 === iso3)!;

describe('Sensitivity to survey coverage', () => {
  it('retains the gap in Madagascar and agrees with the published earlier rates', () => {
    const now = survey('MDG');
    const rows = changesOf(now, now.before!);
    const get = (field: string) => rows.find(row => row.field === field)!;
    expect(get('women|parent_alone')).toMatchObject({ now: undefined, points: undefined });
    expect(get('women|parent_alone').before).toBeCloseTo(0.96338, 8);
    expect(get('men|parent_alone').now).toBeUndefined();
    expect(get('couple_children').before).toBeCloseTo(0.577, 4);
    expect(get('couple_children').points).toBeCloseTo(-49.62, 2);
    expect(get('other_earner_share').points).toBeCloseTo(-29.19, 2);
  });
  it('keeps the largest and most recent earlier surveys apart, including the 99.7% drop in Tunisia', () => {
    const now = survey('TUN');
    const earlier = now.before!;
    expect([now.people.TOTAL!.value, earlier.people.TOTAL!.value]).toEqual([9.647, 3636.708]);
    expect(coverageLost(now, earlier)).toBeCloseTo(0.99735, 5);
    const prior = { ...now, year: 2020 };
    const bad = {
      ...now,
      year: 2021,
      atWork: { ...now.atWork, 'all|C': { value: NaN, status: '' } },
    };
    expect(complete(bad)).toBe(false);
    const list = alternatives([now, earlier, bad, prior, survey('MDG')], now);
    expect(list.prior).toBe(prior);
    expect(list.largest).toBe(earlier);
    expect(changesOf(now, earlier).at(-1)?.points).toBeCloseTo(-13.39, 2);
    expect(nationalShares(now)['women|alone']).toBeUndefined();
  });
  it('distinguishes a reported zero from an absent optional cell', () => {
    const now = survey('MDG');
    const row = { ...now, atWork: { ...now.atWork, 'women|L': { value: 0, status: 'U' } } };
    const change = changesOf(row, now.before!).find(r => r.field === 'women|parent_alone');
    expect(change?.now).toBe(0);
    expect(change?.points).toBeCloseTo(-96.34, 2);
  });
  it('refuses to combine countries, years or incomplete editions', () => {
    const now = survey('TUN');
    expect(() => changesOf(now, survey('MDG').before!)).toThrow(/same country/);
    expect(() => changesOf(now, now)).toThrow(/earlier year/);
    expect(() => changesOf(now.before!, now)).toThrow(/earlier year/);
    expect(() => nationalShares({ ...now, people: {} })).toThrow(/Incomplete/);
    expect(alternatives([now], now)).toEqual({ prior: undefined, largest: undefined });
  });
});
