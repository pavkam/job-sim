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
    'recalculated',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'The middle of the countries that the record names, worked out again',
  ).with(['value', 'off', 'saw'], {
    AFG: { abroad: [0.6379, 0, 0.6379] },
    ARE: { abroad: [0.444, 0, 0.444] },
    BHR: { abroad: [0.444, 0, 0.444] },
    BRN: { abroad: [0.2096, 0, 0.2096] },
    CUB: { abroad: [0.4747, 0, 0.4747] },
    GUM: { abroad: [0.2096, 0, 0.2096] },
    KWT: { abroad: [0.444, 0, 0.444] },
    LBY: { abroad: [0.20545, 0, 0.2055] },
    MAC: { abroad: [0.2096, 0, 0.2096] },
    NCL: { abroad: [0.2096, 0, 0.2096] },
    OMN: { abroad: [0.444, 0, 0.444] },
    PAN: { abroad: [0.3958, 0, 0.3958] },
    PRI: { abroad: [0.3958, 0, 0.3958] },
    PSE: { abroad: [0.5017, 0, 0.5017] },
    PYF: { abroad: [0.2096, 0, 0.2096] },
    QAT: { abroad: [0.444, 0, 0.444] },
    SOM: { abroad: [0.6379, 0, 0.6379] },
    TKM: { abroad: [0.4789, 0, 0.4789] },
    TLS: { abroad: [0.5017, 0, 0.5017] },
    VEN: { abroad: [0.5017, 0, 0.5017] },
    YEM: { abroad: [0.6379, 0, 0.6379] },
  }),
  check(
    'recalculated',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'What is left at home, divided as in the middle of the countries that the record names, worked out again',
  ).with(['value', 'off', 'saw'], {
    AFG: {
      banks: [0.17506, 0, 0.1751],
      central_bank: [0.065613, 0, 0.06561],
      funds: [0.077206, 0, 0.07721],
      others: [0.044223, 0, 0.04422],
    },
    ARE: { funds: [0.037742, 0, 0.03775], others: [0.017608, 0, 0.01761] },
    BGD: {
      banks: [0.13985, 0, 0.1399],
      funds: [0.10669, 0, 0.1067],
      others: [0.035119, 0, 0.03513],
    },
    BHR: {
      banks: [0.23752, 0, 0.2375],
      central_bank: [0.13429, 0, 0.1343],
      funds: [0.12559, 0, 0.1256],
      others: [0.058595, 0, 0.05859],
    },
    BLR: {
      banks: [0.24378, 0, 0.2438],
      central_bank: [0.023169, 0, 0.02317],
      funds: [0.040649, 0, 0.04065],
      others: [0.10961, 0, 0.1096],
    },
    BRN: { banks: [0.44343, 0, 0.4434], funds: [0.23447, 0, 0.2345], others: [0.10939, 0, 0.1094] },
    CAN: { banks: [0.1331, 0, 0.1331], funds: [0.31066, 0, 0.3106], others: [0.24618, 0, 0.2462] },
    CHN: {
      banks: [0.35848, 0, 0.3585],
      central_bank: [0.10028, 0, 0.1003],
      funds: [0.34709, 0, 0.3471],
      others: [0.13749, 0, 0.1375],
    },
    CMR: {
      banks: [0.1371, 0, 0.1371],
      central_bank: [0.039136, 0, 0.03914],
      funds: [0.065036, 0, 0.06504],
      others: [0.093426, 0, 0.09343],
    },
    CUB: {
      banks: [0.21403, 0, 0.214],
      central_bank: [0.10145, 0, 0.1015],
      funds: [0.11774, 0, 0.1177],
      others: [0.092076, 0, 0.09208],
    },
    DOM: {
      banks: [0.045851, 0, 0.04583],
      funds: [0.025223, 0, 0.02521],
      others: [0.019725, 0, 0.01972],
    },
    ECU: {
      banks: [0.11368, 0, 0.1137],
      central_bank: [0.053885, 0, 0.05388],
      funds: [0.062535, 0, 0.06253],
      others: [0.048904, 0, 0.0489],
    },
    EGY: { banks: [0.28217, 0, 0.2822], funds: [0.13385, 0, 0.1338], others: [0.19228, 0, 0.1923] },
    ETH: {
      banks: [0.34069, 0, 0.3407],
      central_bank: [0.12769, 0, 0.1277],
      funds: [0.15025, 0, 0.1502],
      others: [0.086064, 0, 0.08606],
    },
    GAB: {
      banks: [0.34079, 0, 0.3408],
      central_bank: [0.040893, 0, 0.04089],
      funds: [0.08744, 0, 0.08743],
      others: [0.17208, 0, 0.1721],
    },
    GTM: {
      banks: [0.19032, 0, 0.1903],
      funds: [0.1047, 0, 0.1047],
      others: [0.081877, 0, 0.08188],
    },
    GUM: {
      banks: [0.33766, 0, 0.3377],
      central_bank: [0.1909, 0, 0.1909],
      funds: [0.17854, 0, 0.1785],
      others: [0.083298, 0, 0.0833],
    },
    GUY: {
      central_bank: [0.056668, 0, 0.05667],
      funds: [0.18875, 0, 0.1887],
      others: [0.14958, 0, 0.1496],
    },
    HKG: {
      banks: [0.26273, 0, 0.2627],
      central_bank: [0.14854, 0, 0.1485],
      funds: [0.13892, 0, 0.1389],
      others: [0.064813, 0, 0.06481],
    },
    IRN: {
      banks: [0.37909, 0, 0.3791],
      central_bank: [0.10605, 0, 0.106],
      funds: [0.36705, 0, 0.367],
      others: [0.1454, 0, 0.1454],
    },
    KWT: {
      central_bank: [0.063628, 0, 0.06361],
      funds: [0.059509, 0, 0.05949],
      others: [0.027763, 0, 0.02776],
    },
    LAO: {
      banks: [0.14539, 0, 0.1454],
      central_bank: [0.033179, 0, 0.03318],
      funds: [0.11092, 0, 0.1109],
      others: [0.036511, 0, 0.03651],
    },
    LBN: {
      banks: [0.36514, 0, 0.3652],
      central_bank: [0.11753, 0, 0.1175],
      funds: [0.17321, 0, 0.1732],
      others: [0.11151, 0, 0.1115],
    },
    LBR: {
      banks: [0.20479, 0, 0.2048],
      central_bank: [0.076757, 0, 0.07676],
      funds: [0.090319, 0, 0.09033],
      others: [0.051734, 0, 0.05174],
    },
    LBY: { funds: [0.16302, 0, 0.163], others: [0.32081, 0, 0.3208] },
    LKA: {
      banks: [0.23188, 0, 0.2319],
      central_bank: [0.064868, 0, 0.06487],
      funds: [0.22452, 0, 0.2245],
      others: [0.088935, 0, 0.08893],
    },
    LUX: {
      banks: [0.16041, 0, 0.1604],
      central_bank: [0.13184, 0, 0.1318],
      funds: [0.075283, 0, 0.07528],
      others: [0.035969, 0, 0.03597],
    },
    MAC: {
      banks: [0.33766, 0, 0.3377],
      central_bank: [0.1909, 0, 0.1909],
      funds: [0.17854, 0, 0.1785],
      others: [0.083298, 0, 0.0833],
    },
    MMR: {
      banks: [0.35138, 0, 0.3514],
      central_bank: [0.080188, 0, 0.08019],
      funds: [0.26809, 0, 0.2681],
      others: [0.088243, 0, 0.08824],
    },
    MNE: {
      banks: [0.014958, 0, 0.01497],
      central_bank: [0.0014217, 0, 0.001423],
      funds: [0.0024943, 0, 0.002496],
      others: [0.0067255, 0, 0.00673],
    },
    MRT: {
      banks: [0.11465, 0, 0.1146],
      central_bank: [0.032728, 0, 0.03272],
      funds: [0.054388, 0, 0.05438],
      others: [0.078129, 0, 0.07812],
    },
    NCL: {
      banks: [0.33766, 0, 0.3377],
      central_bank: [0.1909, 0, 0.1909],
      funds: [0.17854, 0, 0.1785],
      others: [0.083298, 0, 0.0833],
    },
    NPL: { banks: [0.26086, 0, 0.2608], funds: [0.19902, 0, 0.199], others: [0.065509, 0, 0.0655] },
    OMN: {
      central_bank: [0.10904, 0, 0.109],
      funds: [0.10198, 0, 0.102],
      others: [0.047579, 0, 0.04758],
    },
    PAN: { funds: [0.23703, 0, 0.237], others: [0.18784, 0, 0.1878] },
    PRI: {
      banks: [0.10268, 0, 0.1027],
      central_bank: [0.07195, 0, 0.07195],
      funds: [0.23966, 0, 0.2397],
      others: [0.18991, 0, 0.1899],
    },
    PSE: {
      banks: [0.2371, 0, 0.2371],
      central_bank: [0.07632, 0, 0.07632],
      funds: [0.11247, 0, 0.1125],
      others: [0.072408, 0, 0.07241],
    },
    PYF: {
      banks: [0.33766, 0, 0.3377],
      central_bank: [0.1909, 0, 0.1909],
      funds: [0.17854, 0, 0.1785],
      others: [0.083298, 0, 0.0833],
    },
    QAT: {
      banks: [0.23752, 0, 0.2375],
      central_bank: [0.13429, 0, 0.1343],
      funds: [0.12559, 0, 0.1256],
      others: [0.058595, 0, 0.05859],
    },
    RUS: {
      banks: [0.37569, 0, 0.3757],
      central_bank: [0.30877, 0, 0.3088],
      funds: [0.17632, 0, 0.1763],
      others: [0.084241, 0, 0.08424],
    },
    SAU: {
      central_bank: [0.10141, 0, 0.1014],
      funds: [0.094843, 0, 0.09484],
      others: [0.044249, 0, 0.04424],
    },
    SDN: {
      banks: [0.38067, 0, 0.3807],
      central_bank: [0.14268, 0, 0.1427],
      funds: [0.16789, 0, 0.1679],
      others: [0.096164, 0, 0.09616],
    },
    SGP: {
      banks: [0.4272, 0, 0.4272],
      central_bank: [0.24152, 0, 0.2415],
      funds: [0.22589, 0, 0.2259],
      others: [0.10539, 0, 0.1054],
    },
    SLE: { funds: [0.25927, 0, 0.2593], others: [0.14851, 0, 0.1485] },
    SLV: {
      banks: [0.23025, 0, 0.2303],
      central_bank: [0.10914, 0, 0.1091],
      funds: [0.12666, 0, 0.1267],
      others: [0.099052, 0, 0.09906],
    },
    SOM: {
      banks: [0.17506, 0, 0.1751],
      central_bank: [0.065613, 0, 0.06561],
      funds: [0.077206, 0, 0.07721],
      others: [0.044223, 0, 0.04422],
    },
    SUR: { funds: [0.021487, 0, 0.02147], others: [0.016803, 0, 0.01679] },
    TCD: {
      banks: [0.31453, 0, 0.3145],
      central_bank: [0.11789, 0, 0.1179],
      funds: [0.13872, 0, 0.1387],
      others: [0.079457, 0, 0.07946],
    },
    TKM: {
      banks: [0.30449, 0, 0.3045],
      central_bank: [0.028939, 0, 0.02894],
      funds: [0.050773, 0, 0.05077],
      others: [0.1369, 0, 0.1369],
    },
    TLS: {
      banks: [0.22223, 0, 0.2222],
      central_bank: [0.050714, 0, 0.05071],
      funds: [0.16955, 0, 0.1695],
      others: [0.055808, 0, 0.05581],
    },
    TWN: {
      banks: [0.42571, 0, 0.4257],
      central_bank: [0.24068, 0, 0.2407],
      funds: [0.2251, 0, 0.2251],
      others: [0.10502, 0, 0.105],
    },
    VEN: {
      banks: [0.2371, 0, 0.2371],
      central_bank: [0.07632, 0, 0.07632],
      funds: [0.11247, 0, 0.1125],
      others: [0.072408, 0, 0.07241],
    },
    VNM: {
      banks: [0.28884, 0, 0.2888],
      central_bank: [0.080803, 0, 0.0808],
      funds: [0.27967, 0, 0.2797],
      others: [0.11078, 0, 0.1108],
    },
    YEM: {
      banks: [0.17506, 0, 0.1751],
      central_bank: [0.065613, 0, 0.06561],
      funds: [0.077206, 0, 0.07721],
      others: [0.044223, 0, 0.04422],
    },
    ZWE: {
      banks: [0.29456, 0, 0.2946],
      central_bank: [0.084083, 0, 0.08409],
      funds: [0.13973, 0, 0.1397],
      others: [0.20072, 0, 0.2007],
    },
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
