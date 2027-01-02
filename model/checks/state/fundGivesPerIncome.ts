import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const fundGivesPerIncome: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Read once, by one person.',
  )
    .own()
    .of({ 'AZE GUY NOR': 'whole' }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the amounts again and worked it out. What went to the state budget in 2025 over what oil and gas brought in',
    from.sofaz2025,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    AZE: [1.410537389322346, -0.03278601542551218, 2025, 1.411, 2025],
  }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the amounts again and worked it out. What was taken out in 2024 over what was paid in',
    from.guyNrf2024,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    GUY: [0.6176108662128693, 0.0017594256588759905, 2024, 0.6176, 2024],
  }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'What happened in the first three months of 2026: 800 billion tenge out, 784 billion in. Ours is the plan for all of 2027.',
    from.kazTransfers,
  )
    .own()
    .with(['value', 'off', 'year'], { KAZ: [1.02, -12.3, 2026] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the amounts again and worked it out. Both transfers planned for 2027 over what oil companies are to pay in. It is a plan',
    from.kazPlan2027,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    KAZ: [1.1640211640211642, 0.0018182148766587858, 2027, 1.164, 2027],
  }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the amounts again and worked it out. What the budget of 2026 takes from the fund over what oil brings in. It is a plan',
    from.norBudget2026,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    NOR: [0.8674467676961443, 0.005391710415536544, 2026, 0.8674, 2026],
  }),
];
