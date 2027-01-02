/** Months that a worker from abroad whose stay depends on the job may stay after losing it. */
import { estimated, months, noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'months',
  from.euSinglePermit,
  'Directive (EU) 2024/1233, art. 11(4). European Parliament summary, p. 2. Commission notice INF/26/1380.',
  {
    error: noneKnown,
    note: 'The Commission reported incomplete notification by 21 May {year}. Estimated protection for eligible holders during permit validity. Count unemployment cumulatively, notify the authorities and allow six months after more than two years holding a permit. National protection may last longer. No departure is implied.',
    method: method.mustLeaveEu,
  },
);

export const mustLeaveWithin = {
  AUT: list.of(3, 2026),
  BEL: list.of(3, 2026),
  BGR: list.of(3, 2026),
  CYP: list.of(3, 2026),
  CZE: list.of(3, 2026, { note: note.mustLeaveMonths2 }),
  DEU: list.of(3, 2026),
  ESP: list.of(3, 2026, { note: note.mustLeaveMonths2 }),
  EST: list.of(3, 2026, { note: note.mustLeaveMonths2 }),
  FIN: list.of(3, 2026),
  FRA: list.of(3, 2026),
  GBR: estimated(
    months(1.97),
    method.mustLeave,
    from.govUkSponsor.at(
      'When a sponsor loses its licence the visa is limited to 60 days',
      2026,
      'The page is about an employer who may no longer employ people from abroad. We take the same time for a job loss; the page for that case was not found',
    ),
  ),
  GRC: list.of(3, 2026, { note: note.mustLeaveMonths2 }),
  HRV: list.of(3, 2026, { note: note.mustLeaveMonths2 }),
  HUN: list.of(3, 2026),
  ITA: list.of(3, 2026, { note: note.mustLeaveMonths2 }),
  KWT: estimated(
    months(6),
    method.mustLeave,
    from.arabTimesKuwait.at(
      'Decree-Law 114/2024, Article 15, as printed by Arab Times: a time set by the ministry, at most six months',
      2024,
      'The longest time the law allows. What the ministry sets was not found, so the real time may be shorter',
    ),
  ),
  LTU: list.of(3, 2026),
  LUX: list.of(3, 2026),
  LVA: list.of(3, 2026),
  MLT: list.of(3, 2026),
  NLD: list.of(3, 2026, {
    note: 'The Commission reported incomplete notification by 21 May 2026. Estimated protection for eligible holders during permit validity. Count unemployment cumulatively, notify the authorities and allow six months after more than two years holding a permit. National protection may last longer. No departure is implied. The separate Dutch highly skilled route changed on 22 May 2026 and can allow six months at exactly two years.',
  }),
  POL: list.of(3, 2026),
  PRT: list.of(3, 2026),
  ROU: list.of(3, 2026, { note: note.mustLeaveMonths2 }),
  SGP: estimated(
    months(0.83),
    method.mustLeave,
    from.momSgpPasses.at(
      '1243600 work permits with 14 days, 177300 S Passes with up to 30 and 204300 Employment Passes with up to 90, June 2026',
      2026,
      'The mean over all who hold a pass. Most have 14 days',
    ),
  ),
  SVK: list.of(3, 2026, { note: note.mustLeaveMonths2 }),
  SVN: list.of(3, 2026),
  SWE: list.of(3, 2026),
} satisfies ByCountry;
