/** Share of its sales that go abroad. */
import { INDUSTRIES } from '../../kit/names';
import { joined, noneKnown, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'agri',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const listOurFill = guesses(
  'share',
  from.ourFill,
  'Median of 5 countries: Americas, Upper-middle income',
  { error: noneKnown, note: note.sectorExportShare, method: method.fillMedian },
);
const listCepiiBaci = guesses(
  'share',
  from.cepiiBaci,
  'BACI HS22, version 202601, {year}: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 32.5% of GDP; sales of mining: 21.7% of GDP',
  { error: noneKnown, method: method.miningExportShare },
);
const listOurFillMiningExportShareFill = guesses(
  'share',
  from.ourFill,
  'Median of VNM THA CHN TUN SEN ARG CIV IND, where the ground earns about as much as here, 1.1% of GDP',
  {
    error: noneKnown,
    note: 'Trade records show only 39.2% of the exports that the national accounts have, so they weren’t used.',
    method: method.miningExportShareFill,
  },
);

const lowIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.071347, 0.17807, 0.11913, 0.24629, 0.2383, 0.11987, 0.12546, 0.0059987, 0.00070672, 0.10512,
    0.10512, 0.14929, 0.12639, 0.1019, 0.1019, 0.12729, 0.079192, 0.079192, 0.024546, 0.19581,
    0.19581, 0.19581, 0.0013585, 0.011061, 0.0050539, 0.0050539, 0.12505, 0.013306,
  ]),
  2022,
  {
    at: words(
      'Median of ',
      { mining: '14', rest: '18' },
      ' countries: Low income or Lower-middle income',
    ),
  },
);
const africaLowerMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.10607, 0.17074, 0.12864, 0.19474, 0.2777, 0.16321, 0.13012, 0.0055314, 0.00064326, 0.1289,
    0.1289, 0.14097, 0.093208, 0.14678, 0.14678, 0.13208, 0.082779, 0.082779, 0.025526, 0.15856,
    0.15856, 0.15856, 0.0026246, 0.0046222, 0.0087942, 0.0087942, 0.14213, 0.02058,
  ]),
  2022,
  {
    at: words('Median of ', { mining: '9', rest: '11' }, ' countries: Africa, Lower-middle income'),
  },
);
const americasHighIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.27032, 0.43971, 0.27424, 0.35585, 0.31055, 0.27916, 0.3898, 0.02285, 0.000010525, 0.15704,
    0.15704, 0.20449, 0.137, 0.10698, 0.10698, 0.1076, 0.06464, 0.06464, 0.0067369, 0.12084,
    0.12084, 0.12084, 0.0086892, 0.023669, 0.0028406, 0.0028406, 0.10292, 0.016938,
  ]),
  2022,
  { at: 'Median of 4 countries: Americas, High income' },
);
const europeAndCentralAsiaUpperMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.088972, 0.23767, 0.29693, 0.19229, 0.28348, 0.33144, 0.29359, 0.011025, 0.0033326, 0.13962,
    0.13962, 0.23888, 0.1805, 0.12592, 0.12592, 0.25416, 0.091317, 0.091317, 0.013484, 0.17268,
    0.17268, 0.17268, 0.0020201, 0.0036988, 0.0029733, 0.0029733, 0.085074, 0.015062,
  ]),
  2022,
  { at: 'Median of 4 countries: Europe and Central Asia, Upper-middle income' },
);
const americasUpperMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.17615, 0.54929, 0.18665, 0.1186, 0.18129, 0.35497, 0.17781, 0.010245, 0.00012488, 0.10889,
    0.10889, 0.076209, 0.12293, 0.031984, 0.031984, 0.039883, 0.011929, 0.011929, 0.00645, 0.062235,
    0.062235, 0.062235, 0.0000047124, 0.0024997, 0.00094608, 0.00094608, 0.052358, 0.0050098,
  ]),
  2022,
);
const asiaAndThePacificLowerMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.031056, 0.19661, 0.10742, 0.30492, 0.13043, 0.058743, 0.097806, 0.0050687, 0.00071959,
    0.10512, 0.10512, 0.13672, 0.14973, 0.05277, 0.05277, 0.12297, 0.039905, 0.039905, 0.022445,
    0.36359, 0.36359, 0.36359, 0.00072106, 0.013047, 0.0047363, 0.0047363, 0.088033, 0.010457,
  ]),
  2022,
  {
    at: words(
      'Median of ',
      { mining: '4', rest: '6' },
      ' countries: Asia and the Pacific, Lower-middle income',
    ),
  },
);
const asiaAndThePacificUpperMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.044596, 0.16033, 0.19529, 0.30806, 0.14854, 0.42048, 0.51729, 0.0020418, 0.000074513, 0.14429,
    0.14429, 0.21596, 0.15412, 0.046456, 0.046456, 0.1324, 0.045834, 0.045834, 0.028098, 0.48715,
    0.48715, 0.48715, 0.00015611, 0.0016473, 0.0071381, 0.0071381, 0.11447, 0.018324,
  ]),
  2022,
  { at: 'Median of 6 countries: Asia and the Pacific, Upper-middle income' },
);
const asiaAndThePacificHighIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.1144, 0.10374, 0.14329, 0.27022, 0.31224, 0.28388, 0.34435, 0.0022535, 0.0024894, 0.20163,
    0.20163, 0.28703, 0.09635, 0.14385, 0.14385, 0.11399, 0.054612, 0.054612, 0.017617, 0.14171,
    0.14171, 0.14171, 0.00020982, 0.022198, 0.0048085, 0.0048085, 0.079613, 0.016771,
  ]),
  2022,
  {
    at: words(
      'Median of ',
      { mining: '7', rest: '8' },
      ' countries: Asia and the Pacific, High income',
    ),
  },
);
const lowerMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.080677, 0.17074, 0.11989, 0.24686, 0.20998, 0.11765, 0.13012, 0.0055314, 0.00064326, 0.11059,
    0.11059, 0.14097, 0.11163, 0.096119, 0.096119, 0.13208, 0.075605, 0.075605, 0.025526, 0.19334,
    0.19334, 0.19334, 0.00161, 0.010525, 0.0049881, 0.0049881, 0.10798, 0.010563,
  ]),
  2022,
  { at: words('Median of ', { mining: '13', rest: '17' }, ' countries: Lower-middle income') },
);

export const soldAbroad = {
  AFG: lowIncome,
  AGO: listCepiiBaci.of({ mining: 0.95 }, 2024, {
    note: 'Trade records show 1.49 times what mining sells here, so it stands at the most, 95%.',
  }),
  ALB: joined(
    listOurFill.of(
      row(columns)([
        0.088972, 0.29693, 0.19229, 0.28348, 0.33144, 0.29359, 0.011025, 0.0033326, 0.13962,
        0.13962, 0.23888, 0.1805, 0.12592, 0.12592, 0.25416, 0.091317, 0.091317, 0.013484, 0.17268,
        0.17268, 0.17268, 0.0020201, 0.0036988, 0.0029733, 0.0029733, 0.085074, 0.015062,
      ]),
      2022,
      { at: 'Median of 4 countries: Europe and Central Asia, Upper-middle income' },
    ),
    listOurFillMiningExportShareFill.of({ mining: 0.117 }, 2024),
  ),
  ARE: listCepiiBaci.of({ mining: 0.95 }, 2024, {
    at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 35.3% of GDP; sales of mining: 25.8% of GDP',
    note: 'Trade records show 1.37 times what mining sells here, so it stands at the most, 95%.',
  }),
  ARM: joined(
    listOurFill.of(
      row(columns)([
        0.088972, 0.29693, 0.19229, 0.28348, 0.33144, 0.29359, 0.011025, 0.0033326, 0.13962,
        0.13962, 0.23888, 0.1805, 0.12592, 0.12592, 0.25416, 0.091317, 0.091317, 0.013484, 0.17268,
        0.17268, 0.17268, 0.0020201, 0.0036988, 0.0029733, 0.0029733, 0.085074, 0.015062,
      ]),
      2022,
      { at: 'Median of 4 countries: Europe and Central Asia, Upper-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 26.3% of GDP; sales of mining: 4.3% of GDP',
      note: 'Trade records show 6.07 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  AZE: joined(
    listOurFill.of(
      row(columns)([
        0.088972, 0.29693, 0.19229, 0.28348, 0.33144, 0.29359, 0.011025, 0.0033326, 0.13962,
        0.13962, 0.23888, 0.1805, 0.12592, 0.12592, 0.25416, 0.091317, 0.091317, 0.013484, 0.17268,
        0.17268, 0.17268, 0.0020201, 0.0036988, 0.0029733, 0.0029733, 0.085074, 0.015062,
      ]),
      2022,
      { at: 'Median of 4 countries: Europe and Central Asia, Upper-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.7323 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 29.1% of GDP; sales of mining: 39.8% of GDP',
    }),
  ),
  BDI: lowIncome,
  BEN: africaLowerMiddleIncome,
  BFA: joined(
    listOurFill.of(
      row(columns)([
        0.071347, 0.11913, 0.24629, 0.2383, 0.11987, 0.12546, 0.0059987, 0.00070672, 0.10512,
        0.10512, 0.14929, 0.12639, 0.1019, 0.1019, 0.12729, 0.079192, 0.079192, 0.024546, 0.19581,
        0.19581, 0.19581, 0.0013585, 0.011061, 0.0050539, 0.0050539, 0.12505, 0.013306,
      ]),
      2022,
      { at: 'Median of 18 countries: Low income or Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 35.5% of GDP; sales of mining: 29.3% of GDP',
      note: 'Trade records show 1.21 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  BHR: joined(
    listOurFill.of(
      row(columns)([
        0.20177, 0.27178, 0.38357, 0.42542, 0.45241, 0.48282, 0.027202, 0.0050466, 0.2221, 0.2221,
        0.40821, 0.25544, 0.15751, 0.15751, 0.25958, 0.10865, 0.10865, 0.016022, 0.20764, 0.20764,
        0.20764, 0.0052489, 0.024408, 0.006387, 0.006387, 0.087848, 0.030201,
      ]),
      2022,
      { at: 'Median of 47 countries: High income' },
    ),
    listOurFillMiningExportShareFill.of({ mining: 0.599 }, 2024, {
      at: 'Median of COD ZMB RUS KAZ BRN AUS SAU CHL, where the ground earns about as much as here, 13.6% of GDP',
      note: 'Trade records show only 44.1% of the exports that the national accounts have, so they weren’t used.',
    }),
  ),
  BHS: americasHighIncome,
  BIH: europeAndCentralAsiaUpperMiddleIncome,
  BLZ: americasUpperMiddleIncome,
  BOL: joined(
    listOurFill.of(
      row(columns)([
        0.080677, 0.11989, 0.24686, 0.20998, 0.11765, 0.13012, 0.0055314, 0.00064326, 0.11059,
        0.11059, 0.14097, 0.11163, 0.096119, 0.096119, 0.13208, 0.075605, 0.075605, 0.025526,
        0.19334, 0.19334, 0.19334, 0.00161, 0.010525, 0.0049881, 0.0049881, 0.10798, 0.010563,
      ]),
      2022,
      { at: 'Median of 17 countries: Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.7182 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 10.8% of GDP; sales of mining: 15.0% of GDP',
    }),
  ),
  BRB: americasHighIncome,
  BTN: asiaAndThePacificLowerMiddleIncome,
  BWA: joined(
    listOurFill.of(
      row(columns)([
        0.093499, 0.18901, 0.20811, 0.18662, 0.37476, 0.29386, 0.0044585, 0.00015438, 0.14045,
        0.14045, 0.20702, 0.15601, 0.063368, 0.063368, 0.11351, 0.045834, 0.045834, 0.013371,
        0.12125, 0.12125, 0.12125, 0.00015611, 0.0026578, 0.0024531, 0.0024531, 0.083231, 0.013217,
      ]),
      2022,
      { at: 'Median of 18 countries: Upper-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 15.3% of GDP; sales of mining: 12.5% of GDP',
      note: 'Trade records show 1.22 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  COG: joined(
    listOurFill.of(
      row(columns)([
        0.10607, 0.12864, 0.19474, 0.2777, 0.16321, 0.13012, 0.0055314, 0.00064326, 0.1289, 0.1289,
        0.14097, 0.093208, 0.14678, 0.14678, 0.13208, 0.082779, 0.082779, 0.025526, 0.15856,
        0.15856, 0.15856, 0.0026246, 0.0046222, 0.0087942, 0.0087942, 0.14213, 0.02058,
      ]),
      2022,
      { at: 'Median of 11 countries: Africa, Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.9262 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 35.1% of GDP; sales of mining: 37.8% of GDP',
    }),
  ),
  COM: africaLowerMiddleIncome,
  CPV: joined(
    listOurFill.of(
      row(columns)([
        0.093499, 0.18901, 0.20811, 0.18662, 0.37476, 0.29386, 0.0044585, 0.00015438, 0.14045,
        0.14045, 0.20702, 0.15601, 0.063368, 0.063368, 0.11351, 0.045834, 0.045834, 0.013371,
        0.12125, 0.12125, 0.12125, 0.00015611, 0.0026578, 0.0024531, 0.0024531, 0.083231, 0.013217,
      ]),
      2022,
      { at: 'Median of 18 countries: Upper-middle income' },
    ),
    listOurFillMiningExportShareFill.of({ mining: 0.599 }, 2024, {
      at: 'Median of COD ZMB RUS KAZ BRN AUS SAU CHL, where the ground earns about as much as here, 13.7% of GDP',
      note: 'Trade records show only 7.5% of the exports that the national accounts have, so they weren’t used.',
    }),
  ),
  CUB: americasUpperMiddleIncome,
  DJI: africaLowerMiddleIncome,
  DOM: joined(
    listOurFill.of(
      row(columns)([
        0.17615, 0.18665, 0.1186, 0.18129, 0.35497, 0.17781, 0.010245, 0.00012488, 0.10889, 0.10889,
        0.076209, 0.12293, 0.031984, 0.031984, 0.039883, 0.011929, 0.011929, 0.00645, 0.062235,
        0.062235, 0.062235, 0.0000047124, 0.0024997, 0.00094608, 0.00094608, 0.052358, 0.0050098,
      ]),
      2022,
    ),
    listOurFillMiningExportShareFill.of({ mining: 0.117 }, 2024, {
      at: 'Median of CHN TUN VNM SEN THA ARG CIV IND, where the ground earns about as much as here, 1.4% of GDP',
      note: 'Trade records show only 49.9% of the exports that the national accounts have, so they weren’t used.',
    }),
  ),
  DZA: joined(
    listOurFill.of(
      row(columns)([
        0.093499, 0.18901, 0.20811, 0.18662, 0.37476, 0.29386, 0.0044585, 0.00015438, 0.14045,
        0.14045, 0.20702, 0.15601, 0.063368, 0.063368, 0.11351, 0.045834, 0.045834, 0.013371,
        0.12125, 0.12125, 0.12125, 0.00015611, 0.0026578, 0.0024531, 0.0024531, 0.083231, 0.013217,
      ]),
      2022,
      { at: 'Median of 18 countries: Upper-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.8175 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 13.1% of GDP; sales of mining: 16.0% of GDP',
    }),
  ),
  ECU: joined(
    listOurFill.of(
      row(columns)([
        0.17615, 0.18665, 0.1186, 0.18129, 0.35497, 0.17781, 0.010245, 0.00012488, 0.10889, 0.10889,
        0.076209, 0.12293, 0.031984, 0.031984, 0.039883, 0.011929, 0.011929, 0.00645, 0.062235,
        0.062235, 0.062235, 0.0000047124, 0.0024997, 0.00094608, 0.00094608, 0.052358, 0.0050098,
      ]),
      2022,
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 14.8% of GDP; sales of mining: 9.5% of GDP',
      note: 'Trade records show 1.55 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  ETH: lowIncome,
  FJI: asiaAndThePacificUpperMiddleIncome,
  GAB: joined(
    listOurFill.of(
      row(columns)([
        0.093499, 0.18901, 0.20811, 0.18662, 0.37476, 0.29386, 0.0044585, 0.00015438, 0.14045,
        0.14045, 0.20702, 0.15601, 0.063368, 0.063368, 0.11351, 0.045834, 0.045834, 0.013371,
        0.12125, 0.12125, 0.12125, 0.00015611, 0.0026578, 0.0024531, 0.0024531, 0.083231, 0.013217,
      ]),
      2022,
      { at: 'Median of 18 countries: Upper-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.6098 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 33.2% of GDP; sales of mining: 54.4% of GDP',
    }),
  ),
  GEO: europeAndCentralAsiaUpperMiddleIncome,
  GHA: joined(
    listOurFill.of(
      row(columns)([
        0.10607, 0.12864, 0.19474, 0.2777, 0.16321, 0.13012, 0.0055314, 0.00064326, 0.1289, 0.1289,
        0.14097, 0.093208, 0.14678, 0.14678, 0.13208, 0.082779, 0.082779, 0.025526, 0.15856,
        0.15856, 0.15856, 0.0026246, 0.0046222, 0.0087942, 0.0087942, 0.14213, 0.02058,
      ]),
      2022,
      { at: 'Median of 11 countries: Africa, Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.6458 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 12.6% of GDP; sales of mining: 19.4% of GDP',
    }),
  ),
  GIN: joined(
    listOurFill.of(
      row(columns)([
        0.10607, 0.12864, 0.19474, 0.2777, 0.16321, 0.13012, 0.0055314, 0.00064326, 0.1289, 0.1289,
        0.14097, 0.093208, 0.14678, 0.14678, 0.13208, 0.082779, 0.082779, 0.025526, 0.15856,
        0.15856, 0.15856, 0.0026246, 0.0046222, 0.0087942, 0.0087942, 0.14213, 0.02058,
      ]),
      2022,
      { at: 'Median of 11 countries: Africa, Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.7764 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 24.3% of GDP; sales of mining: 31.2% of GDP',
    }),
  ),
  GMB: lowIncome,
  GNB: lowIncome,
  GTM: americasUpperMiddleIncome,
  GUM: asiaAndThePacificHighIncome,
  GUY: joined(
    listOurFill.of(
      row(columns)([
        0.27032, 0.27424, 0.35585, 0.31055, 0.27916, 0.3898, 0.02285, 0.000010525, 0.15704, 0.15704,
        0.20449, 0.137, 0.10698, 0.10698, 0.1076, 0.06464, 0.06464, 0.0067369, 0.12084, 0.12084,
        0.12084, 0.0086892, 0.023669, 0.0028406, 0.0028406, 0.10292, 0.016938,
      ]),
      2022,
      { at: 'Median of 4 countries: Americas, High income' },
    ),
    listCepiiBaci.of({ mining: 0.7759 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 73.4% of GDP; sales of mining: 94.6% of GDP',
    }),
  ),
  HND: lowerMiddleIncome,
  HTI: lowerMiddleIncome,
  IRN: joined(
    listOurFill.of(
      row(columns)([
        0.044596, 0.19529, 0.30806, 0.14854, 0.42048, 0.51729, 0.0020418, 0.000074513, 0.14429,
        0.14429, 0.21596, 0.15412, 0.046456, 0.046456, 0.1324, 0.045834, 0.045834, 0.028098,
        0.48715, 0.48715, 0.48715, 0.00015611, 0.0016473, 0.0071381, 0.0071381, 0.11447, 0.018324,
      ]),
      2022,
      { at: 'Median of 6 countries: Asia and the Pacific, Upper-middle income' },
    ),
    listOurFillMiningExportShareFill.of({ mining: 0.599 }, 2024, {
      at: 'Median of SAU BRN KAZ COD ZMB RUS AUS CHL, where the ground earns about as much as here, 27.2% of GDP',
      note: 'Trade records show only 11.8% of the exports that the national accounts have, so they weren’t used.',
    }),
  ),
  IRQ: joined(
    listOurFill.of(
      row(columns)([
        0.093499, 0.18901, 0.20811, 0.18662, 0.37476, 0.29386, 0.0044585, 0.00015438, 0.14045,
        0.14045, 0.20702, 0.15601, 0.063368, 0.063368, 0.11351, 0.045834, 0.045834, 0.013371,
        0.12125, 0.12125, 0.12125, 0.00015611, 0.0026578, 0.0024531, 0.0024531, 0.083231, 0.013217,
      ]),
      2022,
      { at: 'Median of 18 countries: Upper-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.7108 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 35.2% of GDP; sales of mining: 49.5% of GDP',
    }),
  ),
  JAM: americasUpperMiddleIncome,
  KGZ: joined(
    listOurFill.of(
      row(columns)([
        0.080677, 0.11989, 0.24686, 0.20998, 0.11765, 0.13012, 0.0055314, 0.00064326, 0.11059,
        0.11059, 0.14097, 0.11163, 0.096119, 0.096119, 0.13208, 0.075605, 0.075605, 0.025526,
        0.19334, 0.19334, 0.19334, 0.00161, 0.010525, 0.0049881, 0.0049881, 0.10798, 0.010563,
      ]),
      2022,
      { at: 'Median of 17 countries: Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 42.9% of GDP; sales of mining: 3.0% of GDP',
      note: 'Trade records show 14.21 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  KWT: joined(
    listOurFill.of(
      row(columns)([
        0.20177, 0.27178, 0.38357, 0.42542, 0.45241, 0.48282, 0.027202, 0.0050466, 0.2221, 0.2221,
        0.40821, 0.25544, 0.15751, 0.15751, 0.25958, 0.10865, 0.10865, 0.016022, 0.20764, 0.20764,
        0.20764, 0.0052489, 0.024408, 0.006387, 0.006387, 0.087848, 0.030201,
      ]),
      2022,
      { at: 'Median of 47 countries: High income' },
    ),
    listCepiiBaci.of({ mining: 0.371 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 20.6% of GDP; sales of mining: 55.5% of GDP',
    }),
  ),
  LAO: listCepiiBaci.of({ mining: 0.95 }, 2024, {
    at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 12.4% of GDP; sales of mining: 4.0% of GDP',
    note: 'Trade records show 3.08 times what mining sells here, so it stands at the most, 95%.',
  }),
  LBN: lowerMiddleIncome,
  LBR: joined(
    listOurFill.of(
      row(columns)([
        0.071347, 0.11913, 0.24629, 0.2383, 0.11987, 0.12546, 0.0059987, 0.00070672, 0.10512,
        0.10512, 0.14929, 0.12639, 0.1019, 0.1019, 0.12729, 0.079192, 0.079192, 0.024546, 0.19581,
        0.19581, 0.19581, 0.0013585, 0.011061, 0.0050539, 0.0050539, 0.12505, 0.013306,
      ]),
      2022,
      { at: 'Median of 18 countries: Low income or Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 25.5% of GDP; sales of mining: 24.2% of GDP',
      note: 'Trade records show 1.05 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  LBY: joined(
    listOurFill.of(
      row(columns)([
        0.093499, 0.18901, 0.20811, 0.18662, 0.37476, 0.29386, 0.0044585, 0.00015438, 0.14045,
        0.14045, 0.20702, 0.15601, 0.063368, 0.063368, 0.11351, 0.045834, 0.045834, 0.013371,
        0.12125, 0.12125, 0.12125, 0.00015611, 0.0026578, 0.0024531, 0.0024531, 0.083231, 0.013217,
      ]),
      2022,
      { at: 'Median of 18 countries: Upper-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 58.7% of GDP; sales of mining: 52.7% of GDP',
      note: 'Trade records show 1.11 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  LCA: americasUpperMiddleIncome,
  LKA: asiaAndThePacificUpperMiddleIncome,
  LSO: joined(
    listOurFill.of(
      row(columns)([
        0.10607, 0.12864, 0.19474, 0.2777, 0.16321, 0.13012, 0.0055314, 0.00064326, 0.1289, 0.1289,
        0.14097, 0.093208, 0.14678, 0.14678, 0.13208, 0.082779, 0.082779, 0.025526, 0.15856,
        0.15856, 0.15856, 0.0026246, 0.0046222, 0.0087942, 0.0087942, 0.14213, 0.02058,
      ]),
      2022,
      { at: 'Median of 11 countries: Africa, Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 14.2% of GDP; sales of mining: 8.5% of GDP',
      note: 'Trade records show 1.67 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  MAC: asiaAndThePacificHighIncome,
  MDA: europeAndCentralAsiaUpperMiddleIncome,
  MDG: lowIncome,
  MDV: asiaAndThePacificUpperMiddleIncome,
  MKD: europeAndCentralAsiaUpperMiddleIncome,
  MLI: joined(
    listOurFill.of(
      row(columns)([
        0.071347, 0.11913, 0.24629, 0.2383, 0.11987, 0.12546, 0.0059987, 0.00070672, 0.10512,
        0.10512, 0.14929, 0.12639, 0.1019, 0.1019, 0.12729, 0.079192, 0.079192, 0.024546, 0.19581,
        0.19581, 0.19581, 0.0013585, 0.011061, 0.0050539, 0.0050539, 0.12505, 0.013306,
      ]),
      2022,
      { at: 'Median of 18 countries: Low income or Lower-middle income' },
    ),
    listOurFillMiningExportShareFill.of({ mining: 0.6693 }, 2024, {
      at: 'Median of AUS CHL RUS ZMB COD NOR PER KAZ, where the ground earns about as much as here, 9.7% of GDP',
      note: 'Trade records show only 18.8% of the exports that the national accounts have, so they weren’t used.',
    }),
  ),
  MNE: europeAndCentralAsiaUpperMiddleIncome,
  MNG: joined(
    listOurFill.of(
      row(columns)([
        0.044596, 0.19529, 0.30806, 0.14854, 0.42048, 0.51729, 0.0020418, 0.000074513, 0.14429,
        0.14429, 0.21596, 0.15412, 0.046456, 0.046456, 0.1324, 0.045834, 0.045834, 0.028098,
        0.48715, 0.48715, 0.48715, 0.00015611, 0.0016473, 0.0071381, 0.0071381, 0.11447, 0.018324,
      ]),
      2022,
      { at: 'Median of 6 countries: Asia and the Pacific, Upper-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 59.5% of GDP; sales of mining: 35.6% of GDP',
      note: 'Trade records show 1.67 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  MOZ: joined(
    listOurFill.of(
      row(columns)([
        0.071347, 0.11913, 0.24629, 0.2383, 0.11987, 0.12546, 0.0059987, 0.00070672, 0.10512,
        0.10512, 0.14929, 0.12639, 0.1019, 0.1019, 0.12729, 0.079192, 0.079192, 0.024546, 0.19581,
        0.19581, 0.19581, 0.0013585, 0.011061, 0.0050539, 0.0050539, 0.12505, 0.013306,
      ]),
      2022,
      { at: 'Median of 18 countries: Low income or Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 33.8% of GDP; sales of mining: 18.1% of GDP',
      note: 'Trade records show 1.87 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  MRT: joined(
    listOurFill.of(
      row(columns)([
        0.10607, 0.12864, 0.19474, 0.2777, 0.16321, 0.13012, 0.0055314, 0.00064326, 0.1289, 0.1289,
        0.14097, 0.093208, 0.14678, 0.14678, 0.13208, 0.082779, 0.082779, 0.025526, 0.15856,
        0.15856, 0.15856, 0.0026246, 0.0046222, 0.0087942, 0.0087942, 0.14213, 0.02058,
      ]),
      2022,
      { at: 'Median of 11 countries: Africa, Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 30.8% of GDP; sales of mining: 14.0% of GDP',
      note: 'Trade records show 2.21 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  MWI: lowIncome,
  NAM: joined(
    listOurFill.of(
      row(columns)([
        0.10607, 0.12864, 0.19474, 0.2777, 0.16321, 0.13012, 0.0055314, 0.00064326, 0.1289, 0.1289,
        0.14097, 0.093208, 0.14678, 0.14678, 0.13208, 0.082779, 0.082779, 0.025526, 0.15856,
        0.15856, 0.15856, 0.0026246, 0.0046222, 0.0087942, 0.0087942, 0.14213, 0.02058,
      ]),
      2022,
      { at: 'Median of 11 countries: Africa, Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 26.0% of GDP; sales of mining: 19.7% of GDP',
      note: 'Trade records show 1.32 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  NCL: joined(
    listOurFill.of(
      row(columns)([
        0.1144, 0.14329, 0.27022, 0.31224, 0.28388, 0.34435, 0.0022535, 0.0024894, 0.20163, 0.20163,
        0.28703, 0.09635, 0.14385, 0.14385, 0.11399, 0.054612, 0.054612, 0.017617, 0.14171, 0.14171,
        0.14171, 0.00020982, 0.022198, 0.0048085, 0.0048085, 0.079613, 0.016771,
      ]),
      2022,
      { at: 'Median of 8 countries: Asia and the Pacific, High income' },
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 4.0% of GDP; sales of mining: 2.0% of GDP',
      note: 'Trade records show 2.02 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  NER: joined(
    listOurFill.of(
      row(columns)([
        0.071347, 0.11913, 0.24629, 0.2383, 0.11987, 0.12546, 0.0059987, 0.00070672, 0.10512,
        0.10512, 0.14929, 0.12639, 0.1019, 0.1019, 0.12729, 0.079192, 0.079192, 0.024546, 0.19581,
        0.19581, 0.19581, 0.0013585, 0.011061, 0.0050539, 0.0050539, 0.12505, 0.013306,
      ]),
      2022,
      { at: 'Median of 18 countries: Low income or Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.1712 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 1.6% of GDP; sales of mining: 9.6% of GDP',
    }),
  ),
  NGA: listCepiiBaci.of({ mining: 0.95 }, 2024, {
    at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 20.8% of GDP; sales of mining: 5.8% of GDP',
    note: 'Trade records show 3.56 times what mining sells here, so it stands at the most, 95%.',
  }),
  NIC: lowerMiddleIncome,
  NPL: asiaAndThePacificLowerMiddleIncome,
  OMN: joined(
    listOurFill.of(
      row(columns)([
        0.20177, 0.27178, 0.38357, 0.42542, 0.45241, 0.48282, 0.027202, 0.0050466, 0.2221, 0.2221,
        0.40821, 0.25544, 0.15751, 0.15751, 0.25958, 0.10865, 0.10865, 0.016022, 0.20764, 0.20764,
        0.20764, 0.0052489, 0.024408, 0.006387, 0.006387, 0.087848, 0.030201,
      ]),
      2022,
      { at: 'Median of 47 countries: High income' },
    ),
    listCepiiBaci.of({ mining: 0.7666 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 38.1% of GDP; sales of mining: 49.7% of GDP',
    }),
  ),
  PAK: listCepiiBaci.of({ mining: 0.08009 }, 2024, {
    at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 0.2% of GDP; sales of mining: 2.8% of GDP',
  }),
  PAN: joined(
    listOurFill.of(
      row(columns)([
        0.27032, 0.27424, 0.35585, 0.31055, 0.27916, 0.3898, 0.02285, 0.000010525, 0.15704, 0.15704,
        0.20449, 0.137, 0.10698, 0.10698, 0.1076, 0.06464, 0.06464, 0.0067369, 0.12084, 0.12084,
        0.12084, 0.0086892, 0.023669, 0.0028406, 0.0028406, 0.10292, 0.016938,
      ]),
      2022,
      { at: 'Median of 4 countries: Americas, High income' },
    ),
    listOurFillMiningExportShareFill.of({ mining: 0.117 }, 2024, {
      at: 'Median of CHN VNM TUN THA SEN ARG CIV IND, where the ground earns about as much as here, 1.4% of GDP',
      note: 'Trade records show only 9.7% of the exports that the national accounts have, so they weren’t used.',
    }),
  ),
  PNG: joined(
    listOurFill.of(
      row(columns)([
        0.031056, 0.10742, 0.30492, 0.13043, 0.058743, 0.097806, 0.0050687, 0.00071959, 0.10512,
        0.10512, 0.13672, 0.14973, 0.05277, 0.05277, 0.12297, 0.039905, 0.039905, 0.022445, 0.36359,
        0.36359, 0.36359, 0.00072106, 0.013047, 0.0047363, 0.0047363, 0.088033, 0.010457,
      ]),
      2022,
      { at: 'Median of 6 countries: Asia and the Pacific, Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.8323 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 32.6% of GDP; sales of mining: 39.2% of GDP',
    }),
  ),
  PRI: americasHighIncome,
  PRY: americasUpperMiddleIncome,
  PSE: lowerMiddleIncome,
  PYF: asiaAndThePacificHighIncome,
  QAT: joined(
    listOurFill.of(
      row(columns)([
        0.20177, 0.27178, 0.38357, 0.42542, 0.45241, 0.48282, 0.027202, 0.0050466, 0.2221, 0.2221,
        0.40821, 0.25544, 0.15751, 0.15751, 0.25958, 0.10865, 0.10865, 0.016022, 0.20764, 0.20764,
        0.20764, 0.0052489, 0.024408, 0.006387, 0.006387, 0.087848, 0.030201,
      ]),
      2022,
      { at: 'Median of 47 countries: High income' },
    ),
    listCepiiBaci.of({ mining: 0.5815 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 30.4% of GDP; sales of mining: 52.3% of GDP',
    }),
  ),
  RWA: lowIncome,
  SDN: joined(
    listOurFill.of(
      row(columns)([
        0.071347, 0.11913, 0.24629, 0.2383, 0.11987, 0.12546, 0.0059987, 0.00070672, 0.10512,
        0.10512, 0.14929, 0.12639, 0.1019, 0.1019, 0.12729, 0.079192, 0.079192, 0.024546, 0.19581,
        0.19581, 0.19581, 0.0013585, 0.011061, 0.0050539, 0.0050539, 0.12505, 0.013306,
      ]),
      2022,
      { at: 'Median of 18 countries: Low income or Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.3157 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 2.7% of GDP; sales of mining: 8.7% of GDP',
    }),
  ),
  SGP: listOurFill.of({ mining: 0.10374 }, 2022, {
    at: 'Median of 7 countries: Asia and the Pacific, High income',
  }),
  SLB: joined(
    listOurFill.of(
      row(columns)([
        0.031056, 0.10742, 0.30492, 0.13043, 0.058743, 0.097806, 0.0050687, 0.00071959, 0.10512,
        0.10512, 0.13672, 0.14973, 0.05277, 0.05277, 0.12297, 0.039905, 0.039905, 0.022445, 0.36359,
        0.36359, 0.36359, 0.00072106, 0.013047, 0.0047363, 0.0047363, 0.088033, 0.010457,
      ]),
      2022,
      { at: 'Median of 6 countries: Asia and the Pacific, Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 12.7% of GDP; sales of mining: 9.8% of GDP',
      note: 'Trade records show 1.30 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  SLE: joined(
    listOurFill.of(
      row(columns)([
        0.071347, 0.11913, 0.24629, 0.2383, 0.11987, 0.12546, 0.0059987, 0.00070672, 0.10512,
        0.10512, 0.14929, 0.12639, 0.1019, 0.1019, 0.12729, 0.079192, 0.079192, 0.024546, 0.19581,
        0.19581, 0.19581, 0.0013585, 0.011061, 0.0050539, 0.0050539, 0.12505, 0.013306,
      ]),
      2022,
      { at: 'Median of 18 countries: Low income or Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 17.7% of GDP; sales of mining: 12.7% of GDP',
      note: 'Trade records show 1.40 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  SLV: americasUpperMiddleIncome,
  SOM: lowIncome,
  SRB: joined(
    listOurFill.of(
      row(columns)([
        0.088972, 0.29693, 0.19229, 0.28348, 0.33144, 0.29359, 0.011025, 0.0033326, 0.13962,
        0.13962, 0.23888, 0.1805, 0.12592, 0.12592, 0.25416, 0.091317, 0.091317, 0.013484, 0.17268,
        0.17268, 0.17268, 0.0020201, 0.0036988, 0.0029733, 0.0029733, 0.085074, 0.015062,
      ]),
      2022,
      { at: 'Median of 4 countries: Europe and Central Asia, Upper-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.5564 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 2.5% of GDP; sales of mining: 4.6% of GDP',
    }),
  ),
  SUR: joined(
    listOurFill.of(
      row(columns)([
        0.17615, 0.18665, 0.1186, 0.18129, 0.35497, 0.17781, 0.010245, 0.00012488, 0.10889, 0.10889,
        0.076209, 0.12293, 0.031984, 0.031984, 0.039883, 0.011929, 0.011929, 0.00645, 0.062235,
        0.062235, 0.062235, 0.0000047124, 0.0024997, 0.00094608, 0.00094608, 0.052358, 0.0050098,
      ]),
      2022,
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 30.1% of GDP; sales of mining: 6.8% of GDP',
      note: 'Trade records show 4.43 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  SWZ: africaLowerMiddleIncome,
  TCD: joined(
    listOurFill.of(
      row(columns)([
        0.071347, 0.11913, 0.24629, 0.2383, 0.11987, 0.12546, 0.0059987, 0.00070672, 0.10512,
        0.10512, 0.14929, 0.12639, 0.1019, 0.1019, 0.12729, 0.079192, 0.079192, 0.024546, 0.19581,
        0.19581, 0.19581, 0.0013585, 0.011061, 0.0050539, 0.0050539, 0.12505, 0.013306,
      ]),
      2022,
      { at: 'Median of 18 countries: Low income or Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.654 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 16.0% of GDP; sales of mining: 24.4% of GDP',
    }),
  ),
  TGO: joined(
    listOurFill.of(
      row(columns)([
        0.10607, 0.12864, 0.19474, 0.2777, 0.16321, 0.13012, 0.0055314, 0.00064326, 0.1289, 0.1289,
        0.14097, 0.093208, 0.14678, 0.14678, 0.13208, 0.082779, 0.082779, 0.025526, 0.15856,
        0.15856, 0.15856, 0.0026246, 0.0046222, 0.0087942, 0.0087942, 0.14213, 0.02058,
      ]),
      2022,
      { at: 'Median of 11 countries: Africa, Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 3.6% of GDP; sales of mining: 1.1% of GDP',
      note: 'Trade records show 3.12 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  TJK: joined(
    listOurFill.of(
      row(columns)([
        0.080677, 0.11989, 0.24686, 0.20998, 0.11765, 0.13012, 0.0055314, 0.00064326, 0.11059,
        0.11059, 0.14097, 0.11163, 0.096119, 0.096119, 0.13208, 0.075605, 0.075605, 0.025526,
        0.19334, 0.19334, 0.19334, 0.00161, 0.010525, 0.0049881, 0.0049881, 0.10798, 0.010563,
      ]),
      2022,
      { at: 'Median of 17 countries: Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 6.0% of GDP; sales of mining: 5.8% of GDP',
      note: 'Trade records show 1.03 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  TKM: joined(
    listOurFill.of(
      row(columns)([
        0.088972, 0.29693, 0.19229, 0.28348, 0.33144, 0.29359, 0.011025, 0.0033326, 0.13962,
        0.13962, 0.23888, 0.1805, 0.12592, 0.12592, 0.25416, 0.091317, 0.091317, 0.013484, 0.17268,
        0.17268, 0.17268, 0.0020201, 0.0036988, 0.0029733, 0.0029733, 0.085074, 0.015062,
      ]),
      2022,
      { at: 'Median of 4 countries: Europe and Central Asia, Upper-middle income' },
    ),
    listOurFillMiningExportShareFill.of({ mining: 0.599 }, 2024, {
      at: 'Median of COD ZMB KAZ RUS BRN SAU AUS CHL, where the ground earns about as much as here, 15.5% of GDP',
      note: 'Trade records show only 26.4% of the exports that the national accounts have, so they weren’t used.',
    }),
  ),
  TLS: joined(
    listOurFill.of(
      row(columns)([
        0.031056, 0.10742, 0.30492, 0.13043, 0.058743, 0.097806, 0.0050687, 0.00071959, 0.10512,
        0.10512, 0.13672, 0.14973, 0.05277, 0.05277, 0.12297, 0.039905, 0.039905, 0.022445, 0.36359,
        0.36359, 0.36359, 0.00072106, 0.013047, 0.0047363, 0.0047363, 0.088033, 0.010457,
      ]),
      2022,
      { at: 'Median of 6 countries: Asia and the Pacific, Lower-middle income' },
    ),
    listOurFillMiningExportShareFill.of({ mining: 0.599 }, 2024, {
      at: 'Median of SAU BRN KAZ COD ZMB RUS AUS CHL, where the ground earns about as much as here, 37.9% of GDP',
      note: 'Trade records show only 45.1% of the exports that the national accounts have, so they weren’t used.',
    }),
  ),
  TON: asiaAndThePacificUpperMiddleIncome,
  TTO: joined(
    listOurFill.of(
      row(columns)([
        0.27032, 0.27424, 0.35585, 0.31055, 0.27916, 0.3898, 0.02285, 0.000010525, 0.15704, 0.15704,
        0.20449, 0.137, 0.10698, 0.10698, 0.1076, 0.06464, 0.06464, 0.0067369, 0.12084, 0.12084,
        0.12084, 0.0086892, 0.023669, 0.0028406, 0.0028406, 0.10292, 0.016938,
      ]),
      2022,
      { at: 'Median of 4 countries: Americas, High income' },
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 21.0% of GDP; sales of mining: 18.4% of GDP',
      note: 'Trade records show 1.14 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  TZA: joined(
    listOurFill.of(
      row(columns)([
        0.10607, 0.12864, 0.19474, 0.2777, 0.16321, 0.13012, 0.0055314, 0.00064326, 0.1289, 0.1289,
        0.14097, 0.093208, 0.14678, 0.14678, 0.13208, 0.082779, 0.082779, 0.025526, 0.15856,
        0.15856, 0.15856, 0.0026246, 0.0046222, 0.0087942, 0.0087942, 0.14213, 0.02058,
      ]),
      2022,
      { at: 'Median of 11 countries: Africa, Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.462 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 6.7% of GDP; sales of mining: 14.5% of GDP',
    }),
  ),
  UGA: lowIncome,
  URY: americasHighIncome,
  UZB: joined(
    listOurFill.of(
      row(columns)([
        0.080677, 0.11989, 0.24686, 0.20998, 0.11765, 0.13012, 0.0055314, 0.00064326, 0.11059,
        0.11059, 0.14097, 0.11163, 0.096119, 0.096119, 0.13208, 0.075605, 0.075605, 0.025526,
        0.19334, 0.19334, 0.19334, 0.00161, 0.010525, 0.0049881, 0.0049881, 0.10798, 0.010563,
      ]),
      2022,
      { at: 'Median of 17 countries: Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.95 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 9.3% of GDP; sales of mining: 3.7% of GDP',
      note: 'Trade records show 2.48 times what mining sells here, so it stands at the most, 95%.',
    }),
  ),
  VCT: americasUpperMiddleIncome,
  VEN: joined(
    listOurFill.of(
      row(columns)([
        0.080677, 0.11989, 0.24686, 0.20998, 0.11765, 0.13012, 0.0055314, 0.00064326, 0.11059,
        0.11059, 0.14097, 0.11163, 0.096119, 0.096119, 0.13208, 0.075605, 0.075605, 0.025526,
        0.19334, 0.19334, 0.19334, 0.00161, 0.010525, 0.0049881, 0.0049881, 0.10798, 0.010563,
      ]),
      2022,
      { at: 'Median of 17 countries: Lower-middle income' },
    ),
    listOurFillMiningExportShareFill.of({ mining: 0.599 }, 2024, {
      at: 'Median of KAZ COD BRN ZMB RUS SAU AUS CHL, where the ground earns about as much as here, 16.0% of GDP',
      note: 'Trade records show only 46.7% of the exports that the national accounts have, so they weren’t used.',
    }),
  ),
  VUT: asiaAndThePacificLowerMiddleIncome,
  WSM: asiaAndThePacificUpperMiddleIncome,
  YEM: joined(
    listOurFill.of(
      row(columns)([
        0.071347, 0.11913, 0.24629, 0.2383, 0.11987, 0.12546, 0.0059987, 0.00070672, 0.10512,
        0.10512, 0.14929, 0.12639, 0.1019, 0.1019, 0.12729, 0.079192, 0.079192, 0.024546, 0.19581,
        0.19581, 0.19581, 0.0013585, 0.011061, 0.0050539, 0.0050539, 0.12505, 0.013306,
      ]),
      2022,
      { at: 'Median of 18 countries: Low income or Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.004707 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 0.0% of GDP; sales of mining: 2.8% of GDP',
    }),
  ),
  ZWE: joined(
    listOurFill.of(
      row(columns)([
        0.10607, 0.12864, 0.19474, 0.2777, 0.16321, 0.13012, 0.0055314, 0.00064326, 0.1289, 0.1289,
        0.14097, 0.093208, 0.14678, 0.14678, 0.13208, 0.082779, 0.082779, 0.025526, 0.15856,
        0.15856, 0.15856, 0.0026246, 0.0046222, 0.0087942, 0.0087942, 0.14213, 0.02058,
      ]),
      2022,
      { at: 'Median of 11 countries: Africa, Lower-middle income' },
    ),
    listCepiiBaci.of({ mining: 0.3972 }, 2024, {
      at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 9.2% of GDP; sales of mining: 23.1% of GDP',
    }),
  ),
  ERI: listCepiiBaci.of({ mining: 0.95 }, 2024, {
    at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 28.7% of GDP; sales of mining: 10.2% of GDP',
    note: 'Trade records show 2.81 times what mining sells here, so it stands at the most, 95%.',
  }),
  GNQ: listCepiiBaci.of({ mining: 0.95 }, 2024, {
    at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 33.8% of GDP; sales of mining: 29.0% of GDP',
    note: 'Trade records show 1.17 times what mining sells here, so it stands at the most, 95%.',
  }),
  SYR: listCepiiBaci.of({ mining: 0.03663 }, 2024, {
    at: 'BACI HS22, version 202601, 2024: HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, 0.5% of GDP; sales of mining: 14.3% of GDP',
  }),
} satisfies ByCountry;
