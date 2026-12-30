/** A year's rent, paid or saved by living in one's own home, as a share of what homes are worth with their land. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.oecdHouseholdSpending,
  'Table 5, CP041 + CP042, over table 9B, S1, N111N with land, {year}',
  { error: noneKnown, note: note.homeRentYield2, method: method.homeWorth },
);

export const rentYield = {
  GRC: list.of(0.05356, 2023),
  IRL: list.of(0.03249, 2024),
  ISR: list.of(0.04799, 2024),
  LVA: list.of(0.03063, 2022),
  ROU: list.of(0.0889, 2023),
} satisfies ByCountry;
