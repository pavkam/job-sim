import { describe, expect, it } from 'vitest';
import { MINISTRY, ofAllTaxes } from './lebanon.ts';

/** What the model has for 2025, parts of GDP, from the IMF's record of 2024. */
const MODEL = {
  other: 0.00744824,
  consumption: 0.0826413,
  income: 0.000229293,
  profit: 0.00893655,
  property: 0.0063323,
  social: 7.03068e-9,
  trade: 0.0148213,
};
const all = Object.values(MODEL).reduce((sum, one) => sum + one, 0);

describe('taxes of Lebanon in 2024', () => {
  it('add up in both records', () => {
    const { incomeTaxes, profits, wages, gainsAndDividends, interest, penalties } = MINISTRY;
    expect(profits + wages + gainsAndDividends + interest + penalties).toBe(incomeTaxes);
    expect(all).toBeCloseTo(0.120409, 5);
  });

  it('are about the same in all, and the same for profits', () => {
    expect(MINISTRY.all / MINISTRY.gdp).toBeCloseTo(0.1, 2);
    expect(ofAllTaxes.profits).toBeCloseTo(MODEL.profit / all, 3);
  });

  it('have twenty times as much on wages alone at the ministry as on all income of people here', () => {
    expect(ofAllTaxes.wages).toBeCloseTo(0.041, 3);
    expect(MODEL.income / all).toBeCloseTo(0.0019, 4);
    expect(ofAllTaxes.wages / (MODEL.income / all)).toBeGreaterThan(20);
    expect(MINISTRY.wages / (MINISTRY.wages + MINISTRY.profits)).toBeCloseTo(0.353, 3);
    expect(MODEL.income / (MODEL.income + MODEL.profit)).toBeCloseTo(0.025, 3);
  });

  it('has contributions of almost nothing, which are a remainder and no finding', () => {
    expect(MODEL.social).toBeGreaterThan(0);
    expect(MODEL.social / all).toBeLessThan(1e-6);
  });
});
