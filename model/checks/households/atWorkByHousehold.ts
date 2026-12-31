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
      'AFG AGO ALB ARG ARM ATG AUT BDI BEL BEN BFA BGD BGR BIH BLZ BOL BRA BRB BTN BWA CAN CHL CIV COD COK COL COM CPV CRI CUB CYP CZE DEU DJI DOM ECU EGY ESP EST FJI FRA FSM GAB GBR GHA GMB GNB GNQ GRC GTM GUY HND HRV HTI HUN IDN IND IRL IRN IRQ ITA JAM KEN KHM KIR LAO LBN LBR LCA LKA LTU LUX LVA MAR MDV MEX MHL MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI NAM NER NGA NIC NIU NLD NPL NRU PAK PAN PER PHL PLW PNG POL PRI PRT PRY ROU RWA SDN SEN SLB SLE SLV SRB STP SUR SVK SVN SWZ SYC TCD TGO THA TON TTO TUR TUV TZA UGA URY USA VEN VNM VUT WSM XKX YEM ZAF ZMB':
        every(10),
      MDG: every(8),
      'TLS WLF': every(9),
      TUN: every(7),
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
];
