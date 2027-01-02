import { describe, expect, it } from 'vitest';
import {
  impliedGdp,
  maldivesDebit,
  canShareGdp,
  reconstructedTravel,
  libyanCredit,
} from './travel-comparison.ts';
describe('Travel as a share of GDP', () => {
  it('preserves reported zeros and missing inputs separately', () => {
    expect(reconstructedTravel(50, 0)).toBe(0);
    expect(reconstructedTravel(undefined, 0)).toBeUndefined();
    expect(reconstructedTravel(50, undefined)).toBeUndefined();
    expect(reconstructedTravel(50, 12)).toBe(6);
    expect(() => reconstructedTravel(50, 101)).toThrow();
    expect(() => reconstructedTravel(0, 0)).toThrow();
  });
  it('does not attribute a one-sided change to the same GDP revision', () => {
    const credits = impliedGdp(50, 0.125);
    const debit = impliedGdp(10, 0.025);
    expect(canShareGdp(credits, debit)).toBe(true);
    expect(canShareGdp(credits, impliedGdp(10, 0.0248))).toBe(false);
    expect(() => impliedGdp(0, 0)).toThrow();
  });
  it('allows for both ends of a six significant digit interval', () => {
    const { low, high } = impliedGdp(12, 0.0219011);
    expect(low).toBeCloseTo(12 / 0.02190115, 9);
    expect(high).toBeCloseTo(12 / 0.02190105, 9);
  });
  const entry = 'In millions of US dollars 2023 Items\nb-Travel\n-Credit 0.0 -\n- Debit 2,680.0';
  it('reads only a dated credit with explicit units and direction', () => {
    expect(libyanCredit(entry)).toBe(0);
    expect(libyanCredit(entry.replace('0.0 -', '0.1 -'))).toBe(100000);
    for (const s of [
      entry.replace('Credit', 'Debit'),
      entry.replace('0.0 -', ' -'),
      entry.replace('2023', '2022'),
      entry.replace('US dollars', 'dinars'),
      entry + entry,
    ]) {
      expect(() => libyanCredit(s)).toThrow();
    }
  });
});

it('takes the annual debit for the named year and checks the published units', () => {
  const data =
    '<h1>Travel, debit</h1><td>4143</td><td>Annual</td>Values in Millions (M) of US dollar <td> 2.45 </td>{"dates":["2025-12-31","2026-12-31"],"values":["2453123.90","7000000"]}';
  expect(maldivesDebit(data, 2025)).toBeCloseTo(2453123.9);
  for (const other of [
    data.replace('Annual', 'Monthly'),
    data.replace('debit', 'credit'),
    data.replace('2.45', '3.45'),
    data.replace('2025', '2024'),
    data.replace('2453123.90', ''),
  ]) {
    expect(() => maldivesDebit(other, 2025)).toThrow();
  }
});
