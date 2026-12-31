import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const mustLeaveWithin: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Read in the explanation of the regulation',
  ).of({ AUS: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The words of the directive are looked up on every run. The national law was not read',
  ).of({
    'AUT BEL BGR CYP CZE DEU ESP EST FIN FRA GRC HRV HUN ITA LTU LUX LVA MLT NLD POL PRT ROU SVK SVN SWE':
      'whole',
  }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Law 19 of 2006 leaves the length of this time to the board of the authority; the portal of the state gives it',
  ).of({ BHR: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The rule for a layoff itself was not read',
  ).of({ GBR: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Read at the ministry only',
  ).of({ IRL: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Read in the English text of the law, a translation',
  ).of({ KOR: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Only the longest time is known',
  ).of({ KWT: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Read at the immigration office only',
  ).of({ NOR: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Read in the English text of the law only',
  ).of({ OMN: 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'KPMG reports the same 14 days, from the same ministry',
    from.kpmgQatar,
  ).with(['value', 'off', 'year'], { QAT: [0.46, 0, 2026] }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'Gulf News reports the same 60 days, from the same platform',
    from.gulfNewsSaudi,
  ).with(['value', 'off', 'year'], { SAU: [1.97, 0, 2025] }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'All three times and the numbers are from the same ministry',
  ).of({ SGP: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The words of the rule are looked up on every run',
  ).of({ USA: 'whole' }),
];
