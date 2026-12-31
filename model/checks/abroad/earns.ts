import { check, every, type Check } from '../../kit/check';

export const earns: readonly Check[] = [
  check(
    'total',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'The kinds leave {a}% of GDP: the country does not tell the IMF everything by kind.',
  )
    .own()
    .with(['a'], {
      ABW: { all: [1.9], direct: [1.9], loans: [1.9] },
      BHR: { all: [-10.2], bonds: [-10.2], direct: [-10.2], loans: [-10.2], shares: [-10.2] },
      CHN: { all: [0.8], direct: [0.8] },
      JAM: { all: [0.3], direct: [0.3], loans: [0.3], reserves: [0.3] },
      QAT: { all: [9.3] },
    }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'The kinds add up to the total of the IMF.',
  )
    .own()
    .of({
      'AGO ALB ARG ARM ATG AUS AUT AZE BDI BEL BEN BFA BGD BGR BIH BLR BLZ BMU BOL BRA BTN CHE CIV CMR COL CPV CRI CUW CYP CZE DMA DNK DOM ECU ESP EST FIN FJI FRA GBR GEO GHA GIN GRC GRD GTM HKG HRV HUN IRL IRQ ISL ITA KAZ KEN KHM KNA KWT LAO LBR LBY LCA LTU LUX LVA MAC MAR MDA MDG MDV MEX MKD MLT MOZ MUS NAM NER NGA NLD NPL NZL PAK PER PHL PNG POL PRT PRY ROU RWA SDN SEN SLB SLE SLV SMR SRB SUR SVK SVN SWE SXM TJK TLS TON TTO TUV UGA URY USA UZB VCT VEN ZMB':
        every(6),
      'AND CAN CHL DEU FRO HND IDN IND ISR JPN KGZ KIR KOR LBN MLI MNE MNG MYS NIC NRU OMN PAN SAU STP SWZ THA TUR UKR VUT':
        every(5),
      'BHS COD COM JOR LSO MHL RUS TZA': every(3),
      'BWA DZA EGY ETH GMB GNB GUY LKA MRT MWI NOR PLW SYC TUN WSM ZAF': every(4),
      'DJI HTI ZWE': every(2),
    }),
];
