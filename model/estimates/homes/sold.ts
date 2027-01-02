/** Share of all homes that are sold in a year. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.eurostatHouseSales,
  'median of BEL BGR DNK IRL FRA HRV LTU HUN NLD AUT PRT SVN FIN NOR',
  { error: noneKnown, note: note.homesSoldShare, method: method.homeLendingMedian },
);

export const sold = {
  AUS: list.of(0.02558, 2025, { note: note.homesSoldShare2 }),
  CAN: list.of(0.02558, 2025, { note: note.homesSoldShare2 }),
  CZE: list.of(0.02558, 2025),
  DEU: list.of(0.02558, 2025),
  ESP: list.of(0.02558, 2025),
  EST: list.of(0.02558, 2025),
  GBR: list.of(0.02558, 2025),
  GRC: list.of(0.02558, 2025),
  ISR: list.of(0.02558, 2025),
  ITA: list.of(0.02558, 2025),
  JPN: list.of(0.02558, 2025, { note: note.homesSoldShare2 }),
  KOR: list.of(0.02558, 2025, { note: note.homesSoldShare2 }),
  LUX: list.of(0.02558, 2025),
  LVA: list.of(0.02558, 2025),
  MEX: list.of(0.02558, 2025, {
    note: 'Nothing was found for this country. We took the middle value of 14 countries (Lower-middle income or Upper-middle income or High income). Homes sold in 2025, over homes counted in 2021.',
  }),
  POL: list.of(0.02558, 2025),
  ROU: list.of(0.02558, 2025),
  SVK: list.of(0.02558, 2025),
  SWE: list.of(0.02558, 2025),
  USA: list.of(0.02558, 2025, { note: note.homesSoldShare2 }),
} satisfies ByCountry;
