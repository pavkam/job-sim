import { check, type Check } from '../../kit/check';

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
];
