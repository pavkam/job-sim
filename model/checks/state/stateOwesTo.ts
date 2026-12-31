import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const stateOwesTo: readonly Check[] = [
  check('total', 'agrees', 'researcher-3', '2026-12-30', 'The five holders add up to 1.000.')
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AUS AUT AZE BDI BEL BEN BGD BGR BHR BHS BIH BLR BOL BRA BRB BRN BTN CAN CHE CHL CHN CIV CMR COD COG COM CPV CRI CUB CYP CZE DEU DJI DNK DOM DZA ECU EGY ESP EST ETH FIN FJI FRA GAB GBR GEO GHA GIN GMB GNB GNQ GRC GRD GTM GUM GUY HKG HND HRV HTI HUN IDN IRL IRN IRQ ISL ISR ITA JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LCA LKA LSO LTU LUX LVA MAC MAR MDA MDG MDV MEX MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NLD NOR NPL NZL OMN PAK PAN PER PNG POL PRI PRT PRY PSE PYF QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SVK SVN SWE SWZ SYC TCD TGO THA TJK TKM TLS TON TTO TUR TWN TZA UGA URY USA UZB VCT VEN VNM VUT WLD YEM ZAF ZMB ZWE':
        every(5),
      'BFA BLZ BWA DMA JAM JOR PHL TUN UKR WSM': 'banks central_bank funds',
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Our estimate. No table by holder was found for this country.',
  )
    .own()
    .of({
      'AFG ARE BGD BHR BLR BRN CAN CHN CMR CUB DOM ECU EGY ETH GAB GTM GUM GUY HKG IRN KWT LAO LBN LBR LBY LKA LUX MAC MMR MNE MRT NCL NPL OMN PAN PRI PSE PYF QAT RUS SAU SDN SGP SLE SLV SOM SUR TCD TKM TLS TWN VEN VNM YEM ZWE':
        every(5),
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'No second table by holder was found for this country.',
  )
    .own()
    .of({
      'AGO ALB ARG ARM AUS AZE BDI BEN BFA BHS BIH BLZ BOL BRA BRB BTN BWA CHE CHL CIV COD COG COL COM CPV CRI DJI DMA DZA FJI GEO GHA GIN GMB GNB GNQ GRD HND HTI IDN IRQ ISL ISR JAM JOR JPN KAZ KEN KGZ KHM KOR LCA LSO MAR MDA MDG MDV MEX MKD MLI MNG MOZ MUS MWI MYS NAM NER NGA NIC NZL PAK PER PHL PNG PRY RWA SEN SLB SRB STP SWZ SYC TGO THA TJK TON TTO TUN TUR TZA UGA UKR URY UZB VCT VUT WSM ZAF ZMB':
        every(5),
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    "The World Bank's table of public debt has {a}% owed abroad, which is {b} points away. The reason was not found.",
    from.wbQpsd,
  )
    .own()
    .with(['value', 'off', 'year', 'a', 'b'], {
      AUT: { abroad: [0.6063, -8.3, 2025, 61, 6] },
      BGR: { abroad: [0.4243, -15.6, 2026, 42, 8] },
      GBR: { abroad: [0.1881, -43.7, 2026, 19, 15] },
      IRL: { abroad: [0.4591, -16.6, 2026, 46, 9] },
      LVA: { abroad: [0.6691, -9.9, 2026, 67, 7] },
      NLD: { abroad: [0.4261, -13.4, 2026, 43, 7] },
      ROU: { abroad: [0.429, -14.2, 2026, 43, 7] },
      SWE: { abroad: [0.1503, -34.3, 2026, 15, 8] },
      USA: { abroad: [0.2271, -19.5, 2026, 23, 6] },
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'No second table by holder was found.',
  )
    .own()
    .of({ 'BEL CYP CZE DEU DNK EST FRA GRC NOR POL SVN': 'abroad' }),
  check('total', 'agrees', 'researcher-3', '2026-12-30', 'The five holders add up to 1.000.')
    .own()
    .with(['saw'], {
      BFA: { abroad: [0.4237], others: [0.3172] },
      BLZ: { abroad: [0.6426], others: [0.04443] },
      BWA: { abroad: [0.2979], others: [0.1595] },
      COL: {
        abroad: [0.5581],
        banks: [0.1204],
        central_bank: [0.02736],
        funds: [0.2942],
        others: [0],
      },
      DMA: { abroad: [0.6], others: [0.184] },
      IND: {
        abroad: [0.07678],
        banks: [0.2513],
        central_bank: [0.06525],
        funds: [0],
        others: [0.6066],
      },
      JAM: { abroad: [0.555], others: [0.2362] },
      JOR: { abroad: [0.51], others: [0.02241] },
      PHL: { abroad: [0.3121], others: [0.05406] },
      TUN: { abroad: [0.4488], others: [0.1192] },
      UKR: { abroad: [0.6742], others: [0.1278] },
      WSM: { abroad: [0.8851], others: [0.03063] },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What the state owes them by their own books, as the IMF has it, over the debt: {a}%.',
    from.imfMfs,
  )
    .own()
    .with(['value', 'off', 'year', 'a'], {
      CZE: { banks: [0.4582, -2.1, 2024, 46], central_bank: [0, null, 2024, 0] },
      DNK: { central_bank: [0, null, 2024, 0] },
      HUN: { banks: [0.2426, -6, 2024, 24], central_bank: [0.03746, 6.7, 2024, 4] },
      NOR: { banks: [0.1724, -7.8, 2025, 17], central_bank: [0.001302, null, 2025, 0] },
      POL: { banks: [0.3384, -12.5, 2024, 34], central_bank: [0.03537, -16.4, 2024, 4] },
      ROU: { banks: [0.2403, -2.4, 2025, 24], central_bank: [0.001308, -2.8, 2025, 0] },
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'What the state owes them by their own books, as the IMF has it, over the debt: {a}%. The reason for the difference was not found.',
    from.imfMfs,
  )
    .own()
    .with(['value', 'off', 'year', 'a'], {
      DNK: { banks: [0.2277, 88.4, 2024, 23] },
      SWE: { banks: [0.315, -21.2, 2024, 31], central_bank: [0.09299, 154.1, 2024, 9] },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    "The World Bank's table of public debt has {a}% owed abroad.",
    from.wbQpsd,
  )
    .own()
    .with(['value', 'off', 'year', 'a'], {
      ESP: { abroad: [0.4688, -4.2, 2026, 47] },
      FIN: { abroad: [0.6051, -1.9, 2026, 61] },
      HRV: { abroad: [0.315, 7.3, 2026, 32] },
      HUN: { abroad: [0.3633, -0.2, 2026, 36] },
      ITA: { abroad: [0.3624, 5.6, 2026, 36] },
      LTU: { abroad: [0.7014, -2.8, 2026, 70] },
      MLT: { abroad: [0.2375, 10, 2026, 24] },
      PRT: { abroad: [0.4662, -1.2, 2026, 47] },
      SVK: { abroad: [0.593, -0.8, 2026, 59] },
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What the state owes them by their own books, as the IMF has it, over all its debt: 25%. That debt also holds small savings and other debts that are not bonds, so these shares are lower.',
    from.imfMfs,
  )
    .own()
    .with(['value', 'off', 'year'], { IND: { banks: [0.2513, -29.5, 2025] } }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'What the state owes them by their own books, as the IMF has it, over all its debt: 7%. That debt also holds small savings and other debts that are not bonds, so these shares are lower.',
    from.imfMfs,
  )
    .own()
    .with(['value', 'off', 'year'], { IND: { central_bank: [0.06525, -36.9, 2025] } }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Our own mean. No publisher gives it for the whole world.',
  )
    .own()
    .of({ WLD: every(5) }),
];
