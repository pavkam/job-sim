/** How many years a usual new home loan runs. */
import { estimated, noneKnown, years } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listFhfaNmdb = guesses(
  'years',
  from.fhfaNmdb,
  'median of USA JPN FRA ITA PRT SVN LVA FIN ESP IRL',
  {
    error: noneKnown,
    note: 'Nothing was found for this country. We took the middle value of 10 countries (High income). Ten countries have a number, the fewest that we fill from: nine published ones and an estimate of ours for Japan.',
    method: method.homeLendingMedian,
  },
);
const listAcprHomeLoans2025 = guesses(
  'years',
  from.acprHomeLoans2025,
  'median of FRA ITA PRT SVN LVA FIN ESP IRL',
  { error: noneKnown, note: note.homeLoanYears, method: method.homeLendingMedian },
);

export const loanYears = {
  AUS: listFhfaNmdb.of(25, 2026),
  AUT: listAcprHomeLoans2025.of(24.16, 2026),
  BEL: listAcprHomeLoans2025.of(24.16, 2026),
  BGR: listAcprHomeLoans2025.of(24.16, 2026),
  CAN: listFhfaNmdb.of(25, 2026),
  CZE: listAcprHomeLoans2025.of(24.16, 2026),
  DEU: listAcprHomeLoans2025.of(24.16, 2026),
  DNK: listAcprHomeLoans2025.of(24.16, 2026),
  EST: listAcprHomeLoans2025.of(24.16, 2026),
  GBR: listAcprHomeLoans2025.of(24.16, 2026),
  GRC: listAcprHomeLoans2025.of(24.16, 2026),
  HRV: listAcprHomeLoans2025.of(24.16, 2026),
  HUN: listAcprHomeLoans2025.of(24.16, 2026),
  ISR: listAcprHomeLoans2025.of(24.16, 2026),
  JPN: estimated(
    years(32.4),
    method.homeLoanMiddle,
    from.mlitHousingSurvey.at(
      'Report for fiscal 2025, section 2.4.3 (4), length of loans',
      2025,
      'The middle one of five averages, from 28.5 years for used flats to 34.4 for homes built to order. Those built to order are of the whole country, the others of the three largest city regions. It is the length of home loans and says nothing about their size.',
    ),
  ),
  KOR: listFhfaNmdb.of(25, 2026),
  LTU: listAcprHomeLoans2025.of(24.16, 2026),
  LUX: listAcprHomeLoans2025.of(24.16, 2026),
  MEX: listFhfaNmdb.of(25, 2026, {
    note: 'Nothing was found for this country. We took the middle value of 10 countries (Lower-middle income or Upper-middle income or High income). Ten countries have a number, the fewest that we fill from: nine published ones and an estimate of ours for Japan.',
  }),
  NLD: listAcprHomeLoans2025.of(24.16, 2026),
  POL: listAcprHomeLoans2025.of(24.16, 2026),
  ROU: listAcprHomeLoans2025.of(24.16, 2026),
  SVK: listAcprHomeLoans2025.of(24.16, 2026),
  SWE: listAcprHomeLoans2025.of(24.16, 2026),
} satisfies ByCountry;
