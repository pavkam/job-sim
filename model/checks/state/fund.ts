import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const fund: readonly Check[] = [
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'The IMF has the state holding {a}% of GDP abroad. Close to the fund.',
    from.imfIip,
  )
    .own()
    .with(['value', 'off', 'year', 'a'], {
      AGO: [0.01907, -5.2, 2025, 1.9],
      PER: [0.01244, 14.8, 2025, 1.2],
      TLS: [9.17, -6.4, 2025, 917],
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'The IMF has the state holding {a}% of GDP abroad: money that it holds in another form, such as pension reserves, loans or deposits. The figure does not say which.',
    from.imfIip,
  )
    .own()
    .with(['value', 'year', 'a'], {
      AND: [0.4672, 2025, 47],
      DEU: [0.05989, 2025, '6.0'],
      GRD: [0.1333, 2025, 13],
      JPN: [0.05142, 2025, 5.1],
      LTU: [0.09262, 2025, 9.3],
      LVA: [0.05134, 2025, 5.1],
      PRT: [0.08435, 2025, 8.4],
      SVN: [0.09959, 2025, '10.0'],
      SWE: [0.2608, 2025, 26],
      VCT: [0.103, 2025, 10],
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'The country does not tell the IMF what its state holds abroad.',
  )
    .own()
    .of({
      'ARE BDI BIH BLZ BRB BRN COG DZA ERI FJI GMB HTI IRQ JAM KGZ LAO LBY LSO MMR MRT MWI NIC NPL NZL OMN QAT SGP SOM TCD TGO TJK UKR ZAF ZMB':
        'whole',
    }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'The IMF has the state holding {a}% of GDP abroad, which fits.',
    from.imfIip,
  )
    .own()
    .with(['value', 'year', 'a'], {
      ATG: [0.01939, 2025, 1.9],
      AUT: [0.03348, 2025, 3.3],
      BOL: [0.0001313, 2025, '0.0'],
      CHE: [0.03019, 2025, '3.0'],
      CMR: [0, 2024, '0.0'],
      CRI: [0.002513, 2025, 0.3],
      CZE: [0.01715, 2025, 1.7],
      DMA: [0.0301, 2025, '3.0'],
      DNK: [0.02339, 2025, 2.3],
      DOM: [0, 2025, '0.0'],
      GEO: [0.00004437, 2025, '0.0'],
      GTM: [0.001763, 2025, 0.2],
      HND: [0.003666, 2025, 0.4],
      ISL: [0.0004179, 2025, '0.0'],
      KHM: [0, 2025, '0.0'],
      KNA: [0.0123, 2025, 1.2],
      LBR: [0, 2025, '0.0'],
      MDA: [0.00001917, 2025, '0.0'],
      MKD: [0.0007233, 2025, 0.1],
      MLI: [0, 2022, '0.0'],
      MNE: [0, 2025, '0.0'],
      NLD: [0.04084, 2025, 4.1],
      PRY: [0, 2025, '0.0'],
      SLE: [0, 2024, '0.0'],
      SRB: [0.00004287, 2025, '0.0'],
      TZA: [0, 2025, '0.0'],
      URY: [0.0003385, 2025, '0.0'],
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'The IMF has the state holding {a}% of GDP abroad. More than the fund: the state holds more abroad than this fund.',
    from.imfIip,
  )
    .own()
    .with(['value', 'off', 'year', 'a'], {
      AUS: [0.1258, 30, 2025, 13],
      CAN: [0.07226, 678.5, 2025, 7.2],
      ISR: [0.02909, 774.9, 2025, 2.9],
      KOR: [0.3012, 144.3, 2025, 30],
      PAN: [0.02347, 31.9, 2025, 2.3],
    }),
  check('range', 'agrees', 'researcher-3', '2026-12-30', 'Between 0 and 20 times GDP.')
    .own()
    .of({ 'AZE BWA CHL KAZ NOR SAU': 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    "The IMF's investment position does not give the state's holdings abroad for this country.",
  )
    .own()
    .of({ 'AZE SAU': 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    "The IMF's investment position has the state holding 0% of GDP in shares, bonds, loans and deposits abroad, end of 2025. Less than the fund: the IIP leaves out what the fund holds at home, and funds the country counts outside the state.",
    from.imfIip,
  )
    .own()
    .with(['value', 'off', 'year'], { BWA: [0, -100, 2025] }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    "The IMF's investment position has the state holding {a}% of GDP in shares, bonds, loans and deposits abroad, end of 2025. Close to the fund.",
    from.imfIip,
  )
    .own()
    .with(['value', 'off', 'year', 'a'], {
      CHL: [0.03911, 9.5, 2025, 4],
      NOR: [4.229, 9.5, 2025, 423],
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'The IMF has the state holding {a}% of GDP abroad. Less than the fund: money invested at home is not in it, nor is a fund that the country counts outside the state.',
    from.imfIip,
  )
    .own()
    .with(['value', 'off', 'year', 'a'], {
      CHN: [0, -100, 2025, '0.0'],
      KWT: [0.0796, -98.7, 2025, '8.0'],
      RUS: [0.00127, -97.7, 2025, 0.1],
      RWA: [0.01418, -36.7, 2025, 1.4],
      TTO: [0.002026, -99.1, 2025, 0.2],
      UGA: [0, -100, 2025, '0.0'],
      USA: [0.002001, -28.9, 2025, 0.2],
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    "The IMF's investment position has the state holding 21% of GDP in shares, bonds, loans and deposits abroad, end of 2025. More than the fund: the state holds more abroad than this fund, or the fund is counted with the central bank.",
    from.imfIip,
  )
    .own()
    .with(['value', 'off', 'year'], { KAZ: [0.2058, 22.4, 2025] }),
];
