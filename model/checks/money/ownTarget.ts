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
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the range again and took its middle. The bank names no middle itself',
    from.gambiaStatement202608,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { GMB: [0.05, 0, 2026, 0.05, 2026] }),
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
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the range again and took its middle. The bank names no middle itself',
    from.kyrgyzReport2025,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { KGZ: [0.06, 0, 2025, 0.06, 2025] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the range again and took its middle. The bank names no middle itself',
    from.tajikistanGoal,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { TJK: [0.05, 0, 2026, 0.05, 2026] }),
];
