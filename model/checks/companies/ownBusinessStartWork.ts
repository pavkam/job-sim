import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const ownBusinessStartWork: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'Japan asks from the first preparations to the opening: 7.0 months for cheap starts, 8.3 for others. That is time on the calendar and not work, and it lies within our range',
  )
    .own()
    .of({ WLD: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read page 8 again: people who start a business prepare it closely for just under two and a half months on average, and 56 in 100 for no longer than one. The mean is pulled up by a few. From the first idea it takes over seven months',
    from.kfwStarts2013,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { WLD: [2.5, 0, 2012, 2.5, 2012] }),
];
