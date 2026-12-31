/** Share of what households own, before debts, held in this kind of asset. */
import { ASSETS } from '../../kit/names';
import { estimated, noneKnown, share, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.oecdHouseholdAccounts,
  'DSD_NASEC20@DF_T720R_A, {code}, S1M, assets, end of {year}',
  {
    error: noneKnown,
    note: words(
      'What homes are worth isn’t published. We take 2.1 years of what the country makes, the middle of 22 ',
      {
        business_unlisted:
          'countries. Which shares are listed isn’t published. We take 14% of them, the middle of the countries that say',
        equity_listed:
          'countries. Which shares are listed isn’t published. We take 14% of them, the middle of the countries that say. Investment funds are counted here although some hold bonds',
        rest: 'countries',
      },
    ),
    method: method.wealthLargeHomes,
  },
);

export const holds = {
  BRA: estimated(
    share(row(ASSETS)([0.07721, 0.09092, 0.06301, 0.06751, 0.6315, 0.06985])),
    method.wealthMoreGuess,
    from.oecdHouseholdSheets.at(
      'DSD_NASEC20@DF_T720R_Q, BRA, S1M, assets, 2025-Q4; homes: 2.16 years of GDP, median of 28 countries: Lower-middle income or Upper-middle income or High income',
      2025,
      words('A guess, because the OECD has no figure for what homes there are worth. Between ', {
        bonds: '5% and 11%',
        business_unlisted:
          '6% and 13%. Which shares are listed isn’t published. We take 14%, the middle of the countries that say',
        deposits: '4% and 9%',
        equity_listed:
          '5% and 9%. Which shares are listed isn’t published. We take 14%, the middle of the countries that say. Investment funds are counted here although some hold bonds',
        housing: '49% and 75%',
        pensions: '5% and 10%',
      }),
    ),
  ),
  CHE: list.of(row(ASSETS)([0.02243, 0.0815, 0.192, 0.1084, 0.3488, 0.2469]), 2025),
  CHL: list.of(row(ASSETS)([0.001462, 0.1168, 0.07671, 0.05208, 0.483, 0.2699]), 2025, {
    at: 'DSD_NASEC20@DF_T720R_A, CHL, S1M, assets, end of 2025; homes: DSD_NASEC10@DF_TABLE9B',
    note: words(
      'Only the houses are published, not the land under them. With land we take 2.00 times as much, the middle of 27 ',
      {
        business_unlisted:
          'countries. Which shares are listed isn’t published. We take 14% of them, the middle of the countries that say',
        equity_listed:
          'countries. Which shares are listed isn’t published. We take 14% of them, the middle of the countries that say. Investment funds are counted here although some hold bonds',
        rest: 'countries',
      },
    ),
  }),
  COL: list.of(row(ASSETS)([0.02628, 0.03194, 0.06231, 0.01544, 0.7014, 0.1626]), 2025, {
    note: words(
      'What homes are worth isn’t published. We take 2.2 years of what the country makes, the middle of 28 ',
      {
        equity_listed: 'countries. Investment funds are counted here although some hold bonds',
        rest: 'countries',
      },
    ),
  }),
  IDN: list.of(row(ASSETS)([0.01846, 0.04071, 0.08644, 0.02049, 0.8172, 0.01667]), 2023, {
    at: 'DSD_NASEC20@DF_T710R_A, IDN, S1M, assets, end of 2023',
    note: words(
      'What homes are worth isn’t published. We take 2.2 years of what the country makes, the middle of 28 ',
      {
        business_unlisted:
          'countries. The accounts give all shares and funds in one number. We take 33% as listed shares and funds, the middle of the countries that say',
        equity_listed:
          'countries. The accounts give all shares and funds in one number. We take 33% as listed shares and funds, the middle of the countries that say. Investment funds are counted here although some hold bonds',
        rest: 'countries',
      },
    ),
  }),
  IND: list.of(row(ASSETS)([0.0248, 0.007452, 0.2237, 0.02547, 0.6006, 0.118]), 2020, {
    note: words(
      'What homes are worth isn’t published. We take 2.2 years of what the country makes, the middle of 28 countries. ',
      {
        business_unlisted:
          'Which shares are listed isn’t published. We take 14% of them, the middle of the countries that say. Nothing',
        equity_listed:
          'Which shares are listed isn’t published. We take 14% of them, the middle of the countries that say. Investment funds are counted here although some hold bonds. Nothing',
        rest: 'Nothing',
      },
      ' newer is published',
    ),
  }),
  IRL: list.of(row(ASSETS)([0.0007212, 0.05046, 0.1523, 0.01104, 0.5898, 0.1957]), 2024, {
    at: 'DSD_NASEC20@DF_T720R_A, IRL, S1M, assets, end of 2024; homes: DSD_NASEC10@DF_TABLE9B',
    note: words(
      'Only the land under homes is published, not the houses. With them we take 2.07 times as much, the middle of 22 ',
      {
        equity_listed: 'countries. Investment funds are counted here although some hold bonds',
        rest: 'countries',
      },
    ),
  }),
  ISL: list.of(row(ASSETS)([0.0132, 0.03587, 0.07369, 0.01806, 0.4293, 0.4299]), 2025, {
    note: words(
      'What homes are worth isn’t published. We take 2.1 years of what the country makes, the middle of 22 ',
      {
        business_unlisted:
          'countries. The accounts give all shares and funds in one number. We take 33% as listed shares and funds, the middle of the countries that say',
        equity_listed:
          'countries. The accounts give all shares and funds in one number. We take 33% as listed shares and funds, the middle of the countries that say. Investment funds are counted here although some hold bonds',
        rest: 'countries',
      },
    ),
  }),
  ISR: list.of(row(ASSETS)([0.03473, 0.03646, 0.09971, 0.06088, 0.4614, 0.3069]), 2024, {
    at: 'DSD_NASEC20@DF_T720R_A, ISR, S1M, assets, end of 2024; homes: DSD_NASEC10@DF_TABLE9B',
    note: words(
      'Only the houses are published, not the land under them. With land we take 1.94 times as much, the middle of 22 ',
      {
        equity_listed: 'countries. Investment funds are counted here although some hold bonds',
        rest: 'countries',
      },
    ),
  }),
  JPN: estimated(
    share({ business_unlisted: 0.08039, equity_listed: 0.05319 }),
    method.wealthLargeSplit,
    from.oecdHouseholdAccounts.at(
      'DSD_NASEC20@DF_T720R_A, JPN, S1M, assets, end of 2024; homes: DSD_NASEC10@DF_TABLE9B',
      2024,
      words(
        'Which shares are listed isn’t published. We take 14% of them, the middle of the countries that ',
        {
          business_unlisted: 'say',
          equity_listed: 'say. Investment funds are counted here although some hold bonds',
        },
      ),
    ),
  ),
  KOR: estimated(
    share({ business_unlisted: 0.07669, equity_listed: 0.02537 }),
    method.wealthLargeSplit,
    from.oecdHouseholdAccounts.at(
      'DSD_NASEC20@DF_T720R_A, KOR, S1M, assets, end of 2025; homes: DSD_NASEC10@DF_TABLE9B',
      2025,
      words(
        'Which shares are listed isn’t published. We take 14% of them, the middle of the countries that ',
        {
          business_unlisted: 'say',
          equity_listed: 'say. Investment funds are counted here although some hold bonds',
        },
      ),
    ),
  ),
  NZL: list.of(row(ASSETS)([0.001677, 0.3054, 0.1014, 0.1537, 0.3765, 0.06125]), 2024, {
    note: words(
      'What homes are worth isn’t published. We take 2.3 years of what the country makes, the middle of 27 ',
      {
        business_unlisted:
          'countries. The accounts give all shares and funds in one number. We take 33% as listed shares and funds, the middle of the countries that say',
        equity_listed:
          'countries. The accounts give all shares and funds in one number. We take 33% as listed shares and funds, the middle of the countries that say. Investment funds are counted here although some hold bonds',
        rest: 'countries',
      },
    ),
  }),
  RUS: list.of(row(ASSETS)([0.006509, 0.0586, 0.1334, 0.0295, 0.7558, 0.01612]), 2019, {
    at: 'DSD_NASEC20@DF_T720R_A, RUS, S1M, assets, end of 2019; homes: DSD_NASEC10@DF_TABLE9B',
    note: words(
      'Only the houses are published, not the land under them. With land we take 1.94 times as much, the middle of 22 countries. ',
      {
        business_unlisted:
          'The accounts give all shares and funds in one number. We take 33% as listed shares and funds, the middle of the countries that say. Nothing',
        equity_listed:
          'The accounts give all shares and funds in one number. We take 33% as listed shares and funds, the middle of the countries that say. Investment funds are counted here although some hold bonds. Nothing',
        rest: 'Nothing',
      },
      ' newer is published',
    ),
  }),
  SGP: estimated(
    share({ bonds: 0 }),
    method.wealthLargeSplit,
    from.singstatHouseholdSheet.at(
      'Table M700981, end of 4Q 2025',
      2025,
      'The office counts bonds together with shares. So nothing stands under bonds, although people own some',
    ),
  ),
  TUR: estimated(
    share(row(ASSETS)([0.005426, 0.01585, 0.09494, 0.03301, 0.8364, 0.01435])),
    method.wealthMoreGuess,
    from.oecdHouseholdSheets.at(
      'DSD_NASEC20@DF_T710R_A, TUR, S1M, assets, 2025; homes: 2.16 years of GDP, median of 28 countries: Lower-middle income or Upper-middle income or High income',
      2025,
      words('A guess, because the OECD has no figure for what homes there are worth. Between ', {
        bonds: '0% and 1%',
        business_unlisted:
          '1% and 3%. Which shares are listed isn’t published. We take 14%, the middle of the countries that say',
        deposits: '6% and 15%',
        equity_listed:
          '2% and 5%. Which shares are listed isn’t published. We take 14%, the middle of the countries that say. Investment funds are counted here although some hold bonds',
        housing: '74% and 90%',
        pensions: '1% and 2%',
      }),
    ),
  ),
} satisfies ByCountry;
