/** Share of its sales that go to households. */
import { INDUSTRIES } from '../../kit/names';
import { noneKnown, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.ourFill,
  'Median of 9 countries: Low income or Lower-middle income or Upper-middle income',
  { error: noneKnown, note: note.sectorHouseholdShare, method: method.fillMedian },
);

const shared = list.of(
  row(INDUSTRIES)([
    0.1905, 0.0061618, 0.43624, 0.12, 0.063648, 0.0121, 0.063296, 0.2684, 0.0054678, 0.19958,
    0.66177, 0.17979, 0.043061, 0.72449, 0.80185, 0.156, 0.25293, 0.57483, 0.70448, 0.026069,
    0.02317, 0.099426, 0.013574, 0.1694, 0.20053, 0.24996, 0.48571, 0.50043,
  ]),
  2020,
  {
    at: words(
      'Median of ',
      {
        'mining mfg_light mfg_process mfg_elec_veh utilities retail transport logistics real_estate personal_household':
          '46 countries: all 46',
        rest: '47 countries: all 47',
      },
      ' countries with an input-output table',
    ),
  },
);
const lowerMiddleIncome = list.of(
  row(INDUSTRIES)([
    0.33057, 0.00228, 0.61034, 0.257, 0.07621, 0.02651, 0.15049, 0.3112, 0.0054678, 0.2873, 0.42708,
    0.3341, 0.2031, 0.6601, 0.6634, 0.2215, 0.3896, 0.54259, 0.8192, 0.0475, 0.027605, 0.1217,
    0.01241, 0.262, 0.38752, 0.3784, 0.4965, 0.57652,
  ]),
  2020,
);
const highIncome = list.of(
  row(INDUSTRIES)([
    0.17952, 0.006641, 0.39947, 0.099361, 0.060646, 0.010149, 0.049085, 0.255, 0.0056038, 0.17899,
    0.70073, 0.1482, 0.039782, 0.72653, 0.80582, 0.1348, 0.24301, 0.58286, 0.69245, 0.02387,
    0.020264, 0.095626, 0.013705, 0.12665, 0.18598, 0.21384, 0.47691, 0.49433,
  ]),
  2020,
  {
    at: words(
      'Median of ',
      {
        'mining mfg_light mfg_process mfg_elec_veh utilities retail transport logistics real_estate personal_household':
          '37',
        rest: '38',
      },
      ' countries: High income',
    ),
  },
);
const upperMiddleIncome = list.of(
  row(INDUSTRIES)([
    0.32015, 0.0042583, 0.59737, 0.25038, 0.070363, 0.027675, 0.1852, 0.31405, 0.0076629, 0.31402,
    0.44639, 0.29197, 0.2148, 0.66175, 0.70985, 0.24062, 0.34661, 0.4973, 0.80445, 0.04635,
    0.031563, 0.12813, 0.009109, 0.2495, 0.29441, 0.34897, 0.51148, 0.60071,
  ]),
  2020,
  { at: 'Median of 8 countries: Upper-middle income' },
);
const europeAndCentralAsiaUpperMiddleIncome = list.of(
  row(INDUSTRIES)([
    0.40075, 0.0080788, 0.62416, 0.32101, 0.060595, 0.0072032, 0.23638, 0.32188, 0.0076629, 0.38005,
    0.44648, 0.26178, 0.16338, 0.63587, 0.74952, 0.23796, 0.30355, 0.41975, 0.87594, 0.0079972,
    0.015988, 0.14532, 0.00074644, 0.27824, 0.27254, 0.30868, 0.62438, 0.53777,
  ]),
  2020,
  { at: 'Median of 4 countries: Europe and Central Asia, Upper-middle income' },
);
const asiaAndThePacificHighIncome = list.of(
  row(INDUSTRIES)([
    0.20385, 0.008849, 0.42346, 0.10792, 0.06308, 0.015171, 0.074085, 0.19465, 0.003684, 0.22312,
    0.61102, 0.23614, 0.09889, 0.62378, 0.65973, 0.20925, 0.2348, 0.77515, 0.67601, 0.023425,
    0.020009, 0.07092, 0.016415, 0.34481, 0.34974, 0.25971, 0.562, 0.72623,
  ]),
  2020,
  { at: 'Median of 4 countries: Asia and the Pacific, High income' },
);
const europeAndCentralAsiaHighIncome = list.of(
  row(INDUSTRIES)([
    0.18802, 0.0070524, 0.38669, 0.098959, 0.053293, 0.0075162, 0.026863, 0.2574, 0.007921, 0.14616,
    0.70202, 0.11961, 0.035899, 0.7972, 0.8136, 0.12481, 0.2366, 0.54302, 0.69066, 0.01474,
    0.018769, 0.10286, 0.013574, 0.1131, 0.16793, 0.21085, 0.44735, 0.48227,
  ]),
  2020,
  {
    at: words(
      'Median of ',
      {
        'mining mfg_light mfg_process mfg_elec_veh utilities retail transport logistics real_estate personal_household':
          '30',
        rest: '31',
      },
      ' countries: Europe and Central Asia, High income',
    ),
  },
);

export const soldToHouseholds = {
  AFG: shared,
  AGO: lowerMiddleIncome,
  ARE: highIncome,
  ARG: upperMiddleIncome,
  ARM: europeAndCentralAsiaUpperMiddleIncome,
  AZE: europeAndCentralAsiaUpperMiddleIncome,
  BDI: shared,
  BEN: lowerMiddleIncome,
  BFA: shared,
  BGD: lowerMiddleIncome,
  BHR: highIncome,
  BHS: highIncome,
  BIH: europeAndCentralAsiaUpperMiddleIncome,
  BLR: europeAndCentralAsiaUpperMiddleIncome,
  BLZ: upperMiddleIncome,
  BOL: lowerMiddleIncome,
  BRB: highIncome,
  BRN: asiaAndThePacificHighIncome,
  BTN: lowerMiddleIncome,
  BWA: upperMiddleIncome,
  CIV: lowerMiddleIncome,
  CMR: lowerMiddleIncome,
  COD: shared,
  COG: lowerMiddleIncome,
  COL: upperMiddleIncome,
  COM: lowerMiddleIncome,
  CPV: upperMiddleIncome,
  CRI: highIncome,
  CUB: upperMiddleIncome,
  CZE: list.of({ retail: 0.70202, real_estate: 0.69066, personal_household: 0.48227 }, 2020, {
    at: 'Median of 30 countries: Europe and Central Asia, High income',
  }),
  DJI: lowerMiddleIncome,
  DOM: upperMiddleIncome,
  DZA: upperMiddleIncome,
  ECU: upperMiddleIncome,
  EGY: lowerMiddleIncome,
  ETH: shared,
  FJI: upperMiddleIncome,
  GAB: upperMiddleIncome,
  GEO: europeAndCentralAsiaUpperMiddleIncome,
  GHA: lowerMiddleIncome,
  GIN: lowerMiddleIncome,
  GMB: shared,
  GNB: shared,
  GTM: upperMiddleIncome,
  GUM: asiaAndThePacificHighIncome,
  GUY: highIncome,
  HKG: asiaAndThePacificHighIncome,
  HND: lowerMiddleIncome,
  HTI: lowerMiddleIncome,
  IRN: upperMiddleIncome,
  IRQ: upperMiddleIncome,
  ISL: europeAndCentralAsiaHighIncome,
  ISR: europeAndCentralAsiaHighIncome,
  JAM: upperMiddleIncome,
  JOR: upperMiddleIncome,
  KEN: lowerMiddleIncome,
  KGZ: lowerMiddleIncome,
  KHM: lowerMiddleIncome,
  KWT: highIncome,
  LAO: lowerMiddleIncome,
  LBN: lowerMiddleIncome,
  LBR: shared,
  LBY: upperMiddleIncome,
  LCA: upperMiddleIncome,
  LKA: upperMiddleIncome,
  LSO: lowerMiddleIncome,
  LTU: list.of({ mfg_process: 0.053293 }, 2020, {
    at: 'Median of 30 countries: Europe and Central Asia, High income',
  }),
  MAC: asiaAndThePacificHighIncome,
  MAR: lowerMiddleIncome,
  MDA: europeAndCentralAsiaUpperMiddleIncome,
  MDG: shared,
  MDV: upperMiddleIncome,
  MLI: shared,
  MLT: list.of(
    { mining: 0.0070524, mfg_light: 0.098959, mfg_elec_veh: 0.026863, utilities: 0.2574 },
    2020,
    { at: 'Median of 30 countries: Europe and Central Asia, High income' },
  ),
  MMR: lowerMiddleIncome,
  MNE: europeAndCentralAsiaUpperMiddleIncome,
  MNG: upperMiddleIncome,
  MOZ: shared,
  MRT: lowerMiddleIncome,
  MUS: upperMiddleIncome,
  MWI: shared,
  MYS: upperMiddleIncome,
  NAM: lowerMiddleIncome,
  NCL: asiaAndThePacificHighIncome,
  NER: shared,
  NGA: lowerMiddleIncome,
  NIC: lowerMiddleIncome,
  NPL: lowerMiddleIncome,
  NZL: asiaAndThePacificHighIncome,
  OMN: highIncome,
  PAK: lowerMiddleIncome,
  PAN: highIncome,
  PER: upperMiddleIncome,
  PHL: upperMiddleIncome,
  PNG: lowerMiddleIncome,
  POL: list.of({ transport: 0.11961, logistics: 0.035899 }, 2020, {
    at: 'Median of 30 countries: Europe and Central Asia, High income',
  }),
  PRI: highIncome,
  PRY: upperMiddleIncome,
  PSE: lowerMiddleIncome,
  PYF: asiaAndThePacificHighIncome,
  QAT: highIncome,
  RWA: shared,
  SAU: highIncome,
  SDN: shared,
  SEN: lowerMiddleIncome,
  SGP: asiaAndThePacificHighIncome,
  SLB: lowerMiddleIncome,
  SLE: shared,
  SLV: upperMiddleIncome,
  SOM: shared,
  SRB: europeAndCentralAsiaUpperMiddleIncome,
  STP: lowerMiddleIncome,
  SUR: upperMiddleIncome,
  SWZ: lowerMiddleIncome,
  TCD: shared,
  TGO: lowerMiddleIncome,
  THA: upperMiddleIncome,
  TJK: lowerMiddleIncome,
  TKM: europeAndCentralAsiaUpperMiddleIncome,
  TLS: lowerMiddleIncome,
  TON: upperMiddleIncome,
  TTO: highIncome,
  TUN: lowerMiddleIncome,
  TZA: lowerMiddleIncome,
  UGA: shared,
  UKR: europeAndCentralAsiaUpperMiddleIncome,
  URY: highIncome,
  UZB: lowerMiddleIncome,
  VCT: upperMiddleIncome,
  VEN: lowerMiddleIncome,
  VNM: upperMiddleIncome,
  VUT: lowerMiddleIncome,
  WSM: upperMiddleIncome,
  YEM: shared,
  ZAF: upperMiddleIncome,
  ZMB: lowerMiddleIncome,
  ZWE: lowerMiddleIncome,
} satisfies ByCountry;
