/** How much of what mines and wells make is oil, gas and coal. The rest is ores, stone and sand. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listWbWdiRents = guesses(
  'share',
  from.wbWdiRents,
  'NY.GDP.PETR, NGAS, COAL and MINR.RT.ZS, mean of 2019 to {year}',
  { error: noneKnown, method: method.miningFuelShareRents },
);
const listOurFill = guesses(
  'share',
  from.ourFill,
  'No oil, gas, coal or ores in the World Bank’s rents',
  { error: noneKnown, note: note.miningFuelShare, method: method.miningFuelShareRents },
);

const shared = listWbWdiRents.of(0, 2017, {
  at: 'NY.GDP.PETR, NGAS, COAL and MINR.RT.ZS, mean of 2015 to 2017',
});
const shared2 = listWbWdiRents.of(1, 2020, {
  at: 'NY.GDP.PETR, NGAS, COAL and MINR.RT.ZS, mean of 2018 to 2020',
});
const shared3 = listWbWdiRents.of(0, 2018, {
  at: 'NY.GDP.PETR, NGAS, COAL and MINR.RT.ZS, mean of 2016 to 2018',
});

export const miningIsFuel = {
  AFG: listWbWdiRents.of(1, 2021),
  ALB: listWbWdiRents.of(0.926, 2021),
  ARM: listWbWdiRents.of(0, 2021),
  AZE: listWbWdiRents.of(0.988, 2021),
  BDI: shared,
  BEN: shared2,
  BFA: listWbWdiRents.of(0, 2021),
  BHR: listWbWdiRents.of(1, 2021),
  BHS: listOurFill.of(0, 2024),
  BIH: listWbWdiRents.of(0.874, 2021),
  BLZ: listWbWdiRents.of(1, 2021),
  BOL: listWbWdiRents.of(0.533, 2021),
  BRB: listWbWdiRents.of(1, 2021),
  BTN: listWbWdiRents.of(0, 2021),
  BWA: listWbWdiRents.of(0.751, 2021),
  COG: listWbWdiRents.of(1, 2021),
  COM: listOurFill.of(0, 2024),
  CPV: listWbWdiRents.of(1, 2021),
  CUB: listWbWdiRents.of(0.684, 2020, {
    at: 'NY.GDP.PETR, NGAS, COAL and MINR.RT.ZS, mean of 2018 to 2020',
  }),
  DJI: listOurFill.of(0, 2024),
  DOM: listWbWdiRents.of(0, 2021),
  DZA: listWbWdiRents.of(1, 2021),
  ECU: listWbWdiRents.of(1, 2021),
  ETH: listWbWdiRents.of(0.001, 2021),
  FJI: listWbWdiRents.of(0, 2021),
  GAB: listWbWdiRents.of(0.999, 2021),
  GEO: listWbWdiRents.of(0.036, 2021),
  GHA: listWbWdiRents.of(0.54, 2021),
  GIN: shared3,
  GMB: listOurFill.of(0, 2024),
  GNB: listOurFill.of(0, 2024),
  GTM: listWbWdiRents.of(0.155, 2021),
  GUM: listOurFill.of(0, 2024),
  GUY: listWbWdiRents.of(0.671, 2021),
  HKG: listWbWdiRents.of(1, 2021),
  HND: listWbWdiRents.of(0.006, 2021),
  HTI: listOurFill.of(0, 2024),
  IRN: listWbWdiRents.of(0.93, 2021),
  IRQ: listWbWdiRents.of(1, 2021),
  JAM: listWbWdiRents.of(1, 2021),
  KGZ: listWbWdiRents.of(0.033, 2021),
  KWT: shared2,
  LBN: listOurFill.of(0, 2024),
  LBR: listWbWdiRents.of(0, 2021, {
    at: 'NY.GDP.PETR, NGAS, COAL and MINR.RT.ZS, mean of 2016 to 2021',
  }),
  LBY: listWbWdiRents.of(1, 2021),
  LCA: listOurFill.of(0, 2024),
  LKA: shared3,
  LSO: listOurFill.of(0, 2024),
  MAC: listOurFill.of(0, 2024),
  MDA: listWbWdiRents.of(1, 2021),
  MDG: listWbWdiRents.of(1, 2021),
  MDV: listOurFill.of(0, 2024),
  MKD: listWbWdiRents.of(1, 2021),
  MLI: listWbWdiRents.of(0, 2021),
  MNE: listWbWdiRents.of(0.813, 2021),
  MNG: listWbWdiRents.of(0.319, 2021),
  MOZ: listWbWdiRents.of(0.988, 2021),
  MRT: listWbWdiRents.of(0.154, 2021),
  MWI: listWbWdiRents.of(0.778, 2021),
  NAM: listWbWdiRents.of(0, 2021),
  NCL: listWbWdiRents.of(0, 2021, {
    at: 'NY.GDP.PETR, NGAS, COAL and MINR.RT.ZS, mean of 2011 to 2021',
  }),
  NER: listWbWdiRents.of(0.651, 2021),
  NIC: listWbWdiRents.of(0.017, 2021),
  NPL: listWbWdiRents.of(1, 2021),
  OMN: listWbWdiRents.of(1, 2021),
  PAN: listWbWdiRents.of(0, 2021),
  PNG: listWbWdiRents.of(0.562, 2021),
  PRI: listOurFill.of(0, 2024),
  PRY: listWbWdiRents.of(1, 2021),
  PSE: listOurFill.of(0, 2024),
  PYF: listOurFill.of(0, 2024),
  QAT: listWbWdiRents.of(1, 2021),
  RWA: listWbWdiRents.of(1, 2021),
  SDN: listWbWdiRents.of(0.38, 2021),
  SGP: listWbWdiRents.of(1, 2016, {
    at: 'NY.GDP.PETR, NGAS, COAL and MINR.RT.ZS, mean of 2014 to 2016',
  }),
  SLB: shared3,
  SLE: listWbWdiRents.of(0, 2021),
  SLV: listWbWdiRents.of(1, 2021),
  SOM: listOurFill.of(0, 2024),
  SRB: listWbWdiRents.of(0.641, 2021),
  SUR: listWbWdiRents.of(1, 2021),
  SWZ: listWbWdiRents.of(1, 2021),
  TCD: listWbWdiRents.of(1, 2021),
  TGO: listWbWdiRents.of(0, 2021),
  TJK: listWbWdiRents.of(0.114, 2021),
  TKM: listWbWdiRents.of(1, 2019, {
    at: 'NY.GDP.PETR, NGAS, COAL and MINR.RT.ZS, mean of 2017 to 2019',
  }),
  TLS: listWbWdiRents.of(1, 2021),
  TON: listOurFill.of(0, 2024),
  TTO: listWbWdiRents.of(1, 2021),
  TZA: listWbWdiRents.of(0.093, 2021),
  UGA: shared,
  URY: listWbWdiRents.of(0.633, 2021),
  UZB: listWbWdiRents.of(0.504, 2021),
  VCT: listOurFill.of(0, 2024),
  VEN: listWbWdiRents.of(0.987, 2014, {
    at: 'NY.GDP.PETR, NGAS, COAL and MINR.RT.ZS, mean of 2012 to 2014',
  }),
  VUT: listOurFill.of(0, 2024),
  WSM: listOurFill.of(0, 2024),
  YEM: listWbWdiRents.of(1, 2018, {
    at: 'NY.GDP.PETR, NGAS, COAL and MINR.RT.ZS, mean of 2016 to 2018',
  }),
  ZWE: listWbWdiRents.of(0.09, 2021),
  ABW: listWbWdiRents.of(1, 2012, {
    at: 'NY.GDP.PETR, NGAS, COAL and MINR.RT.ZS, mean of 2010 to 2012',
  }),
  CAF: listWbWdiRents.of(0, 2021),
  ERI: listWbWdiRents.of(0, 2011, {
    at: 'NY.GDP.PETR, NGAS, COAL and MINR.RT.ZS, mean of 2009 to 2011',
  }),
  GNQ: listWbWdiRents.of(1, 2021),
  GRL: listWbWdiRents.of(0, 2013, {
    at: 'NY.GDP.PETR, NGAS, COAL and MINR.RT.ZS, mean of 2011 to 2013',
  }),
  SSD: listWbWdiRents.of(0.999, 2015, {
    at: 'NY.GDP.PETR, NGAS, COAL and MINR.RT.ZS, mean of 2013 to 2015',
  }),
  SYR: shared2,
  VIR: shared2,
  XKX: listWbWdiRents.of(0.489, 2021),
} satisfies ByCountry;
