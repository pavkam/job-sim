import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const bankLoans: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between nothing and twice GDP; worked out with the part of other countries, so no second source',
  )
    .own()
    .of({
      'ABW AFG AGO ALB ARE ARG ARM ATG AUS AZE BDI BEN BFA BGD BHS BIH BLR BLZ BOL BRB BRN BTN BWA CAF CHE CHL CHN CIV COD COG COL COM CPV CRI DJI DMA DOM DZA ECU EGY FJI FSM GEO GHA GIN GMB GNB GNQ GRD GTM GUY HKG HND HTI IDN IND IRQ ISL ISR JAM JOR JPN KAZ KEN KGZ KHM KNA KOR KWT LBR LBY LCA LSO MAC MAR MDA MDG MDV MEX MKD MLI MMR MNE MNG MOZ MUS MWI MYS NAM NER NGA NIC NPL NZL OMN PAK PAN PER PHL PNG PRY PSE QAT RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB SSD STP SUR SWZ SYC TCD TGO THA TJK TLS TON TTO TUN TUR TZA UGA UKR URY USA UZB VCT VNM VUT WLD WSM XKX ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'All loans that companies owe (Eurostat nasa_10_f_bs, S11, F4, liabilities): also loans from other companies, from abroad and from finance other than banks',
    from.eurostatFinAccounts,
  )
    .own()
    .with(['value', 'off', 'year'], {
      AUT: [0.8079, -42, 2024],
      BEL: [1.1631, -74.3, 2024],
      BGR: [0.5073, -52.7, 2024],
      CYP: [1.1737, -75.8, 2024],
      CZE: [0.5147, -65.3, 2024],
      DEU: [0.8097, -62.6, 2024],
      DNK: [1.2695, -58.7, 2024],
      ESP: [0.7654, -62.2, 2024],
      EST: [0.8219, -64.3, 2024],
      FIN: [1.0271, -61.9, 2024],
      FRA: [1.2965, -62.7, 2024],
      GRC: [0.5463, -40, 2024],
      HRV: [0.5187, -63.7, 2024],
      HUN: [0.7315, -78, 2024],
      IRL: [0.9948, -90.4, 2024],
      ITA: [0.497, -44.9, 2024],
      LTU: [0.3871, -55.9, 2024],
      LUX: [3.8211, -81.5, 2024],
      LVA: [0.4624, -64, 2024],
      MLT: [1.5726, -84.2, 2024],
      NLD: [1.6117, -77.8, 2024],
      POL: [0.3332, -65.9, 2024],
      PRT: [0.6191, -60.4, 2024],
      ROU: [0.2855, -61.2, 2024],
      SVK: [0.4371, -58.4, 2024],
      SVN: [0.365, -55.3, 2024],
      SWE: [1.4106, -67.2, 2024],
    }),
  check('range', 'agrees', 'researcher-1', '2026-12-30', 'Between nothing and twice GDP').own().of({
    'AUT BEL BGR CYP CZE DEU DNK ESP EST FIN FRA GRC HRV HUN IRL ITA LTU LUX LVA MLT NLD NOR POL PRT ROU SVK SVN SWE':
      'whole',
  }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between nothing and twice GDP; filled by the median of other countries, so no second source',
  )
    .own()
    .of({ 'BHR CAN CMR CUB ETH GAB GUM IRN LAO LBN LKA MRT NCL PRI PYF TKM TWN VEN YEM': 'whole' }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between nothing and twice GDP; no second source for this country',
  )
    .own()
    .of({ 'BRA GBR': 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'All loans that companies owe (Eurostat nasa_10_f_bs, S11, F4, liabilities): also loans from other companies and from abroad',
    from.eurostatFinAccounts,
  )
    .own()
    .with(['value', 'off', 'year'], { NOR: [1.1656, -69.1, 2024] }),
];
