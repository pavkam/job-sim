/** How much more a new investment must earn before tax because of tax, as a share of what it earns after tax. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'ratio',
  from.oecdEffectiveTax,
  '0.597 x 0.2800 / (1 - 0.2800); the first is the median of 93 countries',
  { error: noneKnown, note: note.newCapitalTax4, method: method.newCapitalTaxFill },
);

const shared = list.of(0.213, 2025, {
  at: '0.597 x 0.2625 / (1 - 0.2625); the first is the median of 93 countries',
});
const shared2 = list.of(0.0591, 2025, {
  at: '0.597 x 0.0900 / (1 - 0.0900); the first is the median of 93 countries',
  note: 'From this country’s own rate in the law, 9%',
});
const shared3 = list.of(0, 2025, {
  at: '0.597 x 0.0000 / (1 - 0.0000); the first is the median of 93 countries',
  note: 'From this country’s own rate in the law, 0%',
});
const shared4 = list.of(0.105, 2025, {
  at: '0.597 x 0.1500 / (1 - 0.1500); the first is the median of 93 countries',
});
const shared5 = list.of(0.199, 2025, {
  at: '0.597 x 0.2500 / (1 - 0.2500); the first is the median of 93 countries',
  note: note.newCapitalTax2,
});
const shared6 = list.of(0.168, 2025, {
  at: '0.597 x 0.2200 / (1 - 0.2200); the first is the median of 93 countries',
});
const shared7 = list.of(0.256, 2025, {
  at: '0.597 x 0.3000 / (1 - 0.3000); the first is the median of 93 countries',
  note: note.newCapitalTax3,
});
const shared8 = list.of(0.105, 2025, {
  at: '0.597 x 0.1500 / (1 - 0.1500); the first is the median of 93 countries',
  note: note.newCapitalTax,
});
const shared9 = list.of(0.178, 2025, {
  at: '0.597 x 0.2300 / (1 - 0.2300); the first is the median of 93 countries',
});
const shared10 = list.of(0.199, 2025, {
  at: '0.597 x 0.2500 / (1 - 0.2500); the first is the median of 93 countries',
});
const shared11 = list.of(0.194, 2025, {
  at: '0.597 x 0.2450 / (1 - 0.2450); the first is the median of 93 countries',
});
const shared12 = list.of(0.149, 2025, {
  at: '0.597 x 0.2000 / (1 - 0.2000); the first is the median of 93 countries',
  note: 'From this country’s own rate in the law, 20%',
});
const shared13 = list.of(0.221, 2025, {
  at: '0.597 x 0.2700 / (1 - 0.2700); the first is the median of 93 countries',
  note: 'From this country’s own rate in the law, 27%',
});
const shared14 = list.of(0.189, 2025, {
  at: '0.597 x 0.2400 / (1 - 0.2400); the first is the median of 93 countries',
});
const shared15 = list.of(0.131, 2025, {
  at: '0.597 x 0.1800 / (1 - 0.1800); the first is the median of 93 countries',
  note: 'From this country’s own rate in the law, 18%',
});

export const newCapitalTax = {
  AFG: shared,
  ARE: shared2,
  BDI: shared,
  BFA: list.of(0.227, 2025, {
    at: '0.597 x 0.2750 / (1 - 0.2750); the first is the median of 93 countries',
    note: 'From this country’s own rate in the law, 28%',
  }),
  BGD: list.of(0.232, 2025),
  BHR: shared3,
  BLR: shared4,
  BLZ: shared3,
  BRB: shared2,
  BRN: list.of(0.136, 2025, {
    at: '0.597 x 0.1850 / (1 - 0.1850); the first is the median of 93 countries',
    note: 'From this country’s own rate in the law, 19%',
  }),
  BTN: list.of(0.232, 2025),
  CIV: shared5,
  COG: list.of(0.232, 2025, { note: 'From this country’s own rate in the law, 28%' }),
  COM: list.of(0.232, 2025),
  CPV: list.of(0.153, 2025, {
    at: '0.597 x 0.2040 / (1 - 0.2040); the first is the median of 93 countries',
    note: 'From this country’s own rate in the law, 20%',
  }),
  CUB: list.of(0.232, 2025),
  DJI: shared5,
  DZA: shared6,
  ETH: shared,
  FJI: shared5,
  GAB: shared7,
  GEO: shared8,
  GHA: list.of(0.232, 2025),
  GIN: list.of(0.232, 2025),
  GMB: shared,
  GNB: shared,
  GUM: shared9,
  GUY: shared10,
  HTI: shared7,
  IRN: shared11,
  IRQ: shared9,
  JOR: shared12,
  KAZ: shared12,
  KGZ: list.of(0.232, 2025),
  KHM: list.of(0.232, 2025),
  KWT: shared8,
  LAO: list.of(0.232, 2025),
  LBN: list.of(0.232, 2025),
  LBY: shared6,
  LCA: shared7,
  LKA: shared7,
  LSO: list.of(0.232, 2025),
  MAR: list.of(0.322, 2025, {
    at: '0.597 x 0.3500 / (1 - 0.3500); the first is the median of 93 countries',
    note: 'From this country’s own rate in the law, 35%',
  }),
  MDA: list.of(0.0814, 2025, {
    at: '0.597 x 0.1200 / (1 - 0.1200); the first is the median of 93 countries',
    note: 'From this country’s own rate in the law, 12%',
  }),
  MDG: shared,
  MDV: shared8,
  MLI: shared,
  MMR: list.of(0.232, 2025),
  MNE: shared8,
  MNG: shared5,
  MOZ: shared,
  MRT: shared5,
  MWI: shared,
  NCL: shared9,
  NER: shared,
  NPL: list.of(0.232, 2025),
  OMN: shared8,
  PAK: list.of(0.244, 2025, {
    at: '0.597 x 0.2900 / (1 - 0.2900); the first is the median of 93 countries',
    note: 'From this country’s own rate in the law, 29%',
  }),
  PHL: shared5,
  PRI: shared10,
  PSE: list.of(0.232, 2025),
  PYF: shared9,
  RUS: list.of(0.159, 2025, {
    at: '0.597 x 0.2100 / (1 - 0.2100); the first is the median of 93 countries',
  }),
  RWA: shared,
  SDN: shared,
  SLB: list.of(0.232, 2025),
  SLE: shared5,
  SOM: shared,
  STP: list.of(0.232, 2025),
  SUR: list.of(0.232, 2025),
  TCD: shared,
  TGO: shared13,
  TJK: list.of(0.232, 2025),
  TKM: shared4,
  TLS: list.of(0.232, 2025),
  TON: shared11,
  TTO: shared7,
  TWN: shared9,
  TZA: list.of(0.232, 2025),
  UGA: shared,
  UZB: shared8,
  VCT: list.of(0.232, 2025, { note: 'From this country’s own rate in the law, 28%' }),
  VEN: list.of(0.232, 2025),
  VUT: list.of(0.232, 2025),
  WSM: shared13,
  YEM: shared,
  ZWE: list.of(0.232, 2025),
  ABW: list.of(0.168, 2025, {
    at: '0.597 x 0.2200 / (1 - 0.2200); the first is the median of 93 countries',
    note: 'From this country’s own rate in the law, 22%',
  }),
  AIA: shared3,
  ALA: shared14,
  ASM: shared9,
  ATF: shared14,
  BLM: shared14,
  BMU: shared3,
  CAF: shared,
  COK: shared12,
  DMA: shared5,
  ERI: shared,
  ESH: list.of(0.232, 2025),
  FLK: shared10,
  FRO: shared15,
  FSM: shared11,
  GNQ: shared6,
  GRD: list.of(0.232, 2025, { note: 'From this country’s own rate in the law, 28%' }),
  GRL: list.of(0.215, 2025, {
    at: '0.597 x 0.2650 / (1 - 0.2650); the first is the median of 93 countries',
    note: 'From this country’s own rate in the law, 27%',
  }),
  HMD: shared14,
  IOT: shared14,
  KIR: list.of(0.232, 2025),
  KNA: shared5,
  MAF: shared14,
  MCO: shared5,
  MHL: shared11,
  MNP: shared9,
  NFK: shared9,
  NIU: shared9,
  NRU: shared9,
  PCN: shared14,
  PLW: shared9,
  PRK: shared,
  SGS: shared14,
  SHN: list.of(0.232, 2025),
  SMR: shared15,
  SPM: shared10,
  SSD: shared,
  SXM: shared14,
  SYR: shared,
  TUV: shared11,
  VAT: shared14,
  VIR: shared10,
  WLF: shared9,
  XKX: shared4,
} satisfies ByCountry;
