import { check, every, type Check } from '../../kit/check';

export const pays: readonly Check[] = [
  check(
    'total',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'The kinds leave {a}% of GDP: the country does not tell the IMF everything by kind.',
  )
    .own()
    .with(['a'], {
      ABW: { all: [2.5], direct: [2.5], loans: [2.5] },
      BHR: {
        all: ['-14.0'],
        bonds: ['-14.0'],
        direct: ['-14.0'],
        loans: ['-14.0'],
        shares: ['-14.0'],
      },
      CHN: { all: [0.4], direct: [0.4] },
      JAM: { all: [1.7], direct: [1.7], loans: [1.7] },
      JOR: { all: [0.6], direct: [0.6], loans: [0.6] },
      QAT: { all: [11.2] },
      RUS: { all: [0.4], direct: [0.4], loans: [0.4] },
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
      'AGO ALB AND ARG ARM ATG AUS AUT AZE BDI BEL BEN BFA BGD BGR BIH BLR BLZ BMU BOL BRA BTN CAN CHE CHL CIV CMR COL CPV CRI CUW CYP CZE DEU DMA DNK DOM ECU ESP EST FIN FJI FRA FRO GBR GEO GHA GIN GRC GRD GTM HKG HND HRV HUN IDN IND IRL IRQ ISL ISR ITA JPN KAZ KEN KGZ KNA KOR KWT LAO LBN LBR LBY LCA LKA LTU LUX LVA MAC MAR MDA MDG MDV MKD MLI MLT MNE MOZ MUS MWI MYS NAM NER NGA NLD NPL NZL OMN PAK PAN PER PHL PNG POL PRT PRY ROU RWA SAU SDN SEN SLB SLE SLV SMR SRB SUR SVK SVN SWE SXM THA TJK TLS TON TTO TUR TUV TZA UGA UKR URY USA UZB VCT VEN ZMB':
        every(5),
      'BHS BWA EGY ETH GNB GUY KHM LSO MEX MNG NIC NOR NRU STP SYC TUN ZAF': every(4),
      'COD COM DJI DZA GMB KIR MHL MRT PLW SWZ VUT WSM ZWE': every(3),
      HTI: every(2),
    }),
];
