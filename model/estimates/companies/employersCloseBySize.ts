/** Companies with employees that close in a normal year, by size of staff, as a year's share of all of that size. Sold or merged is not closed. Not read yet. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses('share', from.censusBds, 'The rate of the United States', {
  error: noneKnown,
  note: note.employersClosingBySize2,
  method: method.largeClosingElsewhere,
});

const shared = list
  .of({ '500_plus': 0.005843 }, 2023)
  .between(
    { '500_plus': { low: 0, high: 0.02255 } },
    'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more in the tenth of countries where it is highest',
  );
const shared2 = list
  .of({ '500_plus': 0.005843 }, 2023)
  .between(
    { '500_plus': { low: 0, high: 0.009433 } },
    'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
  );

export const employersCloseBySize = {
  AFG: shared,
  AGO: shared,
  ALB: shared,
  ARE: shared,
  ARG: shared,
  ARM: shared,
  AUS: shared,
  AUT: list
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.005848 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  AZE: shared,
  BDI: shared,
  BEL: list
    .of({ '500_plus': 0.004269 }, 2023, {
      at: 'The rate of the United States, at most that of companies with 10 people or more here',
    })
    .between(
      { '500_plus': { low: 0, high: 0.005843 } },
      'From none, since in most countries a year can pass without one, to the American rate',
    ),
  BEN: shared,
  BFA: shared,
  BGD: shared,
  BGR: list
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.01127 } },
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
    .of({ '500_plus': 0.001283 }, 2023, {
      at: 'The rate of the United States, at most that of companies with 10 people or more here',
    })
    .between(
      { '500_plus': { low: 0, high: 0.005843 } },
      'From none, since in most countries a year can pass without one, to the American rate',
    ),
  CZE: list
    .of({ '500_plus': 0.004913 }, 2023, {
      at: 'The rate of the United States, at most that of companies with 10 people or more here',
    })
    .between(
      { '500_plus': { low: 0, high: 0.005843 } },
      'From none, since in most countries a year can pass without one, to the American rate',
    ),
  DEU: list
    .of({ '500_plus': 0.004727 }, 2023, {
      at: 'The rate of the United States, at most that of companies with 10 people or more here',
    })
    .between(
      { '500_plus': { low: 0, high: 0.005843 } },
      'From none, since in most countries a year can pass without one, to the American rate',
    ),
  DJI: shared,
  DNK: shared2,
  DOM: shared,
  DZA: shared,
  ECU: shared,
  EGY: shared,
  ESP: list
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.01574 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  EST: list
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.01347 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  ETH: shared,
  FIN: list
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.01974 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  FJI: shared,
  FRA: list
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.006337 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  GAB: shared,
  GBR: shared,
  GEO: shared,
  GHA: shared,
  GIN: shared,
  GMB: shared,
  GNB: shared,
  GRC: list
    .of({ '500_plus': 0.005229 }, 2023, {
      at: 'The rate of the United States, at most that of companies with 10 people or more here',
    })
    .between(
      { '500_plus': { low: 0, high: 0.005843 } },
      'From none, since in most countries a year can pass without one, to the American rate',
    ),
  GTM: shared,
  GUM: shared,
  GUY: shared,
  HKG: shared,
  HND: shared,
  HRV: list
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.007624 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  HTI: shared,
  HUN: list
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.0255 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  IDN: shared,
  IND: shared,
  IRL: list
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.01159 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  IRN: shared,
  IRQ: shared,
  ISL: list
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.01084 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  ISR: shared,
  ITA: list
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.0108 } },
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
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.01269 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  LUX: list
    .of({ '500_plus': 0.003088 }, 2023, {
      at: 'The rate of the United States, at most that of companies with 10 people or more here',
    })
    .between(
      { '500_plus': { low: 0, high: 0.005843 } },
      'From none, since in most countries a year can pass without one, to the American rate',
    ),
  LVA: list
    .of({ '500_plus': 0.005305 }, 2023, {
      at: 'The rate of the United States, at most that of companies with 10 people or more here',
    })
    .between(
      { '500_plus': { low: 0, high: 0.005843 } },
      'From none, since in most countries a year can pass without one, to the American rate',
    ),
  MAC: shared,
  MAR: shared,
  MDA: shared,
  MDG: shared,
  MDV: shared,
  MEX: shared,
  MKD: list
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.008369 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  MLI: shared,
  MLT: shared2,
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
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.006648 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  NOR: list
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.03485 } },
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
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.02255 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  PRI: shared,
  PRT: list
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.01734 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  PRY: shared,
  PSE: shared,
  PYF: shared,
  QAT: shared,
  ROU: list
    .of({ '500_plus': 0.005484 }, 2023, {
      at: 'The rate of the United States, at most that of companies with 10 people or more here',
    })
    .between(
      { '500_plus': { low: 0, high: 0.005843 } },
      'From none, since in most countries a year can pass without one, to the American rate',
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
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.01306 } },
      'From none, since in most countries a year can pass without one, to the rate of companies with 10 people or more here',
    ),
  SVN: list
    .of({ '500_plus': 0.004447 }, 2023, {
      at: 'The rate of the United States, at most that of companies with 10 people or more here',
    })
    .between(
      { '500_plus': { low: 0, high: 0.005843 } },
      'From none, since in most countries a year can pass without one, to the American rate',
    ),
  SWE: list
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.0144 } },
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
    .of({ '500_plus': 0.005843 }, 2023)
    .between(
      { '500_plus': { low: 0, high: 0.01939 } },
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
