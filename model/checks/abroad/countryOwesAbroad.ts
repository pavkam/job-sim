import { check, every, type Check } from '../../kit/check';

export const countryOwesAbroad: readonly Check[] = [
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'The kinds add up to the total of the IMF.',
  )
    .own()
    .of({
      'ABW AGO AND ARG ARM ATG AUS AUT BEL BEN BFA BGR BIH BLR BMU BOL BRA BTN BWA CHE CHL CHN CIV CMR COL CPV CRI CYP CZE DEU DMA DNK DOM ECU ESP EST FIN FRA FRO GBR GEO GHA GIN GRC GRD GUY HKG HND HRV HUN IDN IRL ISL ISR ITA JAM JPN KAZ KEN KNA KOR KWT LBR LCA LTU LUX LVA MAR MDA MDG MEX MKD MLT MNE MNG MOZ MUS MWI MYS NAM NER NGA NLD NOR NZL PAK PAN PER PHL POL PRT PRY ROU RUS RWA SGP SLB SLE SLV SMR SRB STP SVK SVN SWE THA TLS TON TTO TUR TUV TZA UGA UKR URY USA UZB VCT WSM ZAF ZMB':
        every(6),
      'ALB BGD CAN GTM IND JOR KGZ LKA MLI NIC OMN SAU SWZ SYC TJK TUN': every(5),
      'BHR DJI FJI GNB LSO SUR VUT': every(4),
      'DZA GMB HTI KHM KIR MHL NPL NRU': every(3),
    }),
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'The income of the year is {a}% of what is held. Above a quarter, so the holding is counted too low, for example at what was once paid for it, or a part of it is missing.',
  )
    .own()
    .with(['a'], {
      BFA: { direct: [27.3] },
      MHL: { all: [88.2] },
      NAM: { bonds: [84.7] },
      NRU: { direct: [55.5] },
      SWZ: { direct: [39.6] },
      WSM: { direct: [33.8] },
    }),
  check(
    'total',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'The kinds leave {a}% of GDP: the country does not tell the IMF everything by kind.',
  )
    .own()
    .with(['a'], {
      EGY: { all: ['17.0'], direct: ['17.0'], loans: ['17.0'] },
      PLW: { all: [6.8], direct: [6.8], loans: [6.8] },
    }),
];
