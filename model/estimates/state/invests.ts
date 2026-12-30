/** What the state itself invests a year: buildings, roads, machines, software and arms. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'of GDP',
  from.oecdGovernmentAccounts,
  'Median of 12 countries: Africa, Lower-middle income',
  { error: noneKnown, note: note.stateInvestmentShareGdp3, method: method.fillMedian },
);

const europeAndCentralAsiaUpperMiddleIncome = list.of(0.05831, 2024, {
  at: 'Median of 4 countries: Europe and Central Asia, Upper-middle income',
});
const europeAndCentralAsiaHighIncome = list.of(0.04514, 2024, {
  at: 'Median of 31 countries: Europe and Central Asia, High income',
});
const asiaAndThePacificUpperMiddleIncome = list.of(0.05503, 2024, {
  at: 'Median of 4 countries: Asia and the Pacific, Upper-middle income',
});
const asiaAndThePacificHighIncome = list.of(0.04441, 2024, {
  at: 'Median of 9 countries: Asia and the Pacific, High income',
});
const asiaAndThePacificLowerMiddleIncome = list.of(0.07857, 2024, {
  at: 'Median of 7 countries: Asia and the Pacific, Lower-middle income',
});

export const invests = {
  ALB: europeAndCentralAsiaUpperMiddleIncome,
  ARE: list.of(0.04414, 2024, { at: 'Median of 51 countries: High income' }),
  ARG: list.of(0.02371, 2024, { at: 'Median of 7 countries: Americas, Upper-middle income' }),
  ARM: europeAndCentralAsiaUpperMiddleIncome,
  AZE: europeAndCentralAsiaUpperMiddleIncome,
  BDI: list.of(0.08185, 2024, { at: 'Median of 12 countries: Africa, Low income' }),
  BHS: list.of(0.0315, 2024, { at: 'Median of 8 countries: Americas, High income' }),
  BIH: europeAndCentralAsiaUpperMiddleIncome,
  BLR: europeAndCentralAsiaUpperMiddleIncome,
  BLZ: list.of(0.02371, 2024, { at: 'Median of 7 countries: Americas, Upper-middle income' }),
  BOL: list.of(0.0555, 2024, { at: 'Median of 23 countries: Lower-middle income' }),
  BRB: list.of(0.0315, 2024, { at: 'Median of 8 countries: Americas, High income' }),
  BWA: list.of(0.03596, 2024, { at: 'Median of 5 countries: Africa, Upper-middle income' }),
  COM: list.of(0.04414, 2024),
  CPV: list.of(0.03596, 2024, { at: 'Median of 5 countries: Africa, Upper-middle income' }),
  CUB: list.of(0.02371, 2024, { at: 'Median of 7 countries: Americas, Upper-middle income' }),
  CYP: europeAndCentralAsiaHighIncome,
  DZA: list.of(0.03596, 2024, { at: 'Median of 5 countries: Africa, Upper-middle income' }),
  FJI: asiaAndThePacificUpperMiddleIncome,
  GEO: europeAndCentralAsiaUpperMiddleIncome,
  GHA: list.of(0.04414, 2024),
  GIN: list.of(0.04414, 2024),
  GUM: asiaAndThePacificHighIncome,
  GUY: list.of(0.0315, 2024, { at: 'Median of 8 countries: Americas, High income' }),
  IRN: asiaAndThePacificUpperMiddleIncome,
  IRQ: list.of(0.03558, 2024, { at: 'Median of 20 countries: Upper-middle income' }),
  JAM: list.of(0.02371, 2024, { at: 'Median of 7 countries: Americas, Upper-middle income' }),
  JOR: list.of(0.03558, 2024, { at: 'Median of 20 countries: Upper-middle income' }),
  KAZ: europeAndCentralAsiaUpperMiddleIncome,
  KEN: list.of(0.04414, 2024),
  KGZ: list.of(0.0555, 2024, { at: 'Median of 23 countries: Lower-middle income' }),
  KHM: asiaAndThePacificLowerMiddleIncome,
  KWT: list.of(0.04414, 2024, { at: 'Median of 51 countries: High income' }),
  LBR: list.of(0.08185, 2024, { at: 'Median of 12 countries: Africa, Low income' }),
  LCA: list.of(0.02371, 2024, { at: 'Median of 7 countries: Americas, Upper-middle income' }),
  LKA: asiaAndThePacificUpperMiddleIncome,
  LSO: list.of(0.04414, 2024),
  MAR: list.of(0.04414, 2024),
  MDA: europeAndCentralAsiaUpperMiddleIncome,
  MDV: asiaAndThePacificUpperMiddleIncome,
  MLT: europeAndCentralAsiaHighIncome,
  MMR: asiaAndThePacificLowerMiddleIncome,
  MNE: europeAndCentralAsiaUpperMiddleIncome,
  MNG: asiaAndThePacificUpperMiddleIncome,
  MOZ: list.of(0.08185, 2024, { at: 'Median of 12 countries: Africa, Low income' }),
  MWI: list.of(0.08185, 2024, { at: 'Median of 12 countries: Africa, Low income' }),
  NCL: asiaAndThePacificHighIncome,
  NGA: list.of(0.04414, 2024),
  OMN: list.of(0.04414, 2024, { at: 'Median of 51 countries: High income' }),
  PER: list.of(0.02371, 2024, { at: 'Median of 7 countries: Americas, Upper-middle income' }),
  PHL: asiaAndThePacificUpperMiddleIncome,
  PNG: asiaAndThePacificLowerMiddleIncome,
  PRY: list.of(0.02371, 2024, { at: 'Median of 7 countries: Americas, Upper-middle income' }),
  PSE: list.of(0.0555, 2024, { at: 'Median of 23 countries: Lower-middle income' }),
  QAT: list.of(0.04414, 2024, { at: 'Median of 51 countries: High income' }),
  RWA: list.of(0.08185, 2024, { at: 'Median of 12 countries: Africa, Low income' }),
  SDN: list.of(0.08185, 2024, { at: 'Median of 12 countries: Africa, Low income' }),
  SLB: asiaAndThePacificLowerMiddleIncome,
  SOM: list.of(0.08185, 2024, { at: 'Median of 12 countries: Africa, Low income' }),
  STP: list.of(0.04414, 2024),
  SUR: list.of(0.02371, 2024, { at: 'Median of 7 countries: Americas, Upper-middle income' }),
  SWZ: list.of(0.04414, 2024),
  TJK: list.of(0.0555, 2024, { at: 'Median of 23 countries: Lower-middle income' }),
  TON: asiaAndThePacificUpperMiddleIncome,
  TTO: list.of(0.0315, 2024, { at: 'Median of 8 countries: Americas, High income' }),
  TUN: list.of(0.04414, 2024),
  TUR: europeAndCentralAsiaUpperMiddleIncome,
  TWN: asiaAndThePacificHighIncome,
  TZA: list.of(0.04414, 2024),
  UKR: europeAndCentralAsiaUpperMiddleIncome,
  UZB: list.of(0.0555, 2024, { at: 'Median of 23 countries: Lower-middle income' }),
  VCT: list.of(0.02371, 2024, { at: 'Median of 7 countries: Americas, Upper-middle income' }),
  VEN: list.of(0.0555, 2024, { at: 'Median of 23 countries: Lower-middle income' }),
  VNM: asiaAndThePacificUpperMiddleIncome,
  VUT: asiaAndThePacificLowerMiddleIncome,
  WSM: asiaAndThePacificUpperMiddleIncome,
  ZMB: list.of(0.04414, 2024),
} satisfies ByCountry;
