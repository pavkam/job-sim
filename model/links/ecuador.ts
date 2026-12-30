/** Written by scripts/world/convert.mjs. */
import { joined, measured } from '../kit/number';
import { list } from '../kit/table';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';
import type { Outward } from '../kit/link';

export const fromEcuador: Outward = {
  sellsTo: measured(
    list('of GDP', {
      USA: 0.052856,
      PAN: 0.049198,
      CHN: 0.045949,
      NLD: 0.012334,
      ESP: 0.0095946,
      PER: 0.0082743,
      RUS: 0.0080126,
      ITA: 0.0068617,
      COL: 0.006799,
      MYS: 0.0064878,
      CHL: 0.0057014,
      DEU: 0.0056034,
      BEL: 0.005433,
      CHE: 0.0048866,
      CAN: 0.0043186,
    }),
    from.imfTrade.at(
      {
        USA: 'IMF IMTS XG_FOB_USD 2025, exporter ECU, counterpart USA; GDP 2025 (NY.GDP.MKTP.CD)',
        PAN: 'IMF IMTS XG_FOB_USD 2025, exporter ECU, counterpart PAN; GDP 2025 (NY.GDP.MKTP.CD)',
        CHN: 'IMF IMTS XG_FOB_USD 2025, exporter ECU, counterpart CHN; GDP 2025 (NY.GDP.MKTP.CD)',
        NLD: 'IMF IMTS XG_FOB_USD 2025, exporter ECU, counterpart NLD; GDP 2025 (NY.GDP.MKTP.CD)',
        ESP: 'IMF IMTS XG_FOB_USD 2025, exporter ECU, counterpart ESP; GDP 2025 (NY.GDP.MKTP.CD)',
        PER: 'IMF IMTS XG_FOB_USD 2025, exporter ECU, counterpart PER; GDP 2025 (NY.GDP.MKTP.CD)',
        RUS: 'IMF IMTS XG_FOB_USD 2025, exporter ECU, counterpart RUS; GDP 2025 (NY.GDP.MKTP.CD)',
        ITA: 'IMF IMTS XG_FOB_USD 2025, exporter ECU, counterpart ITA; GDP 2025 (NY.GDP.MKTP.CD)',
        COL: 'IMF IMTS XG_FOB_USD 2025, exporter ECU, counterpart COL; GDP 2025 (NY.GDP.MKTP.CD)',
        MYS: 'IMF IMTS XG_FOB_USD 2025, exporter ECU, counterpart MYS; GDP 2025 (NY.GDP.MKTP.CD)',
        CHL: 'IMF IMTS XG_FOB_USD 2025, exporter ECU, counterpart CHL; GDP 2025 (NY.GDP.MKTP.CD)',
        DEU: 'IMF IMTS XG_FOB_USD 2025, exporter ECU, counterpart DEU; GDP 2025 (NY.GDP.MKTP.CD)',
        BEL: 'IMF IMTS XG_FOB_USD 2025, exporter ECU, counterpart BEL; GDP 2025 (NY.GDP.MKTP.CD)',
        CHE: 'IMF IMTS XG_FOB_USD 2025, exporter ECU, counterpart CHE; GDP 2025 (NY.GDP.MKTP.CD)',
        CAN: 'IMF IMTS XG_FOB_USD 2025, exporter ECU, counterpart CAN; GDP 2025 (NY.GDP.MKTP.CD)',
      },
      2025,
      note.exportsTo,
    ),
  ),
  holdsStateBondsOf: measured(
    list('dollars', { USA: 1_358_000_000 }),
    from.usTicHolders.at(
      'US Treasury TIC, table 3, column for_treas_pos, Ecuador, 2025-12: 1358 million dollars',
      2025,
      'US Treasury securities held in Ecuador, by households, companies, banks, funds and the central bank, end of 2025. Counted for all countries by where they are kept, not by who owns them.',
    ),
  ),
  ownsCompaniesIn: joined(
    measured(
      list('dollars', {
        ESP: 403_000_000,
        GTM: 335_900_000,
        NLD: -450000000,
        PAN: 1_279_000_000,
        USA: -153000000,
      }),
      from.imfDip.at(
        {
          ESP: 'IMF DIP, ESP, reported, INWD_D_NETLA_FALL_ALL, counterpart ECU, 2025',
          GTM: 'IMF DIP, GTM, reported, INWD_D_NETLA_FALL_ALL, counterpart ECU, 2025',
          NLD: 'IMF DIP, NLD, reported, INWD_D_NETLA_FALL_ALL, counterpart ECU, 2025',
          PAN: 'IMF DIP, PAN, reported, INWD_D_NETLA_FALL_ALL, counterpart ECU, 2025',
          USA: 'IMF DIP, USA, reported, INWD_D_NETLA_FALL_ALL, counterpart ECU, 2025',
        },
        2025,
        {
          ESP: 'ECU does not report, so this is what ESP reports.',
          GTM: 'ECU does not report, so this is what GTM reports.',
          NLD: 'ECU does not report, so this is what NLD reports. Below zero: the companies there lent more to their owners than the stake is worth. Many companies there only pass the money on to other countries.',
          PAN: 'ECU does not report, so this is what PAN reports. Many companies there only pass the money on to other countries.',
          USA: 'ECU does not report, so this is what USA reports. Below zero: the companies there lent more to their owners than the stake is worth.',
        },
      ),
    ),
    measured(
      list('dollars', { other: 207_200_000 }),
      from.imfDip.at(
        'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart ECU, sum of 70 small pairs',
        2025,
        note.ownsCompaniesIn6,
      ),
      method.companiesOther,
    ),
  ),
};
