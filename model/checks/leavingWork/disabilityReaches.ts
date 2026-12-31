import { check, type Check } from '../../kit/check';

export const disabilityReaches: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'A share between 0 and 1. No second source: the ILO collects the national figures (SDG 1.3.1)',
  )
    .own()
    .of({
      'AFG AIA ALB AND ARE ARG ARM ATG AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BMU BOL BRA BRB BRN BTN BWA CAF CAN CHE CHL CHN CIV CMR COK COL CPV CRI CYM CYP CZE DEU DMA DNK DOM DZA ECU EGY ERI ESP EST ETH FIN FJI FRA FSM GBR GEO GGY GHA GIN GNB GNQ GRC GRD GRL GTM GUY HKG HND HRV HUN IDN IMN IND IRL IRN IRQ ISL ISR ITA JAM JEY JOR JPN KAZ KEN KGZ KHM KNA KOR KWT LAO LBY LCA LIE LKA LTU LUX LVA MAC MAR MCO MDA MDV MEX MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NGA NIC NIU NLD NOR NPL NRU NZL OMN PAK PAN PER PHL PLW PNG POL PRI PRT PRY PSE QAT ROU RUS RWA SAU SDN SEN SGP SLB SLV SMR SOM SPM SRB SSD STP SUR SVK SVN SWE SWZ SYC TCA TCD TGO THA TJK TKM TLS TON TTO TUN TUR TUV TWN TZA UKR URY USA UZB VCT VEN VGB VIR VNM VUT WSM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'source_reread',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'Read anew at the ILO: the same number, and no newer year',
  ).of({
    'AFG AIA ALB AND ARE ARG ARM ATG AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BMU BOL BRA BRB BRN BTN BWA CAF CAN CHE CHL CHN CIV CMR COK COL CPV CRI CYM CYP CZE DEU DMA DNK DOM DZA ECU EGY ERI ESP EST ETH FIN FJI FRA FSM GBR GEO GGY GHA GIN GNB GNQ GRC GRD GRL GTM GUY HKG HND HRV HUN IDN IMN IND IRL IRN IRQ ISL ISR ITA JAM JEY JOR JPN KAZ KEN KGZ KHM KNA KOR KWT LAO LBY LCA LIE LKA LTU LUX LVA MAC MAR MCO MDA MDV MEX MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NGA NIC NIU NLD NOR NPL NRU NZL OMN PAK PAN PER PHL PLW PNG POL PRI PRT PRY PSE QAT ROU RUS RWA SAU SDN SEN SGP SLB SLV SMR SOM SPM SRB SSD STP SUR SVK SVN SWE SWZ SYC TCA TCD TGO THA TJK TKM TLS TON TTO TUN TUR TUV TWN TZA UKR URY USA UZB VCT VEN VGB VIR VNM VUT WSM ZAF ZMB ZWE':
      'whole',
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'A guess from other countries: there is nothing to compare it with',
  )
    .own()
    .of({ 'AGO COD COG COM CUB DJI GAB GMB GUM HTI LBN LBR LSO MDG NER PYF SLE UGA YEM': 'whole' }),
  check(
    'range',
    'differs_open',
    'researcher-1',
    '2026-12-31',
    'The ILO has {a}% for {b}. So the law or the way of counting changed, or one of the two is wrong',
  ).with(['a', 'b'], {
    JOR: [49, 2021],
    KGZ: [65, 2019],
    MDV: [43, 2019],
    SPM: [77, 2020],
    TON: [20, 2019],
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Nothing to compare it with',
  )
    .own()
    .of({ WLD: 'whole' }),
];
