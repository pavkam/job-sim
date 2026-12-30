/** Share of what homes are worth that is the land under them. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.oecdBalanceSheets,
  'Table 9B, S1M, N211N over N111N + N211N, median of BEL HUN ESP DEU HRV FRA AUT PRT NLD POL DNK SWE GBR CZE SVK FIN SVN BGR LUX EST LTU ITA',
  { error: noneKnown, note: note.homeLandShare2, method: method.homeLandMedian },
);

export const land = {
  GRC: list.of(0.4834, 2023),
  IRL: list.of(0.4834, 2024),
  ISR: list.of(0.4834, 2024),
  LVA: list.of(0.4834, 2022),
  ROU: list.of(0.4834, 2023),
} satisfies ByCountry;
