/** Share of all household spending, by band. */
import { TENTHS } from '../../kit/names';
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.ourFill,
  'Median of 8 countries: Europe and Central Asia, High income',
  {
    error: noneKnown,
    note: 'Estimated, not measured; donors have values from different years, reference year {year}',
    method: method.fillMedian,
  },
);

const highIncome = list.of(
  row(TENTHS)([
    0.048663, 0.0778809, 0.0699493, 0.0809211, 0.091055, 0.102348, 0.104049, 0.122917, 0.118382,
    0.183836,
  ]),
  2025,
  { at: 'Median of 14 countries: High income' },
);
const americasUpperMiddleIncome = list.of(
  row(TENTHS)([
    0.0221553, 0.0360024, 0.0470297, 0.0577549, 0.0695878, 0.0833342, 0.0965669, 0.121149, 0.163949,
    0.30247,
  ]),
  2025,
  { at: 'Median of 6 countries: Americas, Upper-middle income' },
);
const europeAndCentralAsiaHighIncome = list.of(
  row(TENTHS)([
    0.0502127, 0.0776768, 0.0713531, 0.0833155, 0.0931089, 0.103245, 0.107424, 0.121918, 0.114021,
    0.177725,
  ]),
  2025,
);
const lowerMiddleIncome = list.of(
  row(TENTHS)([
    0.0289709, 0.0424505, 0.052711, 0.0625692, 0.0736344, 0.0844985, 0.0999899, 0.119103, 0.1526,
    0.283472,
  ]),
  2025,
  { at: 'Median of 41 countries: Lower-middle income' },
);
const europeAndCentralAsiaUpperMiddleIncome = list.of(
  row(TENTHS)([
    0.0412458, 0.0547291, 0.0630877, 0.0716454, 0.0803523, 0.0913976, 0.102493, 0.118364, 0.142992,
    0.233693,
  ]),
  2025,
  { at: 'Median of 10 countries: Europe and Central Asia, Upper-middle income' },
);

export const spend = {
  USA: highIncome,
  AFG: list.of(
    row(TENTHS)([
      0.0294589, 0.0427856, 0.0518036, 0.0609218, 0.0712425, 0.0824649, 0.0962926, 0.117134,
      0.152004, 0.295892,
    ]),
    2025,
    { at: 'Median of 21 countries: Low income' },
  ),
  ARE: highIncome,
  ARG: americasUpperMiddleIncome,
  AUT: europeAndCentralAsiaHighIncome,
  BGR: europeAndCentralAsiaHighIncome,
  BHR: highIncome,
  BHS: highIncome,
  BOL: lowerMiddleIncome,
  BRA: americasUpperMiddleIncome,
  BRN: highIncome,
  CHE: europeAndCentralAsiaHighIncome,
  CHL: highIncome,
  COL: americasUpperMiddleIncome,
  CUB: americasUpperMiddleIncome,
  CYP: europeAndCentralAsiaHighIncome,
  DEU: europeAndCentralAsiaHighIncome,
  DNK: europeAndCentralAsiaHighIncome,
  DOM: americasUpperMiddleIncome,
  ECU: americasUpperMiddleIncome,
  ESP: europeAndCentralAsiaHighIncome,
  EST: europeAndCentralAsiaHighIncome,
  FIN: europeAndCentralAsiaHighIncome,
  GRC: europeAndCentralAsiaHighIncome,
  GTM: americasUpperMiddleIncome,
  GUM: highIncome,
  GUY: highIncome,
  HKG: highIncome,
  HND: lowerMiddleIncome,
  HRV: europeAndCentralAsiaHighIncome,
  HUN: europeAndCentralAsiaHighIncome,
  ISL: europeAndCentralAsiaHighIncome,
  ISR: europeAndCentralAsiaHighIncome,
  ITA: europeAndCentralAsiaHighIncome,
  JPN: highIncome,
  KHM: list.of(
    row(TENTHS)([
      0.0364938, 0.0506107, 0.0601722, 0.0687325, 0.0789948, 0.0887565, 0.100671, 0.118042,
      0.146276, 0.251252,
    ]),
    2025,
    { at: 'Median of 12 countries: Asia and the Pacific, Lower-middle income' },
  ),
  KOR: highIncome,
  KWT: highIncome,
  LBY: list.of(
    row(TENTHS)([
      0.0224584, 0.0381993, 0.0481251, 0.0585522, 0.0696812, 0.0830158, 0.096551, 0.11931, 0.164628,
      0.299479,
    ]),
    2025,
    { at: 'Median of 7 countries: Africa, Upper-middle income' },
  ),
  LTU: europeAndCentralAsiaHighIncome,
  LUX: europeAndCentralAsiaHighIncome,
  LVA: europeAndCentralAsiaHighIncome,
  MAC: highIncome,
  MKD: europeAndCentralAsiaUpperMiddleIncome,
  MLT: europeAndCentralAsiaHighIncome,
  MNE: europeAndCentralAsiaUpperMiddleIncome,
  MYS: list.of(
    row(TENTHS)([
      0.0310008, 0.0436603, 0.0537281, 0.0632974, 0.0733652, 0.0842305, 0.0994817, 0.119518,
      0.151017, 0.280702,
    ]),
    2025,
    { at: 'Median of 15 countries: Asia and the Pacific, Upper-middle income' },
  ),
  NCL: highIncome,
  NIC: lowerMiddleIncome,
  NOR: europeAndCentralAsiaHighIncome,
  OMN: highIncome,
  PAN: highIncome,
  PER: americasUpperMiddleIncome,
  POL: europeAndCentralAsiaHighIncome,
  PRI: highIncome,
  PRT: europeAndCentralAsiaHighIncome,
  PRY: americasUpperMiddleIncome,
  PYF: highIncome,
  QAT: highIncome,
  ROU: europeAndCentralAsiaHighIncome,
  RUS: europeAndCentralAsiaHighIncome,
  SAU: highIncome,
  SGP: highIncome,
  SLV: americasUpperMiddleIncome,
  SOM: list.of(
    row(TENTHS)([
      0.0293911, 0.0425318, 0.0510583, 0.0604875, 0.0712208, 0.0825559, 0.0961982, 0.117264,
      0.152172, 0.297121,
    ]),
    2025,
    { at: 'Median of 19 countries: Africa, Low income' },
  ),
  SRB: europeAndCentralAsiaUpperMiddleIncome,
  SVK: europeAndCentralAsiaHighIncome,
  TTO: highIncome,
  TUR: europeAndCentralAsiaUpperMiddleIncome,
  TWN: highIncome,
  URY: highIncome,
  UZB: lowerMiddleIncome,
  VCT: americasUpperMiddleIncome,
  VEN: lowerMiddleIncome,
} satisfies ByCountry;
