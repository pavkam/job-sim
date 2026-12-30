/** All fixed capital but homes, as years of GDP. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'ratio',
  from.eurostatNfaIndustry,
  'Median of 35 measured countries in Europe and the OECD (1.8178)',
  { error: noneKnown, note: note.businessCapitalToGdp, method: method.capitalFill },
);

const shared = list.of(1.8178, 2023, {
  at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.3227): across the measured countries its capital per GDP does not follow what is measured here',
});

export const capital = {
  AFG: list.of(1.8178, 2023),
  AGO: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.1236): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  ALB: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (5.6973): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  ARE: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (7.5139): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  ARG: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.0517): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  ARM: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.1962): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  AZE: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.473): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  BDI: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.229): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  BEN: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.0669): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  BFA: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.0516): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  BGD: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.0153): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  BHR: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (5.7019): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  BHS: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (6.6285): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  BIH: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.1754): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  BLR: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (5.4354): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  BLZ: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.9942): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  BOL: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.9809): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  BRA: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  BRB: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (8.4013): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  BRN: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (7.7051): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  BTN: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (6.6463): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  BWA: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.4264): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  CHE: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.6731): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  CHL: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.8859): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  CHN: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (5.5107): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  CIV: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.4837): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  CMR: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.3287): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  COD: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.9052): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  COG: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (7.9148): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  COL: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.3525): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  COM: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (5.0068): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  CPV: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.413): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  CRI: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.2403): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  CUB: list.of(1.8178, 2023),
  DJI: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.6013): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  DOM: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (5.1086): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  DZA: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.3298): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  ECU: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (5.6425): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  EGY: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (1.605): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  ETH: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.2174): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  FJI: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.591): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  GAB: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.2304): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  GEO: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.661): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  GHA: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.7917): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  GIN: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (1.5613): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  GMB: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.3142): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  GNB: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (1.4547): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  GTM: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.9389): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  GUM: list.of(1.8178, 2023),
  GUY: list.of(1.8178, 2023),
  HKG: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (5.7718): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  HND: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.389): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  HTI: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (13.3057): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  IDN: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (6.7209): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  IND: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  IRN: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (6.2692): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  IRQ: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.7947): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  ISR: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.6064): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  JAM: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (5.8456): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  JOR: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (6.5502): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  KAZ: shared,
  KEN: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.2892): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  KGZ: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.3566): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  KHM: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.6133): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  KWT: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.4724): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  LAO: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.1987): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  LBN: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (6.5194): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  LBR: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.2693): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  LBY: list.of(1.8178, 2023),
  LCA: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.8203): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  LKA: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.737): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  LSO: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.9424): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  MAC: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (5.9243): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  MAR: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.1011): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  MDA: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.4199): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  MDG: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.9952): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  MDV: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (7.1069): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  MEX: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.0078): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  MKD: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.4146): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  MLI: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (1.6145): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  MMR: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.1908): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  MNE: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.5004): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  MNG: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.7092): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  MOZ: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (5.0946): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  MRT: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.7715): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  MUS: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.6292): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  MWI: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (0.8723): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  MYS: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.0796): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  NAM: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.1889): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  NCL: list.of(1.8178, 2023),
  NER: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.9372): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  NGA: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (8.8157): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  NIC: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.9279): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  NPL: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.5845): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  NZL: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.0955): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  OMN: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (6.7193): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  PAK: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (1.5295): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  PAN: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (5.306): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  PER: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.7644): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  PHL: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.944): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  PNG: list.of(1.8178, 2023),
  PRI: list.of(1.8178, 2023),
  PRY: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.5934): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  PSE: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.6671): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  PYF: list.of(1.8178, 2023),
  QAT: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (5.6714): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  RUS: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (7.0507): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  RWA: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.0286): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  SAU: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  SDN: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.1638): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  SEN: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.9689): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  SGP: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.2716): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  SLB: list.of(1.8178, 2023),
  SLE: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (1.4575): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  SLV: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (5.0212): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  SOM: list.of(1.8178, 2023),
  SRB: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.7573): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  STP: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.7887): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  SUR: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (5.5727): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  SWZ: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.6694): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  TCD: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.2223): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  TGO: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.1347): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  THA: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.0718): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  TJK: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (14.5239): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  TKM: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (5.462): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  TLS: list.of(1.8178, 2023),
  TON: list.of(1.8178, 2023),
  TTO: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (5.6212): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  TUN: shared,
  TUR: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.3748): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  TWN: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.4077): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  TZA: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.8302): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  UGA: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.9268): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  UKR: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (18.8536): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  URY: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.2174): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  UZB: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (6.2794): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  VCT: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (8.3116): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  VEN: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (22.6095): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  VNM: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.4899): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  VUT: list.of(1.8178, 2023),
  WSM: list.of(1.8178, 2023),
  YEM: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (16.2981): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  ZAF: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (3.7782): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  ZMB: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (4.07): across the measured countries its capital per GDP does not follow what is measured here',
  }),
  ZWE: list.of(1.8178, 2023, {
    at: 'Median of 35 measured countries in Europe and the OECD (1.8178); not scaled by the Penn World Table (2.3884): across the measured countries its capital per GDP does not follow what is measured here',
  }),
} satisfies ByCountry;
