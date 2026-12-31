import { check, type Check } from '../../kit/check';

export const rentAdvance: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Read again from the publisher text by scripts/data/economy_countries.mjs, which fails if the sentence or table row is not there',
  )
    .own()
    .of({ GHA: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'No second publisher found or opened for this number',
  )
    .own()
    .of({ GHA: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Re-read: the article says section 25(5) of Act 220 prohibits more than six months rent in advance for tenancies over six months. The Act itself was not opened by me either.',
  )
    .own()
    .of({ GHA: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'JD Supra note on the Lagos State Tenancy Law 2011: advance rent limited to one year for a yearly tenancy and six months for a monthly tenancy; exempted areas such as Ikoyi',
  ).of({ NGA: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    "The law itself was not opened; only a lawyer's summary. It applies to Lagos State only",
  ).of({ NGA: 'whole' }),
];
