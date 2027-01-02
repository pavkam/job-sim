import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const countryOwnsAbroad: readonly Check[] = [
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'The kinds add up to the total of the IMF.',
  )
    .own()
    .of({
      'ABW AGO AND ARG ARM ATG AUS AUT BEL BEN BFA BGD BGR BIH BLR BMU BOL BRA BTN BWA CHE CHL CHN CIV CMR COL CPV CRI CYP CZE DEU DMA DNK DOM ECU ESP EST FIN FRA GBR GEO GHA GIN GRC GRD GUY HKG HND HRV HUN IDN IRL ISL ISR ITA JAM JPN KAZ KEN KHM KNA KOR LBR LCA LTU LUX LVA MAR MDA MDG MEX MKD MLT MNE MNG MOZ MUS MYS NAM NER NGA NLD NOR NZL PAK PAN PER PHL POL PRT PRY ROU RUS RWA SGP SLB SLE SLV SMR SRB STP SVK SVN SWE THA TLS TON TTO TUR TUV TZA UGA URY USA UZB VCT WSM ZAF':
        every(7),
      'ALB BHR CAN EGY FRO GNB GTM IND JOR KGZ MLI NIC OMN SAU SUR SWZ SYC TJK UKR': every(6),
      'DJI DZA MHL NPL': every(4),
      'FJI GMB KIR LKA LSO MWI NRU TUN VUT ZMB': every(5),
      'HTI PLW': every(3),
      KWT: 'derivatives direct loans reserves',
    }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The World Bank takes it from the IMF, so there is no second source',
  )
    .own()
    .of({
      'ARE AZE BDI BHS BLZ BRB BRN CAF COD COG COM CYM ETH GAB GNQ IRQ LAO LBN LBY MAC MDV MMR PNG PSE QAT TCD VNM XKX ZWE':
        'reserves',
    }),
  check(
    'recalculated',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'Worked out again from the series of the World Bank and the words of the method',
    from.wbReserves,
  ).with(['value', 'off', 'saw'], {
    ARE: { reserves: [0.47578, 0, 0.4758] },
    AZE: { reserves: [0.17851, 0.01, 0.1785] },
    BDI: { reserves: [0.026422, 0.01, 0.02642] },
    BHS: { reserves: [0.1634, 0, 0.1634] },
    BLZ: { reserves: [0.16777, -0.02, 0.1678] },
    BRB: { reserves: [0.19494, 0.02, 0.1949] },
    BRN: { reserves: [0.36598, 0, 0.366] },
    CAF: { reserves: [0.11404, 0.04, 0.114] },
    COD: { reserves: [0.07308, 0, 0.07308] },
    COG: { reserves: [0.048254, 0.01, 0.04825] },
    COM: { reserves: [0.2278, 0, 0.2278] },
    CYM: { reserves: [0.033317, -0.01, 0.03332] },
    ETH: { reserves: [0.025273, 0.01, 0.02527] },
    GAB: { reserves: [0.028092, 0.01, 0.02809] },
    GNQ: { reserves: [0.081242, 0, 0.08124] },
    IRQ: { reserves: [0.42949, 0, 0.4295] },
    LAO: { reserves: [0.20294, 0.02, 0.2029] },
    LBN: { reserves: [1.0921, 0.01, 1.092] },
    LBY: { reserves: [2.349, 0, 2.349] },
    MAC: { reserves: [0.59329, 0, 0.5933] },
    MDV: { reserves: [0.12717, -0.02, 0.1272] },
    MMR: { reserves: [0.13988, -0.02, 0.1399] },
    PNG: { reserves: [0.12487, -0.03, 0.1249] },
    PSE: { reserves: [0.10632, 0.02, 0.1063] },
    QAT: { reserves: [0.25908, -0.01, 0.2591] },
    TCD: { reserves: [0.077919, 0, 0.07792] },
    VNM: { reserves: [0.16627, -0.02, 0.1663] },
    XKX: { reserves: [0.12147, -0.02, 0.1215] },
    ZWE: { reserves: [0.011675, -0.04, 0.01168] },
  }),
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'The income of the year is 85.0% of what is held. Above a quarter, so the holding is counted too low, for example at what was once paid for it, or a part of it is missing.',
  )
    .own()
    .of({ BMU: 'direct' }),
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'The kinds add up to the total of the IMF.',
  )
    .own()
    .with(['saw'], { KWT: { all: [1.577], bonds: [0.1394], shares: [0.07073] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    'The published position and the size of the fund as the U.S. State Department gives it, more than 1 trillion dollars, over GDP. That is a floor, of February 2025, and ours is of the end of the year. The middle return may also be lower than what the fund earns, which would make ours too high.',
    from.usIcs2025,
  )
    .own()
    .with(['value', 'off'], { KWT: { all: [7.938, -18.8] } }),
  check(
    'range',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    'The income of the year is {a}% of what is held. Above a quarter, so the holding is counted too low, for example at what was once paid for it, or a part of it is missing. Here it is the state fund, and we reckon it back.',
  )
    .own()
    .with(['a'], { KWT: { bonds: [30.6], shares: [148.5] } }),
];
