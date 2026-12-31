import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const supportMonthsByLaw: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Law 7,998, art. 4: a maximum period of three to five months, continuous or alternate, in each qualifying period; art. 4 (I b) and (II b): five payments after at least 24 months of work',
  ).of({ BRA: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'No second source read',
  ).of({ BRA: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Regulations on Unemployment Insurance 1999, art. 17 (Chinese text): 12 months after 1 to 5 years of contributions, 18 after 5 to 10, 24 after 10 or more; never more than 24 in all',
  ).of({ CHN: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'Only the Chinese text was read; the second saved copy (ui_regs.html) holds no article text',
  ).of({ CHN: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Read again from the publisher text by scripts/data/economy_countries.mjs, which fails if the sentence or table row is not there',
  )
    .own()
    .of({ 'DEU SGP THA': 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Our benefit_months from the OECD tax-benefit model is also 12 months for a worker under 50',
    from.oecdNrr,
  )
    .own()
    .with(['value', 'off'], { DEU: [12, 0] }),
  check(
    'source_reread',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Read again in the table of § 147 (2) SGB III: 24 months of insured work give 12 months of benefit; 30 months and age 50 give 15, 36 and 55 give 18, 48 and 58 give 24',
  )
    .own()
    .of({ DEU: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Social Insurance Law, Article 47: at most 12 consecutive or non-consecutive months for each claim, paid within 24 months',
  ).of({ SAU: 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Saudipedia summary of the unemployment insurance (2023) gives the same 60% for three months then 50%; it does not give the length again, so only the rates were compared',
    from.saudipediaSaned,
  ).with(['value', 'off'], { SAU: [12, 0] }),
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
    'Re-read: Annex A, payout details, "up to $6,000 over six months, starting with $1,500 in the first month".',
  )
    .own()
    .of({ SGP: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'The Thai text of the 2025 Ministerial Regulation was not opened; one law firm summary only',
  )
    .own()
    .of({ THA: 'whole' }),
];
