import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const placeStaysEmpty: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'Nobody else counts both for Canada as far as we know.',
  )
    .own()
    .of({ CAN: every(25) }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'Nobody else counts both for elder care in England.',
  )
    .own()
    .of({ GBR: 'social_care' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'Nobody else counts both for Japan as far as we know.',
  )
    .own()
    .of({ JPN: every(2) }),
  check(
    'second_source',
    'no_second_source',
    'job-shock-dev',
    '2027-01-02',
    'Nobody else counts both for Japan as far as we know. The counts of 2024 and 2025 were read in both reports of 2025, those of earlier years stand as they were',
  )
    .own()
    .of({ JPN: every(2) }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The statistics office doesn’t let programs read its tables.',
  )
    .own()
    .of({ USA: 'education health' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-31',
    'Care homes in Texas said that it takes 36 days on average to fill a place for a nursing assistant, and 44 for a registered nurse. 314 of 1,205 homes answered. It is one state and only care homes, the study has all of health, care and education.',
    from.texasCareHomes2019,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { USA: { social_care: [1.18, -13, 2019, 1.36] } }),
];
