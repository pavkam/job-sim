import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const localRentsOver: readonly Check[] = [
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
    'Section 558, paragraph 2 of the civil code: rents agreed or changed in the last six years make up the usual local rent',
    from.deCivilCodeRent,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { DEU: [72, 0, 2026, 72, 2026] }),
];
