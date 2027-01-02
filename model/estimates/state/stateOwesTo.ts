/** To whom the state owes its debt: abroad, the central bank, banks, funds and others. They add up to 1. */
import { estimated, noneKnown, share, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listOurFill = guesses(
  'share',
  from.ourFill,
  'Abroad: median over AUS JPN KOR NZL. At home: median over BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE NOR GBR USA AUS BHS CHL CRI JPN NZL TTO URY',
  {
    error: noneKnown,
    note: words('Not published. The middle value of ', {
      abroad: '4 countries (Asia and the Pacific, High income).',
      rest: '37 countries (High income), scaled so that all holders add up to 1.',
    }),
    method: method.debtHoldersFill,
  },
);
const listImfMfs = guesses(
  'share',
  from.imfMfs,
  'IMF MFS_CBS, MFS_ODC, MFS_OFC, {code}, {year}, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank DT.DOD.DPPG.CD over WEO debt, {year}',
  {
    error: noneKnown,
    note: {
      abroad:
        'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
      funds:
        'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
      others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
      rest: '',
    },
    method: method.debtHoldersBooks,
  },
);

const shared = listOurFill.of(
  { abroad: 0.6379, banks: 0.1751, central_bank: 0.06561, funds: 0.07721, others: 0.04422 },
  2025,
  {
    at: 'Abroad: median over BFA COD MDG RWA UGA. At home: median over IND AGO BDI BTN HND MAR NGA NIC PAK PNG SLB TJK TUN ZMB',
    note: words('Not published. The middle value of ', {
      abroad: '5 countries (Low income).',
      rest: '14 countries (Low income or Lower-middle income), scaled so that all holders add up to 1.',
    }),
  },
);
const shared2 = listOurFill.of(
  { abroad: 0.444, banks: 0.2375, central_bank: 0.1343, funds: 0.1256, others: 0.05859 },
  2025,
  {
    at: 'Abroad: median over BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE NOR GBR USA AUS BHS BRB CHE CHL CRI ISL ISR JPN KOR NZL SYC TTO URY. At home: median over BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE NOR GBR USA AUS BHS CHL CRI JPN NZL TTO URY',
    note: words('Not published. The middle value of ', {
      abroad: '43 countries (High income).',
      rest: '37 countries (High income), scaled so that all holders add up to 1.',
    }),
  },
);
const shared3 = listOurFill.of(
  { abroad: 0.2096, banks: 0.3377, central_bank: 0.1909, funds: 0.1785, others: 0.0833 },
  2025,
);
const shared4 = listOurFill.of(
  { abroad: 0.5017, banks: 0.2371, central_bank: 0.07632, funds: 0.1125, others: 0.07241 },
  2025,
  {
    at: 'Abroad: median over BOL CIV DJI HND KEN KGZ MAR NAM NGA NIC PAK PNG SEN SLB TJK TUN UZB ZMB. At home: median over IND AGO BTN HND MAR NGA NIC PAK PNG SLB TJK TUN ZMB',
    note: words('Not published. The middle value of ', {
      abroad: '18 countries (Lower-middle income).',
      rest: '13 countries (Lower-middle income), scaled so that all holders add up to 1.',
    }),
  },
);

export const stateOwesTo = {
  AFG: shared,
  AGO: listImfMfs.of(
    { abroad: 0.6689, banks: 0.1299, central_bank: 0.03708, funds: 0.0162, others: 0.1478 },
    2025,
    {
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        others: 'What is left of the debt.',
        rest: '',
      },
    },
  ),
  ARE: listOurFill.of(
    { abroad: 0.444, banks: 0.4657, central_bank: 0.03495, funds: 0.03775, others: 0.01761 },
    2025,
    {
      at: 'Abroad: median over BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE NOR GBR USA AUS BHS BRB CHE CHL CRI ISL ISR JPN KOR NZL SYC TTO URY. At home: IMF MFS for central_bank and banks, else median over BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE NOR GBR USA AUS BHS CHL CRI JPN NZL TTO URY',
      note: words('', {
        abroad: 'Not published. The middle value of 43 countries (High income).',
        'funds others':
          'Not published. The middle value of 37 countries (High income), scaled so that all holders add up to 1.',
        rest: 'What it says that the state owes it, as the IMF has it, over the debt.',
      }),
    },
  ),
  AZE: listImfMfs.of(
    { abroad: 0.6749, banks: 0.1733, central_bank: 0.009808, funds: 0.02792, others: 0.1141 },
    2025,
    {
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        others: 'What is left of the debt.',
        rest: '',
      },
    },
  ),
  BDI: listImfMfs.of(
    { abroad: 0.2115, banks: 0.3675, central_bank: 0.3492, funds: 0.003729, others: 0.06808 },
    2025,
    {
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        others: 'What is left of the debt.',
        rest: '',
      },
    },
  ),
  BEN: listImfMfs.of(
    { abroad: 0.7675, banks: 0.1194, central_bank: 0.08069, funds: 0, others: 0.03243 },
    2025,
  ),
  BGD: listOurFill.of(
    { abroad: 0.674, banks: 0.1399, central_bank: 0.04434, funds: 0.1067, others: 0.03513 },
    2025,
    {
      at: 'Abroad: public_debt_held_abroad 2026. At home: IMF MFS for central_bank, else median over IND BTN PAK PNG SLB',
      note: {
        abroad: 'The record public_debt_held_abroad, 2026.',
        central_bank: 'What it says that the state owes it, as the IMF has it, over the debt.',
        rest: 'Not published. The middle value of 5 countries (Asia and the Pacific, Lower-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  BHR: shared2,
  BLR: listOurFill.of(
    { abroad: 0.5828, banks: 0.2438, central_bank: 0.02317, funds: 0.04065, others: 0.1096 },
    2025,
    {
      at: 'Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025. At home: median over ALB ARM AZE BIH GEO KAZ MDA MKD TUR UKR',
      note: {
        abroad:
          'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
        rest: 'Not published. The middle value of 10 countries (Europe and Central Asia, Upper-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  BRN: listOurFill.of(
    { abroad: 0.2096, banks: 0.4434, central_bank: 0.003112, funds: 0.2345, others: 0.1094 },
    2025,
    {
      at: 'Abroad: median over AUS JPN KOR NZL. At home: IMF MFS for central_bank, else median over BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE NOR GBR USA AUS BHS CHL CRI JPN NZL TTO URY',
      note: {
        abroad:
          'Not published. The middle value of 4 countries (Asia and the Pacific, High income).',
        central_bank: 'What it says that the state owes it, as the IMF has it, over the debt.',
        rest: 'Not published. The middle value of 37 countries (High income), scaled so that all holders add up to 1.',
      },
    },
  ),
  BTN: listImfMfs.of(
    { abroad: 0.9125, banks: 0.04464, central_bank: 0.01105, funds: 0.03185, others: 0 },
    2025,
    {
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        funds: '',
        others:
          'The other holders together report 105% of the debt, so nothing is left here and the holders at home were scaled down.',
        rest: 'Scaled down, as all holders together report 105% of the debt.',
      },
    },
  ),
  CAN: listOurFill.of(
    { abroad: 0.2581, banks: 0.1331, central_bank: 0.05196, funds: 0.3106, others: 0.2462 },
    2025,
    {
      at: 'Abroad: public_debt_held_abroad 2026. At home: IMF MFS for central_bank, else median over USA BHS CHL CRI TTO URY',
      note: {
        abroad: 'The record public_debt_held_abroad, 2026.',
        central_bank: 'What it says that the state owes it, as the IMF has it, over the debt.',
        rest: 'Not published. The middle value of 6 countries (Americas, High income), scaled so that all holders add up to 1.',
      },
    },
  ),
  CHN: listOurFill.of(
    { abroad: 0.05665, banks: 0.3585, central_bank: 0.1003, funds: 0.3471, others: 0.1375 },
    2025,
    {
      at: 'Abroad: public_debt_held_abroad 2026. At home: median over FJI IDN MDV PHL THA WSM',
      note: {
        abroad: 'The record public_debt_held_abroad, 2026.',
        rest: 'Not published. The middle value of 6 countries (Asia and the Pacific, Upper-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  CMR: listOurFill.of(
    { abroad: 0.6653, banks: 0.1371, central_bank: 0.03914, funds: 0.06504, others: 0.09343 },
    2025,
    {
      at: 'Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025. At home: median over AGO MAR NGA TUN ZMB',
      note: {
        abroad:
          'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
        rest: 'Not published. The middle value of 5 countries (Africa, Lower-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  COG: listImfMfs.of(
    { abroad: 0.4305, banks: 0.1057, central_bank: 0.1184, funds: 0, others: 0.3454 },
    2023,
  ),
  COM: listImfMfs.of(
    { abroad: 0.7315, banks: 0.06096, central_bank: 0.1928, funds: 0, others: 0.01467 },
    2024,
  ),
  CPV: listImfMfs.of(
    { abroad: 0.5656, banks: 0.1839, central_bank: 0.008966, funds: 0.001031, others: 0.2405 },
    2025,
    {
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        others: 'What is left of the debt.',
        rest: '',
      },
    },
  ),
  CUB: listOurFill.of(
    { abroad: 0.4747, banks: 0.214, central_bank: 0.1015, funds: 0.1177, others: 0.09208 },
    2025,
    {
      at: 'Abroad: median over ARG BLZ BRA COL DMA JAM LCA MEX PER PRY. At home: median over ARG BRA COL MEX',
      note: words('Not published. The middle value of ', {
        abroad: '10 countries (Americas, Upper-middle income).',
        rest: '4 countries (Americas, Upper-middle income), scaled so that all holders add up to 1.',
      }),
    },
  ),
  DOM: listOurFill.of(
    { abroad: 0.7128, banks: 0.04583, central_bank: 0.1964, funds: 0.02521, others: 0.01972 },
    2025,
    {
      at: 'Abroad: public_debt_held_abroad 2026. At home: IMF MFS for central_bank, else median over ARG BRA COL MEX',
      note: {
        abroad: 'The record public_debt_held_abroad, 2026.',
        central_bank: 'What it says that the state owes it, as the IMF has it, over the debt.',
        rest: 'Not published. The middle value of 4 countries (Americas, Upper-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  ECU: listOurFill.of(
    { abroad: 0.721, banks: 0.1137, central_bank: 0.05388, funds: 0.06253, others: 0.0489 },
    2025,
    {
      at: 'Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025. At home: median over ARG BRA COL MEX',
      note: {
        abroad:
          'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
        rest: 'Not published. The middle value of 4 countries (Americas, Upper-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  EGY: listOurFill.of(
    { abroad: 0.2585, banks: 0.2822, central_bank: 0.1332, funds: 0.1338, others: 0.1923 },
    2025,
    {
      at: 'Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025. At home: IMF MFS for central_bank, else median over AGO MAR NGA TUN ZMB',
      note: {
        abroad:
          'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
        central_bank: 'What it says that the state owes it, as the IMF has it, over the debt.',
        rest: 'Not published. The middle value of 5 countries (Africa, Lower-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  ETH: listOurFill.of(
    { abroad: 0.2953, banks: 0.3407, central_bank: 0.1277, funds: 0.1502, others: 0.08606 },
    2025,
    {
      at: 'Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2024. At home: median over IND AGO BDI BTN HND MAR NGA NIC PAK PNG SLB TJK TUN ZMB',
      note: {
        abroad:
          'What the state owes abroad at the end of 2024, from external debt statistics, over all its debt.',
        rest: 'Not published. The middle value of 14 countries (Low income or Lower-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  GAB: listOurFill.of(
    { abroad: 0.3588, banks: 0.3408, central_bank: 0.04089, funds: 0.08743, others: 0.1721 },
    2025,
    {
      at: 'Abroad: World Bank DT.DOD.DPPG.CD over WEO debt, 2025. At home: median over ALB ARG ARM AZE BIH BRA BWA COL CPV FJI GEO IDN KAZ MDA MDV MEX MKD MUS PHL THA TUR UKR WSM',
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        rest: 'Not published. The middle value of 23 countries (Upper-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  GHA: listImfMfs.of(
    { abroad: 0.4741, banks: 0.1521, central_bank: 0.116, funds: 0, others: 0.2577 },
    2025,
  ),
  GIN: listImfMfs.of(
    { abroad: 0.3381, banks: 0.2449, central_bank: 0.2234, funds: 0, others: 0.1936 },
    2025,
  ),
  GMB: listImfMfs.of(
    { abroad: 0.5109, banks: 0.262, central_bank: 0.1692, funds: 0, others: 0.05785 },
    2025,
  ),
  GNB: listImfMfs.of(
    { abroad: 0.7023, banks: 0.09289, central_bank: 0.07686, funds: 0, others: 0.128 },
    2025,
  ),
  GTM: listOurFill.of(
    { abroad: 0.452, banks: 0.1903, central_bank: 0.1711, funds: 0.1047, others: 0.08188 },
    2025,
    {
      at: 'Abroad: public_debt_held_abroad 2026. At home: IMF MFS for central_bank, else median over ARG BRA COL MEX',
      note: {
        abroad: 'The record public_debt_held_abroad, 2026.',
        central_bank: 'What it says that the state owes it, as the IMF has it, over the debt.',
        rest: 'Not published. The middle value of 4 countries (Americas, Upper-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  GUM: shared3,
  GUY: listOurFill.of(
    { abroad: 0.3705, banks: 0.2345, central_bank: 0.05667, funds: 0.1887, others: 0.1496 },
    2025,
    {
      at: 'Abroad: World Bank DT.DOD.DPPG.CD over WEO debt, 2025. At home: IMF MFS for banks, else median over USA BHS CHL CRI TTO URY',
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        banks: 'What it says that the state owes it, as the IMF has it, over the debt.',
        rest: 'Not published. The middle value of 6 countries (Americas, High income), scaled so that all holders add up to 1.',
      },
    },
  ),
  HKG: listOurFill.of(
    { abroad: 0.385, banks: 0.2627, central_bank: 0.1485, funds: 0.1389, others: 0.06481 },
    2025,
    {
      at: 'Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025. At home: median over BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE NOR GBR USA AUS BHS CHL CRI JPN NZL TTO URY',
      note: {
        abroad:
          'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
        rest: 'Not published. The middle value of 37 countries (High income), scaled so that all holders add up to 1.',
      },
    },
  ),
  HTI: listImfMfs.of(
    { abroad: 0.06106, banks: 0.1622, central_bank: 0.7139, funds: 0, others: 0.06279 },
    2025,
  ),
  IND: estimated(
    share({ abroad: 0.05123, banks: 0.3565, central_bank: 0.1033, funds: 0.4186, others: 0.07026 }),
    method.debtHoldersHome,
    from.rbiHolders.at(
      'Reserve Bank of India, Bulletin of 25 November 2026, series 47. June 2026, column 5. A central dated securities, B state securities and C treasury bills, weighted by their totals in crore rupees. World Bank QEDS, DT.DOD.DECT.CD.GG.AR.US, 2025 Q4, $168,741,501,200.521. IMF WEO, 2025 general government debt (GGXWDG_NGDP) 84.260729% of GDP (NGDPD) $3,908,963,671,000.',
      2026,
      {
        abroad:
          'We use external government debt over gross government debt at the end of 2025 in place of the portfolio investor share of 2.0393%. The five estimates sum to 0.99989 after rounding in the source and in our estimates.',
        banks:
          'Commercial and cooperative banks plus non-bank primary dealers. We keep the domestic proportions after allowing for debt owed abroad.',
        central_bank: 'Holdings of the Reserve Bank of India, in the domestic proportions.',
        funds:
          'Insurers, mutual funds, provident funds, pension funds and other financial institutions.',
        others:
          'Companies and other holders. The state governments in row 12.1 are already in row 12.',
      },
    ),
  ),
  IRN: listOurFill.of(
    { abroad: 0.002416, banks: 0.3791, central_bank: 0.106, funds: 0.367, others: 0.1454 },
    2025,
    {
      at: 'Abroad: World Bank DT.DOD.DPPG.CD over WEO debt, 2025. At home: median over FJI IDN MDV PHL THA WSM',
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        rest: 'Not published. The middle value of 6 countries (Asia and the Pacific, Upper-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  IRQ: listImfMfs.of(
    { abroad: 0.09424, banks: 0.2486, central_bank: 0.2696, funds: 0, others: 0.3875 },
    2025,
  ),
  KHM: listImfMfs.of(
    { abroad: 0.988, banks: 0.01155, central_bank: 0, funds: 0.0004589, others: 0 },
    2025,
    {
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        funds: '',
        others:
          'The other holders together report 103% of the debt, so nothing is left here and the holders at home were scaled down.',
        rest: 'Scaled down, as all holders together report 103% of the debt.',
      },
    },
  ),
  KWT: listOurFill.of(
    { abroad: 0.444, banks: 0.4051, central_bank: 0.06361, funds: 0.05949, others: 0.02776 },
    2025,
    {
      at: 'Abroad: median over BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE NOR GBR USA AUS BHS BRB CHE CHL CRI ISL ISR JPN KOR NZL SYC TTO URY. At home: IMF MFS for banks, else median over BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE NOR GBR USA AUS BHS CHL CRI JPN NZL TTO URY',
      note: {
        abroad: 'Not published. The middle value of 43 countries (High income).',
        banks: 'What it says that the state owes it, as the IMF has it, over the debt.',
        rest: 'Not published. The middle value of 37 countries (High income), scaled so that all holders add up to 1.',
      },
    },
  ),
  LAO: listOurFill.of(
    { abroad: 0.674, banks: 0.1454, central_bank: 0.03318, funds: 0.1109, others: 0.03651 },
    2025,
    {
      at: 'Abroad: World Bank DT.DOD.DPPG.CD over WEO debt, 2025. At home: median over IND BTN PAK PNG SLB',
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        rest: 'Not published. The middle value of 5 countries (Asia and the Pacific, Lower-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  LBN: listOurFill.of(
    { abroad: 0.2326, banks: 0.3652, central_bank: 0.1175, funds: 0.1732, others: 0.1115 },
    2025,
    {
      at: 'Abroad: public_debt_held_abroad 2024. At home: median over IND AGO BTN HND MAR NGA NIC PAK PNG SLB TJK TUN ZMB',
      note: {
        abroad: 'The record public_debt_held_abroad, 2024.',
        rest: 'Not published. The middle value of 13 countries (Lower-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  LBR: listOurFill.of(
    { abroad: 0.5764, banks: 0.2048, central_bank: 0.07676, funds: 0.09033, others: 0.05174 },
    2025,
    {
      at: 'Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2024. At home: median over IND AGO BDI BTN HND MAR NGA NIC PAK PNG SLB TJK TUN ZMB',
      note: {
        abroad:
          'What the state owes abroad at the end of 2024, from external debt statistics, over all its debt.',
        rest: 'Not published. The middle value of 14 countries (Low income or Lower-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  LBY: listOurFill.of(
    { abroad: 0.2055, banks: 0.002169, central_bank: 0.3085, funds: 0.163, others: 0.3208 },
    2025,
    {
      at: 'Abroad: median over BWA DZA MUS ZAF. At home: IMF MFS for central_bank and banks, else median over ALB ARG ARM AZE BIH BRA BWA COL CPV FJI GEO IDN KAZ MDA MDV MEX MKD MUS PHL THA TUR UKR WSM',
      note: words('', {
        abroad: 'Not published. The middle value of 4 countries (Africa, Upper-middle income).',
        'funds others':
          'Not published. The middle value of 23 countries (Upper-middle income), scaled so that all holders add up to 1.',
        rest: 'What it says that the state owes it, as the IMF has it, over the debt.',
      }),
    },
  ),
  LKA: listOurFill.of(
    { abroad: 0.3898, banks: 0.2319, central_bank: 0.06487, funds: 0.2245, others: 0.08893 },
    2025,
    {
      at: 'Abroad: public_debt_held_abroad 2026. At home: median over FJI IDN MDV PHL THA WSM',
      note: {
        abroad: 'The record public_debt_held_abroad, 2026.',
        rest: 'Not published. The middle value of 6 countries (Asia and the Pacific, Upper-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  LSO: listImfMfs.of(
    { abroad: 0.8172, banks: 0.07975, central_bank: 0, funds: 0, others: 0.103 },
    2025,
  ),
  LUX: listOurFill.of(
    { abroad: 0.5965, banks: 0.1604, central_bank: 0.1318, funds: 0.07528, others: 0.03597 },
    2025,
    {
      at: 'Abroad: public_debt_held_abroad 2025. At home: median over BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE NOR GBR',
      note: {
        abroad: 'The record public_debt_held_abroad, 2025.',
        rest: 'Not published. The middle value of 28 countries (Europe and Central Asia, High income), scaled so that all holders add up to 1.',
      },
    },
  ),
  MAC: shared3,
  MDV: listImfMfs.of(
    { abroad: 0.4112, banks: 0.2473, central_bank: 0.09161, funds: 0.145, others: 0.1049 },
    2025,
    {
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        others: 'What is left of the debt.',
        rest: '',
      },
    },
  ),
  MLI: listImfMfs.of(
    { abroad: 0.5095, banks: 0.32, central_bank: 0.05979, funds: 0, others: 0.1107 },
    2025,
  ),
  MMR: listOurFill.of(
    { abroad: 0.2121, banks: 0.3514, central_bank: 0.08019, funds: 0.2681, others: 0.08824 },
    2025,
    {
      at: 'Abroad: World Bank DT.DOD.DPPG.CD over WEO debt, 2025. At home: median over IND BTN PAK PNG SLB',
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        rest: 'Not published. The middle value of 5 countries (Asia and the Pacific, Lower-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  MNE: listOurFill.of(
    { abroad: 0.9744, banks: 0.01497, central_bank: 0.001423, funds: 0.002496, others: 0.00673 },
    2025,
    {
      at: 'Abroad: World Bank DT.DOD.DPPG.CD over WEO debt, 2025. At home: median over ALB ARM AZE BIH GEO KAZ MDA MKD TUR UKR',
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        rest: 'Not published. The middle value of 10 countries (Europe and Central Asia, Upper-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  MOZ: listImfMfs.of(
    { abroad: 0.4361, banks: 0.1721, central_bank: 0.2421, funds: 0, others: 0.1497 },
    2025,
  ),
  MRT: listOurFill.of(
    { abroad: 0.7201, banks: 0.1146, central_bank: 0.03272, funds: 0.05438, others: 0.07812 },
    2025,
    {
      at: 'Abroad: World Bank DT.DOD.DPPG.CD over WEO debt, 2025. At home: median over AGO MAR NGA TUN ZMB',
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        rest: 'Not published. The middle value of 5 countries (Africa, Lower-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  MWI: listImfMfs.of(
    { abroad: 0.2278, banks: 0.1913, central_bank: 0.5449, funds: 0, others: 0.03607 },
    2025,
  ),
  NCL: shared3,
  NER: listImfMfs.of(
    { abroad: 0.5755, banks: 0.08893, central_bank: 0.07761, funds: 0, others: 0.258 },
    2025,
  ),
  NPL: listOurFill.of(
    { abroad: 0.4706, banks: 0.2608, central_bank: 0.004011, funds: 0.199, others: 0.0655 },
    2025,
    {
      at: 'Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2023. At home: IMF MFS for central_bank, else median over IND BTN PAK PNG SLB',
      note: {
        abroad:
          'What the state owes abroad at the end of 2023, from external debt statistics, over all its debt.',
        central_bank: 'What it says that the state owes it, as the IMF has it, over the debt.',
        rest: 'Not published. The middle value of 5 countries (Asia and the Pacific, Lower-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  OMN: listOurFill.of(
    { abroad: 0.444, banks: 0.2974, central_bank: 0.109, funds: 0.102, others: 0.04758 },
    2025,
    {
      at: 'Abroad: median over BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE NOR GBR USA AUS BHS BRB CHE CHL CRI ISL ISR JPN KOR NZL SYC TTO URY. At home: IMF MFS for banks, else median over BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE NOR GBR USA AUS BHS CHL CRI JPN NZL TTO URY',
      note: {
        abroad: 'Not published. The middle value of 43 countries (High income).',
        banks: 'What it says that the state owes it, as the IMF has it, over the debt.',
        rest: 'Not published. The middle value of 37 countries (High income), scaled so that all holders add up to 1.',
      },
    },
  ),
  PAN: listOurFill.of(
    { abroad: 0.3958, banks: 0.1199, central_bank: 0.05943, funds: 0.237, others: 0.1878 },
    2025,
    {
      at: 'Abroad: median over USA BHS BRB CHL CRI TTO URY. At home: IMF MFS for central_bank and banks, else median over USA BHS CHL CRI TTO URY',
      note: words('', {
        abroad: 'Not published. The middle value of 7 countries (Americas, High income).',
        'funds others':
          'Not published. The middle value of 6 countries (Americas, High income), scaled so that all holders add up to 1.',
        rest: 'What it says that the state owes it, as the IMF has it, over the debt.',
      }),
    },
  ),
  PRI: listOurFill.of(
    { abroad: 0.3958, banks: 0.1027, central_bank: 0.07195, funds: 0.2397, others: 0.1899 },
    2025,
    {
      at: 'Abroad: median over USA BHS BRB CHL CRI TTO URY. At home: median over USA BHS CHL CRI TTO URY',
      note: words('Not published. The middle value of ', {
        abroad: '7 countries (Americas, High income).',
        rest: '6 countries (Americas, High income), scaled so that all holders add up to 1.',
      }),
    },
  ),
  PSE: shared4,
  PYF: shared3,
  QAT: shared2,
  RUS: listOurFill.of(
    { abroad: 0.05498, banks: 0.3757, central_bank: 0.3088, funds: 0.1763, others: 0.08424 },
    2025,
    {
      at: 'Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025. At home: median over BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE NOR GBR',
      note: {
        abroad:
          'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
        rest: 'Not published. The middle value of 28 countries (Europe and Central Asia, High income), scaled so that all holders add up to 1.',
      },
    },
  ),
  SAU: listOurFill.of(
    { abroad: 0.3456, banks: 0.4139, central_bank: 0.1014, funds: 0.09484, others: 0.04424 },
    2025,
    {
      at: 'Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025. At home: IMF MFS for banks, else median over BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE NOR GBR USA AUS BHS CHL CRI JPN NZL TTO URY',
      note: {
        abroad:
          'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
        banks: 'What it says that the state owes it, as the IMF has it, over the debt.',
        rest: 'Not published. The middle value of 37 countries (High income), scaled so that all holders add up to 1.',
      },
    },
  ),
  SDN: listOurFill.of(
    { abroad: 0.2126, banks: 0.3807, central_bank: 0.1427, funds: 0.1679, others: 0.09616 },
    2025,
    {
      at: 'Abroad: World Bank DT.DOD.DPPG.CD over WEO debt, 2025. At home: median over IND AGO BDI BTN HND MAR NGA NIC PAK PNG SLB TJK TUN ZMB',
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        rest: 'Not published. The middle value of 14 countries (Low income or Lower-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  SGP: listOurFill.of(
    { abroad: 0, banks: 0.4272, central_bank: 0.2415, funds: 0.2259, others: 0.1054 },
    2025,
    {
      at: 'Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025. At home: median over BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE NOR GBR USA AUS BHS CHL CRI JPN NZL TTO URY',
      note: {
        abroad:
          'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
        rest: 'Not published. The middle value of 37 countries (High income), scaled so that all holders add up to 1.',
      },
    },
  ),
  SLE: listOurFill.of(
    { abroad: 0.5918, banks: 0.0002199, central_bank: 0.0001966, funds: 0.2593, others: 0.1485 },
    2025,
    {
      at: 'Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2023. At home: IMF MFS for central_bank and banks, else median over IND AGO BDI BTN HND MAR NGA NIC PAK PNG SLB TJK TUN ZMB',
      note: words('', {
        abroad:
          'What the state owes abroad at the end of 2023, from external debt statistics, over all its debt.',
        'funds others':
          'Not published. The middle value of 14 countries (Low income or Lower-middle income), scaled so that all holders add up to 1.',
        rest: 'What it says that the state owes it, as the IMF has it, over the debt.',
      }),
    },
  ),
  SLV: listOurFill.of(
    { abroad: 0.4349, banks: 0.2303, central_bank: 0.1091, funds: 0.1267, others: 0.09906 },
    2025,
    {
      at: 'Abroad: public_debt_held_abroad 2026. At home: median over ARG BRA COL MEX',
      note: {
        abroad: 'The record public_debt_held_abroad, 2026.',
        rest: 'Not published. The middle value of 4 countries (Americas, Upper-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  SOM: listOurFill.of(
    { abroad: 0.6379, banks: 0.1751, central_bank: 0.06561, funds: 0.07721, others: 0.04422 },
    2025,
    {
      at: 'Abroad: median over BFA COD MDG RWA UGA. At home: median over IND AGO BDI BTN HND MAR NGA NIC PAK PNG SLB TJK TUN ZMB',
      note: words('Not published. The middle value of ', {
        abroad: '5 countries (Africa, Low income).',
        rest: '14 countries (Low income or Lower-middle income), scaled so that all holders add up to 1.',
      }),
    },
  ),
  SRB: listImfMfs.of(
    { abroad: 0.7622, banks: 0.2182, central_bank: 0.01961, funds: 0, others: 0 },
    2025,
    {
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        funds:
          'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
        others:
          'The other holders together report 100% of the debt, so nothing is left here and the holders at home were scaled down. Insurers, pension and investment funds are in it.',
        rest: 'Scaled down, as all holders together report 100% of the debt.',
      },
    },
  ),
  STP: listImfMfs.of(
    { abroad: 0.4882, banks: 0.1023, central_bank: 0.1288, funds: 0, others: 0.2807 },
    2023,
  ),
  SUR: listOurFill.of(
    { abroad: 0.8394, banks: 0.02345, central_bank: 0.09886, funds: 0.02147, others: 0.01679 },
    2025,
    {
      at: 'Abroad: public_debt_held_abroad 2026. At home: IMF MFS for central_bank and banks, else median over ARG BRA COL MEX',
      note: words('', {
        abroad: 'The record public_debt_held_abroad, 2026.',
        'funds others':
          'Not published. The middle value of 4 countries (Americas, Upper-middle income), scaled so that all holders add up to 1.',
        rest: 'What it says that the state owes it, as the IMF has it, over the debt.',
      }),
    },
  ),
  SWZ: listImfMfs.of(
    { abroad: 0.5096, banks: 0.1346, central_bank: 0.07197, funds: 0, others: 0.2839 },
    2025,
  ),
  TCD: listOurFill.of(
    { abroad: 0.3494, banks: 0.3145, central_bank: 0.1179, funds: 0.1387, others: 0.07946 },
    2025,
    {
      at: 'Abroad: World Bank DT.DOD.DPPG.CD over WEO debt, 2025. At home: median over IND AGO BDI BTN HND MAR NGA NIC PAK PNG SLB TJK TUN ZMB',
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        rest: 'Not published. The middle value of 14 countries (Low income or Lower-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  TGO: listImfMfs.of(
    { abroad: 0.4241, banks: 0.1952, central_bank: 0.08091, funds: 0, others: 0.2998 },
    2025,
  ),
  TKM: listOurFill.of(
    { abroad: 0.4789, banks: 0.3045, central_bank: 0.02894, funds: 0.05077, others: 0.1369 },
    2025,
    {
      at: 'Abroad: median over ALB ARM BIH GEO KAZ MDA MKD TUR UKR. At home: median over ALB ARM AZE BIH GEO KAZ MDA MKD TUR UKR',
      note: words('Not published. The middle value of ', {
        abroad: '9 countries (Europe and Central Asia, Upper-middle income).',
        rest: '10 countries (Europe and Central Asia, Upper-middle income), scaled so that all holders add up to 1.',
      }),
    },
  ),
  TLS: listOurFill.of(
    { abroad: 0.5017, banks: 0.2222, central_bank: 0.05071, funds: 0.1695, others: 0.05581 },
    2025,
    {
      at: 'Abroad: median over BOL CIV DJI HND KEN KGZ MAR NAM NGA NIC PAK PNG SEN SLB TJK TUN UZB ZMB. At home: median over IND BTN PAK PNG SLB',
      note: words('Not published. The middle value of ', {
        abroad: '18 countries (Lower-middle income).',
        rest: '5 countries (Asia and the Pacific, Lower-middle income), scaled so that all holders add up to 1.',
      }),
    },
  ),
  TWN: listOurFill.of(
    { abroad: 0.003489, banks: 0.4257, central_bank: 0.2407, funds: 0.2251, others: 0.105 },
    2025,
    {
      at: 'Abroad: Central Bank of Taiwan, table A1, long-term external public debt over WEO debt, end of 2025. At home: median over BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE NOR GBR USA AUS BHS CHL CRI JPN NZL TTO URY',
      note: {
        abroad:
          'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
        rest: 'Not published. The middle value of 37 countries (High income), scaled so that all holders add up to 1.',
      },
    },
  ),
  TZA: listImfMfs.of(
    { abroad: 0.6166, banks: 0.1085, central_bank: 0.1104, funds: 0, others: 0.1645 },
    2025,
  ),
  VCT: listImfMfs.of(
    { abroad: 0.6428, banks: 0.1473, central_bank: 0.01818, funds: 0, others: 0.1917 },
    2025,
  ),
  VEN: shared4,
  VNM: listOurFill.of(
    { abroad: 0.2399, banks: 0.2888, central_bank: 0.0808, funds: 0.2797, others: 0.1108 },
    2025,
    {
      at: 'Abroad: World Bank DT.DOD.DPPG.CD over WEO debt, 2025. At home: median over FJI IDN MDV PHL THA WSM',
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        rest: 'Not published. The middle value of 6 countries (Asia and the Pacific, Upper-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  VUT: listImfMfs.of(
    { abroad: 0.8193, banks: 0.07299, central_bank: 0.1077, funds: 0, others: 0 },
    2025,
    {
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        funds:
          'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
        others:
          'The other holders together report 102% of the debt, so nothing is left here and the holders at home were scaled down. Insurers, pension and investment funds are in it.',
        rest: 'Scaled down, as all holders together report 102% of the debt.',
      },
    },
  ),
  YEM: shared,
  ZWE: listOurFill.of(
    { abroad: 0.2809, banks: 0.2946, central_bank: 0.08409, funds: 0.1397, others: 0.2007 },
    2025,
    {
      at: 'Abroad: World Bank DT.DOD.DPPG.CD over WEO debt, 2025. At home: median over AGO MAR NGA TUN ZMB',
      note: {
        abroad:
          'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
        rest: 'Not published. The middle value of 5 countries (Africa, Lower-middle income), scaled so that all holders add up to 1.',
      },
    },
  ),
  GNQ: listImfMfs.of(
    { abroad: 0.2111, banks: 0.09454, central_bank: 0.2858, funds: 0, others: 0.4085 },
    2023,
  ),
  GRD: listImfMfs.of(
    { abroad: 0.8077, banks: 0.02776, central_bank: 0.001165, funds: 0, others: 0.1634 },
    2025,
  ),
} satisfies ByCountry;
