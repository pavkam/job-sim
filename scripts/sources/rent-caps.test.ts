import { test, expect } from 'vitest';
import { rentCaps } from '../data/lib/rent-caps.mjs';

test('a missing spending limit leaves the whole rent profile open, a measured zero caps rent at zero', () => {
  const shares = new Map([2, 4, 6, 8, 10].map(d => ['KIRd' + d, d / 100]));
  expect(rentCaps(shares, 'KIR')).toEqual([0.02, 0.04, 0.06, 0.08, 0.1]);
  expect(rentCaps(shares, 'AIA')).toBeUndefined();
  shares.delete('KIRd6');
  shares.set('AIAd6', 0.4);
  expect(rentCaps(shares, 'KIR')).toBeUndefined();
  for (const invalid of [-1, Number.NaN, 1.1]) {
    shares.set('KIRd6', invalid);
    expect(rentCaps(shares, 'KIR')).toBeUndefined();
  }
  shares.set('KIRd6', 0);
  expect(rentCaps(shares, 'KIR')?.[2]).toBe(0);
});
