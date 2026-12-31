import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const lowestPay: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'The year before had {a}. No second source',
  )
    .own()
    .with(['value', 'off', 'year', 'compared', 'a'], {
      ALB: [0.603, 1.5, 2021, 0.594, '0.60'],
      AZE: [0.5, -4.5, 2021, 0.523, '0.50'],
      BIH: [0.497, 6.2, 2023, 0.468, '0.50'],
      CHN: [0.424, -0.6, 2021, 0.427, 0.42],
      KAZ: [0.246, 3, 2020, 0.238, 0.25],
      KGZ: [0.158, 27.7, 2020, 0.124, 0.16],
      MNE: [0.533, -29.1, 2019, 0.751, 0.53],
      NIC: [0.665, 20, 2013, 0.554, 0.66],
      QAT: [0.09, 3.5, 2020, 0.087, 0.09],
      RUS: [0.298, 12.8, 2019, 0.264, '0.30'],
      RWA: [0.095, 28, 2023, 0.074, '0.10'],
      TJK: [0.599, 8, 2018, 0.555, '0.60'],
      UZB: [0.372, 7.9, 2021, 0.345, 0.37],
      ZMB: [0.715, 37.6, 2023, 0.52, 0.72],
    }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Neither the OECD nor the ILO has an amount',
  )
    .own()
    .of({ 'ARE AUT BRN DNK ERI FIN ITA NOR SGP SOM SWE': 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The survey before had {a}. No second source',
  )
    .own()
    .with(['value', 'off', 'year', 'compared', 'a'], {
      ARM: [0.567, 5.8, 2022, 0.536, 0.567],
      ATG: [0.646, 3.5, 2018, 0.624, 0.646],
      BEN: [0.8, 20, 2019, 0.667, 0.8],
      BFA: [0.669, -10.7, 2023, 0.75, 0.669],
      BGD: [1.042, 16.7, 2023, 0.893, 1.042],
      BHS: [0.675, 2, 2023, 0.662, 0.675],
      BLZ: [0.631, 6, 2018, 0.595, 0.631],
      BOL: [0.909, -1.8, 2023, 0.926, 0.909],
      BRA: [0.685, -2.9, 2023, 0.706, 0.685],
      CIV: [0.636, -14.1, 2019, 0.741, 0.636],
      COD: [0.78, 60.7, 2012, 0.485, 0.78],
      COK: [1.129, 24.8, 2019, 0.905, 1.129],
      COM: [0.786, 7.1, 2014, 0.733, 0.786],
      CYP: [0.478, 9, 2024, 0.438, 0.478],
      DOM: [0.931, 3.7, 2023, 0.898, 0.931],
      ECU: [1, -2.1, 2023, 1.022, 1],
      EGY: [0.959, -27.1, 2023, 1.315, 0.959],
      FJI: [0.866, 0.3, 2016, 0.864, 0.866],
      GEO: [0.029, 14.3, 2022, 0.025, 0.029],
      GHA: [0.297, 14.8, 2023, 0.258, 0.297],
      GMB: [0.57, 20.5, 2012, 0.473, 0.57],
      GNB: [0.317, 0, 2019, 0.317, 0.317],
      GTM: [1.541, 38.3, 2023, 1.114, 1.541],
      GUY: [0.589, 17.6, 2021, 0.501, 0.589],
      HND: [1.433, -0.4, 2023, 1.438, 1.433],
      IND: [0.343, 11.1, 2023, 0.309, 0.343],
      JAM: [1.25, -10.7, 2013, 1.4, 1.25],
      JOR: [0.867, 0, 2023, 0.867, 0.867],
      KIR: [0.765, 21.6, 2019, 0.629, 0.765],
      LAO: [0.5, -16.7, 2017, 0.6, 0.5],
      LBR: [0.598, -17.8, 2016, 0.728, 0.598],
      LKA: [0.313, -26.5, 2023, 0.425, 0.313],
      LSO: [0.81, -39.7, 2019, 1.344, 0.81],
      MDA: [0.806, 5.6, 2024, 0.764, 0.806],
      MLI: [0.667, 16.7, 2023, 0.571, 0.667],
      MLT: [0.425, 29.3, 2020, 0.329, 0.425],
      MMR: [0.624, -10, 2019, 0.693, 0.624],
      MNG: [0.524, 19, 2023, 0.44, 0.524],
      MUS: [0.772, 28.6, 2023, 0.6, 0.772],
      NER: [0.537, -10.7, 2019, 0.601, 0.537],
      NGA: [1, -23.1, 2019, 1.3, 1],
      PAK: [1, -4.2, 2020, 1.044, 1],
      PAN: [0.665, -7, 2023, 0.715, 0.665],
      PER: [0.732, 6.4, 2023, 0.688, 0.732],
      PHL: [0.546, 0, 2023, 0.546, 0.546],
      PRY: [0.916, -13, 2023, 1.052, 0.916],
      SEN: [0.89, 10.9, 2023, 0.802, 0.89],
      SLV: [0.936, 3.8, 2023, 0.901, 0.936],
      SUR: [0.603, -27.5, 2016, 0.832, 0.603],
      SWZ: [0.168, 20, 2021, 0.14, 0.168],
      TCD: [0.8, 0, 2018, 0.8, 0.8],
      TGO: [0.875, 30, 2019, 0.673, 0.875],
      THA: [0.67, -2.8, 2023, 0.689, 0.67],
      TLS: [0.511, -11.2, 2016, 0.575, 0.511],
      TTO: [0.594, 0, 2015, 0.594, 0.594],
      TZA: [0.383, -23.3, 2020, 0.5, 0.383],
      UGA: [0.591, 9.1, 2019, 0.542, 0.591],
      URY: [0.636, 12.9, 2023, 0.563, 0.636],
      VEN: [0.774, -5.5, 2011, 0.819, 0.774],
      VNM: [0.641, 3.4, 2023, 0.62, 0.641],
      WSM: [2.262, 308.1, 2018, 0.554, 2.262],
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    'The ILO counts all employees by the month, part-time ones among them, so its middle pay is another one',
    from.ilostatMinimumWage,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], {
      AUS: [0.67, 23, 2021, 0.545],
      BEL: [0.365, -23, 2025, 0.475],
      CAN: [0.591, 20, 2024, 0.492],
      COL: [1, 10.4, 2024, 0.905],
      EST: [0.364, -14.7, 2025, 0.427],
      FRA: [0.901, 44.2, 2025, 0.625],
      GBR: [0.767, 24, 2024, 0.619],
      GRC: [0.59, 17.9, 2025, 0.501],
      IRL: [0.571, 11.6, 2025, 0.511],
      LUX: [0.408, -27.7, 2025, 0.564],
      LVA: [0.385, -14.2, 2025, 0.448],
      PRT: [0.967, 64.2, 2025, 0.589],
      SVN: [0.453, -22.7, 2025, 0.585],
      TUR: [0.867, 83.6, 2025, 0.472],
      USA: [0.281, 16.5, 2025, 0.241],
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The ILO counts all employees by the month, part-time ones among them, so its middle pay is another one',
    from.ilostatMinimumWage,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], {
      BGR: [0.517, -2.9, 2025, 0.532],
      CHL: [0.714, 2.7, 2024, 0.695],
      CRI: [0.828, -2.3, 2024, 0.847],
      DEU: [0.461, -7, 2022, 0.496],
      ESP: [0.521, -5.7, 2025, 0.553],
      HRV: [0.528, -1.9, 2025, 0.539],
      LTU: [0.535, 6.8, 2025, 0.501],
      MEX: [0.773, 3.1, 2024, 0.749],
      NLD: [0.441, -8.7, 2025, 0.483],
    }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'One year only. No second source',
  )
    .own()
    .of({ 'BRB CMR CPV GIN GNQ LBN MHL MOZ MRT MWI NCL NPL PLW SLE TUN VUT': 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The ILO lists an amount of the lowest agreements, not of a law',
  )
    .own()
    .of({ 'CHE ETH ISL': 'whole' }),
  check('range', 'no_second_source', 'researcher-2', '2026-12-30', 'From 0 to 1')
    .own()
    .of({ 'CZE HUN ISR JPN KOR NZL POL ROU SVK': 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'A newspaper with the list of the provinces has the same amount, and no province below it. Four had not decided yet',
    from.idnMinimumList,
  )
    .own()
    .with(['value', 'off'], { IDN: [0.885, 0] }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'A newspaper names the same amount as the lowest in the country, unchanged since 2018',
    from.kenMinimumNews,
  )
    .own()
    .with(['value', 'off'], { KEN: [1.123, 0] }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'One year only. No second source',
  )
    .own()
    .of({ MKD: 'whole' }),
];
