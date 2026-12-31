import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const owns: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'No second publisher read',
  )
    .own()
    .of({ 'AUS CAN CHE CHL COL GBR IDN IND IRL ISL ISR JPN KOR NZL RUS SGP TWN': 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'The OECD publishes the same balance sheets from the same offices, so it is no second source',
  )
    .own()
    .of({
      'AUT BEL BGR CYP CZE DEU DNK ESP EST FIN FRA GRC HRV HUN ITA LTU LUX LVA MLT NLD NOR POL PRT ROU SVK SVN SWE':
        'whole',
    }),
  check('range', 'no_second_source', 'researcher-1', '2026-12-30', 'No second publisher read')
    .own()
    .of({ 'BRA MEX TUR': 'whole' }),
  check(
    'second_source',
    'differs_open',
    'researcher-1',
    '2026-12-30',
    'The same six kinds from the balance sheets at the OECD, which count churches, clubs and charities with households. That alone may not explain the difference',
    from.oecdHouseholdSheets,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: [6.58, 11.5, 2025] }),
];
