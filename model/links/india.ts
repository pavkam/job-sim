/** Written by scripts/world/convert.mjs. */
import { joined, measured } from '../kit/number';
import { list } from '../kit/table';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';
import type { Outward } from '../kit/link';

export const fromIndia: Outward = {
  sellsTo: measured(
    list('of GDP', {
      USA: 0.023655,
      ARE: 0.0098786,
      NLD: 0.0048407,
      CHN: 0.0046233,
      GBR: 0.0035242,
      DEU: 0.0028807,
      BGD: 0.0028754,
      SAU: 0.0027579,
      SGP: 0.0027239,
      AUS: 0.0019724,
      ITA: 0.0019158,
      NPL: 0.0019065,
      FRA: 0.0018687,
      HKG: 0.0018454,
      ZAF: 0.0017841,
    }),
    from.imfTrade.at(
      {
        USA: 'IMF IMTS XG_FOB_USD 2025, exporter IND, counterpart USA; GDP 2025 (NY.GDP.MKTP.CD)',
        ARE: 'IMF IMTS XG_FOB_USD 2025, exporter IND, counterpart ARE; GDP 2025 (NY.GDP.MKTP.CD)',
        NLD: 'IMF IMTS XG_FOB_USD 2025, exporter IND, counterpart NLD; GDP 2025 (NY.GDP.MKTP.CD)',
        CHN: 'IMF IMTS XG_FOB_USD 2025, exporter IND, counterpart CHN; GDP 2025 (NY.GDP.MKTP.CD)',
        GBR: 'IMF IMTS XG_FOB_USD 2025, exporter IND, counterpart GBR; GDP 2025 (NY.GDP.MKTP.CD)',
        DEU: 'IMF IMTS XG_FOB_USD 2025, exporter IND, counterpart DEU; GDP 2025 (NY.GDP.MKTP.CD)',
        BGD: 'IMF IMTS XG_FOB_USD 2025, exporter IND, counterpart BGD; GDP 2025 (NY.GDP.MKTP.CD)',
        SAU: 'IMF IMTS XG_FOB_USD 2025, exporter IND, counterpart SAU; GDP 2025 (NY.GDP.MKTP.CD)',
        SGP: 'IMF IMTS XG_FOB_USD 2025, exporter IND, counterpart SGP; GDP 2025 (NY.GDP.MKTP.CD)',
        AUS: 'IMF IMTS XG_FOB_USD 2025, exporter IND, counterpart AUS; GDP 2025 (NY.GDP.MKTP.CD)',
        ITA: 'IMF IMTS XG_FOB_USD 2025, exporter IND, counterpart ITA; GDP 2025 (NY.GDP.MKTP.CD)',
        NPL: 'IMF IMTS XG_FOB_USD 2025, exporter IND, counterpart NPL; GDP 2025 (NY.GDP.MKTP.CD)',
        FRA: 'IMF IMTS XG_FOB_USD 2025, exporter IND, counterpart FRA; GDP 2025 (NY.GDP.MKTP.CD)',
        HKG: 'IMF IMTS XG_FOB_USD 2025, exporter IND, counterpart HKG; GDP 2025 (NY.GDP.MKTP.CD)',
        ZAF: 'IMF IMTS XG_FOB_USD 2025, exporter IND, counterpart ZAF; GDP 2025 (NY.GDP.MKTP.CD)',
      },
      2025,
      note.exportsTo,
    ),
  ),
  holdsStateBondsOf: measured(
    list('dollars', { USA: 182_900_000_000 }),
    from.usTicHolders.at(
      'US Treasury TIC, table 3, column for_treas_pos, India, 2025-12: 182885 million dollars',
      2025,
      'US Treasury securities held in India, by households, companies, banks, funds and the central bank, end of 2025. Counted for all countries by where they are kept, not by who owns them.',
    ),
  ),
  holdsBondsOf: joined(
    measured(
      list('dollars', { USA: 9_317_000_000 }),
      from.imfHoldings.at(
        'IMF PIP (formerly CPIS), IND on USA, debt securities, all issuers, end of 2025',
        2025,
        'Bonds of the state, banks and companies of USA held by residents of IND as portfolio (stakes under 10%), end of 2025.',
      ),
    ),
    measured(
      list('dollars', { other: 2_196_000_000 }),
      from.imfHoldings.at(
        'Sum of 225 smaller pairs of the same source',
        2025,
        'All partners each below 0.1% of the GDP of IND, 225 of them, added up.',
      ),
      method.pairsFloor,
    ),
  ),
  holdsSharesOf: joined(
    measured(
      list('dollars', { USA: 7_775_000_000 }),
      from.imfHoldings.at(
        'IMF PIP (formerly CPIS), IND on USA, equity and investment fund shares, all issuers, end of 2025',
        2025,
        'Shares of companies and funds of USA held by residents of IND as portfolio (stakes under 10%), end of 2025.',
      ),
    ),
    measured(
      list('dollars', { other: 4_938_000_000 }),
      from.imfHoldings.at(
        'Sum of 225 smaller pairs of the same source',
        2025,
        'All partners each below 0.1% of the GDP of IND, 225 of them, added up.',
      ),
      method.pairsFloor,
    ),
  ),
  ownsCompaniesIn: joined(
    measured(
      list('dollars', {
        ARE: 30_150_000_000,
        CHE: 6_180_000_000,
        GBR: 23_080_000_000,
        MUS: 14_770_000_000,
        NLD: 15_190_000_000,
        SGP: 39_240_000_000,
        USA: 25_780_000_000,
      }),
      from.imfDip.at(
        {
          ARE: 'IMF DIP, IND, reported, OTWD_D_NETAL_FALL_ALL, counterpart ARE, 2025',
          CHE: 'IMF DIP, IND, reported, OTWD_D_NETAL_FALL_ALL, counterpart CHE, 2025',
          GBR: 'IMF DIP, IND, reported, OTWD_D_NETAL_FALL_ALL, counterpart GBR, 2025',
          MUS: 'IMF DIP, IND, reported, OTWD_D_NETAL_FALL_ALL, counterpart MUS, 2025',
          NLD: 'IMF DIP, IND, reported, OTWD_D_NETAL_FALL_ALL, counterpart NLD, 2025',
          SGP: 'IMF DIP, IND, reported, OTWD_D_NETAL_FALL_ALL, counterpart SGP, 2025',
          USA: 'IMF DIP, IND, reported, OTWD_D_NETAL_FALL_ALL, counterpart USA, 2025',
        },
        2025,
        {
          ARE: '',
          GBR: '',
          USA: '',
          rest: 'Many companies there only pass the money on to other countries.',
        },
      ),
    ),
    measured(
      list('dollars', { other: 31_500_000_000 }),
      from.imfDip.at(
        'IMF DIP, IND, reported, OTWD_D_NETAL_FALL_ALL, world (G001) less the pairs named, 2025',
        2025,
        'All pairs come to 185.9 billion dollars, and the total of direct investment abroad in the record by kind to 299 billion dollars (2025), a difference of -113.1 billion dollars. Two things make that total larger: it leaves in the loans that companies abroad gave to their owners here, which this table takes off, and some countries value companies there at market prices and here by the books, as the USA does.',
      ),
      method.companiesOther,
    ),
  ),
};
