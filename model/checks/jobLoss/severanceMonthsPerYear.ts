import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const severanceMonthsPerYear: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Law 8,036, art. 15: eight per cent of pay each month into the FGTS account, the 13th pay included; art. 18 § 1: forty per cent of all deposits, with interest, on dismissal without just cause',
  ).of({ BRA: 'whole' }),
  check(
    'total',
    'agrees',
    'researcher-2',
    '2026-12-29',
    '0.40 x 0.08 x 13 = 0.416 months of pay a year; interest on the account left out, as the note says',
  ).of({ BRA: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    "Labour Contract Law 2007, art. 47: one month's salary for one full year; six months or more counts as a year, under six months half a month; cap at three times the regional average pay",
  ).of({ CHN: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'No second translation read; the China Daily page saved as a second source came back not found',
  ).of({ CHN: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'lead',
    '2027-01-02',
    'Re-read in the dated primary text. A different reader must check the revised citation.',
  )
    .own()
    .of({ CHN: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Read again from the publisher text by scripts/data/economy_countries.mjs, which fails if the sentence or table row is not there',
  )
    .own()
    .of({ 'DEU SGP': 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'Only the law was read. It is a minimum offer the employer may make, not what most workers get',
  )
    .own()
    .of({ DEU: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Read again in § 1a (2) KSchG at gesetze-im-internet.de: "Die Höhe der Abfindung beträgt 0,5 Monatsverdienste für jedes Jahr des Bestehens des Arbeitsverhältnisses"',
  )
    .own()
    .of({ DEU: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    "Industrial Relations Code 2020, s. 70 (b): fifteen days' average pay for every completed year of continuous service or any part thereof in excess of six months; same words for establishments that need permission (Chapter X). 15 days = 0.5 month",
  ).of({ IND: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'The older Industrial Disputes Act 1947 (s. 25F, same rule) was fetched from India Code but the PDF has no text layer. The re-skilling payment of s. 83 is not in the value',
  ).of({ IND: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'HRSD knowledge centre: a half-month wage for each of the first five years and a one-month wage for each later year',
  ).of({ SAU: 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Article 84 of the Labor Law (Royal Decree M/51) as quoted by a Saudi law firm: same words. 0.5 holds for the first five years only; one month a year after that',
    from.sauHdArt84,
  ).with(['value', 'off'], { SAU: [0.5, 0] }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'No second publisher found or opened for this number',
  )
    .own()
    .of({ SGP: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Re-read: para. 3, "the overall median of retrenchment benefit paid is one month of salary per year of service"; para. 2, about 90% of eligible employees received it.',
  )
    .own()
    .of({ SGP: 'whole' }),
];
