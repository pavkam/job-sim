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
];
