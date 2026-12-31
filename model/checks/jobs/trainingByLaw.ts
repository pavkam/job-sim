import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const trainingByLaw: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'What the country itself reports to the Commission. No second list was found that we may read',
  )
    .own()
    .of({
      'AUT BEL CYP CZE ESP EST FIN HRV LIE LTU NLD PRT ROU SVN SWE':
        'teachers lawyers primary_teach',
      BGR: 'lawyers',
      'CHE DNK GRC HUN IRL ISL ITA LUX NOR POL SVK': 'elec_trades teachers lawyers primary_teach',
      DEU: 'elec_trades teachers',
      FRA: 'elec_trades lawyers',
      'LVA MLT': 'teachers lawyers',
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-31',
    'The highest level of the list begins at four years. It cannot say five',
    from.euRegulatedProfessions,
  )
    .own()
    .with(['value', 'off'], {
      AUT: { doctors: [4, 25] },
      BEL: { doctors: [4, 25] },
      BGR: { doctors: [4, 25] },
      CHE: { doctors: [4, 25] },
      CYP: { doctors: [4, 25] },
      CZE: { doctors: [4, 25] },
      DEU: { doctors: [4, 25] },
      DNK: { doctors: [4, 25] },
      ESP: { doctors: [4, 25] },
      EST: { doctors: [4, 25] },
      FIN: { doctors: [4, 25] },
      FRA: { doctors: [4, 25] },
      GRC: { doctors: [4, 25] },
      HRV: { doctors: [4, 25] },
      HUN: { doctors: [4, 25] },
      IRL: { doctors: [4, 25] },
      ISL: { doctors: [4, 25] },
      ITA: { doctors: [4, 25] },
      LIE: { doctors: [4, 25] },
      LTU: { doctors: [4, 25] },
      LUX: { doctors: [4, 25] },
      LVA: { doctors: [1, 400] },
      MLT: { doctors: [4, 25] },
      NLD: { doctors: [3, 67] },
      NOR: { doctors: [4, 25] },
      POL: { doctors: [4, 25] },
      PRT: { doctors: [4, 25] },
      ROU: { doctors: [4, 25] },
      SVK: { doctors: [4, 25] },
      SVN: { doctors: [4, 25] },
      SWE: { doctors: [4, 25] },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'The level that the country reports to the Commission begins at the same number of years',
    from.euRegulatedProfessions,
  )
    .own()
    .with(['value', 'off'], {
      AUT: { nurses: [3, 0] },
      BEL: { nurses: [3, 0] },
      CHE: { nurses: [3, 0] },
      CZE: { nurses: [3, 0] },
      DEU: { nurses: [3, 0] },
      DNK: { nurses: [3, 0] },
      ESP: { nurses: [3, 0] },
      EST: { nurses: [3, 0] },
      FIN: { nurses: [3, 0] },
      LTU: { nurses: [3, 0] },
      LUX: { nurses: [3, 0] },
      MLT: { nurses: [3, 0] },
      NLD: { nurses: [3, 0] },
      POL: { nurses: [3, 0] },
      ROU: { nurses: [3, 0] },
      SVK: { nurses: [3, 0] },
      SVN: { nurses: [3, 0] },
      SWE: { nurses: [3, 0] },
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'The country is on the list of the Commission for this work, but its entry names no level of training',
  )
    .own()
    .of({ 'BGR FRA HRV HUN LIE NOR PRT': 'nurses' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'Read in the law or in what the office in charge says of it. No second source was opened',
  )
    .own()
    .of({ 'BRA IND': every(2), CHN: 'nurses', USA: 'care_personal' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-31',
    'The country reports a level that begins at four years: it asks for more than the common law, or counts more in',
    from.euRegulatedProfessions,
  )
    .own()
    .with(['value', 'off'], {
      CYP: { nurses: [4, -25] },
      GRC: { nurses: [4, -25] },
      IRL: { nurses: [4, -25] },
      ISL: { nurses: [4, -25] },
      ITA: { nurses: [4, -25] },
      LVA: { nurses: [4, -25] },
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'Read in the law or in what the office in charge says of it. No second source was opened',
  )
    .own()
    .of({
      'ETH GBR KEN MEX NGA TUR': every(4),
      IDN: every(2),
      JPN: 'teachers doctors nurses primary_teach',
    }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The law itself, read at the legal database of the state',
  )
    .own()
    .of({ JPN: 'child_carers' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'Our stand-in. No list of all states was found that we may read',
  )
    .own()
    .of({ USA: 'doctors nurses' }),
];
