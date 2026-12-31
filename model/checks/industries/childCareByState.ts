import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const childCareByState: readonly Check[] = [
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'Only what the part was taken from: all child care sold in 2021, billions of dollars, against the national accounts. For what the state pays we found no second figure of the same year',
    from.beaNipaAnnual,
  )
    .own()
    .with(['value', 'off', 'compared'], { USA: [62.6, -2.8, 60.9] }),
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
