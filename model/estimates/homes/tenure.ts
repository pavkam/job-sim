/** Share of households that own their home outright, own it with a mortgage, rent at the market price, rent at a reduced price, or other. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.ourFill,
  'Filled: the middle of the 26 censuses of lower-middle income countries',
  { error: noneKnown, method: method.tenantsFilled },
);

const shared = list.of({ rent_market: 0.1456 }, 2024, {
  at: 'Filled: the middle of the 7 censuses of low income countries',
});
const shared2 = list.of({ rent_market: 0.2549 }, 2024, {
  at: 'Filled: the middle of the 59 censuses of high income countries',
});
const shared3 = list.of({ rent_market: 0.1313 }, 2024, {
  at: 'Filled: the middle of the 35 censuses of upper-middle income countries',
});

export const tenure = {
  AFG: shared,
  AGO: list.of({ rent_market: 0.1688 }, 2024),
  ARE: shared2,
  BEN: list.of({ rent_market: 0.1688 }, 2024),
  BHR: shared2,
  BIH: shared3,
  BLR: shared3,
  BRB: shared2,
  CIV: list.of({ rent_market: 0.1688 }, 2024),
  CMR: list.of({ rent_market: 0.1688 }, 2024),
  COD: shared,
  COG: list.of({ rent_market: 0.1688 }, 2024),
  COM: list.of({ rent_market: 0.1688 }, 2024),
  CPV: shared3,
  CUB: shared3,
  DJI: list.of({ rent_market: 0.1688 }, 2024),
  DZA: shared3,
  ETH: shared,
  FJI: shared3,
  GAB: shared3,
  GIN: list.of({ rent_market: 0.1688 }, 2024),
  GMB: shared,
  GTM: shared3,
  GUY: shared2,
  HND: list.of({ rent_market: 0.1688 }, 2024),
  HTI: list.of({ rent_market: 0.1688 }, 2024),
  IRN: shared3,
  IRQ: shared3,
  JOR: shared3,
  LAO: list.of({ rent_market: 0.1688 }, 2024),
  LBN: list.of({ rent_market: 0.1688 }, 2024),
  LBY: shared3,
  MDG: shared,
  MLI: shared,
  MNE: shared3,
  MOZ: shared,
  MRT: list.of({ rent_market: 0.1688 }, 2024),
  MYS: shared3,
  NCL: shared2,
  NER: shared,
  NIC: list.of({ rent_market: 0.1688 }, 2024),
  OMN: shared2,
  PNG: list.of({ rent_market: 0.1688 }, 2024),
  PRY: shared3,
  RUS: shared2,
  SDN: shared,
  SEN: list.of({ rent_market: 0.1688 }, 2024),
  SLB: list.of({ rent_market: 0.1688 }, 2024),
  SLE: shared,
  SLV: shared3,
  SOM: shared,
  SUR: shared3,
  TCD: shared,
  TJK: list.of({ rent_market: 0.1688 }, 2024),
  TKM: shared3,
  TTO: shared2,
  TUN: list.of({ rent_market: 0.1688 }, 2024),
  TWN: shared2,
  UKR: shared3,
  UZB: list.of({ rent_market: 0.1688 }, 2024),
  VUT: list.of({ rent_market: 0.1688 }, 2024),
  YEM: shared,
} satisfies ByCountry;
