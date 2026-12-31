import { describe, expect, it } from 'vitest';
import { cannotBe, fewerOutOfWork, moreThanAdded, type Told } from './tableChecks';

const FINE: Told = {
  gdp: [-0.01, -0.02, -0.01],
  unemploymentRate: [0.01, 0.02, 0.01],
  unemployed0: 0.05,
  added: 0.04,
  lost: 0.1,
  created: 0.04,
};

describe('what cannot be in a story of lost jobs', () => {
  it('finds nothing in a run where jobs and output fall', () => {
    expect(cannotBe(FINE)).toEqual([]);
  });

  it('finds fewer people out of work than at the start, but not for a single year', () => {
    expect(cannotBe({ ...FINE, unemploymentRate: [0.01, -0.02, 0.01] })).toEqual([]);
    expect(cannotBe({ ...FINE, unemploymentRate: [0.01, -0.02, -0.02] })).toEqual([
      'fewer out of work than at the start at the end of 2 years',
    ]);
  });

  it('takes fewer people out of work for no fault where the bank of another country sets the rate', () => {
    const boom = { ...FINE, unemploymentRate: [0.01, -0.02, -0.02] };
    expect(cannotBe(boom, true)).toEqual([]);
    expect(fewerOutOfWork(boom)).toBe('fewer out of work than at the start at the end of 2 years');
    const nobodyLeft = { ...boom, unemploymentRate: [0, -0.02, -0.045] };
    expect(cannotBe(nobodyLeft, true)).toEqual(['only 0.5% out of work, 5.0% at the start']);
  });

  it('finds a country where nobody is left to hire, unless it began that way', () => {
    const last = { ...FINE, unemploymentRate: [0.01, 0.01, -0.042] };
    expect(cannotBe(last)).toEqual(['only 0.8% out of work, 5.0% at the start']);
    expect(cannotBe({ ...FINE, unemployed0: 0.005, unemploymentRate: [0, 0, 0] })).toEqual([]);
  });

  it('names a country that ends with more output than the story itself adds', () => {
    expect(moreThanAdded({ ...FINE, gdp: [0, 0.02, 0.04] })).toBeUndefined();
    expect(moreThanAdded({ ...FINE, gdp: [0, 0.02, 0.06] })).toBe(
      'GDP ends 6.0% above the start, the story itself adds 4.0%',
    );
    expect(moreThanAdded({ ...FINE, added: -0.02, gdp: [0, 0, 0.01] })).toBe(
      'GDP ends 1.0% above the start, the story itself adds 0.0%',
    );
  });

  it('finds a story that opens more jobs than it takes', () => {
    expect(cannotBe({ ...FINE, lost: 0.03 })).toEqual([
      'the story opens 4.0% of the jobs and takes 3.0%',
    ]);
  });
});
