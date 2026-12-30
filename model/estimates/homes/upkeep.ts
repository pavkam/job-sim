/** A year's repairs of homes as a share of what they are worth with their land. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listOecdHouseholdSpending = guesses(
  'share',
  from.oecdHouseholdSpending,
  'Table 5, CP043, {year}; owners: median of AUT BEL CZE DNK ESP EST FIN FRA GRC HRV HUN IRL ITA LTU LVA NLD POL PRT ROU SVK SVN SWE',
  {
    error: noneKnown,
    note: 'People living in the homes 0.05%, published. What owners buy is not, so we took the middle value of 22 countries (High income). Land is all land of households, so a little farmland and garden is in it.',
    method: method.homeUpkeepMedian,
  },
);
const listOecdHouseholdSpendingHomeUpkeep = guesses(
  'share',
  from.oecdHouseholdSpending,
  'Table 5, CP043, {year}; Eurostat naio_10_cp16, CPA_F bought by L68A and L68B, {year}',
  {
    error: noneKnown,
    note: 'People living in the homes 0.05%, owners 0.22%. The country publishes no value of land. We took the middle value of 22 countries (Europe and Central Asia, High income).',
    method: method.homeUpkeep,
  },
);

export const upkeep = {
  BGR: listOecdHouseholdSpending.of(0.005995, 2023, {
    note: 'People living in the homes 0.30%, published. What owners buy is not, so we took the middle value of 22 countries (Europe and Central Asia, High income). Land is all land of households, so a little farmland and garden is in it.',
  }),
  CAN: listOecdHouseholdSpending.of(0.003429, 2025),
  DEU: listOecdHouseholdSpending.of(0.004302, 2024, {
    note: 'People living in the homes 0.13%, published. What owners buy is not, so we took the middle value of 22 countries (Europe and Central Asia, High income). Land is all land of households, so a little farmland and garden is in it.',
  }),
  GBR: listOecdHouseholdSpending.of(0.003424, 2024, {
    note: 'People living in the homes 0.05%, published. What owners buy is not, so we took the middle value of 22 countries (Europe and Central Asia, High income). Land is all land of households, so a little farmland and garden is in it.',
  }),
  GRC: listOecdHouseholdSpendingHomeUpkeep.of(0.002714, 2023, {
    at: 'Table 5, CP043, 2023; Eurostat naio_10_cp16, CPA_F bought by L68A and L68B, 2022',
  }),
  IRL: listOecdHouseholdSpendingHomeUpkeep.of(0.001594, 2024, {
    at: 'Table 5, CP043, 2024; Eurostat naio_10_cp16, CPA_F bought by L68A and L68B, 2023',
    note: 'People living in the homes 0.03%, owners 0.13%. The country publishes no value of land. We took the middle value of 22 countries (Europe and Central Asia, High income).',
  }),
  ISR: listOecdHouseholdSpending.of(0.003664, 2024, {
    note: 'People living in the homes 0.07%, published. What owners buy is not, so we took the middle value of 22 countries (Europe and Central Asia, High income). The country publishes no value of land. We took the middle value of 22 countries (Europe and Central Asia, High income).',
  }),
  JPN: listOecdHouseholdSpending.of(0.003488, 2024),
  LUX: listOecdHouseholdSpending.of(0.00503, 2023, {
    note: 'People living in the homes 0.21%, published. What owners buy is not, so we took the middle value of 22 countries (Europe and Central Asia, High income). Land is all land of households, so a little farmland and garden is in it.',
  }),
  LVA: listOecdHouseholdSpendingHomeUpkeep.of(0.002756, 2022, {
    note: 'People living in the homes 0.07%, owners 0.21%. The country publishes no value of land. We took the middle value of 22 countries (Europe and Central Asia, High income).',
  }),
  MEX: listOecdHouseholdSpending.of(0.005569, 2025, {
    note: 'People living in the homes 0.26%, published. What owners buy is not, so we took the middle value of 22 countries (Lower-middle income or Upper-middle income or High income). Land is all land of households, so a little farmland and garden is in it.',
  }),
  ROU: listOecdHouseholdSpendingHomeUpkeep.of(0.01326, 2023, {
    note: 'People living in the homes 0.86%, owners 0.46%. The country publishes no value of land. We took the middle value of 22 countries (Europe and Central Asia, High income).',
  }),
} satisfies ByCountry;
