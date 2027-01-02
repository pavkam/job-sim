import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const openByLaw: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The text itself, read twice by the same person',
  )
    .own()
    .of({ GBR: every(2), 'JPN MEX': 'health_carers', KEN: 'child_carers' }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The rules name unqualified staff as allowed. How many of them there may be is limited by the staff with a diploma. England only',
    from.gbrEarlyYears,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    GBR: { child_carers: [1, 0, 2026, 1, 2026] },
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The rule asks an employer for suitably qualified and competent staff and names no diploma. That anybody may begin is our reading, not its words. England only',
    from.gbrCareStaffing,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    GBR: { health_carers: [1, 0, 2026, 1, 2026] },
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The text says that people without a qualification may work in a care home. A short course follows within a year',
    from.jpnCareCourse,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    JPN: { health_carers: [1, 0, 2024, 1, 2024] },
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The policy paper says that private care of small children isn’t regulated. It describes what is, and sets no right',
    from.kenCarePolicy,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    KEN: { child_carers: [1, 0, 2025, 1, 2025] },
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The norm asks homes to train their staff, and lists no diploma that a carer must hold. That none is needed is our reading of its silence',
    from.mexCareNorm,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    MEX: { health_carers: [1, 0, 2012, 1, 2012] },
  }),
];
