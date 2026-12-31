import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const rentYield: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'No second source was found.',
  )
    .own()
    .of({ 'AUS BGR CAN CZE DNK EST GBR GRC HRV HUN IRL ISR JPN LTU LUX LVA MEX POL SWE': 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'The same with the value of the homes of households from the European Central Bank in place of ours. It counts land under homes only, and homes only.',
    from.ecbDwaHomes,
  )
    .own()
    .with(['value', 'off', 'year'], {
      AUT: [0.02719, 14.9, 2024],
      BEL: [0.02908, 13, 2025],
      ESP: [0.01577, 14.8, 2024],
      ITA: [0.03509, 15.3, 2024],
      PRT: [0.03569, -15.6, 2024],
      SVK: [0.04503, -13.4, 2024],
    }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'The same with the value of the homes of households from the European Central Bank in place of ours. It counts land under homes only, and homes only.',
    from.ecbDwaHomes,
  )
    .own()
    .with(['value', 'off', 'year'], {
      DEU: [0.02701, 2.5, 2024],
      FIN: [0.05324, 2.2, 2024],
      FRA: [0.02708, 6.9, 2025],
      NLD: [0.02114, 4.1, 2025],
      SVN: [0.02094, 4, 2024],
    }),
  check(
    'range',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'Outside what other countries show (1% to 8%). Taken as published, the reason was not found.',
  )
    .own()
    .of({ ROU: 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'The same with the market value of homes that people live in themselves, from the Federal Reserve, in place of ours.',
    from.fedZ1Homes,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: [0.06743, 31.7, 2025] }),
];
