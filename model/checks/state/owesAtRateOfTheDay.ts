import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const owesAtRateOfTheDay: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'We read no second source. The same table in reais gives 66.0 of 11,300 billion for one point, so 58.4%',
  )
    .own()
    .of({ BRA: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Read page 3 of the 30 November release. DBGG, October 2026. A one-point Selic cut for twelve months gives −0.49 GDP points against gross debt of 83.7%. DLSP has a different response.',
    from.bcbFiscal202611,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { BRA: [0.585, 0, 2026, 0.585, 2026] }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'We read no second source that leaves out bonds tied to prices',
  )
    .own()
    .of({ POL: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'September State Treasury report, page 9. Removed the 3.6 percentage points of inflation-linked debt from 27.2%.',
    from.plMfDebtNewsletter,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { POL: [0.236, 0, 2026, 0.236, 2026] }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'We read no second source. Fixed, floating and tied to prices add up to 100%, and it was 29.6% at the end of 2025',
  )
    .own()
    .of({ TUR: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'June public debt report, table on page 14, May 2026. Recalculated the share of floating central government debt in lira. The separate CPI line is excluded.',
    from.trDebtReport,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { TUR: [0.293, 0, 2026, 0.293, 2026] }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'We read no second source. Notes, bonds, bills and the rest add up to the total in the same table',
  )
    .own()
    .of({ USA: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'November MSPD. Floating rate notes over total public debt in the column held by the public. Neither agency holdings nor inflation-linked securities enter the numerator.',
    from.usTreasuryMspd,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { USA: [0.021, 0, 2026, 0.021, 2026] }),
];
