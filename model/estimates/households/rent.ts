/** Rent that tenants really pay, as a share of all that households spend in the national accounts. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.ourFill,
  'Rent by fifth of income, all fifths together 2.9% of spending, times 0.82',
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
const shared4 = list.of(0.0546, 2024, {
  at: 'Rent by fifth of income, all fifths together 6.7% of spending, times 0.82',
});
const shared5 = list.of(0.0196, 2024, {
  at: 'Rent by fifth of income, all fifths together 2.4% of spending, times 0.82',
});
const shared6 = list.of(0.027, 2024, {
  at: 'Rent by fifth of income, all fifths together 3.3% of spending, times 0.82',
});
const shared7 = list.of(0.0224, 2024, {
  at: 'Rent by fifth of income, all fifths together 2.7% of spending, times 0.82',
});
const shared8 = list.of(0.0243, 2024, {
  at: 'Rent by fifth of income, all fifths together 3.0% of spending, times 0.82',
});
const shared9 = list.of(0.0177, 2024, {
  at: 'Rent by fifth of income, all fifths together 2.2% of spending, times 0.82',
});
const shared10 = list.of(0.0226, 2024, {
  at: 'Rent by fifth of income, all fifths together 2.8% of spending, times 0.82',
});
const shared11 = list.of(0.0185, 2024, {
  at: 'Rent by fifth of income, all fifths together 2.3% of spending, times 0.82',
});
const shared12 = list.of(0.0189, 2024, {
  at: 'Rent by fifth of income, all fifths together 2.3% of spending, times 0.82',
});
const shared13 = list.of(0.0178, 2024, {
  at: 'Rent by fifth of income, all fifths together 2.2% of spending, times 0.82',
});
const shared14 = list.of(0.0304, 2024, {
  at: 'Rent by fifth of income, all fifths together 3.7% of spending, times 0.82',
});
const shared15 = list.of(0.0052, 2024, {
  at: 'Rent by fifth of income, all fifths together 0.6% of spending, times 0.82',
});
const shared16 = list.of(0.0207, 2024, {
  at: 'Rent by fifth of income, all fifths together 2.5% of spending, times 0.82',
});
const shared17 = list.of(0.0383, 2024, {
  at: 'Rent by fifth of income, all fifths together 4.7% of spending, times 0.82',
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
  BEN: list.of(0.0236, 2024),
  BFA: list.of(0.0129, 2024, {
    at: 'Rent by fifth of income, all fifths together 1.6% of spending, times 0.82',
  }),
  BGD: list.of(0.0248, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.0% of spending, times 0.82',
  }),
  BHR: shared2,
  BHS: shared4,
  BLR: shared5,
  BLZ: shared6,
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
  CIV: list.of(0.0235, 2024),
  CMR: shared7,
  COD: list.of(0.0191, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.3% of spending, times 0.82',
  }),
  COG: list.of(0.0215, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.6% of spending, times 0.82',
  }),
  COL: shared4,
  COM: shared8,
  CPV: list.of(0.0174, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.1% of spending, times 0.82',
  }),
  CUB: shared9,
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
  GAB: list.of(0.0179, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.2% of spending, times 0.82',
  }),
  GEO: list.of(0.0016, 2024, {
    at: 'Rent by fifth of income, all fifths together 0.2% of spending, times 0.82',
  }),
  GHA: list.of(0.0408, 2024, {
    at: 'Rent by fifth of income, all fifths together 5.0% of spending, times 0.82',
  }),
  GIN: shared8,
  GMB: list.of(0.0198, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.4% of spending, times 0.82',
  }),
  GNB: list.of(0.0298, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.6% of spending, times 0.82',
  }),
  GTM: shared9,
  GUM: list.of(0.0777, 2024, {
    at: 'Rent by fifth of income, all fifths together 9.5% of spending, times 0.82',
  }),
  GUY: shared2,
  HKG: list.of(0.0745, 2024, {
    at: 'Rent by fifth of income, all fifths together 9.1% of spending, times 0.82',
  }),
  HND: list.of(0.0234, 2024),
  HTI: shared10,
  IDN: list.of(0.0084, 2024, {
    at: 'Rent by fifth of income, all fifths together 1.0% of spending, times 0.82',
  }),
  IND: list.of(0.0197, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.4% of spending, times 0.82',
  }),
  IRN: list.of(0.0182, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.2% of spending, times 0.82',
  }),
  IRQ: list.of(0.019, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.3% of spending, times 0.82',
  }),
  JAM: list.of(0.0273, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.3% of spending, times 0.82',
  }),
  JOR: shared11,
  KAZ: shared12,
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
  LAO: list.of(0.0236, 2024),
  LBN: list.of(0.0234, 2024),
  LBR: list.of(0.0227, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.8% of spending, times 0.82',
  }),
  LBY: shared13,
  LCA: list.of(0.021, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.6% of spending, times 0.82',
  }),
  LKA: shared3,
  LSO: shared8,
  MAC: shared14,
  MAR: list.of(0.0252, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.1% of spending, times 0.82',
  }),
  MDA: shared15,
  MDG: shared,
  MDV: shared16,
  MLI: list.of(0.0202, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.5% of spending, times 0.82',
  }),
  MMR: list.of(0.0106, 2024, {
    at: 'Rent by fifth of income, all fifths together 1.3% of spending, times 0.82',
  }),
  MNE: list.of(0.0071, 2024, {
    at: 'Rent by fifth of income, all fifths together 0.9% of spending, times 0.82',
  }),
  MNG: shared15,
  MOZ: shared11,
  MRT: list.of(0.0239, 2024),
  MUS: list.of(0.009, 2024, {
    at: 'Rent by fifth of income, all fifths together 1.1% of spending, times 0.82',
  }),
  MWI: list.of(0.0157, 2024, {
    at: 'Rent by fifth of income, all fifths together 1.9% of spending, times 0.82',
  }),
  MYS: list.of(0.0183, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.2% of spending, times 0.82',
  }),
  NAM: list.of(0.0254, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.1% of spending, times 0.82',
  }),
  NCL: shared2,
  NER: shared16,
  NGA: list.of(0.0319, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.9% of spending, times 0.82',
  }),
  NIC: list.of(0.0234, 2024),
  NPL: list.of(0.0184, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.2% of spending, times 0.82',
  }),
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
  PNG: shared7,
  PRI: list.of(0.0444, 2024, {
    at: 'Rent by fifth of income, all fifths together 5.4% of spending, times 0.82',
  }),
  PRY: shared9,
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
  RWA: shared14,
  SAU: list.of(0.0722, 2024, {
    at: 'Rent by fifth of income, all fifths together 8.8% of spending, times 0.82',
  }),
  SDN: list.of(0.0204, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.5% of spending, times 0.82',
  }),
  SEN: list.of(0.0234, 2024),
  SGP: list.of(0.0181, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.2% of spending, times 0.82',
  }),
  SLB: list.of(0.0232, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.8% of spending, times 0.82',
  }),
  SLE: list.of(0.0203, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.5% of spending, times 0.82',
  }),
  SLV: shared9,
  SOM: list.of(0.02, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.5% of spending, times 0.82',
  }),
  STP: shared5,
  SUR: shared13,
  SWZ: shared10,
  TCD: list.of(0.02, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.4% of spending, times 0.82',
  }),
  TGO: list.of(0.0432, 2024, {
    at: 'Rent by fifth of income, all fifths together 5.3% of spending, times 0.82',
  }),
  THA: list.of(0.0245, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.0% of spending, times 0.82',
  }),
  TJK: list.of(0.0234, 2024),
  TKM: shared9,
  TLS: list.of(0.0044, 2024, {
    at: 'Rent by fifth of income, all fifths together 0.5% of spending, times 0.82',
  }),
  TON: list.of(0.0064, 2024, {
    at: 'Rent by fifth of income, all fifths together 0.8% of spending, times 0.82',
  }),
  TTO: shared2,
  TUN: list.of(0.0237, 2024),
  TUR: shared17,
  TWN: shared2,
  TZA: shared6,
  UGA: list.of(0.0199, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.4% of spending, times 0.82',
  }),
  UKR: list.of(0.0195, 2024, {
    at: 'Rent by fifth of income, all fifths together 2.4% of spending, times 0.82',
  }),
  URY: list.of(0.0324, 2024, {
    at: 'Rent by fifth of income, all fifths together 4.0% of spending, times 0.82',
  }),
  UZB: list.of(0.0234, 2024),
  VCT: shared9,
  VEN: list.of(0.0145, 2024, {
    at: 'Rent by fifth of income, all fifths together 1.8% of spending, times 0.82',
  }),
  VNM: list.of(0.0158, 2024, {
    at: 'Rent by fifth of income, all fifths together 1.9% of spending, times 0.82',
  }),
  VUT: list.of(0.0239, 2024),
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
  ABW: list.of(0.0451, 2024, {
    at: 'Rent by fifth of income, all fifths together 5.5% of spending, times 0.82',
  }),
  AIA: list.of(0.0477, 2024, {
    at: 'Rent by fifth of income, all fifths together 5.8% of spending, times 0.82',
  }),
  ALA: list.of(0.0407, 2024, {
    at: 'Rent by fifth of income, all fifths together 5.0% of spending, times 0.82',
  }),
  ATG: list.of(0.0519, 2024, {
    at: 'Rent by fifth of income, all fifths together 6.3% of spending, times 0.82',
  }),
  BMU: list.of(0.0742, 2024, {
    at: 'Rent by fifth of income, all fifths together 9.1% of spending, times 0.82',
  }),
  COK: list.of(0.0236, 2024),
  CYM: list.of(0.0822, 2024, {
    at: 'Rent by fifth of income, all fifths together 10.1% of spending, times 0.82',
  }),
  GGY: shared17,
  KIR: list.of(0.0125, 2024, {
    at: 'Rent by fifth of income, all fifths together 1.5% of spending, times 0.82',
  }),
  LIE: list.of(0.0816, 2024, {
    at: 'Rent by fifth of income, all fifths together 10.0% of spending, times 0.82',
  }),
  MAF: list.of(0.0885, 2024, {
    at: 'Rent by fifth of income, all fifths together 10.8% of spending, times 0.82',
  }),
  MCO: list.of(0.0977, 2024, {
    at: 'Rent by fifth of income, all fifths together 12.0% of spending, times 0.82',
  }),
  NIU: shared12,
  SPM: list.of(0.0302, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.7% of spending, times 0.82',
  }),
  SXM: list.of(0.0829, 2024, {
    at: 'Rent by fifth of income, all fifths together 10.1% of spending, times 0.82',
  }),
  SYC: list.of(0.0305, 2024, {
    at: 'Rent by fifth of income, all fifths together 3.7% of spending, times 0.82',
  }),
} satisfies ByCountry;
