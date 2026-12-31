/** What theft and other crime costs companies. */
import { estimated, noneKnown, ofGdp } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listBkaPks2024T07 = guesses(
  'of GDP',
  from.bkaPks2024T07,
  'median of 33 countries with the same data (any country): DEU ALB AUT BEL BGR CHE CYP CZE DNK ESP FIN FRA GRC HRV IRL ISL LIE LTU LUX LVA MKD MLT MNE NLD POL PRT ROU SRB SVK SVN SWE TUR XKX',
  { error: noneKnown, note: note.businessCrimeCost14, method: method.gapMedianPeers },
);
const listBkaPks2024T07BusinessCrimeScaled = guesses(
  'of GDP',
  from.bkaPks2024T07,
  'Germany 0.000119 of GDP times theft rate 109 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  { error: noneKnown, note: note.businessCrimeCost, method: method.businessCrimeScaled },
);

const shared = listBkaPks2024T07.of(0.000058, 2024, {
  note: 'No published figure for this country. Estimated from similar countries (Middle East, North Africa, Afghanistan & Pakistan, low income).',
});
const shared2 = listBkaPks2024T07.of(0.000068, 2024, {
  at: 'median of 27 countries with the same income level: DEU AUT BEL BGR CHE CYP CZE DNK ESP FIN FRA GRC HRV IRL ISL LIE LTU LUX LVA MLT NLD POL PRT ROU SVK SVN SWE',
  note: note.businessCrimeCost10,
});
const shared3 = listBkaPks2024T07.of(0.000024, 2024, {
  at: 'median of 6 countries with the same income level: ALB MKD MNE SRB TUR XKX',
  note: note.businessCrimeCost9,
});
const shared4 = listBkaPks2024T07.of(0.000024, 2024, {
  at: 'median of 6 countries with the same region and income level: ALB MKD MNE SRB TUR XKX',
  note: note.businessCrimeCost6,
});
const shared5 = listBkaPks2024T07.of(0.000068, 2024, {
  at: 'median of 27 countries with the same income level: DEU AUT BEL BGR CHE CYP CZE DNK ESP FIN FRA GRC HRV IRL ISL LIE LTU LUX LVA MLT NLD POL PRT ROU SVK SVN SWE',
  note: note.businessCrimeCost2,
});
const shared6 = listBkaPks2024T07.of(0.000058, 2024, {
  note: 'No published figure for this country. Estimated from similar countries (South Asia, lower middle income).',
});
const shared7 = listBkaPks2024T07.of(0.000068, 2024, {
  at: 'median of 27 countries with the same income level: DEU AUT BEL BGR CHE CYP CZE DNK ESP FIN FRA GRC HRV IRL ISL LIE LTU LUX LVA MLT NLD POL PRT ROU SVK SVN SWE',
  note: note.businessCrimeCost7,
});
const shared8 = listBkaPks2024T07.of(0.000024, 2024, {
  at: 'median of 6 countries with the same income level: ALB MKD MNE SRB TUR XKX',
  note: note.businessCrimeCost15,
});
const shared9 = listBkaPks2024T07.of(0.000068, 2024, {
  at: 'median of 27 countries with the same income level: DEU AUT BEL BGR CHE CYP CZE DNK ESP FIN FRA GRC HRV IRL ISL LIE LTU LUX LVA MLT NLD POL PRT ROU SVK SVN SWE',
  note: 'No published figure for this country. Estimated from similar countries (North America, high income).',
});
const shared10 = listBkaPks2024T07.of(0.000024, 2024, {
  at: 'median of 6 countries with the same income level: ALB MKD MNE SRB TUR XKX',
  note: note.businessCrimeCost4,
});
const shared11 = listBkaPks2024T07.of(0.000024, 2024, {
  at: 'median of 6 countries with the same income level: ALB MKD MNE SRB TUR XKX',
  note: note.businessCrimeCost12,
});
const shared12 = listBkaPks2024T07.of(0.000078, 2024, {
  at: 'median of 26 countries with the same region and income level: DEU AUT BEL BGR CHE CYP CZE DNK ESP FIN FRA GRC HRV IRL ISL LIE LTU LUX LVA NLD POL PRT ROU SVK SVN SWE',
  note: note.businessCrimeCost5,
});
const shared13 = listBkaPks2024T07.of(0.000056, 2024, {
  at: 'median of 32 countries with the same region: DEU ALB AUT BEL BGR CHE CYP CZE DNK ESP FIN FRA GRC HRV IRL ISL LIE LTU LUX LVA MKD MNE NLD POL PRT ROU SRB SVK SVN SWE TUR XKX',
  note: 'No published figure for this country. Estimated from similar countries (Europe & Central Asia, lower middle income).',
});
const shared14 = listBkaPks2024T07.of(0.000024, 2024, {
  at: 'median of 6 countries with the same income level: ALB MKD MNE SRB TUR XKX',
  note: 'No published figure for this country. Estimated from similar countries (South Asia, upper middle income).',
});

export const lostToCrime = {
  AFG: shared,
  AGO: listBkaPks2024T07.of(0.000058, 2024),
  ALB: listBkaPks2024T07BusinessCrimeScaled.of(0.000024, 2024),
  ARE: shared2,
  ARG: shared3,
  ARM: shared4,
  AUS: shared5,
  AUT: listBkaPks2024T07BusinessCrimeScaled.of(0.000127, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 1913 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  AZE: shared4,
  BDI: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost13 }),
  BEL: listBkaPks2024T07BusinessCrimeScaled.of(0.000145, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 2181 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  BEN: listBkaPks2024T07.of(0.000058, 2024),
  BFA: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost13 }),
  BGD: shared6,
  BGR: listBkaPks2024T07BusinessCrimeScaled.of(0.000029, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 442 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  BHR: shared2,
  BHS: shared7,
  BIH: shared4,
  BLR: shared4,
  BLZ: shared3,
  BOL: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost8 }),
  BRA: shared3,
  BRB: shared7,
  BRN: shared5,
  BTN: shared6,
  BWA: shared8,
  CAN: shared9,
  CHE: listBkaPks2024T07BusinessCrimeScaled.of(0.000167, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 2504 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  CHL: shared7,
  CHN: shared10,
  CIV: listBkaPks2024T07.of(0.000058, 2024),
  CMR: listBkaPks2024T07.of(0.000058, 2024),
  COD: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost13 }),
  COG: listBkaPks2024T07.of(0.000058, 2024),
  COL: shared3,
  COM: listBkaPks2024T07.of(0.000058, 2024),
  CPV: shared8,
  CRI: shared7,
  CUB: shared3,
  CYP: listBkaPks2024T07BusinessCrimeScaled.of(0.000024, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 177 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  CZE: listBkaPks2024T07BusinessCrimeScaled.of(0.000038, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 576 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  DEU: estimated(
    ofGdp(0.000119),
    method.businessCrimeFromPolice,
    from.bkaPks2024T07.at(
      'PKS 2024 Tabelle 07, Schadenssumme of keys *10*00, *15*00, *25*00 and *45*00; over Eurostat GDP 2024 (4386940 m EUR)',
      2024,
      'Only theft from business premises that the police recorded. Fraud and theft that nobody reports are not in it, so this is a low figure',
    ),
  ),
  DJI: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost11 }),
  DNK: listBkaPks2024T07BusinessCrimeScaled.of(0.000211, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 3166 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  DOM: shared3,
  DZA: shared11,
  ECU: shared3,
  EGY: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost11 }),
  ESP: listBkaPks2024T07BusinessCrimeScaled.of(0.000058, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 874 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  EST: shared12,
  ETH: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost13 }),
  FIN: listBkaPks2024T07BusinessCrimeScaled.of(0.000162, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 2434 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  FJI: shared10,
  FRA: listBkaPks2024T07BusinessCrimeScaled.of(0.000163, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 2438 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  GAB: shared8,
  GBR: shared12,
  GEO: shared4,
  GHA: listBkaPks2024T07.of(0.000058, 2024),
  GIN: listBkaPks2024T07.of(0.000058, 2024),
  GMB: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost13 }),
  GNB: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost13 }),
  GRC: listBkaPks2024T07BusinessCrimeScaled.of(0.00005, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 755 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  GTM: shared3,
  GUM: shared5,
  GUY: shared7,
  HKG: shared5,
  HND: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost8 }),
  HRV: listBkaPks2024T07BusinessCrimeScaled.of(0.000034, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 507 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  HTI: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost8 }),
  HUN: shared12,
  IDN: shared10,
  IND: shared6,
  IRL: listBkaPks2024T07BusinessCrimeScaled.of(0.000102, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 1538 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  IRN: shared11,
  IRQ: shared11,
  ISL: listBkaPks2024T07BusinessCrimeScaled.of(0.000089, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 1335 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  ISR: shared2,
  ITA: shared12,
  JAM: shared3,
  JOR: shared11,
  JPN: shared5,
  KAZ: shared4,
  KEN: listBkaPks2024T07.of(0.000058, 2024),
  KGZ: shared13,
  KHM: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost3 }),
  KOR: shared5,
  KWT: shared2,
  LAO: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost3 }),
  LBN: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost11 }),
  LBR: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost13 }),
  LBY: shared11,
  LCA: shared3,
  LKA: shared14,
  LSO: listBkaPks2024T07.of(0.000058, 2024),
  LTU: listBkaPks2024T07BusinessCrimeScaled.of(0.00003, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 445 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  LUX: listBkaPks2024T07BusinessCrimeScaled.of(0.000231, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 3473 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  LVA: listBkaPks2024T07BusinessCrimeScaled.of(0.000053, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 788 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  MAC: shared5,
  MAR: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost11 }),
  MDA: shared4,
  MDG: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost13 }),
  MDV: shared14,
  MEX: shared3,
  MKD: listBkaPks2024T07BusinessCrimeScaled.of(0.00003, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 453 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  MLI: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost13 }),
  MLT: listBkaPks2024T07BusinessCrimeScaled.of(0.000062, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 924 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  MMR: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost3 }),
  MNE: listBkaPks2024T07BusinessCrimeScaled.of(0.000024, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 114 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  MNG: shared10,
  MOZ: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost13 }),
  MRT: listBkaPks2024T07.of(0.000058, 2024),
  MUS: shared8,
  MWI: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost13 }),
  MYS: shared10,
  NAM: listBkaPks2024T07.of(0.000058, 2024),
  NCL: shared5,
  NER: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost13 }),
  NGA: listBkaPks2024T07.of(0.000058, 2024),
  NIC: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost8 }),
  NLD: listBkaPks2024T07BusinessCrimeScaled.of(0.000103, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 1550 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  NOR: shared12,
  NPL: shared6,
  NZL: shared5,
  OMN: shared2,
  PAK: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost11 }),
  PAN: shared7,
  PER: shared3,
  PHL: shared10,
  PNG: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost3 }),
  POL: listBkaPks2024T07BusinessCrimeScaled.of(0.000028, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 417 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  PRI: shared7,
  PRT: listBkaPks2024T07BusinessCrimeScaled.of(0.000064, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 957 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  PRY: shared3,
  PSE: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost11 }),
  PYF: shared5,
  QAT: shared2,
  ROU: listBkaPks2024T07BusinessCrimeScaled.of(0.000028, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 416 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  RUS: shared12,
  RWA: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost13 }),
  SAU: shared2,
  SDN: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost13 }),
  SEN: listBkaPks2024T07.of(0.000058, 2024),
  SGP: shared5,
  SLB: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost3 }),
  SLE: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost13 }),
  SLV: shared3,
  SOM: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost13 }),
  SRB: listBkaPks2024T07BusinessCrimeScaled.of(0.000024, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 323 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  STP: listBkaPks2024T07.of(0.000058, 2024),
  SUR: shared3,
  SVK: listBkaPks2024T07BusinessCrimeScaled.of(0.000024, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 210 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  SVN: listBkaPks2024T07BusinessCrimeScaled.of(0.000105, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 1576 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  SWE: listBkaPks2024T07BusinessCrimeScaled.of(0.00021, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 3156 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  SWZ: listBkaPks2024T07.of(0.000058, 2024),
  TCD: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost13 }),
  TGO: listBkaPks2024T07.of(0.000058, 2024),
  THA: shared10,
  TJK: shared13,
  TKM: shared4,
  TLS: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost3 }),
  TON: shared10,
  TTO: shared7,
  TUN: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost11 }),
  TUR: listBkaPks2024T07BusinessCrimeScaled.of(0.000024, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 175 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  TWN: estimated(
    ofGdp(0.000068),
    method.taiwanFromPeers,
    from.bkaPks2024T07.at(
      'median of HKG 0.000068, JPN 0.000068, KOR 0.000068, SGP 0.000068',
      2024,
      'No free figure for Taiwan read here: the middle value of similar rich East Asian economies',
    ),
  ),
  TZA: listBkaPks2024T07.of(0.000058, 2024),
  UGA: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost13 }),
  UKR: shared4,
  URY: shared7,
  USA: shared9,
  UZB: shared13,
  VCT: shared3,
  VEN: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost8 }),
  VNM: shared10,
  VUT: listBkaPks2024T07.of(0.000058, 2024, { note: note.businessCrimeCost3 }),
  WSM: shared10,
  YEM: shared,
  ZAF: shared8,
  ZMB: listBkaPks2024T07.of(0.000058, 2024),
  ZWE: listBkaPks2024T07.of(0.000058, 2024),
  LIE: listBkaPks2024T07BusinessCrimeScaled.of(0.000068, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 1017 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
  XKX: listBkaPks2024T07BusinessCrimeScaled.of(0.000031, 2024, {
    at: 'Germany 0.000119 of GDP times theft rate 462 / 1786 per 100,000 (kept between 0.2 and 3 times)',
  }),
} satisfies ByCountry;
