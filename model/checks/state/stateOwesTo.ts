import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const stateOwesTo: readonly Check[] = [
  check('total', 'agrees', 'researcher-3', '2026-12-30', 'The five holders add up to 1.000.').of({
    'BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE NOR GBR USA IND AGO ALB ARG ARM AUS AZE BDI BEN BFA BHS BIH BLZ BOL BRA BRB BTN BWA CHE CHL CIV COD COG COL COM CPV CRI DJI DMA DZA FJI GEO GHA GIN GMB GNB GNQ GRD HND HTI IDN IRQ ISL ISR JAM JOR JPN KAZ KEN KGZ KHM KOR LCA LSO MAR MDA MDG MDV MEX MKD MLI MNG MOZ MUS MWI MYS NAM NER NGA NIC NZL PAK PER PHL PNG PRY RWA SEN SLB SRB STP SWZ SYC TGO THA TJK TON TTO TUN TUR TZA UGA UKR URY UZB VCT VUT WSM ZAF ZMB AFG ARE BGD BHR BLR BRN CAN CHN CMR CUB DOM ECU EGY ETH GAB GTM GUM GUY HKG IRN KWT LAO LBN LBR LBY LKA LUX MAC MMR MNE MRT NCL NPL OMN PAN PRI PSE PYF QAT RUS SAU SDN SGP SLE SLV SOM SUR TCD TKM TLS TWN VEN VNM YEM ZWE WLD':
      every(5),
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'No second table by holder was found.',
  ).of({ 'BEL CZE DNK DEU EST GRC FRA CYP POL SVN NOR': 'abroad' }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    "The World Bank's table of public debt has {a}% owed abroad, which is {b} points away. The reason was not found.",
    from.wbQpsd,
  ).with(['value', 'off', 'year', 'a', 'b'], {
    BGR: { abroad: [0.4243, -15.6, 2026, 42, 8] },
    IRL: { abroad: [0.4591, -16.6, 2026, 46, 9] },
    LVA: { abroad: [0.6691, -9.9, 2026, 67, 7] },
    NLD: { abroad: [0.4261, -13.4, 2026, 43, 7] },
    AUT: { abroad: [0.6063, -8.3, 2025, 61, 6] },
    ROU: { abroad: [0.429, -14.2, 2026, 43, 7] },
    SWE: { abroad: [0.1503, -34.3, 2026, 15, 8] },
    GBR: { abroad: [0.1881, -43.7, 2026, 19, 15] },
    USA: { abroad: [0.2271, -19.5, 2026, 23, 6] },
  }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What the state owes them by their own books, as the IMF has it, over the debt: {a}%.',
    from.imfMfs,
  ).with(['value', 'off', 'year', 'a'], {
    CZE: { central_bank: [0, null, 2024, 0], banks: [0.4582, -2.1, 2024, 46] },
    DNK: { central_bank: [0, null, 2024, 0] },
    HUN: { central_bank: [0.03746, 6.7, 2024, 4], banks: [0.2426, -6, 2024, 24] },
    POL: { central_bank: [0.03537, -16.4, 2024, 4], banks: [0.3384, -12.5, 2024, 34] },
    ROU: { central_bank: [0.001308, -2.8, 2025, 0], banks: [0.2403, -2.4, 2025, 24] },
    NOR: { central_bank: [0.001302, null, 2025, 0], banks: [0.1724, -7.8, 2025, 17] },
  }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What the state owes them by their own books, as the IMF has it, over the debt: {a}%. The reason for the difference was not found.',
    from.imfMfs,
  ).with(['value', 'off', 'year', 'a'], {
    DNK: { banks: [0.2277, 88.4, 2024, 23] },
    SWE: { central_bank: [0.09299, 154.1, 2024, 9], banks: [0.315, -21.2, 2024, 31] },
  }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    "The World Bank's table of public debt has {a}% owed abroad.",
    from.wbQpsd,
  ).with(['value', 'off', 'year', 'a'], {
    ESP: { abroad: [0.4688, -4.2, 2026, 47] },
    HRV: { abroad: [0.315, 7.3, 2026, 32] },
    ITA: { abroad: [0.3624, 5.6, 2026, 36] },
    LTU: { abroad: [0.7014, -2.8, 2026, 70] },
    HUN: { abroad: [0.3633, -0.2, 2026, 36] },
    MLT: { abroad: [0.2375, 10, 2026, 24] },
    PRT: { abroad: [0.4662, -1.2, 2026, 47] },
    SVK: { abroad: [0.593, -0.8, 2026, 59] },
    FIN: { abroad: [0.6051, -1.9, 2026, 61] },
  }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What the state owes them by their own books, as the IMF has it, over all its debt: 7%. That debt also holds small savings and other debts that are not bonds, so these shares are lower.',
    from.imfMfs,
  ).with(['value', 'off', 'year'], { IND: { central_bank: [0.06525, -36.9, 2025] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What the state owes them by their own books, as the IMF has it, over all its debt: 25%. That debt also holds small savings and other debts that are not bonds, so these shares are lower.',
    from.imfMfs,
  ).with(['value', 'off', 'year'], { IND: { banks: [0.2513, -29.5, 2025] } }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'No second table by holder was found for this country.',
  ).of({
    'AGO ALB ARG ARM AUS AZE BDI BEN BFA BHS BIH BLZ BOL BRA BRB BTN BWA CHE CHL CIV COD COG COL COM CPV CRI DJI DMA DZA FJI GEO GHA GIN GMB GNB GNQ GRD HND HTI IDN IRQ ISL ISR JAM JOR JPN KAZ KEN KGZ KHM KOR LCA LSO MAR MDA MDG MDV MEX MKD MLI MNG MOZ MUS MWI MYS NAM NER NGA NIC NZL PAK PER PHL PNG PRY RWA SEN SLB SRB STP SWZ SYC TGO THA TJK TON TTO TUN TUR TZA UGA UKR URY UZB VCT VUT WSM ZAF ZMB':
      every(5),
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Our estimate. No table by holder was found for this country.',
  ).of({
    'AFG ARE BGD BHR BLR BRN CAN CHN CMR CUB DOM ECU EGY ETH GAB GTM GUM GUY HKG IRN KWT LAO LBN LBR LBY LKA LUX MAC MMR MNE MRT NCL NPL OMN PAN PRI PSE PYF QAT RUS SAU SDN SGP SLE SLV SOM SUR TCD TKM TLS TWN VEN VNM YEM ZWE':
      every(5),
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Our own mean. No publisher gives it for the whole world.',
  ).of({ WLD: every(5) }),
];
