import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const mustLeaveWithin: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Read in the explanation of the regulation',
  )
    .own()
    .of({ AUS: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The words of the directive are looked up on every run. The national law was not read',
  )
    .own()
    .of({
      'AUT BEL BGR CYP CZE DEU ESP EST FIN FRA GRC HRV HUN ITA LTU LUX LVA MLT NLD POL PRT ROU SVK SVN SWE':
        'whole',
    }),
  check(
    'source_reread',
    'no_second_source',
    'lead',
    '2027-01-02',
    'Participation checked separately from the Parliament summary. This is an estimate pending national evidence.',
  )
    .own()
    .of({
      'AUT BEL BGR CYP CZE DEU ESP EST FIN FRA GRC HRV HUN ITA LTU LUX LVA MLT NLD POL PRT ROU SVK SVN SWE':
        'whole',
    }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Law 19 of 2006 leaves the length of this time to the board of the authority; the portal of the state gives it',
  )
    .own()
    .of({ BHR: 'whole' }),
  check(
    'second_source',
    'agrees',
    'lead',
    '2027-01-02',
    'The authority’s guide confirms 30 days without work. For notice use the enacted wording in article 7, including working days.',
    from.bhrEmployeesGuide,
  )
    .own()
    .with(['value', 'off'], { BHR: [0.99, 0] }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The rule for a layoff itself was not read',
  )
    .own()
    .of({ GBR: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Read at the ministry only',
  )
    .own()
    .of({ IRL: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Read in the English text of the law, a translation',
  )
    .own()
    .of({ KOR: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Only the longest time is known',
  )
    .own()
    .of({ KWT: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Read at the immigration office only',
  )
    .own()
    .of({ NOR: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Read in the English text of the law only',
  )
    .own()
    .of({ OMN: 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'KPMG reports the same 14 days, from the same ministry',
    from.kpmgQatar,
  )
    .own()
    .with(['value', 'off', 'year'], { QAT: [0.46, 0, 2026] }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'Gulf News reports the same 60 days, from the same platform',
    from.gulfNewsSaudi,
  )
    .own()
    .with(['value', 'off', 'year'], { SAU: [1.97, 0, 2025] }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'All three times and the numbers are from the same ministry',
  )
    .own()
    .of({ SGP: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The words of the rule are looked up on every run',
  )
    .own()
    .of({ USA: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'lead',
    '2027-01-02',
    'Re-read in the dated primary text. A different reader must check the revised citation.',
  )
    .own()
    .of({ USA: 'whole' }),
];
