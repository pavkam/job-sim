import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const ownTarget: readonly Check[] = [
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-31',
    'The IMF lists the bank as one without a target for prices (it steers the amount of money). The bank’s own page names one',
    from.imfAr2026,
  )
    .own()
    .with(['year'], { GMB: [2026], TJK: [2026] }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-31',
    'The IMF lists the bank as one without a target for prices (it watches several things). The bank’s own page names one',
    from.imfAr2026,
  )
    .own()
    .with(['year'], { KGZ: [2026] }),
];
