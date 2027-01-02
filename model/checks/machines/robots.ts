import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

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
  check(
    'recalculated',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'The mean of the three other kinds of farm work, added up again. Those three are not checked yet.',
    from.anthropicRobotExposure,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    WLD: { subsistence: [0.5183333333333334, 0.06435006435008273, 2026, 0.518, 2026] },
  }),
];
