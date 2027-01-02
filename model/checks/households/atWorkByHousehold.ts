import { check, every, type Check } from '../../kit/check';

export const atWorkByHousehold: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Between 0 and 1. We found no second source',
  )
    .own()
    .of({
      'AFG MLI WSM YEM':
        'men.alone men.couple_children men.couple men.parent_alone men.wider women.couple_children women.couple women.parent_alone women.wider',
      'AGO ALB ARG ATG AUT BDI BEL BEN BFA BGD BGR BIH BLZ BOL BRA BRB BTN CAN CHL CIV COD COL COM CPV CRI CUB CZE DEU DJI DOM ECU EGY ESP EST FJI FRA GAB GBR GHA GMB GNB GNQ GRC HND HRV HTI HUN IDN IND IRL IRN IRQ ITA JAM KHM KIR LAO LBN LBR LCA LKA LUX LVA MAR MEX MHL MKD MLT MMR MNE MNG MOZ MRT MUS MWI NAM NGA NIC NLD NPL NRU PAK PAN PER PHL PLW PNG PRI PRT PRY ROU SLB SLE SLV SRB STP SUR SVK SVN SWZ SYC TCD TGO THA TTO TUR TZA UGA URY USA VEN VNM VUT XKX ZAF ZMB':
        every(10),
      'ARM CYP MDV SEN TON':
        'men.alone men.couple_children men.couple men.wider women.alone women.couple_children women.couple women.parent_alone women.wider',
      'COK FSM NER TUV WLF':
        'men.alone men.couple_children men.couple men.wider women.couple_children women.couple women.parent_alone women.wider',
      NIU: 'men.alone men.couple_children men.couple men.wider women.couple_children women.couple women.wider',
      'SDN TLS':
        'men.couple_children men.couple men.parent_alone men.wider women.couple_children women.couple women.parent_alone women.wider',
    }),
  check(
    'recalculated',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'Read anew at the ILO and worked out again from the survey that the record names, with a script of its own',
  ).of({
    'AFG AGO ALB ARG ARM ATG AUT BDI BEL BEN BFA BGD BGR BIH BLZ BOL BRA BRB BTN BWA CAN CHL CIV COD COK COL COM CPV CRI CUB CYP CZE DEU DJI DOM ECU EGY ESP EST FJI FRA FSM GAB GBR GHA GMB GNB GNQ GRC GTM GUY HND HRV HTI HUN IDN IND IRL IRN IRQ ITA JAM KEN KHM KIR LAO LBN LBR LCA LKA LTU LUX LVA MAR MDV MEX MHL MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI NAM NER NGA NIC NIU NLD NPL NRU PAK PAN PER PHL PLW PNG POL PRI PRT PRY ROU RWA SDN SEN SLB SLE SLV SRB STP SUR SVK SVN SWZ SYC TCD TGO THA TON TTO TUR TUV TZA UGA URY USA VEN VNM VUT WSM XKX YEM ZAF ZMB':
      every(10),
    MDG: every(8),
    'TLS WLF': every(9),
    TUN: every(7),
  }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Between 0 and 1. We found no second source. The ILO marks it as unreliable (U)',
  )
    .own()
    .of({
      'AFG MLI WLF WSM YEM': 'women.alone',
      'ARM CYP MDV SEN TON': 'men.parent_alone',
      'COK FSM NER TUV': 'men.parent_alone women.alone',
      NIU: 'men.parent_alone women.alone women.parent_alone',
      SDN: 'men.alone women.alone',
      TLS: 'men.alone',
    }),
  check(
    'range',
    'differs_open',
    'researcher-1',
    '2026-12-31',
    'The ILO marks it as unreliable, since few people were asked',
  ).of({
    'AFG MLI WLF WSM YEM': 'women.alone',
    'ARM BWA CYP MDV SEN TON': 'men.parent_alone',
    'COK FSM NER TUV': 'men.parent_alone women.alone',
    NIU: 'men.parent_alone women.alone women.parent_alone',
    SDN: 'men.alone women.alone',
    TLS: 'men.alone',
    TUN: 'women.parent_alone',
  }),
  check(
    'range',
    'differs_open',
    'researcher-1',
    '2026-12-31',
    'The middle of the {a} other surveys of this country since 2012 is {b}%. So it may stand on few people, or something changed in the survey',
  ).with(['a', 'b'], {
    ARM: { 'women.alone': [10, 66] },
    BEN: { 'women.couple_children': [2, 71], 'women.couple': [2, 69], 'women.wider': [2, 66] },
    BLZ: { 'women.alone': [5, 85], 'women.couple': [5, 62] },
    GRC: { 'men.parent_alone': [12, 75], 'women.couple': [12, 60], 'women.parent_alone': [12, 61] },
    GUY: { 'men.parent_alone': [3, 70] },
    HND: { 'women.alone': [10, 74] },
    HRV: { 'women.wider': [11, 67] },
    KEN: { 'women.couple': [2, 67] },
    MDG: {
      'men.couple_children': [2, 99],
      'women.couple_children': [2, 94],
      'women.wider': [2, 92],
    },
    MKD: { 'men.parent_alone': [12, 68], 'women.alone': [12, 53] },
    MLT: {
      'men.parent_alone': [11, 82],
      'women.couple_children': [11, 62],
      'women.wider': [11, 61],
    },
    MNE: { 'men.parent_alone': [9, 69] },
    RWA: { 'women.couple_children': [7, 58], 'women.couple': [7, 58], 'women.wider': [7, 60] },
    SWZ: { 'men.couple': [2, 80], 'men.parent_alone': [2, 70] },
    TUN: { 'women.couple': [7, 32] },
    TZA: { 'men.alone': [2, 97] },
    UGA: {
      'men.alone': [5, 92],
      'men.couple_children': [5, 94],
      'men.couple': [5, 92],
      'men.parent_alone': [5, 90],
      'men.wider': [5, 85],
      'women.alone': [5, 86],
      'women.couple_children': [5, 80],
      'women.couple': [5, 74],
      'women.parent_alone': [5, 90],
      'women.wider': [5, 78],
    },
    XKX: { 'men.alone': [11, 33] },
  }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Between 0 and 1. We found no second source. Survey BX:{a}, which stands for far fewer people than before',
  )
    .own()
    .with(['a'], {
      BWA: {
        'men.alone': [15710],
        'men.couple_children': [15710],
        'men.couple': [15710],
        'men.wider': [15710],
        'women.alone': [15710],
        'women.couple_children': [15710],
        'women.couple': [15710],
        'women.parent_alone': [15710],
        'women.wider': [15710],
      },
      KEN: {
        'men.alone': [3465],
        'men.couple_children': [3465],
        'men.couple': [3465],
        'men.parent_alone': [3465],
        'men.wider': [3465],
        'women.alone': [3465],
        'women.couple_children': [3465],
        'women.couple': [3465],
        'women.parent_alone': [3465],
        'women.wider': [3465],
      },
      MDG: {
        'men.alone': [220],
        'men.couple_children': [220],
        'men.couple': [220],
        'men.wider': [220],
        'women.alone': [220],
        'women.couple_children': [220],
        'women.couple': [220],
        'women.wider': [220],
      },
    }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Between 0 and 1. We found no second source. The ILO marks it as unreliable (U). Survey BX:15710, which stands for far fewer people than before',
  )
    .own()
    .of({ BWA: 'men.parent_alone' }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Between 0 and 1. We found no second source. Survey BA:{a}, which stands for far fewer people than before',
  )
    .own()
    .with(['a'], {
      GTM: {
        'men.alone': [660],
        'men.couple_children': [660],
        'men.couple': [660],
        'men.parent_alone': [660],
        'men.wider': [660],
        'women.alone': [660],
        'women.couple_children': [660],
        'women.couple': [660],
        'women.parent_alone': [660],
        'women.wider': [660],
      },
      GUY: {
        'men.alone': [1214],
        'men.couple_children': [1214],
        'men.couple': [1214],
        'men.parent_alone': [1214],
        'men.wider': [1214],
        'women.alone': [1214],
        'women.couple_children': [1214],
        'women.couple': [1214],
        'women.parent_alone': [1214],
        'women.wider': [1214],
      },
      LTU: {
        'men.alone': [185],
        'men.couple_children': [185],
        'men.couple': [185],
        'men.parent_alone': [185],
        'men.wider': [185],
        'women.alone': [185],
        'women.couple_children': [185],
        'women.couple': [185],
        'women.parent_alone': [185],
        'women.wider': [185],
      },
      POL: {
        'men.alone': [432],
        'men.couple_children': [432],
        'men.couple': [432],
        'men.parent_alone': [432],
        'men.wider': [432],
        'women.alone': [432],
        'women.couple_children': [432],
        'women.couple': [432],
        'women.parent_alone': [432],
        'women.wider': [432],
      },
      RWA: {
        'men.alone': [1590],
        'men.couple_children': [1590],
        'men.couple': [1590],
        'men.parent_alone': [1590],
        'men.wider': [1590],
        'women.alone': [1590],
        'women.couple_children': [1590],
        'women.couple': [1590],
        'women.parent_alone': [1590],
        'women.wider': [1590],
      },
      TUN: {
        'men.couple_children': [743],
        'men.couple': [743],
        'men.wider': [743],
        'women.couple_children': [743],
        'women.couple': [743],
        'women.wider': [743],
      },
    }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Between 0 and 1. We found no second source. The ILO marks it as unreliable (U). Survey BA:743, which stands for far fewer people than before',
  )
    .own()
    .of({ TUN: 'women.parent_alone' }),
];
