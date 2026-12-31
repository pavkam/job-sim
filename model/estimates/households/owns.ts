/** What all households own, before debts, against GDP. */
import { estimated, ofGdp } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const owns = {
  BRA: estimated(
    ofGdp(3.42),
    method.wealthMoreGuess,
    from.oecdHouseholdSheets.at(
      'DSD_NASEC20@DF_T720R_Q, BRA, S1M, assets, 2025-Q4, with homes as in wealth_by_asset, over World Bank NY.GDP.MKTP.CN, 2025',
      2025,
      'A guess, because the OECD has no figure for what homes there are worth. Between 2.5 and 5.0',
    ),
  ),
  TUR: estimated(
    ofGdp(2.58),
    method.wealthMoreGuess,
    from.oecdHouseholdSheets.at(
      'DSD_NASEC20@DF_T710R_A, TUR, S1M, assets, 2025, with homes as in wealth_by_asset, over World Bank NY.GDP.MKTP.CN, 2025',
      2025,
      'A guess, because the OECD has no figure for what homes there are worth. Between 1.6 and 4.1',
    ),
  ),
} satisfies ByCountry;
