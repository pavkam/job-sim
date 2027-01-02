import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const priceGoal: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The law or the bank itself is the only source that we have read',
  )
    .own()
    .of({ 'BLR CHN LAO VNM': 'whole' }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the range again and took its middle. The bank names no middle itself',
    from.belarusGoals2026,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { BLR: [0.07, 0, 2026, 0.07, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the range again and took its middle. The bank names no middle itself',
    from.chinaPlan2026,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { CHN: [0.02, 0, 2026, 0.02, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the range again and took its middle. The bank names no middle itself',
    from.laosGoal2026,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { LAO: [0.07, 0, 2026, 0.07, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the range again and took its middle. The bank names no middle itself',
    from.vietnamPlan2026,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { VNM: [0.045, 0, 2026, 0.045, 2026] }),
];
