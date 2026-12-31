import { check, type Check } from '../../kit/check';

export const childCareJobs: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The year before it was 20.2% by the same count. The labour statistics office has another count, but its site refuses programs',
  )
    .own()
    .of({ USA: 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The figure of one country. Others can be far from it',
  )
    .own()
    .of({ WLD: 'whole' }),
];
