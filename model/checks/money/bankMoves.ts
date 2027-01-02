import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const bankMoves: readonly Check[] = [
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'The IMF files it in the same way',
    from.imfAr2026,
  )
    .own()
    .with(['year'], {
      BOL: { amount: [2026] },
      CHN: { both: [2026] },
      ETH: { rate: [2026] },
      SLB: { rate: [2026] },
    }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the text again. These words decide it: “regulará la cantidad de dinero”.',
    from.boliviaBankLaw,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { BOL: { amount: [1, 0, 2025, 1, 2025] } }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the text again. These words decide it: “the annual money supply, interest rate”. The text is from 2003, and the bank may act otherwise today.',
    from.chinaBankLaw,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { CHN: { both: [1, 0, 2003, 1, 2003] } }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the text again. These words decide it: “interest-rate-based framework”.',
    from.ethiopiaStatement202607,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { ETH: { rate: [1, 0, 2026, 1, 2026] } }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the text again. These words decide it: “This should help guide interest rates across the economy”.',
    from.solomonStance2026,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { SLB: { rate: [1, 0, 2026, 1, 2026] } }),
];
