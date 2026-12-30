/** Share of what households own, before debts, held in this kind of asset. */
import { ASSETS } from '../../kit/names';
import { estimated, share, words } from '../../kit/number';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const holds = {
  BRA: estimated(
    share(row(ASSETS)([0.06751, 0.09092, 0.6315, 0.06301, 0.07721, 0.06985])),
    method.wealthMoreGuess,
    from.oecdHouseholdSheets.at(
      'DSD_NASEC20@DF_T720R_Q, BRA, S1M, assets, 2025-Q4; homes: 2.16 years of GDP, median of 28 countries: Lower-middle income or Upper-middle income or High income',
      2025,
      words('A guess, because the OECD has no figure for what homes there are worth. Between ', {
        equity_listed:
          '5% and 9%. Which shares are listed isn’t published. We take 14%, the middle of the countries that say. Investment funds are counted here although some hold bonds',
        business_unlisted:
          '6% and 13%. Which shares are listed isn’t published. We take 14%, the middle of the countries that say',
        housing: '49% and 75%',
        deposits: '4% and 9%',
        bonds: '5% and 11%',
        pensions: '5% and 10%',
      }),
    ),
  ),
  TUR: estimated(
    share(row(ASSETS)([0.03301, 0.01585, 0.8364, 0.09494, 0.005426, 0.01435])),
    method.wealthMoreGuess,
    from.oecdHouseholdSheets.at(
      'DSD_NASEC20@DF_T710R_A, TUR, S1M, assets, 2025; homes: 2.16 years of GDP, median of 28 countries: Lower-middle income or Upper-middle income or High income',
      2025,
      words('A guess, because the OECD has no figure for what homes there are worth. Between ', {
        equity_listed:
          '2% and 5%. Which shares are listed isn’t published. We take 14%, the middle of the countries that say. Investment funds are counted here although some hold bonds',
        business_unlisted:
          '1% and 3%. Which shares are listed isn’t published. We take 14%, the middle of the countries that say',
        housing: '74% and 90%',
        deposits: '6% and 15%',
        bonds: '0% and 1%',
        pensions: '1% and 2%',
      }),
    ),
  ),
} satisfies ByCountry;
