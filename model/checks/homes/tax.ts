import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const tax: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'No second source was found.',
  )
    .own()
    .of({
      'AUS BGR CAN CZE DNK ESP EST GBR GRC HRV HUN IRL ISR ITA JPN LTU LUX LVA MEX POL PRT ROU SWE':
        'whole',
    }),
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
      AUT: [0.0001146, 14.9, 2024],
      BEL: [0.002811, 13, 2025],
      SVK: [0.0001753, -13.4, 2024],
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
      DEU: [0.0004601, 2.5, 2024],
      FIN: [0.001771, 2.2, 2024],
      FRA: [0.003638, 6.9, 2025],
      NLD: [0.001025, 4.1, 2025],
      SVN: [0.0005242, 4, 2024],
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'The same with the market value of homes that people live in themselves, from the Federal Reserve, in place of ours.',
    from.fedZ1Homes,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: [0.007582, 31.7, 2025] }),
];
