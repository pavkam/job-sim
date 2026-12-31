import { check, type Check } from '../../kit/check';

export const births: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'Between 5 and 60 births per 1,000 people a year. No second source read',
  )
    .own()
    .of({
      'ARM BDI BEN BFA BGD BOL BRA CAF CIV CMR COL COM DOM ECU EGY ETH GAB GHA GIN GTM HTI IDN IND KAZ KEN KGZ LBR LKA MAR MDG MEX MLI MOZ MWI NAM NER NGA NIC NPL PAK PER PHL PRY RWA SDN SEN TCD TGO THA TTO TUN TUR TZA UGA UZB VNM ZAF ZMB ZWE':
        'whole',
    }),
];
