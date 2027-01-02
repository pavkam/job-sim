import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const fromAbroad: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'Workbook of the statistics authority, Q2 2026, table 2-2: non-Saudis 15,203,237 of 19,459,402 = 0.7813. Table 2-3, by sector, gives the same',
  ).of({ SAU: 'whole' }),
  check(
    'total',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'Saudis 4,256,165 plus non-Saudis 15,203,237 = 19,459,402, the sum of the three registers',
  ).of({ SAU: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'The GAStat labour force survey bulletin of Q3 2025 gives rates by nationality but no counts; ILOSTAT has no Saudi employment by citizenship. Registers leave out military staff and workers in no register',
  ).of({ SAU: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Read again from the publisher text by scripts/data/economy_countries.mjs, which fails if the sentence or table row is not there',
  )
    .own()
    .of({ 'SGP THA': 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'No second publisher found or opened for this number',
  )
    .own()
    .of({ SGP: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Re-read: total foreign workforce Dec 2025 1,635,700 (MOM); resident labour force mid-2025 2,456.4 thousand (MOM summary table). 1635700/(1635700+2456400) = 0.3997.',
  )
    .own()
    .of({ SGP: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read both tables of the ministry: 1,635,700 people on a work pass in December 2025, and 2,456,400 residents in the labour force in the middle of 2025. The second count includes residents who look for a job, and the two are half a year apart. Of the 4,117,000 people in work at the end of 2025, by the ministry’s table of employment, they are 39.73%',
    from.momForeignWorkforce,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    SGP: [0.3997214144326874, 0.005357626391644388, 2025, 0.3997, 2025],
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'The Department of Employment monthly counts were not opened; newspapers were not used',
  )
    .own()
    .of({ THA: 'whole' }),
];
