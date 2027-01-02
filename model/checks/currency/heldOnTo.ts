import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const heldOnTo: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'No second source was read.',
  )
    .own()
    .of({
      BRN: 'SGD',
      'BTN NPL': 'INR',
      'KIR NRU TUV': 'AUD',
      LIE: 'CHF',
      'LSO NAM SWZ': 'ZAR',
      MAC: 'HKD',
    }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We set the two prices of the dollar against each other again. In {a} months one unit cost {b} of its own money and was never more than {c}% away from that',
    from.imfErAnchor,
  ).with(['value', 'off', 'year', 'saw', 'sawYear', 'a', 'b', 'c'], {
    BRN: { SGD: [1, 0, 2026, 1, 2026, 35, 1, 0.2] },
    BTN: { INR: [1, 0, 2026, 1, 2026, 35, 1, 0] },
    KIR: { AUD: [1, 0, 2026, 1, 2026, 34, 1, 0] },
    LIE: { CHF: [1, 0, 2026, 1, 2026, 35, 1, 0] },
    LSO: { ZAR: [1, 0, 2026, 1, 2026, 34, 1, 0] },
    MAC: { HKD: [1, 0, 2026, 1, 2026, 33, 1.03, 0.04] },
    NAM: { ZAR: [1, 0, 2026, 1, 2026, 34, 1, 0] },
    NPL: { INR: [1, 0, 2026, 1, 2026, 31, 1.597, 1.42] },
    NRU: { AUD: [1, 0, 2026, 1, 2026, 34, 1, 0] },
    SWZ: { ZAR: [1, 0, 2026, 1, 2026, 34, 1, 0] },
    TUV: { AUD: [1, 0, 2026, 1, 2026, 34, 1, 0] },
  }),
];
