/** What all households own, before debts, against GDP. */
import { estimated, noneKnown, ofGdp } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listOurFill = guesses(
  'of GDP',
  from.ourFill,
  'Middle of household_wealth in MEX, LVA, HUN, ROU, BGR',
  {
    error: noneKnown,
    note: 'Our estimate, since we found no published total. The five are closest to an income of 28194 dollars a person at local prices and a debt of 13% of GDP. It says nothing of which kinds of things people own',
    method: method.householdWealthNearest,
  },
);
const listOecdHouseholdAccounts = guesses(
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
  ALB: listOurFill
    .of(2.92, 2024)
    .between(
      { low: 0.936, high: 5.31 },
      'Divided and multiplied by 1.82, which held nine in ten of the countries that we hid to try this way, and never narrower than the five countries themselves',
    ),
  ARE: listOurFill
    .of(3.3, 2024, {
      at: 'Middle of household_wealth in AUT, SVN, CZE, ITA, LTU',
      note: 'Our estimate, since we found no published total. The five are closest to an income of 84730 dollars a person at local prices and a debt of 25% of GDP. It says nothing of which kinds of things people own',
    })
    .between(
      { low: 1.81, high: 6.01 },
      'Divided and multiplied by 1.82, which held nine in ten of the countries that we hid to try this way, and never narrower than the five countries themselves',
    ),
  BRA: estimated(
    ofGdp(3.42),
    method.wealthMoreGuess,
    from.oecdHouseholdSheets.at(
      'DSD_NASEC20@DF_T720R_Q, BRA, S1M, assets, 2025-Q4, with homes as in wealth_by_asset, over World Bank NY.GDP.MKTP.CN, 2025',
      2025,
      'A guess, because the OECD has no figure for what homes there are worth. Between 2.5 and 5.0',
    ),
  ),
  CHE: listOecdHouseholdAccounts.of(6, 2025),
  CHL: listOecdHouseholdAccounts.of(3.23, 2025, {
    at: 'DSD_NASEC20@DF_T720R_A, CHL, S1M, assets, end of 2025; homes: DSD_NASEC10@DF_TABLE9B, over World Bank NY.GDP.MKTP.CN, 2025',
    note: 'Only the houses are published, not the land under them. With land we take 2.00 times as much, the middle of 27 countries. Before debts',
  }),
  CHN: listOurFill
    .of(3.79, 2024, {
      at: 'Middle of household_wealth in CYP, GRC, PRT, SVK, JPN',
      note: 'Our estimate, since we found no published total. The five are closest to an income of 29333 dollars a person at local prices and a debt of 61% of GDP. It says nothing of which kinds of things people own',
    })
    .between(
      { low: 2.08, high: 6.9 },
      'Divided and multiplied by 1.82, which held nine in ten of the countries that we hid to try this way, and never narrower than the five countries themselves',
    ),
  COL: listOecdHouseholdAccounts.of(3.08, 2025, {
    note: 'What homes are worth isn’t published. We take 2.2 years of what the country makes, the middle of 28 countries. Between 2.1 and 4.6 if homes are worth 1.2 to 3.7 years. Before debts',
  }),
  CRI: listOurFill
    .of(2.63, 2024, {
      at: 'Middle of household_wealth in BGR, GRC, LVA, MEX, HRV',
      note: 'Our estimate, since we found no published total. The five are closest to an income of 33815 dollars a person at local prices and a debt of 27% of GDP. It says nothing of which kinds of things people own',
    })
    .between(
      { low: 1.45, high: 4.79 },
      'Divided and multiplied by 1.82, which held nine in ten of the countries that we hid to try this way, and never narrower than the five countries themselves',
    ),
  HKG: listOurFill
    .of(5.59, 2024, {
      at: 'Middle of household_wealth in DNK, NLD, SWE, USA, AUS',
      note: 'Our estimate, since we found no published total. The five are closest to an income of 80523 dollars a person at local prices and a debt of 88% of GDP. It says nothing of which kinds of things people own',
    })
    .between(
      { low: 3.07, high: 10.2 },
      'Divided and multiplied by 1.82, which held nine in ten of the countries that we hid to try this way, and never narrower than the five countries themselves',
    ),
  IDN: listOecdHouseholdAccounts.of(2.64, 2023, {
    at: 'DSD_NASEC20@DF_T710R_A, IDN, S1M, assets, end of 2023, over World Bank NY.GDP.MKTP.CN, 2023',
    note: 'What homes are worth isn’t published. We take 2.2 years of what the country makes, the middle of 28 countries. Between 1.7 and 4.2 if homes are worth 1.2 to 3.7 years. Before debts',
  }),
  IND: listOecdHouseholdAccounts.of(3.6, 2020, {
    note: 'What homes are worth isn’t published. We take 2.2 years of what the country makes, the middle of 28 countries. Between 2.6 and 5.1 if homes are worth 1.2 to 3.7 years. Nothing newer is published. Before debts',
  }),
  IRL: listOecdHouseholdAccounts.of(2.45, 2024, {
    at: 'DSD_NASEC20@DF_T720R_A, IRL, S1M, assets, end of 2024; homes: DSD_NASEC10@DF_TABLE9B, over World Bank NY.GDP.MKTP.CN, 2024',
    note: 'Only the land under homes is published, not the houses. With them we take 2.07 times as much, the middle of 22 countries. Before debts',
  }),
  ISL: listOecdHouseholdAccounts.of(4.87, 2025, {
    note: 'What homes are worth isn’t published. We take 2.1 years of what the country makes, the middle of 22 countries. Between 4.0 and 6.5 if homes are worth 1.2 to 3.7 years. Before debts',
  }),
  ISR: listOecdHouseholdAccounts.of(4.35, 2024, {
    at: 'DSD_NASEC20@DF_T720R_A, ISR, S1M, assets, end of 2024; homes: DSD_NASEC10@DF_TABLE9B, over World Bank NY.GDP.MKTP.CN, 2024',
    note: 'Only the houses are published, not the land under them. With land we take 1.94 times as much, the middle of 22 countries. Before debts',
  }),
  KAZ: listOurFill
    .of(1.9, 2024, {
      at: 'Middle of household_wealth in LVA, HUN, BGR, POL, LTU',
      note: 'Our estimate, since we found no published total. The five are closest to an income of 44293 dollars a person at local prices and a debt of 17% of GDP. It says nothing of which kinds of things people own',
    })
    .between(
      { low: 1.04, high: 3.55 },
      'Divided and multiplied by 1.82, which held nine in ten of the countries that we hid to try this way, and never narrower than the five countries themselves',
    ),
  MKD: listOurFill
    .of(2.63, 2024, {
      at: 'Middle of household_wealth in MEX, BGR, GRC, LVA, HRV',
      note: 'Our estimate, since we found no published total. The five are closest to an income of 29683 dollars a person at local prices and a debt of 27% of GDP. It says nothing of which kinds of things people own',
    })
    .between(
      { low: 1.45, high: 4.79 },
      'Divided and multiplied by 1.82, which held nine in ten of the countries that we hid to try this way, and never narrower than the five countries themselves',
    ),
  MUS: listOurFill
    .of(2.6, 2022, {
      at: 'Middle of household_wealth in BGR, GRC, HRV, SVK, LVA',
      note: 'Our estimate, since we found no published total. The five are closest to an income of 36239 dollars a person at local prices and a debt of 31% of GDP. It says nothing of which kinds of things people own',
    })
    .between(
      { low: 1.43, high: 4.73 },
      'Divided and multiplied by 1.82, which held nine in ten of the countries that we hid to try this way, and never narrower than the five countries themselves',
    ),
  MYS: listOurFill
    .of(3.79, 2024, {
      at: 'Middle of household_wealth in CYP, PRT, JPN, SVK, GRC',
      note: 'Our estimate, since we found no published total. The five are closest to an income of 41529 dollars a person at local prices and a debt of 69% of GDP. It says nothing of which kinds of things people own',
    })
    .between(
      { low: 2.08, high: 6.9 },
      'Divided and multiplied by 1.82, which held nine in ten of the countries that we hid to try this way, and never narrower than the five countries themselves',
    ),
  NZL: listOecdHouseholdAccounts.of(6.01, 2024, {
    note: 'What homes are worth isn’t published. We take 2.3 years of what the country makes, the middle of 27 countries. Between 4.9 and 7.4 if homes are worth 1.2 to 3.7 years. Before debts',
  }),
  RUS: listOecdHouseholdAccounts.of(3.16, 2019, {
    at: 'DSD_NASEC20@DF_T720R_A, RUS, S1M, assets, end of 2019; homes: DSD_NASEC10@DF_TABLE9B, over World Bank NY.GDP.MKTP.CN, 2019',
    note: 'Only the houses are published, not the land under them. With land we take 1.94 times as much, the middle of 22 countries. Nothing newer is published. Before debts',
  }),
  SAU: listOurFill
    .of(5.02, 2024, {
      at: 'Middle of household_wealth in AUT, ITA, MLT, DEU, CZE',
      note: 'Our estimate, since we found no published total. The five are closest to an income of 73849 dollars a person at local prices and a debt of 35% of GDP. It says nothing of which kinds of things people own',
    })
    .between(
      { low: 2.76, high: 9.14 },
      'Divided and multiplied by 1.82, which held nine in ten of the countries that we hid to try this way, and never narrower than the five countries themselves',
    ),
  THA: listOurFill
    .of(3.79, 2023, {
      at: 'Middle of household_wealth in CYP, PRT, GRC, SVK, JPN',
      note: 'Our estimate, since we found no published total. The five are closest to an income of 26250 dollars a person at local prices and a debt of 87% of GDP. It says nothing of which kinds of things people own',
    })
    .between(
      { low: 2.08, high: 6.9 },
      'Divided and multiplied by 1.82, which held nine in ten of the countries that we hid to try this way, and never narrower than the five countries themselves',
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
