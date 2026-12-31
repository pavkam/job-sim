/** Of the staff of all companies of this size, the part that works in one that closes in a normal year. Not read yet. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses('share', from.censusBds, 'The rate of the United States', {
  error: noneKnown,
  note: note.staffInClosingBySize,
  method: method.largeClosingElsewhere,
});

const shared = list
  .of({ '500_plus': 0.002103 }, 2023)
  .between(
    { '500_plus': { low: 0, high: 0.013 } },
    'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more in the tenth of countries where it is highest',
  );

export const staffInClosingBySize = {
  AFG: shared,
  AGO: shared,
  ALB: shared,
  ARE: shared,
  ARG: shared,
  ARM: shared,
  AUS: shared,
  AUT: list
    .of({ '500_plus': 0.001855 }, 2023, {
      at: 'The rate of the United States, at most that of companies with 10 people or more here',
    })
    .between(
      { '500_plus': { low: 0, high: 0.002103 } },
      'From none, since in most countries a year can pass without one, to the American rate',
    ),
  AZE: shared,
  BDI: shared,
  BEL: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.002996 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  BEN: shared,
  BFA: shared,
  BGD: shared,
  BGR: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.005532 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  BHR: shared,
  BHS: shared,
  BIH: shared,
  BLR: shared,
  BLZ: shared,
  BOL: shared,
  BRA: shared,
  BRB: shared,
  BRN: shared,
  BTN: shared,
  BWA: shared,
  CAN: shared,
  CHE: shared,
  CHL: shared,
  CHN: shared,
  CIV: shared,
  CMR: shared,
  COD: shared,
  COG: shared,
  COL: shared,
  COM: shared,
  CPV: shared,
  CRI: shared,
  CUB: shared,
  CYP: list
    .of({ '500_plus': 0.0004859 }, 2023, {
      at: 'The rate of the United States, at most that of companies with 10 people or more here',
    })
    .between(
      { '500_plus': { low: 0, high: 0.002103 } },
      'From none, since in most countries a year can pass without one, to the American rate',
    ),
  CZE: list
    .of({ '500_plus': 0.00204 }, 2023, {
      at: 'The rate of the United States, at most that of companies with 10 people or more here',
    })
    .between(
      { '500_plus': { low: 0, high: 0.002103 } },
      'From none, since in most countries a year can pass without one, to the American rate',
    ),
  DEU: list
    .of({ '500_plus': 0.001263 }, 2023, {
      at: 'The rate of the United States, at most that of companies with 10 people or more here',
    })
    .between(
      { '500_plus': { low: 0, high: 0.002103 } },
      'From none, since in most countries a year can pass without one, to the American rate',
    ),
  DJI: shared,
  DNK: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.004547 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  DOM: shared,
  DZA: shared,
  ECU: shared,
  EGY: shared,
  ESP: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.005429 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  EST: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.005155 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  ETH: shared,
  FIN: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.01251 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  FJI: shared,
  FRA: list
    .of({ '500_plus': 0.002096 }, 2023, {
      at: 'The rate of the United States, at most that of companies with 10 people or more here',
    })
    .between(
      { '500_plus': { low: 0, high: 0.002103 } },
      'From none, since in most countries a year can pass without one, to the American rate',
    ),
  GAB: shared,
  GBR: shared,
  GEO: shared,
  GHA: shared,
  GIN: shared,
  GMB: shared,
  GNB: shared,
  GRC: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.002773 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  GTM: shared,
  GUM: shared,
  GUY: shared,
  HKG: shared,
  HND: shared,
  HRV: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.003224 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  HTI: shared,
  HUN: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.03186 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  IDN: shared,
  IND: shared,
  IRL: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.004464 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  IRN: shared,
  IRQ: shared,
  ISL: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.004185 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  ISR: shared,
  ITA: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.006809 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  JAM: shared,
  JOR: shared,
  JPN: shared,
  KAZ: shared,
  KEN: shared,
  KGZ: shared,
  KHM: shared,
  KOR: shared,
  KWT: shared,
  LAO: shared,
  LBN: shared,
  LBR: shared,
  LBY: shared,
  LCA: shared,
  LKA: shared,
  LSO: shared,
  LTU: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.00699 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  LUX: list
    .of({ '500_plus': 0.000878 }, 2023, {
      at: 'The rate of the United States, at most that of companies with 10 people or more here',
    })
    .between(
      { '500_plus': { low: 0, high: 0.002103 } },
      'From none, since in most countries a year can pass without one, to the American rate',
    ),
  LVA: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.002359 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  MAC: shared,
  MAR: shared,
  MDA: shared,
  MDG: shared,
  MDV: shared,
  MEX: shared,
  MKD: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.004463 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  MLI: shared,
  MLT: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.004481 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  MMR: shared,
  MNE: shared,
  MNG: shared,
  MOZ: shared,
  MRT: shared,
  MUS: shared,
  MWI: shared,
  MYS: shared,
  NAM: shared,
  NCL: shared,
  NER: shared,
  NGA: shared,
  NIC: shared,
  NLD: list
    .of({ '500_plus': 0.001977 }, 2023, {
      at: 'The rate of the United States, at most that of companies with 10 people or more here',
    })
    .between(
      { '500_plus': { low: 0, high: 0.002103 } },
      'From none, since in most countries a year can pass without one, to the American rate',
    ),
  NOR: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.02333 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  NPL: shared,
  NZL: shared,
  OMN: shared,
  PAK: shared,
  PAN: shared,
  PER: shared,
  PHL: shared,
  PNG: shared,
  POL: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.01613 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  PRI: shared,
  PRT: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.01223 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  PRY: shared,
  PSE: shared,
  PYF: shared,
  QAT: shared,
  ROU: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.003683 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  RUS: shared,
  RWA: shared,
  SAU: shared,
  SDN: shared,
  SEN: shared,
  SGP: shared,
  SLB: shared,
  SLE: shared,
  SLV: shared,
  SOM: shared,
  SRB: shared,
  STP: shared,
  SUR: shared,
  SVK: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.00691 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  SVN: list
    .of({ '500_plus': 0.002084 }, 2023, {
      at: 'The rate of the United States, at most that of companies with 10 people or more here',
    })
    .between(
      { '500_plus': { low: 0, high: 0.002103 } },
      'From none, since in most countries a year can pass without one, to the American rate',
    ),
  SWE: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.004537 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  SWZ: shared,
  TCD: shared,
  TGO: shared,
  THA: shared,
  TJK: shared,
  TKM: shared,
  TLS: shared,
  TON: shared,
  TTO: shared,
  TUN: shared,
  TUR: list
    .of({ '500_plus': 0.002103 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.01092 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  TWN: shared,
  TZA: shared,
  UGA: shared,
  UKR: shared,
  URY: shared,
  UZB: shared,
  VCT: shared,
  VEN: shared,
  VNM: shared,
  VUT: shared,
  WSM: shared,
  YEM: shared,
  ZAF: shared,
  ZMB: shared,
  ZWE: shared,
} satisfies ByCountry;
