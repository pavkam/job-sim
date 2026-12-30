import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const steeredAgainst: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The IMF has no monthly exchange rates of the last years for this country',
    from.imfErMonthly,
  )
    .own()
    .of({ 'AFG GIN MMR MRT MWI SDN SLE SOM VEN YEM': 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'Typical monthly move around its trend, three years to {a}-M{b}: {c}% against the dollar, {d}% against the euro',
    from.imfErMonthly,
  )
    .own()
    .with(['a', 'b', 'c', 'd'], {
      AGO: [2026, '09', 0.28, 1.39],
      ALB: [2026, 11, '1.10', 0.33],
      AZE: [2026, '09', '0.00', 1.08],
      BDI: [2026, '07', 0.01, 1.17],
      BGD: [2026, 10, 0.31, 1.28],
      BOL: [2026, 10, '1.50', 1.69],
      CHN: [2026, 11, 0.47, 0.78],
      CRI: [2026, 10, 0.54, 1.19],
      DOM: [2026, '07', 0.82, 1.59],
      DZA: [2026, 11, 0.33, 0.63],
      GHA: [2026, '01', 2.25, 3.06],
      GMB: [2026, '07', 0.42, 1.19],
      GTM: [2026, 10, 0.07, 0.99],
      HTI: [2026, '07', 0.17, 1.34],
      IND: [2026, 11, 0.51, 1.23],
      JAM: [2026, 10, 0.37, 1.06],
      KEN: [2026, 10, 0.41, 1.41],
      KGZ: [2026, '07', 0.11, 0.95],
      LAO: [2026, '06', 0.77, '0.90'],
      LKA: [2026, '07', '0.60', 1.32],
      MNG: [2026, 11, 0.13, 1.19],
      MOZ: [2025, '08', '0.00', 1.31],
      PNG: [2026, '09', 0.09, 1.02],
      ROU: [2026, 10, 1.12, 0.18],
      RWA: [2026, 10, 0.34, 1.18],
      SLB: [2026, '09', 0.31, '0.80'],
      SRB: [2026, 10, 0.97, 0.07],
      TJK: [2026, '09', 0.48, 1.28],
      TUN: [2026, '09', 0.94, 0.25],
      TUR: [2026, '09', 0.48, 1.39],
      UZB: [2026, 10, 0.57, 1.22],
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'Typical monthly move around its trend, three years to {a}-M{b}: {c}% against the dollar, {d}% against the euro. It stayed close to neither',
    from.imfErMonthly,
  )
    .own()
    .with(['a', 'b', 'c', 'd'], {
      ARG: [2026, 10, '2.20', 3.22],
      BLR: [2026, '09', 1.38, 1.04],
      COD: [2026, '01', 0.86, 1.83],
      ETH: [2025, '09', '2.60', 2.44],
      LBR: [2025, '08', 0.61, 1.44],
      MDG: [2025, 12, 0.77, 1.29],
      NGA: [2026, 10, 2.81, 3.29],
      SSD: [2025, '05', 5.14, 3.01],
      SUR: [2026, '09', 1.53, 1.65],
      TON: [2026, '08', 0.58, 0.73],
      VUT: [2026, '09', 0.71, 0.67],
      ZWE: [2026, '09', 14.95, 15.33],
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'Typical monthly move around its trend, three years to 2026-M10: 0.28% against the dollar, 1.06% against the euro. It moved more against the currency that the IMF names than against the other',
    from.imfErMonthly,
  )
    .own()
    .of({ ARM: 'whole' }),
  check(
    'second_source',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'Typical monthly move around its trend, three years to 2026-M{a}: {b}% against the dollar, 1.14% against the euro. So in these years it did stay close to one of them, though the IMF names none',
    from.imfErMonthly,
  )
    .own()
    .with(['a', 'b'], { PAK: [10, 0.11], SYC: ['08', '0.40'] }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Typical monthly move around its trend, three years to 2026-M09: 0.79% against the dollar, 1.01% against the euro. Neither of the two can test a basket',
    from.imfErMonthly,
  )
    .own()
    .of({ WSM: 'whole' }),
];
