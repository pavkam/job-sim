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
    'recalculated',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'The six kinds added up and divided again from a fresh download of both of Eurostat’s tables',
  ).with(['value', 'off'], {
    AUT: {
      bonds: [0.02503, 0],
      business_unlisted: [0.1391, 0],
      deposits: [0.2109, 0],
      equity_listed: [0.1018, 0],
      housing: [0.4418, 0],
      pensions: [0.08137, 0],
    },
    BEL: {
      bonds: [0.01411, 0],
      business_unlisted: [0.1106, 0],
      deposits: [0.135, 0],
      equity_listed: [0.1174, 0],
      housing: [0.5458, 0],
      pensions: [0.07707, 0],
    },
    BGR: {
      bonds: [0.002603, 0],
      business_unlisted: [0.1443, 0],
      deposits: [0.1535, 0],
      equity_listed: [0.01342, 0],
      housing: [0.6397, 0],
      pensions: [0.04655, 0],
    },
    CYP: {
      bonds: [0.01312, 0],
      business_unlisted: [0.05806, 0],
      deposits: [0.2013, 0],
      equity_listed: [0.03413, 0],
      housing: [0.6456, 0],
      pensions: [0.04783, 0],
    },
    CZE: {
      bonds: [0.01291, 0],
      business_unlisted: [0.1542, 0],
      deposits: [0.1857, 0],
      equity_listed: [0.07588, 0],
      housing: [0.5387, 0],
      pensions: [0.03258, 0],
    },
    DEU: {
      bonds: [0.01102, 0],
      business_unlisted: [0.05815, 0],
      deposits: [0.1581, 0],
      equity_listed: [0.08579, 0],
      housing: [0.5718, 0],
      pensions: [0.1151, 0],
    },
    DNK: {
      bonds: [0.005742, 0],
      business_unlisted: [0.2399, 0],
      deposits: [0.1046, 0],
      equity_listed: [0.1098, 0],
      housing: [0.2212, 0],
      pensions: [0.3187, 0],
    },
    ESP: {
      bonds: [0.004205, 0],
      business_unlisted: [0.08313, 0],
      deposits: [0.1144, 0],
      equity_listed: [0.06908, 0],
      housing: [0.6906, 0],
      pensions: [0.03864, 0],
    },
    EST: {
      bonds: [0.00186, 0],
      business_unlisted: [0.3067, 0],
      deposits: [0.1427, 0],
      equity_listed: [0.0786, 0],
      housing: [0.4658, 0],
      pensions: [0.004233, 0],
    },
    FIN: {
      bonds: [0.003256, 0],
      business_unlisted: [0.1073, 0],
      deposits: [0.1366, 0],
      equity_listed: [0.1267, 0],
      housing: [0.5603, 0],
      pensions: [0.06581, 0],
    },
    FRA: {
      bonds: [0.003538, 0],
      business_unlisted: [0.1003, 0],
      deposits: [0.1298, 0],
      equity_listed: [0.04608, 0],
      housing: [0.5875, 0],
      pensions: [0.1328, 0],
    },
    GRC: {
      bonds: [0.01517, 0],
      business_unlisted: [0.1592, 0],
      deposits: [0.2979, 0],
      equity_listed: [0.047, 0],
      housing: [0.4533, 0],
      pensions: [0.02742, 0],
    },
    HRV: {
      bonds: [0.01447, 0],
      business_unlisted: [0.1361, 0],
      deposits: [0.2116, 0],
      equity_listed: [0.02959, 0],
      housing: [0.4877, 0],
      pensions: [0.1205, 0],
    },
    HUN: {
      bonds: [0.05424, 0],
      business_unlisted: [0.1296, 0],
      deposits: [0.08455, 0],
      equity_listed: [0.05809, 0],
      housing: [0.6533, 0],
      pensions: [0.02024, 0],
    },
    ITA: {
      bonds: [0.04161, 0],
      business_unlisted: [0.1327, 0],
      deposits: [0.1307, 0],
      equity_listed: [0.08313, 0],
      housing: [0.5204, 0],
      pensions: [0.09149, 0],
    },
    LTU: {
      bonds: [0.005512, 0],
      business_unlisted: [0.1646, 0],
      deposits: [0.1877, 0],
      equity_listed: [0.01802, 0],
      housing: [0.5639, 0],
      pensions: [0.06019, 0],
    },
    LUX: {
      bonds: [0.01437, 0],
      business_unlisted: [0.07717, 0],
      deposits: [0.1717, 0],
      equity_listed: [0.07024, 0],
      housing: [0.6173, 0],
      pensions: [0.04924, 0],
    },
    LVA: {
      bonds: [0.006033, 0],
      business_unlisted: [0.2253, 0],
      deposits: [0.2033, 0],
      equity_listed: [0.01367, 0],
      housing: [0.4249, 0],
      pensions: [0.1267, 0],
    },
    MLT: {
      bonds: [0.04097, 0],
      business_unlisted: [0.07798, 0],
      deposits: [0.1765, 0],
      equity_listed: [0.02742, 0],
      housing: [0.6549, 0],
      pensions: [0.02227, 0],
    },
    NLD: {
      bonds: [0.001166, 0],
      business_unlisted: [0.1012, 0],
      deposits: [0.1035, 0],
      equity_listed: [0.03127, 0],
      housing: [0.5117, 0],
      pensions: [0.2512, 0],
    },
    NOR: {
      bonds: [0.001047, 0],
      business_unlisted: [0.1031, 0],
      deposits: [0.1049, 0],
      equity_listed: [0.03977, 0],
      housing: [0.6307, 0],
      pensions: [0.1205, 0],
    },
    POL: {
      bonds: [0.003664, 0],
      business_unlisted: [0.08155, 0],
      deposits: [0.2849, 0],
      equity_listed: [0.04274, 0],
      housing: [0.5264, 0],
      pensions: [0.06074, 0],
    },
    PRT: {
      bonds: [0.006387, 0],
      business_unlisted: [0.167, 0],
      deposits: [0.2316, 0],
      equity_listed: [0.04427, 0],
      housing: [0.4994, 0],
      pensions: [0.05132, 0],
    },
    ROU: {
      bonds: [0.01635, 0],
      business_unlisted: [0.2339, 0],
      deposits: [0.2842, 0],
      equity_listed: [0.03655, 0],
      housing: [0.3327, 0],
      pensions: [0.09633, 0],
    },
    SVK: {
      bonds: [0.01464, 0],
      business_unlisted: [0.02874, 0],
      deposits: [0.161, 0],
      equity_listed: [0.05076, 0],
      housing: [0.6682, 0],
      pensions: [0.0767, 0],
    },
    SVN: {
      bonds: [0.002846, 0],
      business_unlisted: [0.08878, 0],
      deposits: [0.1601, 0],
      equity_listed: [0.03665, 0],
      housing: [0.6742, 0],
      pensions: [0.03736, 0],
    },
    SWE: {
      bonds: [0.003192, 0],
      business_unlisted: [0.1967, 0],
      deposits: [0.08851, 0],
      equity_listed: [0.135, 0],
      housing: [0.3026, 0],
      pensions: [0.274, 0],
    },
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
