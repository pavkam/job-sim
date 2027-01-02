import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const fundSpends: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Read again in the saved page.',
  )
    .own()
    .of({ NOR: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the amounts again and worked it out. What the state may take on average over the years. In one year it may be more or less',
    from.nbimFund,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { NOR: [0.03, 0, 2025, 0.03, 2025] }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Read once, by one person.',
  )
    .own()
    .of({ 'TLS TTO': 'whole' }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the amounts again and worked it out. It is taken of the fund and of the oil still in the ground, so it is more than 3% of the fund alone',
    from.ifswfTls,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { TLS: [0.03, 0, 2025, 0.03, 2025] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the amounts again and worked it out. It is the most in a year, and only after a shortfall',
    from.ttoHsf,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { TTO: [0.25, 0, 2025, 0.25, 2025] }),
];
