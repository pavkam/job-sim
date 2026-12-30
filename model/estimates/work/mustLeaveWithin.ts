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
  'Directive (EU) 2024/1233, Article 11(4)(a), in national law by 21 May {year} (Article 18)',
  { error: noneKnown, note: note.mustLeaveMonths, method: method.mustLeaveEu },
);

export const mustLeaveWithin = {
  AUT: list.of(3, 2026),
  BEL: list.of(3, 2026),
  BGR: list.of(3, 2026),
  CYP: list.of(3, 2026),
  CZE: list.of(3, 2026),
  DEU: list.of(3, 2026),
  ESP: list.of(3, 2026),
  EST: list.of(3, 2026),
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
  GRC: list.of(3, 2026),
  HRV: list.of(3, 2026),
  HUN: list.of(3, 2026),
  ITA: list.of(3, 2026),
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
  NLD: list.of(3, 2026),
  POL: list.of(3, 2026),
  PRT: list.of(3, 2026),
  ROU: list.of(3, 2026),
  SGP: estimated(
    months(0.83),
    method.mustLeave,
    from.momSgpPasses.at(
      '1243600 work permits with 14 days, 177300 S Passes with up to 30 and 204300 Employment Passes with up to 90, June 2026',
      2026,
      'The mean over all who hold a pass. Most have 14 days',
    ),
  ),
  SVK: list.of(3, 2026),
  SVN: list.of(3, 2026),
  SWE: list.of(3, 2026),
} satisfies ByCountry;
