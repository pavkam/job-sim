/** Months until a country makes as much again as before a slump, on average over its own past: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'estimated',
    from.wbGrowthHistory,
    'NY.GDP.MKTP.KD.ZG, 1961 to {year}: {a} slumps, {b} years in all below the best year before',
    {
      note: 'Months until a country makes as much again as before a slump, on average over its own past',
      method: method.slumpMonths,
    },
  ).with(['a', 'b'], {
    GRC: { 2008: [24, 4, 8] },
    ESP: { 2007: [12, 2, 2] },
    DEU: { 2008: [14.4, 5, 6] },
    USA: { 2007: [15, 4, 5] },
    BRA: { 2014: [27, 4, 9] },
    SAU: { 2016: [92, 3, 23] },
  }),
];
export const checks: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    '12 months or more; our own count, no second source',
  )
    .own()
    .of({ 'GRC DEU': '2008', 'ESP USA': '2007', BRA: '2014', SAU: '2016' }),
];
