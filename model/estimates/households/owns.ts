/** What all households own, before debts, against GDP. */
import { estimated, noneKnown, ofGdp } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'of GDP',
  from.oecdHouseholdAccounts,
  'DSD_NASEC20@DF_T720R_A, {code}, S1M, assets, end of {year}, over World Bank NY.GDP.MKTP.CN, {year}',
  {
    error: noneKnown,
    note: 'What homes are worth isn’t published. We take 2.1 years of what the country makes, the middle of 22 countries. Between 5.1 and 7.6 if homes are worth 1.2 to 3.7 years. Before debts',
    method: method.wealthLargeHomes,
  },
);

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
  CHE: list.of(6, 2025),
  CHL: list.of(3.23, 2025, {
    at: 'DSD_NASEC20@DF_T720R_A, CHL, S1M, assets, end of 2025; homes: DSD_NASEC10@DF_TABLE9B, over World Bank NY.GDP.MKTP.CN, 2025',
    note: 'Only the houses are published, not the land under them. With land we take 2.00 times as much, the middle of 27 countries. Before debts',
  }),
  COL: list.of(3.08, 2025, {
    note: 'What homes are worth isn’t published. We take 2.2 years of what the country makes, the middle of 28 countries. Between 2.1 and 4.6 if homes are worth 1.2 to 3.7 years. Before debts',
  }),
  IDN: list.of(2.64, 2023, {
    at: 'DSD_NASEC20@DF_T710R_A, IDN, S1M, assets, end of 2023, over World Bank NY.GDP.MKTP.CN, 2023',
    note: 'What homes are worth isn’t published. We take 2.2 years of what the country makes, the middle of 28 countries. Between 1.7 and 4.2 if homes are worth 1.2 to 3.7 years. Before debts',
  }),
  IND: list.of(3.6, 2020, {
    note: 'What homes are worth isn’t published. We take 2.2 years of what the country makes, the middle of 28 countries. Between 2.6 and 5.1 if homes are worth 1.2 to 3.7 years. Nothing newer is published. Before debts',
  }),
  IRL: list.of(2.45, 2024, {
    at: 'DSD_NASEC20@DF_T720R_A, IRL, S1M, assets, end of 2024; homes: DSD_NASEC10@DF_TABLE9B, over World Bank NY.GDP.MKTP.CN, 2024',
    note: 'Only the land under homes is published, not the houses. With them we take 2.07 times as much, the middle of 22 countries. Before debts',
  }),
  ISL: list.of(4.87, 2025, {
    note: 'What homes are worth isn’t published. We take 2.1 years of what the country makes, the middle of 22 countries. Between 4.0 and 6.5 if homes are worth 1.2 to 3.7 years. Before debts',
  }),
  ISR: list.of(4.35, 2024, {
    at: 'DSD_NASEC20@DF_T720R_A, ISR, S1M, assets, end of 2024; homes: DSD_NASEC10@DF_TABLE9B, over World Bank NY.GDP.MKTP.CN, 2024',
    note: 'Only the houses are published, not the land under them. With land we take 1.94 times as much, the middle of 22 countries. Before debts',
  }),
  NZL: list.of(6.01, 2024, {
    note: 'What homes are worth isn’t published. We take 2.3 years of what the country makes, the middle of 27 countries. Between 4.9 and 7.4 if homes are worth 1.2 to 3.7 years. Before debts',
  }),
  RUS: list.of(3.16, 2019, {
    at: 'DSD_NASEC20@DF_T720R_A, RUS, S1M, assets, end of 2019; homes: DSD_NASEC10@DF_TABLE9B, over World Bank NY.GDP.MKTP.CN, 2019',
    note: 'Only the houses are published, not the land under them. With land we take 1.94 times as much, the middle of 22 countries. Nothing newer is published. Before debts',
  }),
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
