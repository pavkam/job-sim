import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const upkeep: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'No second source was found.',
  )
    .own()
    .of({
      'AUT BEL BGR CAN CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL ISR ITA JPN LTU LUX LVA MEX NLD PRT ROU SVK SVN SWE':
        'whole',
    }),
  check(
    'range',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'Outside what other countries show (0.05% to 1.5%). Taken as published, the reason was not found.',
  )
    .own()
    .of({ POL: 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'The same with the market value of homes that people live in themselves, from the Federal Reserve, in place of ours.',
    from.fedZ1Homes,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: [0.008146, 31.7, 2025] }),
];
