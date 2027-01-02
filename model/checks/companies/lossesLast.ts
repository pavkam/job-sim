import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const lossesLast: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Read in the source itself. The table that we check against has only members of the OECD',
  )
    .own()
    .of({ 'CHN PHL ROU': 'whole' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Article 18. Five years for ordinary enterprises. Separate treatment may apply to qualifying enterprises.',
    from.companyLossesChn,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { CHN: [5, 0, 2018, 5, 2018] }),
  check(
    'second_source',
    'no_second_source',
    'review',
    '2026-12-30',
    'The table that we compared with is out, since its terms do not allow us to use it. We found no other.',
  ).of({ 'JPN KOR POL TUR': 'whole' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Tax answer 5762. Ten-year window and half of income for ordinary companies for the dates covered.',
    from.companyLossesJpn,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { JPN: [10, 0, 2026, 10, 2026] }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'The fiscal period begins within fifteen years. The general ceiling is eight tenths of income.',
    from.companyLossesKor,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { KOR: [15, 0, 2025, 15, 2025] }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Three consecutive taxable years is the standard window. Separate temporary pandemic provisions do not set a permanent profit share.',
    from.companyLossesPhl,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { PHL: [3, 0, 2021, 3, 2021] }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Article 7. The 50 percent condition limits yearly use of a given loss. It does not specify a share of future profit.',
    from.companyLossesPol,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { POL: [5, 0, 2026, 5, 2026] }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Article 31. Five consecutive years and 70 percent apply to the new cohort of losses.',
    from.companyLossesRou,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { ROU: [5, 0, 2024, 5, 2024] }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Article 9 limits the duration of prior losses, without a stated ordinary profit percentage.',
    from.companyLossesTur,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { TUR: [5, 0, 2026, 5, 2026] }),
];
