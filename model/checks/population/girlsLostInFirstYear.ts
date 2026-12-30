import { check, type Check } from '../../kit/check';

export const girlsLostInFirstYear: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'review',
    '2026-12-30',
    'The table that we compared with is out, since its terms do not allow us to use it. We found no other.',
  ).of({
    'ARM BDI BEN BFA BGD BOL BRA CAF CIV CMR COL COM DOM ECU EGY ETH GAB GHA GIN GTM HTI IDN IND KAZ KEN KGZ LBR LKA MAR MDG MEX MLI MOZ MWI NAM NER NGA NIC NPL PAK PER PHL PRY RWA SDN SEN TCD TGO THA TTO TUN TUR TZA UGA UZB VNM ZAF ZMB ZWE':
      'whole',
  }),
];
