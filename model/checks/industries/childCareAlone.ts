import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const childCareAlone: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The year before it was 36.2% by the same count',
  )
    .own()
    .of({ USA: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    '2023. One worker per nonemployer divided by these workers plus March payroll workers, NAICS 6244.',
    from.censusNonemployer,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { USA: [0.338, 0, 2023, 0.338, 2023] }),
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
    '2023. One worker per nonemployer divided by these workers plus March payroll workers, NAICS 6244. US proxy.',
    from.censusNonemployer,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { WLD: [0.338, 0, 2023, 0.338, 2023] }),
];
