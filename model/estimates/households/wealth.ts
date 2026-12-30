/** Share of all wealth, by band. */
import { TENTHS } from '../../kit/names';
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9'] as const;
const listOecdWealthDb = guesses(
  'share',
  from.oecdWealthDb,
  'OECD Wealth Distribution Database, DF_WEALTH: SH_TOP10 (share of net wealth of the top 10%) and SH_BOT40 (bottom 40%), split by method',
  { error: noneKnown, note: note.wealthShareByBand2, method: method.wealthDeciles },
);
const listOurFill = guesses(
  'share',
  from.ourFill,
  'Median share of this tenth over 27 measured countries: all countries',
  { error: noneKnown, note: note.wealthShareByBand, method: method.fillMedian },
);

const shared = listOurFill.of(
  row(TENTHS)([
    0.0045883, 0.0070761, 0.010913, 0.017704, 0.028881, 0.046403, 0.071596, 0.12123, 0.1959,
    0.49571,
  ]),
  2025,
);
const upperMiddleIncome = listOurFill.of(
  row(TENTHS)([
    0.0045883, 0.0070761, 0.010913, 0.017704, 0.028881, 0.046403, 0.071596, 0.12123, 0.1959,
    0.49571,
  ]),
  2025,
  {
    at: 'Median share of this tenth over 27 measured countries: Lower-middle income or Upper-middle income or High income',
  },
);
const highIncome = listOurFill.of(
  row(TENTHS)([
    0.0045883, 0.0070761, 0.010913, 0.017704, 0.028881, 0.046403, 0.071596, 0.12123, 0.1959,
    0.49571,
  ]),
  2025,
  { at: 'Median share of this tenth over 27 measured countries: High income' },
);
const europeAndCentralAsiaHighIncome = listOurFill.of(
  row(TENTHS)([
    0.0051556, 0.0080333, 0.012517, 0.019505, 0.030392, 0.047356, 0.07379, 0.12125, 0.18618,
    0.49582,
  ]),
  2025,
  {
    at: 'Median share of this tenth over 21 measured countries: Europe and Central Asia, High income',
  },
);

export const wealth = {
  USA: listOecdWealthDb.of(
    row(columns)([
      0.00036557, 0.00076133, 0.0015855, 0.003302, 0.0068768, 0.014322, 0.029826, 0.062115, 0.12936,
    ]),
    2022,
  ),
  AFG: shared,
  AGO: shared,
  ALB: upperMiddleIncome,
  ARE: highIncome,
  ARG: upperMiddleIncome,
  ARM: upperMiddleIncome,
  AUS: listOecdWealthDb.of(
    row(columns)([
      0.0040613, 0.0066365, 0.010845, 0.017721, 0.028958, 0.04732, 0.077324, 0.12635, 0.20647,
    ]),
    2020,
  ),
  AUT: listOecdWealthDb.of(
    row(columns)([
      0.001324, 0.0025245, 0.0048133, 0.0091775, 0.017498, 0.033364, 0.063614, 0.12129, 0.23126,
    ]),
    2021,
  ),
  AZE: upperMiddleIncome,
  BDI: shared,
  BEL: listOecdWealthDb.of(
    row(columns)([
      0.0058181, 0.0090312, 0.014019, 0.02176, 0.033777, 0.05243, 0.081384, 0.12633, 0.19609,
    ]),
    2020,
  ),
  BEN: shared,
  BFA: shared,
  BGD: shared,
  BGR: europeAndCentralAsiaHighIncome,
  BHR: highIncome,
  BHS: highIncome,
  BIH: upperMiddleIncome,
  BLR: upperMiddleIncome,
  BLZ: upperMiddleIncome,
  BOL: shared,
  BRA: upperMiddleIncome,
  BRB: highIncome,
  BRN: highIncome,
  BTN: shared,
  BWA: upperMiddleIncome,
  CAN: listOecdWealthDb.of(
    row(columns)([
      0.0039978, 0.0065557, 0.01075, 0.017629, 0.028908, 0.047404, 0.077735, 0.12747, 0.20903,
    ]),
    2023,
  ),
  CHE: europeAndCentralAsiaHighIncome,
  CHL: listOecdWealthDb.of(
    row(columns)([
      0.0012015, 0.0023096, 0.0044398, 0.0085347, 0.016406, 0.031538, 0.060625, 0.11654, 0.22402,
    ]),
    2021,
  ),
  CHN: upperMiddleIncome,
  CIV: shared,
  CMR: shared,
  COD: shared,
  COG: shared,
  COL: upperMiddleIncome,
  COM: shared,
  CPV: upperMiddleIncome,
  CRI: highIncome,
  CUB: upperMiddleIncome,
  CYP: europeAndCentralAsiaHighIncome,
  CZE: listOecdWealthDb.of(
    row(columns)([
      0.0081603, 0.012235, 0.018343, 0.027501, 0.041232, 0.061818, 0.092683, 0.13896, 0.20834,
    ]),
    2021,
  ),
  DEU: listOecdWealthDb.of(
    row(columns)([
      0.00071303, 0.0014669, 0.0030178, 0.0062084, 0.012772, 0.026276, 0.054057, 0.11121, 0.22879,
    ]),
    2021,
  ),
  DJI: shared,
  DNK: europeAndCentralAsiaHighIncome,
  DOM: upperMiddleIncome,
  DZA: upperMiddleIncome,
  ECU: upperMiddleIncome,
  EGY: shared,
  ESP: listOecdWealthDb.of(
    row(columns)([
      0.0042157, 0.0067274, 0.010736, 0.017132, 0.027339, 0.043628, 0.069621, 0.1111, 0.1773,
    ]),
    2021,
  ),
  EST: listOecdWealthDb.of(
    row(columns)([
      0.0045927, 0.0070828, 0.010923, 0.016845, 0.025978, 0.040063, 0.061784, 0.095281, 0.14694,
    ]),
    2021,
  ),
  ETH: shared,
  FIN: listOecdWealthDb.of(
    row(columns)([
      0.0010633, 0.0021037, 0.0041624, 0.0082355, 0.016295, 0.03224, 0.063789, 0.12621, 0.24972,
    ]),
    2019,
  ),
  FJI: upperMiddleIncome,
  FRA: listOecdWealthDb.of(
    row(columns)([
      0.0019911, 0.0035941, 0.0064875, 0.01171, 0.021137, 0.038154, 0.06887, 0.12431, 0.22439,
    ]),
    2020,
  ),
  GAB: upperMiddleIncome,
  GBR: listOecdWealthDb.of(
    row(columns)([
      0.0037989, 0.0061857, 0.010072, 0.0164, 0.026703, 0.04348, 0.070797, 0.11528, 0.1877,
    ]),
    2017,
  ),
  GEO: upperMiddleIncome,
  GHA: shared,
  GIN: shared,
  GMB: shared,
  GNB: shared,
  GRC: listOecdWealthDb.of(
    row(columns)([
      0.0079873, 0.011945, 0.017865, 0.026718, 0.039959, 0.05976, 0.089375, 0.13366, 0.1999,
    ]),
    2021,
  ),
  GTM: upperMiddleIncome,
  GUM: highIncome,
  GUY: highIncome,
  HKG: highIncome,
  HND: shared,
  HRV: listOecdWealthDb.of(
    row(columns)([
      0.0067222, 0.010163, 0.015364, 0.023228, 0.035116, 0.053088, 0.080259, 0.12134, 0.18344,
    ]),
    2020,
  ),
  HTI: shared,
  HUN: listOecdWealthDb.of(
    row(columns)([
      0.0081049, 0.011918, 0.017526, 0.025771, 0.037896, 0.055726, 0.081944, 0.1205, 0.17719,
    ]),
    2020,
  ),
  IDN: upperMiddleIncome,
  IND: shared,
  IRL: listOecdWealthDb.of(
    row(columns)([
      0.0027814, 0.0047801, 0.008215, 0.014118, 0.024264, 0.041699, 0.071664, 0.12316, 0.21166,
    ]),
    2020,
  ),
  IRN: upperMiddleIncome,
  IRQ: upperMiddleIncome,
  ISL: europeAndCentralAsiaHighIncome,
  ISR: europeAndCentralAsiaHighIncome,
  ITA: listOecdWealthDb.of(
    row(columns)([
      0.0063274, 0.009427, 0.014045, 0.020925, 0.031175, 0.046447, 0.069199, 0.1031, 0.1536,
    ]),
    2020,
  ),
  JAM: upperMiddleIncome,
  JOR: upperMiddleIncome,
  JPN: listOecdWealthDb.of(
    row(columns)([
      0.0007317, 0.0015363, 0.0032256, 0.0067726, 0.01422, 0.029856, 0.062686, 0.13162, 0.27635,
    ]),
    2019,
  ),
  KAZ: upperMiddleIncome,
  KEN: shared,
  KGZ: shared,
  KHM: shared,
  KOR: highIncome,
  KWT: highIncome,
  LAO: shared,
  LBN: shared,
  LBR: shared,
  LBY: upperMiddleIncome,
  LCA: upperMiddleIncome,
  LKA: upperMiddleIncome,
  LSO: shared,
  LTU: listOecdWealthDb.of(
    row(columns)([
      0.013272, 0.017949, 0.024274, 0.032828, 0.044396, 0.060041, 0.081199, 0.10981, 0.14851,
    ]),
    2021,
  ),
  LUX: listOecdWealthDb.of(
    row(columns)([
      0.0046028, 0.0073688, 0.011797, 0.018886, 0.030236, 0.048407, 0.077496, 0.12407, 0.19863,
    ]),
    2021,
  ),
  LVA: listOecdWealthDb.of(
    row(columns)([
      0.0051359, 0.0078965, 0.012141, 0.018667, 0.0287, 0.044126, 0.067845, 0.10431, 0.16038,
    ]),
    2020,
  ),
  MAC: highIncome,
  MAR: shared,
  MDA: upperMiddleIncome,
  MDG: shared,
  MDV: upperMiddleIncome,
  MEX: upperMiddleIncome,
  MKD: upperMiddleIncome,
  MLI: shared,
  MLT: europeAndCentralAsiaHighIncome,
  MMR: shared,
  MNE: upperMiddleIncome,
  MNG: upperMiddleIncome,
  MOZ: shared,
  MRT: shared,
  MUS: upperMiddleIncome,
  MWI: shared,
  MYS: upperMiddleIncome,
  NAM: shared,
  NCL: highIncome,
  NER: shared,
  NGA: shared,
  NIC: shared,
  NLD: europeAndCentralAsiaHighIncome,
  NOR: europeAndCentralAsiaHighIncome,
  NPL: shared,
  NZL: listOecdWealthDb.of(
    row(columns)([
      0.0023834, 0.0041514, 0.0072308, 0.012595, 0.021937, 0.03821, 0.066554, 0.11592, 0.20192,
    ]),
    2018,
  ),
  OMN: highIncome,
  PAK: shared,
  PAN: highIncome,
  PER: upperMiddleIncome,
  PHL: upperMiddleIncome,
  PNG: shared,
  POL: listOecdWealthDb.of(
    row(columns)([
      0.0101, 0.01454, 0.020931, 0.030133, 0.043379, 0.062448, 0.089899, 0.12942, 0.18631,
    ]),
    2016,
  ),
  PRI: highIncome,
  PRT: listOecdWealthDb.of(
    row(columns)([
      0.0051593, 0.0080391, 0.012526, 0.019519, 0.030414, 0.04739, 0.073843, 0.11506, 0.17929,
    ]),
    2020,
  ),
  PRY: upperMiddleIncome,
  PSE: shared,
  PYF: highIncome,
  QAT: highIncome,
  ROU: europeAndCentralAsiaHighIncome,
  RUS: europeAndCentralAsiaHighIncome,
  RWA: shared,
  SAU: highIncome,
  SDN: shared,
  SEN: shared,
  SGP: highIncome,
  SLB: shared,
  SLE: shared,
  SLV: upperMiddleIncome,
  SOM: shared,
  SRB: upperMiddleIncome,
  STP: shared,
  SUR: upperMiddleIncome,
  SVK: listOecdWealthDb.of(
    row(columns)([
      0.020378, 0.026645, 0.034841, 0.045557, 0.059569, 0.07789, 0.10185, 0.13317, 0.17413,
    ]),
    2021,
  ),
  SVN: listOecdWealthDb.of(
    row(columns)([
      0.0083727, 0.012315, 0.018115, 0.026645, 0.039193, 0.057649, 0.084797, 0.12473, 0.18347,
    ]),
    2021,
  ),
  SWE: europeAndCentralAsiaHighIncome,
  SWZ: shared,
  TCD: shared,
  TGO: shared,
  THA: upperMiddleIncome,
  TJK: shared,
  TKM: upperMiddleIncome,
  TLS: shared,
  TON: upperMiddleIncome,
  TTO: highIncome,
  TUN: shared,
  TUR: upperMiddleIncome,
  TWN: highIncome,
  TZA: shared,
  UGA: shared,
  UKR: upperMiddleIncome,
  URY: highIncome,
  UZB: shared,
  VCT: upperMiddleIncome,
  VEN: shared,
  VNM: upperMiddleIncome,
  VUT: shared,
  WSM: upperMiddleIncome,
  YEM: shared,
  ZAF: upperMiddleIncome,
  ZMB: shared,
  ZWE: shared,
} satisfies ByCountry;
