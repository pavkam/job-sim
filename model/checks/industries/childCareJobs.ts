import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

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
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    '2023. March employees plus nonemployer establishments for 6244 over 623 and 624 combined. The child care sector is counted once.',
    from.censusCbp,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { USA: [0.2, 0, 2023, 0.2, 2023] }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The figure of one country. Others can be far from it',
  )
    .own()
    .of({ WLD: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    '2023. March employees plus nonemployer establishments for 6244 over 623 and 624 combined. The child care sector is counted once. US proxy.',
    from.censusCbp,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { WLD: [0.2, 0, 2023, 0.2, 2023] }),
];
