import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const fromResources: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'SAMA Financial Stability Report 2026: non-oil revenues constituted 45.4 percent of total revenue in 2025, so oil 54.6%',
  ).of({ SAU: 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Strategic Gears budget report 2026: non-oil revenues estimated at 46% of the budget in 2025, an estimate made before the year closed',
    from.sgBudget2026,
  ).with(['value', 'off'], { SAU: [0.54, -1.1] }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'CBN economic reports: non-oil 65.30% of gross federation earnings in Q1 2025 (oil 0.347), non-oil 59.77% in Q4 2025 (oil 0.402); matches the quarters in the note',
  ).of({ NGA: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'Only CBN reports were read. NEITI 2023 is an older year and gives no share of federation revenue in its text; the CBN Q4 2024 figure (27.7%) is another year',
  ).of({ NGA: 'whole' }),
];
