import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const mostRentRise: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'The text of the law was read twice.',
  )
    .own()
    .of({ DEU: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Section 558, paragraph 3 of the civil code: no more than a fifth within three years, for a tenant who stays. 15% where a state has named the area as short of homes. New leases fall under other rules',
    from.deCivilCodeRent,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { DEU: [0.2, 0, 2026, 0.2, 2026] }),
];
