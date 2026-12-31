import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const eatenAtHome: readonly Check[] = [
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The survey before it',
    from.faoRulis,
  )
    .own()
    .with(['value', 'off', 'year'], {
      ARM: [0.08, 3.9, 2012],
      ECU: [0.325, -2.99, 2006],
      ETH: [0.327, -2.39, 2014],
      GEO: [0.422, 4.46, 2020],
      GTM: [0.66, -2.51, 2011],
      MEX: [0.511, -2.48, 2020],
      MNG: [0.423, 12.8, 2018],
      PAK: [0.07, 1.45, 2016],
      PER: [0.331, 12.2, 2010],
    }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Between 0 and 1. There is one survey only, and no other publisher has it for this country',
  )
    .own()
    .of({ 'BEN BGD CMR GNB IRQ KEN MLI NER NIC NPL TGO TLS TZA VNM ZAF': 'whole' }),
  check(
    'second_source',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'The survey before it. So far apart that either the questions or the harvest changed: take the number as rough',
    from.faoRulis,
  )
    .own()
    .with(['value', 'off', 'year'], {
      BFA: [0.119, -76.7, 2014],
      CIV: [0.441, 161, 2008],
      GHA: [0.4, -31.9, 2013],
      MWI: [0.666, 19.6, 2017],
      SLE: [0.544, 24.8, 2011],
    }),
];
