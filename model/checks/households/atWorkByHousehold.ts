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
];
