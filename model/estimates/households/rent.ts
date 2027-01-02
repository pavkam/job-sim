/** Rent that tenants really pay, as a share of all that households spend in the national accounts. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.ourFill,
  'Rent by fifth of income, all fifths together 2.2% of spending, times 0.82',
  { error: noneKnown, method: method.actualRentTotal },
);

const shared = list.of(0.0201, 2024, {
  at: 'Rent by fifth of income, all fifths together 2.5% of spending, times 0.82',
});
const shared2 = list.of(0.0399, 2024, {
  at: 'Rent by fifth of income, all fifths together 4.9% of spending, times 0.82',
});
const shared3 = list.of(0.0117, 2024, {
  at: 'Rent by fifth of income, all fifths together 1.4% of spending, times 0.82',
});
const shared4 = list.of(0.0236, 2024, {
  at: 'Rent by fifth of income, all fifths together 2.9% of spending, times 0.82',
});
const shared5 = list.of(0.0546, 2024, {
  at: 'Rent by fifth of income, all fifths together 6.7% of spending, times 0.82',
});
const shared6 = list.of(0.0196, 2024, {
  at: 'Rent by fifth of income, all fifths together 2.4% of spending, times 0.82',
});
const shared7 = list.of(0.027, 2024, {
  at: 'Rent by fifth of income, all fifths together 3.3% of spending, times 0.82',
});
const shared8 = list.of(0.0224, 2024, {
  at: 'Rent by fifth of income, all fifths together 2.7% of spending, times 0.82',
});
const shared9 = list.of(0.0243, 2024, {
  at: 'Rent by fifth of income, all fifths together 3.0% of spending, times 0.82',
});
const shared10 = list.of(0.0234, 2024, {
  at: 'Rent by fifth of income, all fifths together 2.9% of spending, times 0.82',
});
const shared11 = list.of(0.0226, 2024, {
  at: 'Rent by fifth of income, all fifths together 2.8% of spending, times 0.82',
});
const shared12 = list.of(0.0185, 2024, {
  at: 'Rent by fifth of income, all fifths together 2.3% of spending, times 0.82',
});
const shared13 = list.of(0.0304, 2024, {
  at: 'Rent by fifth of income, all fifths together 3.7% of spending, times 0.82',
});
const shared14 = list.of(0.0052, 2024, {
  at: 'Rent by fifth of income, all fifths together 0.6% of spending, times 0.82',
});
const shared15 = list.of(0.0207, 2024, {
  at: 'Rent by fifth of income, all fifths together 2.5% of spending, times 0.82',
});
const shared16 = list.of(0.0239, 2024, {
  at: 'Rent by fifth of income, all fifths together 2.9% of spending, times 0.82',
});

export const rent = {
  AFG: shared,
  AGO: list.of(0.0211, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.6% of spending, times 0.82',
  }),
  ARE: shared2,
  ARG: list.of(0.0282, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.5% of spending, times 0.82',
  }),
  ARM: list.of(0.0047, 2024, {
    at: 'Rent by fifth of income, all fifths together 0.6% of spending, times 0.82',
  }),
  AZE: list.of(0.0027, 2024, {
    at: 'Rent by fifth of income, all fifths together 0.3% of spending, times 0.82',
  }),
  BDI: shared3,
  BEN: shared4,
  BFA: list.of(0.0129, 2024, {
    at: 'Rent by fifth of income, all fifths together 1.6% of spending, times 0.82',
  }),
  BGD: list.of(0.0248, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.0% of spending, times 0.82',
  }),
  BHR: shared2,
  BHS: shared5,
  BLR: shared6,
  BLZ: shared7,
  BOL: list.of(0.0228, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.8% of spending, times 0.82',
  }),
  BRA: shared,
  BRB: list.of(0.0331, 2024, {
    at: 'Rent by fifth of income, all fifths together 4.1% of spending, times 0.82',
  }),
  BRN: list.of(0.0385, 2024, {
    at: 'Rent by fifth of income, all fifths together 4.7% of spending, times 0.82',
  }),
  BTN: list.of(0.0507, 2024, {
    at: 'Rent by fifth of income, all fifths together 6.2% of spending, times 0.82',
  }),
  BWA: list.of(0.0422, 2024, {
    at: 'Rent by fifth of income, all fifths together 5.2% of spending, times 0.82',
  }),
  CHE: list.of(0.0951, 2024, {
    at: 'Rent by fifth of income, all fifths together 11.6% of spending, times 0.82',
  }),
  CHL: list.of(0.0409, 2024, {
    at: 'Rent by fifth of income, all fifths together 5.0% of spending, times 0.82',
  }),
  CHN: list.of(0.0165, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.0% of spending, times 0.82',
  }),
  CIV: list.of(0.0235, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.9% of spending, times 0.82',
  }),
  CMR: shared8,
  COD: list.of(0.0191, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.3% of spending, times 0.82',
  }),
  COG: list.of(0.0215, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.6% of spending, times 0.82',
  }),
  COL: shared5,
  COM: shared9,
  CPV: list.of(0.0174, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.1% of spending, times 0.82',
  }),
  CUB: list.of(0.0177, 2024),
  DJI: list.of(0.0225, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.8% of spending, times 0.82',
  }),
  DOM: list.of(0.0517, 2024, {
    at: 'Rent by fifth of income, all fifths together 6.3% of spending, times 0.82',
  }),
  DZA: list.of(0.0192, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.3% of spending, times 0.82',
  }),
  ECU: list.of(0.0281, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.4% of spending, times 0.82',
  }),
  EGY: list.of(0.0193, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.4% of spending, times 0.82',
  }),
  ETH: list.of(0.0208, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.5% of spending, times 0.82',
  }),
  FJI: list.of(0.0188, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.3% of spending, times 0.82',
  }),
  GAB: list.of(0.0179, 2024),
  GEO: list.of(0.0016, 2024, {
    at: 'Rent by fifth of income, all fifths together 0.2% of spending, times 0.82',
  }),
  GHA: list.of(0.0408, 2024, {
    at: 'Rent by fifth of income, all fifths together 5.0% of spending, times 0.82',
  }),
  GIN: shared9,
  GMB: list.of(0.0198, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.4% of spending, times 0.82',
  }),
  GNB: list.of(0.0298, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.6% of spending, times 0.82',
  }),
  GTM: list.of(0.0177, 2024),
  GUM: list.of(0.0777, 2024, {
    at: 'Rent by fifth of income, all fifths together 9.5% of spending, times 0.82',
  }),
  GUY: shared2,
  HKG: list.of(0.0745, 2024, {
    at: 'Rent by fifth of income, all fifths together 9.1% of spending, times 0.82',
  }),
  HND: shared10,
  HTI: shared11,
  IDN: list.of(0.0084, 2024, {
    at: 'Rent by fifth of income, all fifths together 1.0% of spending, times 0.82',
  }),
  IND: list.of(0.0197, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.4% of spending, times 0.82',
    note: 'Based on the 2018 national share of hired dwellings (13.1%, NSS report 584, Statement 20), including any reduced rents. Counted once.',
  }),
  IRN: list.of(0.0182, 2024),
  IRQ: list.of(0.019, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.3% of spending, times 0.82',
  }),
  JAM: list.of(0.0273, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.3% of spending, times 0.82',
  }),
  JOR: shared12,
  KAZ: list.of(0.0189, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.3% of spending, times 0.82',
  }),
  KEN: list.of(0.0528, 2024, {
    at: 'Rent by fifth of income, all fifths together 6.5% of spending, times 0.82',
  }),
  KGZ: list.of(0.0056, 2024, {
    at: 'Rent by fifth of income, all fifths together 0.7% of spending, times 0.82',
  }),
  KHM: list.of(0.0089, 2024, {
    at: 'Rent by fifth of income, all fifths together 1.1% of spending, times 0.82',
  }),
  KOR: list.of(0.0594, 2024, {
    at: 'Rent by fifth of income, all fifths together 7.3% of spending, times 0.82',
  }),
  KWT: list.of(0.0888, 2024, {
    at: 'Rent by fifth of income, all fifths together 10.9% of spending, times 0.82',
  }),
  LAO: shared4,
  LBN: shared10,
  LBR: list.of(0.0227, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.8% of spending, times 0.82',
  }),
  LBY: list.of(0.0178, 2024),
  LCA: list.of(0.021, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.6% of spending, times 0.82',
  }),
  LKA: shared3,
  LSO: shared9,
  MAC: shared13,
  MAR: list.of(0.0252, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.1% of spending, times 0.82',
  }),
  MDA: shared14,
  MDG: shared,
  MDV: shared15,
  MLI: list.of(0.0202, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.5% of spending, times 0.82',
  }),
  MMR: list.of(0.0106, 2024, {
    at: 'Rent by fifth of income, all fifths together 1.3% of spending, times 0.82',
  }),
  MNE: list.of(0.0071, 2024, {
    at: 'Rent by fifth of income, all fifths together 0.9% of spending, times 0.82',
  }),
  MNG: shared14,
  MOZ: shared12,
  MRT: shared16,
  MUS: list.of(0.009, 2024, {
    at: 'Rent by fifth of income, all fifths together 1.1% of spending, times 0.82',
  }),
  MWI: list.of(0.0157, 2024, {
    at: 'Rent by fifth of income, all fifths together 1.9% of spending, times 0.82',
  }),
  MYS: list.of(0.0183, 2024),
  NAM: list.of(0.0254, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.1% of spending, times 0.82',
  }),
  NCL: shared2,
  NER: shared15,
  NGA: list.of(0.0319, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.9% of spending, times 0.82',
  }),
  NIC: shared10,
  NPL: list.of(0.0184, 2024),
  NZL: list.of(0.0672, 2024, {
    at: 'Rent by fifth of income, all fifths together 8.2% of spending, times 0.82',
  }),
  OMN: shared2,
  PAK: list.of(0.0167, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.0% of spending, times 0.82',
  }),
  PAN: list.of(0.0205, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.5% of spending, times 0.82',
  }),
  PER: list.of(0.0219, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.7% of spending, times 0.82',
  }),
  PHL: list.of(0.0152, 2024, {
    at: 'Rent by fifth of income, all fifths together 1.9% of spending, times 0.82',
  }),
  PNG: shared8,
  PRI: list.of(0.0444, 2024, {
    at: 'Rent by fifth of income, all fifths together 5.4% of spending, times 0.82',
  }),
  PRY: list.of(0.0177, 2024),
  PSE: list.of(0.0122, 2024, {
    at: 'Rent by fifth of income, all fifths together 1.5% of spending, times 0.82',
  }),
  PYF: list.of(0.0337, 2024, {
    at: 'Rent by fifth of income, all fifths together 4.1% of spending, times 0.82',
  }),
  QAT: list.of(0.0927, 2024, {
    at: 'Rent by fifth of income, all fifths together 11.3% of spending, times 0.82',
  }),
  RUS: list.of(0.0403, 2024, {
    at: 'Rent by fifth of income, all fifths together 4.9% of spending, times 0.82',
  }),
  RWA: shared13,
  SAU: list.of(0.0722, 2024, {
    at: 'Rent by fifth of income, all fifths together 8.8% of spending, times 0.82',
  }),
  SDN: list.of(0.0204, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.5% of spending, times 0.82',
  }),
  SEN: shared10,
  SGP: list.of(0.0181, 2024),
  SLB: list.of(0.0232, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.8% of spending, times 0.82',
  }),
  SLE: list.of(0.0203, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.5% of spending, times 0.82',
  }),
  SLV: list.of(0.0177, 2024),
  SOM: list.of(0.02, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.5% of spending, times 0.82',
  }),
  STP: shared6,
  SUR: list.of(0.0178, 2024),
  SWZ: shared11,
  TCD: list.of(0.02, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.4% of spending, times 0.82',
  }),
  TGO: list.of(0.0432, 2024, {
    at: 'Rent by fifth of income, all fifths together 5.3% of spending, times 0.82',
  }),
  THA: list.of(0.0245, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.0% of spending, times 0.82',
  }),
  TJK: shared10,
  TKM: list.of(0.0177, 2024),
  TLS: list.of(0.0044, 2024, {
    at: 'Rent by fifth of income, all fifths together 0.5% of spending, times 0.82',
  }),
  TON: list.of(0.0064, 2024, {
    at: 'Rent by fifth of income, all fifths together 0.8% of spending, times 0.82',
  }),
  TTO: shared2,
  TUN: list.of(0.0237, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.9% of spending, times 0.82',
  }),
  TUR: list.of(0.0383, 2024, {
    at: 'Rent by fifth of income, all fifths together 4.7% of spending, times 0.82',
  }),
  TWN: shared2,
  TZA: shared7,
  UGA: list.of(0.0199, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.4% of spending, times 0.82',
  }),
  UKR: list.of(0.0195, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.4% of spending, times 0.82',
  }),
  URY: list.of(0.0324, 2024, {
    at: 'Rent by fifth of income, all fifths together 4.0% of spending, times 0.82',
  }),
  UZB: shared10,
  VCT: list.of(0.0177, 2024),
  VEN: list.of(0.0145, 2024, {
    at: 'Rent by fifth of income, all fifths together 1.8% of spending, times 0.82',
  }),
  VNM: list.of(0.0158, 2024, {
    at: 'Rent by fifth of income, all fifths together 1.9% of spending, times 0.82',
  }),
  VUT: shared16,
  WSM: list.of(0.0032, 2024, {
    at: 'Rent by fifth of income, all fifths together 0.4% of spending, times 0.82',
  }),
  YEM: shared,
  ZAF: list.of(0.0306, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.7% of spending, times 0.82',
  }),
  ZMB: list.of(0.0274, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.4% of spending, times 0.82',
  }),
  ZWE: list.of(0.0282, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.4% of spending, times 0.82',
  }),
} satisfies ByCountry;
