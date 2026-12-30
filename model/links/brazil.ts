/** Written by scripts/world/convert.mjs. */
import { joined, measured } from '../kit/number';
import { list } from '../kit/table';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';
import type { Outward } from '../kit/link';

export const fromBrazil: Outward = {
  sellsTo: measured(
    list('of GDP', {
      CHN: 0.043835,
      USA: 0.016692,
      ARG: 0.0079412,
      NLD: 0.005145,
      ESP: 0.0038524,
      MEX: 0.00339,
      SGP: 0.0032252,
      CAN: 0.0031808,
      CHL: 0.0031476,
      IND: 0.0030115,
      DEU: 0.0028616,
      JPN: 0.0024075,
      KOR: 0.0023979,
      ITA: 0.0023517,
      TUR: 0.0018182,
    }),
    from.imfTrade.at(
      {
        CHN: 'IMF IMTS XG_FOB_USD 2025, exporter BRA, counterpart CHN; GDP 2025 (NY.GDP.MKTP.CD)',
        USA: 'IMF IMTS XG_FOB_USD 2025, exporter BRA, counterpart USA; GDP 2025 (NY.GDP.MKTP.CD)',
        ARG: 'IMF IMTS XG_FOB_USD 2025, exporter BRA, counterpart ARG; GDP 2025 (NY.GDP.MKTP.CD)',
        NLD: 'IMF IMTS XG_FOB_USD 2025, exporter BRA, counterpart NLD; GDP 2025 (NY.GDP.MKTP.CD)',
        ESP: 'IMF IMTS XG_FOB_USD 2025, exporter BRA, counterpart ESP; GDP 2025 (NY.GDP.MKTP.CD)',
        MEX: 'IMF IMTS XG_FOB_USD 2025, exporter BRA, counterpart MEX; GDP 2025 (NY.GDP.MKTP.CD)',
        SGP: 'IMF IMTS XG_FOB_USD 2025, exporter BRA, counterpart SGP; GDP 2025 (NY.GDP.MKTP.CD)',
        CAN: 'IMF IMTS XG_FOB_USD 2025, exporter BRA, counterpart CAN; GDP 2025 (NY.GDP.MKTP.CD)',
        CHL: 'IMF IMTS XG_FOB_USD 2025, exporter BRA, counterpart CHL; GDP 2025 (NY.GDP.MKTP.CD)',
        IND: 'IMF IMTS XG_FOB_USD 2025, exporter BRA, counterpart IND; GDP 2025 (NY.GDP.MKTP.CD)',
        DEU: 'IMF IMTS XG_FOB_USD 2025, exporter BRA, counterpart DEU; GDP 2025 (NY.GDP.MKTP.CD)',
        JPN: 'IMF IMTS XG_FOB_USD 2025, exporter BRA, counterpart JPN; GDP 2025 (NY.GDP.MKTP.CD)',
        KOR: 'IMF IMTS XG_FOB_USD 2025, exporter BRA, counterpart KOR; GDP 2025 (NY.GDP.MKTP.CD)',
        ITA: 'IMF IMTS XG_FOB_USD 2025, exporter BRA, counterpart ITA; GDP 2025 (NY.GDP.MKTP.CD)',
        TUR: 'IMF IMTS XG_FOB_USD 2025, exporter BRA, counterpart TUR; GDP 2025 (NY.GDP.MKTP.CD)',
      },
      2025,
      note.exportsTo,
    ),
  ),
  holdsStateBondsOf: measured(
    list('dollars', { USA: 168_700_000_000 }),
    from.usTicHolders.at(
      'US Treasury TIC, table 3, column for_treas_pos, Brazil, 2025-12: 168700 million dollars',
      2025,
      'US Treasury securities held in Brazil, by households, companies, banks, funds and the central bank, end of 2025. Counted for all countries by where they are kept, not by who owns them.',
    ),
  ),
  holdsBondsOf: joined(
    measured(
      list('dollars', {
        ESP: 10_010_000_000,
        KOR: 6_001_000_000,
        MEX: 5_301_000_000,
        USA: 3_559_000_000,
      }),
      from.imfHoldings.at(
        {
          ESP: 'IMF PIP (formerly CPIS), BRA on ESP, debt securities, all issuers, end of 2025',
          KOR: 'IMF PIP (formerly CPIS), BRA on KOR, debt securities, all issuers, end of 2025',
          MEX: 'IMF PIP (formerly CPIS), BRA on MEX, debt securities, all issuers, end of 2025',
          USA: 'IMF PIP (formerly CPIS), BRA on USA, debt securities, all issuers, end of 2025',
        },
        2025,
        {
          ESP: 'Bonds of the state, banks and companies of ESP held by residents of BRA as portfolio (stakes under 10%), end of 2025.',
          KOR: 'Bonds of the state, banks and companies of KOR held by residents of BRA as portfolio (stakes under 10%), end of 2025.',
          MEX: 'Bonds of the state, banks and companies of MEX held by residents of BRA as portfolio (stakes under 10%), end of 2025.',
          USA: 'Bonds of the state, banks and companies of USA held by residents of BRA as portfolio (stakes under 10%), end of 2025.',
        },
      ),
    ),
    measured(
      list('dollars', { other: 5_661_000_000 }),
      from.imfHoldings.at(
        'Sum of 67 smaller pairs of the same source',
        2025,
        'All partners each below 0.1% of the GDP of BRA, 67 of them, added up.',
      ),
      method.pairsFloor,
    ),
  ),
  holdsSharesOf: joined(
    measured(
      list('dollars', {
        CAN: 2_448_000_000,
        CYM: 8_903_000_000,
        LUX: 4_865_000_000,
        NLD: 2_287_000_000,
        USA: 29_930_000_000,
        VGB: 2_982_000_000,
      }),
      from.imfHoldings.at(
        {
          CAN: 'IMF PIP (formerly CPIS), BRA on CAN, equity and investment fund shares, all issuers, end of 2025',
          CYM: 'IMF PIP (formerly CPIS), BRA on CYM, equity and investment fund shares, all issuers, end of 2025',
          LUX: 'IMF PIP (formerly CPIS), BRA on LUX, equity and investment fund shares, all issuers, end of 2025',
          NLD: 'IMF PIP (formerly CPIS), BRA on NLD, equity and investment fund shares, all issuers, end of 2025',
          USA: 'IMF PIP (formerly CPIS), BRA on USA, equity and investment fund shares, all issuers, end of 2025',
          VGB: 'IMF PIP (formerly CPIS), BRA on VGB, equity and investment fund shares, all issuers, end of 2025',
        },
        2025,
        {
          CAN: 'Shares of companies and funds of CAN held by residents of BRA as portfolio (stakes under 10%), end of 2025.',
          CYM: 'Shares of companies and funds of CYM held by residents of BRA as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of CYM only pass the money on to other countries.',
          LUX: 'Shares of companies and funds of LUX held by residents of BRA as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of LUX only pass the money on to other countries.',
          NLD: 'Shares of companies and funds of NLD held by residents of BRA as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of NLD only pass the money on to other countries.',
          USA: 'Shares of companies and funds of USA held by residents of BRA as portfolio (stakes under 10%), end of 2025.',
          VGB: 'Shares of companies and funds of VGB held by residents of BRA as portfolio (stakes under 10%), end of 2025. Many of the companies and funds of VGB only pass the money on to other countries.',
        },
      ),
    ),
    measured(
      list('dollars', { other: 10_440_000_000 }),
      from.imfHoldings.at(
        'Sum of 85 smaller pairs of the same source',
        2025,
        'All partners each below 0.1% of the GDP of BRA, 85 of them, added up.',
      ),
      method.pairsFloor,
    ),
  ),
  ownsCompaniesIn: joined(
    measured(
      list('dollars', {
        ARG: 6_423_000_000,
        AUT: -3382000000,
        BHS: 63_300_000_000,
        CHE: 3_646_000_000,
        CHL: 7_808_000_000,
        CYM: 62_610_000_000,
        ESP: 3_180_000_000,
        GBR: 9_448_000_000,
        IRL: 3_662_000_000,
        LUX: 22_190_000_000,
        NLD: 3_732_000_000,
        PAN: 9_694_000_000,
        PRT: 4_989_000_000,
        URY: 6_218_000_000,
        USA: 26_350_000_000,
        VGB: 97_100_000_000,
      }),
      from.imfDip.at(
        {
          ARG: 'IMF DIP, BRA, reported, OTWD_D_NETAL_FALL_ALL, counterpart ARG, 2025',
          AUT: 'IMF DIP, BRA, reported, OTWD_D_NETAL_FALL_ALL, counterpart AUT, 2025',
          BHS: 'IMF DIP, BRA, reported, OTWD_D_NETAL_FALL_ALL, counterpart BHS, 2025',
          CHE: 'IMF DIP, BRA, reported, OTWD_D_NETAL_FALL_ALL, counterpart CHE, 2025',
          CHL: 'IMF DIP, BRA, reported, OTWD_D_NETAL_FALL_ALL, counterpart CHL, 2025',
          CYM: 'IMF DIP, BRA, reported, OTWD_D_NETAL_FALL_ALL, counterpart CYM, 2025',
          ESP: 'IMF DIP, BRA, reported, OTWD_D_NETAL_FALL_ALL, counterpart ESP, 2025',
          GBR: 'IMF DIP, BRA, reported, OTWD_D_NETAL_FALL_ALL, counterpart GBR, 2025',
          IRL: 'IMF DIP, BRA, reported, OTWD_D_NETAL_FALL_ALL, counterpart IRL, 2025',
          LUX: 'IMF DIP, BRA, reported, OTWD_D_NETAL_FALL_ALL, counterpart LUX, 2025',
          NLD: 'IMF DIP, BRA, reported, OTWD_D_NETAL_FALL_ALL, counterpart NLD, 2025',
          PAN: 'IMF DIP, BRA, reported, OTWD_D_NETAL_FALL_ALL, counterpart PAN, 2025',
          PRT: 'IMF DIP, BRA, reported, OTWD_D_NETAL_FALL_ALL, counterpart PRT, 2025',
          URY: 'IMF DIP, BRA, reported, OTWD_D_NETAL_FALL_ALL, counterpart URY, 2025',
          USA: 'IMF DIP, BRA, reported, OTWD_D_NETAL_FALL_ALL, counterpart USA, 2025',
          VGB: 'IMF DIP, BRA, reported, OTWD_D_NETAL_FALL_ALL, counterpart VGB, 2025',
        },
        2025,
        {
          ARG: '',
          AUT: 'Below zero: the companies there lent more to their owners than the stake is worth.',
          CHL: '',
          ESP: '',
          GBR: '',
          PRT: '',
          URY: '',
          USA: '',
          rest: 'Many companies there only pass the money on to other countries.',
        },
      ),
    ),
    measured(
      list('dollars', { other: 18_730_000_000 }),
      from.imfDip.at(
        'IMF DIP, BRA, reported, OTWD_D_NETAL_FALL_ALL, world (G001) less the pairs named, 2025',
        2025,
        'All pairs come to 345.7 billion dollars, and the total of direct investment abroad in the record by kind to 562 billion dollars (2025), a difference of -216.3 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      ),
      method.companiesOther,
    ),
  ),
};
