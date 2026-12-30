/** The yearly tax on homes as a share of what they are worth with their land. */
import { estimated, noneKnown, share } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.oecdRevenueHomes,
  'Revenue Statistics, 4100 recurrent taxes on immovable property, {year}',
  { error: noneKnown, note: note.homeTaxShare2, method: method.homeTaxSplit },
);

export const tax = {
  AUS: list.of(0.001588, 2024),
  BGR: list.of(0.000418, 2023),
  CAN: list.of(0.003354, 2025),
  DNK: list.of(0.001562, 2025),
  ESP: list.of(0.000575, 2024),
  EST: list.of(0.0004781, 2023),
  GRC: list.of(0.002455, 2023, {
    note: 'The country reports only the tax of all owners, firms too. We gave homes 41% of it, the middle share of 16 countries that report both. The country publishes no value of land. We took the middle value of 22 countries (Europe and Central Asia, High income).',
  }),
  HUN: list.of(0.0005603, 2024),
  IRL: list.of(0.001032, 2024, {
    note: 'The country reports only the tax of all owners, firms too. We gave homes 41% of it, the middle share of 16 countries that report both. The country publishes no value of land. We took the middle value of 22 countries (Europe and Central Asia, High income).',
  }),
  ISR: list.of(0.003487, 2024, {
    note: 'The country reports only the tax of all owners, firms too. We gave homes 41% of it, the middle share of 16 countries that report both. The country publishes no value of land. We took the middle value of 22 countries (Europe and Central Asia, High income).',
  }),
  ITA: list.of(0.001415, 2024),
  JPN: list.of(0.003104, 2024),
  LUX: list.of(0.00008832, 2023),
  LVA: estimated(
    share(0.0006246),
    method.homeWorth,
    from.oecdRevenueHomes.at(
      'Revenue Statistics, 4110 recurrent taxes on immovable property, households, 2022',
      2022,
      'Over all homes, also those that companies and towns let. The country publishes no value of land. We took the middle value of 22 countries (Europe and Central Asia, High income).',
    ),
  ),
  MEX: list.of(0.0004521, 2025),
  PRT: list.of(0.001169, 2024),
  ROU: estimated(
    share(0.002182),
    method.homeWorth,
    from.oecdRevenueHomes.at(
      'Revenue Statistics, 4110 recurrent taxes on immovable property, households, 2023',
      2023,
      'Over all homes, also those that companies and towns let. The country publishes no value of land. We took the middle value of 22 countries (Europe and Central Asia, High income).',
    ),
  ),
} satisfies ByCountry;
