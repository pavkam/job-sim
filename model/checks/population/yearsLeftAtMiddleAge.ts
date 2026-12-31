import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const yearsLeftAtMiddleAge: readonly Check[] = [
  check('range', 'no_second_source', 'researcher-1', '2026-12-30', 'No second source read')
    .own()
    .of({
      'ABW AFG AGO AIA AND ARE ARG ARM ASM ATG AUS AZE BDI BEN BFA BGD BHR BHS BIH BLM BLR BLZ BMU BOL BRA BRB BRN BTN BWA CAF CAN CHL CHN CIV CMR COD COG COK COL COM CPV CRI CUB CUW CYM DJI DMA DOM DZA ECU EGY ERI ESH ETH FJI FLK FRO FSM GAB GBR GGY GHA GIN GMB GNB GNQ GRD GRL GTM GUM GUY HKG HND HTI IDN IMN IND IRN IRQ ISR JAM JEY JOR JPN KAZ KEN KGZ KHM KIR KNA KOR KWT LAO LBN LBR LBY LCA LKA LSO MAC MAF MAR MCO MDG MDV MEX MHL MKD MLI MMR MNG MNP MOZ MRT MSR MUS MWI MYS NAM NCL NER NGA NIC NIU NPL NRU NZL OMN PAK PAN PER PHL PLW PNG PRI PRK PRY PSE PYF QAT RUS RWA SAU SDN SEN SGP SHN SLB SLE SLV SMR SOM SPM SSD STP SUR SWZ SXM SYC SYR TCA TCD TGO THA TJK TKM TLS TON TTO TUN TUV TWN TZA UGA UKR URY USA UZB VAT VCT VEN VGB VIR VNM VUT WLD WLF WSM XKX YEM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Life expectancy at the same age, from Eurostat',
    from.eurostatLifeByAge,
  )
    .own()
    .with(['value', 'off', 'year'], {
      ALB: [35.2, -0.2, 2024],
      AUT: [32.2, 0.5, 2024],
      BEL: [33.4, 0.4, 2024],
      BGR: [27, 0.5, 2024],
      CHE: [34.8, 0.1, 2024],
      CZE: [30.9, 0, 2024],
      DEU: [29.4, 1.8, 2024],
      DNK: [32.9, 0.4, 2024],
      ESP: [33.3, 0, 2024],
      EST: [30.8, 0.5, 2024],
      FIN: [32.5, 0.1, 2024],
      FRA: [33.5, 1.3, 2024],
      GEO: [30.5, -0.1, 2024],
      GRC: [30.4, 0.7, 2024],
      HRV: [28.4, 0.2, 2024],
      HUN: [28.2, 1.9, 2024],
      IRL: [36.7, -0.4, 2024],
      ISL: [38.8, 0.7, 2024],
      ITA: [31, 1, 2024],
      LIE: [32.8, 0.9, 2024],
      LTU: [29.6, -1.6, 2024],
      LUX: [37.3, -1.5, 2024],
      LVA: [27.9, 0.7, 2024],
      MDA: [27.6, -1.2, 2024],
      MLT: [36.9, 2.5, 2024],
      MNE: [30.4, -0.3, 2024],
      NLD: [33, 1.5, 2024],
      NOR: [35.8, 1.1, 2024],
      POL: [31.3, 1.4, 2024],
      PRT: [31.1, 0.5, 2024],
      ROU: [28.4, -0.5, 2024],
      SRB: [26.9, 3.1, 2024],
      SVK: [31.2, 0.2, 2024],
      SVN: [31.8, -0.8, 2024],
      SWE: [35.3, -0.3, 2024],
      TUR: [37.6, -2.7, 2024],
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-1',
    '2026-12-30',
    'Life expectancy at the same age, from Eurostat',
    from.eurostatLifeByAge,
  )
    .own()
    .with(['value', 'off', 'year'], { CYP: [39.2, -4.3, 2024] }),
];
