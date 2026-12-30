import { check, every, type Check } from '../../kit/check';

export const robots: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-29',
    'Between 0 and 1; for each O*NET occupation the tiers weighted by time give the published index within 0.02, and the time shares add up to 1 within 5%, read for 923 occupations',
  )
    .own()
    .of({ WLD: every(51) }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-29',
    'No other robot exposure by occupation was found under terms that let us pass it on. Sartor, Seamans and Thompson (2026) publish no data; their text agrees on the order: construction, farming, transport and production most exposed',
  )
    .own()
    .of({ WLD: every(51) }),
];
