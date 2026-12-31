import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const profitsControlledFrom: readonly Check[] = [
  check('total', 'agrees', 'researcher-1', '2026-12-31', 'The parts of all owners add up to 1')
    .own()
    .of({
      'AUT BEL BGR BIH CAN CHE CYP CZE DEU DNK ESP EST FIN FRA GRC HRV HUN IRL ISL ITA JPN LTU LUX LVA MKD MLT NLD NOR POL PRT ROU SRB SVK SVN SWE TUR USA':
        'whole',
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The country publishes no worth of companies by last owner',
  )
    .own()
    .of({ 'AUT BEL BGR BIH CYP GRC HRV IRL LUX LVA MKD MLT NLD NOR ROU SRB SVK SWE': 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'Eurostat has no profits by owner for this country',
  )
    .own()
    .of({ 'CAN CHE ISL JPN USA': 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-31',
    'Its part of what the companies are worth. Profits for each dollar of worth differ this much between owners in most countries',
    from.oecdFdiLastOwner,
  )
    .own()
    .with(['value', 'off', 'year'], {
      CZE: { AUT: [0.09419, 31.1, 2025], FRA: [0.06697, 38.1, 2025] },
      DEU: { FRA: [0.05995, 46.3, 2024], LUX: [0.1278, -42.6, 2024] },
      DNK: { FIN: [0.04608, 36.3, 2025], FRA: [0.0614, 70, 2025], USA: [0.2287, -40.3, 2025] },
      ESP: { FRA: [0.1143, 35.3, 2025], ITA: [0.06042, 61.7, 2025], USA: [0.1459, -29.3, 2025] },
      EST: { FIN: [0.1818, -44.2, 2025] },
      FIN: { DEU: [0.08184, 52.1, 2022], LUX: [0.07778, -26.5, 2022] },
      FRA: { CHE: [0.1275, -35.3, 2025], DEU: [0.1204, 54.8, 2025] },
      ITA: { CHE: [0.05929, 34.9, 2025], GBR: [0.04586, 59, 2025] },
      LTU: {
        DEU: [0.07317, -28.7, 2025],
        EST: [0.04053, 52.1, 2025],
        GBR: [0.1302, -37.6, 2025],
        SWE: [0.1428, 49.2, 2025],
      },
      POL: { FRA: [0.0833, 44.2, 2025], NLD: [0.08543, 57, 2025] },
      PRT: { DEU: [0.05999, 66, 2025], GBR: [0.08328, -35.7, 2025] },
      SVN: { DEU: [0.1235, -27.8, 2025], ITA: [0.0906, 41.2, 2025] },
      TUR: { ARE: [0.04599, 28.1, 2025] },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'Its part of what the companies are worth',
    from.oecdFdiLastOwner,
  )
    .own()
    .with(['value', 'off', 'year'], {
      CZE: { DEU: [0.2554, 23.1, 2025] },
      DEU: {
        CHE: [0.06875, -5.8, 2024],
        GBR: [0.08472, 6.4, 2024],
        NLD: [0.09916, -3, 2024],
        USA: [0.2505, 1.9, 2024],
      },
      DNK: { DEU: [0.06659, 4.5, 2025], SWE: [0.1237, 16.7, 2025] },
      ESP: { DEU: [0.1108, 9, 2025], GBR: [0.1353, -22.8, 2025] },
      EST: { DEU: [0.1081, -11.9, 2025], USA: [0.09216, 12.4, 2025] },
      FIN: { NOR: [0.07073, -2.3, 2022], SWE: [0.2077, 5.6, 2022] },
      FRA: { GBR: [0.1011, -5.1, 2025], ITA: [0.07637, 11.6, 2025], USA: [0.1822, 21.1, 2025] },
      ITA: { DEU: [0.1101, 21.6, 2025], FRA: [0.2383, 5.1, 2025], NLD: [0.06166, -11.5, 2025] },
      LTU: { USA: [0.2276, -21.6, 2025] },
      POL: { DEU: [0.1968, 2, 2025], USA: [0.09089, 20.4, 2025] },
      PRT: { NLD: [0.05575, -7.6, 2025], USA: [0.08994, 23.1, 2025] },
      SVN: {
        AUT: [0.1458, -6.3, 2025],
        CHE: [0.1186, 2.1, 2025],
        HUN: [0.0965, -3, 2025],
        USA: [0.05289, 3.5, 2025],
      },
      TUR: { DEU: [0.1053, 16.6, 2025], FRA: [0.0529, 15.7, 2025] },
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-1',
    '2026-12-31',
    'Its part of what the companies are worth is much further away than in most countries',
    from.oecdFdiLastOwner,
  )
    .own()
    .with(['value', 'off', 'year'], {
      DNK: { GBR: [0.09464, 74.5, 2025], NOR: [0.08277, 70.5, 2025] },
      ESP: { LUX: [0.02158, 396.3, 2025], NLD: [0.04385, 80.9, 2025] },
      EST: { SWE: [0.1378, 115.4, 2025] },
      FIN: { DNK: [0.03279, 160, 2022], FRA: [0.02921, 114.3, 2022] },
      FRA: { NLD: [0.04029, 100.1, 2025] },
      HUN: {
        AUT: [0.03954, 90.9, 2024],
        DEU: [0.09915, 161.6, 2024],
        FRA: [0.02111, 184.7, 2024],
        KOR: [0.03839, 143, 2024],
        NLD: [0.01278, 527.3, 2024],
        USA: [0.4039, -69.4, 2024],
      },
      ITA: { USA: [0.1049, 87.9, 2025] },
      LTU: { POL: [0.02243, 167.4, 2025] },
      PRT: { FRA: [0.09818, 106.4, 2025] },
      TUR: { ESP: [0.0693, 94.4, 2025], QAT: [0.03364, 76, 2025], USA: [0.05175, 81.7, 2025] },
    }),
];
