import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const holds: readonly Check[] = [
  check(
    'total',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'The six kinds add up to one, and with loans to others and unpaid bills to all that the accounts say households hold in money',
  )
    .own()
    .of({ 'AUS CAN CHE CHL COL GBR IDN IND IRL ISL ISR JPN KOR NZL RUS': 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'No second publisher read',
  )
    .own()
    .of({ 'AUS CAN CHE CHL COL GBR IDN IND IRL ISL ISR JPN KOR NZL RUS SGP TWN': 'whole' }),
  check('total', 'agrees', 'researcher-1', '2026-12-30', 'The six shares add up to 1.0000')
    .own()
    .of({
      'AUT BEL BGR CYP CZE DEU DNK ESP EST FIN FRA GRC HRV HUN ITA LTU LUX LVA MLT NLD NOR POL PRT ROU SVK SVN SWE USA':
        'whole',
    }),
  check('range', 'agrees', 'researcher-1', '2026-12-30', 'A share between 0 and 1')
    .own()
    .of({
      'AUT BEL BGR CYP CZE DEU DNK ESP EST FIN FRA GRC HRV HUN ITA LTU LUX LVA MLT NLD NOR POL PRT ROU SVK SVN SWE USA':
        every(6),
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'Not compared yet: the ECB Household Finance and Consumption Survey is a second source but its tables were not opened',
  )
    .own()
    .of({
      'AUT BEL BGR CYP CZE DEU DNK ESP EST FIN FRA GRC HRV HUN ITA LTU LUX LVA MLT NLD NOR POL PRT ROU SVK SVN SWE':
        every(6),
    }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'The six parts add up to one. No second publisher read',
  )
    .own()
    .of({ 'BRA MEX TUR': every(6) }),
  check('total', 'agrees', 'researcher-2', '2026-12-31', 'The six kinds add up to one')
    .own()
    .of({ 'SGP TWN': 'whole' }),
  check(
    'second_source',
    'differs_open',
    'researcher-1',
    '2026-12-30',
    'SCF 2022 (BOND + SAVBND, weighted) against the DFA of 2026:Q3: The survey and the accounts value this asset differently; not traced further',
    from.fedScf2022,
  )
    .own()
    .with(['value', 'off'], { USA: { bonds: [0.01138, -48.2] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'SCF 2022 (BUS + NNRESRE, weighted) against the DFA of 2026:Q3: The survey values businesses as their owners do; the Financial Accounts use a different estimate of noncorporate equity',
    from.fedScf2022,
  )
    .own()
    .with(['value', 'off'], { USA: { business_unlisted: [0.23026, 99] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-1',
    '2026-12-30',
    'SCF 2022 (LIQ + CDS, weighted) against the DFA of 2026:Q3: The survey and the accounts value this asset differently; not traced further',
    from.fedScf2022,
  )
    .own()
    .with(['value', 'off'], { USA: { deposits: [0.059776, -50.8] } }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'SCF 2022 (STOCKS + NMMF + OTHMA, weighted) against the DFA of 2026:Q3: within 20%',
    from.fedScf2022,
  )
    .own()
    .with(['value', 'off'], { USA: { equity_listed: [0.1982, -12.1] } }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'SCF 2022 (HOUSES + ORESRE, weighted) against the DFA of 2026:Q3: within 20%',
    from.fedScf2022,
  )
    .own()
    .with(['value', 'off'], { USA: { housing: [0.33288, 10.1] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'SCF 2022 (RETQLIQ + CASHLI, weighted) against the DFA of 2026:Q3: The survey leaves out defined-benefit pension promises, which the Financial Accounts count',
    from.fedScf2022,
  )
    .own()
    .with(['value', 'off'], { USA: { pensions: [0.16751, -21.3] } }),
];
