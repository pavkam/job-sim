import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const goods: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Read again from the publisher text by scripts/data/economy_countries.mjs, which fails if the sentence or table row is not there',
  )
    .own()
    .of({ GHA: every(3) }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'No second publisher found or opened for this number',
  )
    .own()
    .of({ GHA: every(3) }),
  check(
    'source_reread',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Re-read: same page, cocoa beans and products US$4.00 billion: 4.00/31.25 = 0.128.',
  )
    .own()
    .of({ GHA: 'cocoa' }),
  check(
    'source_reread',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Re-read: section 3.9, printed p. 19, gold US$20.98 billion, exports US$31.25 billion: 0.6714.',
  )
    .own()
    .of({ GHA: 'gold' }),
  check(
    'source_reread',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Re-read: same page, crude oil US$2.62 billion: 2.62/31.25 = 0.0838.',
  )
    .own()
    .of({ GHA: 'oil' }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Nairametrics, 14 March 2026, from NBS: crude oil exports N47.43 trillion, 55.72% of export earnings of N85.13 trillion',
  ).of({ NGA: 'oil' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-29',
    'This Day / Legit.ng for the fourth quarter of 2025 alone: crude oil 51.17% of exports. One quarter against the whole year, when oil exports fell',
    from.thisdayTradeQ42025,
  ).with(['value', 'off'], { NGA: { oil: [0.5117, -8.15] } }),
];
