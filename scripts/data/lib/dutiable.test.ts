import { describe, expect, it } from 'vitest';
import { dollars, monthlyRates, type CustomsAmount } from './dutiable.ts';

const row: CustomsAmount = {
  partner: 'A',
  period: '2026-08',
  basis: 'consumption',
  unit: 'USD',
  edition: 'one',
  calculatedDuties: 12,
  consumptionValue: 120,
  dutiableValue: 40,
};
const comparison = new Map<string, number | undefined>([
  ['A', 0.09],
  ['B', undefined],
]);
describe('Rates on all goods and dutiable goods', () => {
  it('changes only the divisor, keeping the difference from the published rate', () => {
    const [a, b] = monthlyRates([row], comparison);
    expect(a!.all).toEqual({ state: 'available', value: 0.1 });
    expect(a!.dutiable).toEqual({ state: 'available', value: 0.3 });
    expect(a!.differencePoints).toBeCloseTo(1);
    expect(b!.dutiable).toEqual({ state: 'missing base' });
    expect(b!.reported).toBeUndefined();
  });
  it('keeps missing duties, zero duties and a missing or zero denominator apart', () => {
    const noDuty = { ...row, calculatedDuties: 0, dutiableValue: 0 };
    const [first] = monthlyRates([noDuty], comparison);
    expect(first!.dutiable.state).toBe('zero base');
    expect(first!.all).toEqual({ state: 'available', value: 0 });
    const { calculatedDuties: omitted, ...missing } = row;
    expect(omitted).toBe(12);
    expect(monthlyRates([missing], comparison)[0]!.dutiable.state).toBe('missing duties');
    expect(monthlyRates([], comparison)[0]!.differencePoints).toBeUndefined();
  });
  it('rejects mismatched periods, bases, units, partners and inconsistent values', () => {
    for (const bad of [
      { period: '2026' },
      { period: '2026-09' },
      { basis: 'general' },
      { unit: 'USD thousands' },
      { partner: 'C' },
      { dutiableValue: 121 },
      { dutiableValue: 0 },
      { calculatedDuties: NaN },
      { calculatedDuties: -1 },
    ]) {
      expect(() => monthlyRates([{ ...row, ...bad }], comparison)).toThrow();
    }
    expect(() => monthlyRates([row, row], comparison)).toThrow(/duplicate/);
    expect(() => monthlyRates([row, { ...row, partner: 'B', edition: 'two' }], comparison)).toThrow(
      /one August/,
    );
  });
  it('keeps high rates and small positive amounts, never converts blanks to zero', () => {
    expect(monthlyRates([{ ...row, dutiableValue: 5 }], comparison)[0]!.dutiable).toEqual({
      state: 'available',
      value: 2.4,
    });
    expect(dollars('0.01')).toBe(0.01);
    expect(dollars('0')).toBe(0);
    expect(dollars(' ')).toBeUndefined();
    for (const bad of ['--', '1,000', '-1', '1%', 'NA', '12usd']) {
      expect(() => dollars(bad)).toThrow();
    }
  });
});
