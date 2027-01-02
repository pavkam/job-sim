import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const reservesIn: readonly Check[] = [
  check(
    'total',
    'agrees',
    'researcher-1',
    '2026-12-29',
    'The six shares of 2026-Q3 add up to 1; COFER publishes no second count of reserves by currency',
    from.imfCofer,
  )
    .own()
    .with(['value', 'off'], {
      WLD: { other: [1, 0], CNY: [1, 0], EUR: [1, 0], GBP: [1, 0], JPY: [1, 0], USD: [1, 0] },
    }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'COFER AFXRA, SHRO_PT, 2026-Q3. The six shares reconcile to 100 percent before rounding. Gold excluded.',
    from.imfCofer,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    WLD: {
      other: [0.108339, 0, 2026, 0.108339, 2026],
      CNY: [0.0205988, 0, 2026, 0.0205988, 2026],
      EUR: [0.206032, 0, 2026, 0.206032, 2026],
      GBP: [0.0466803, 0, 2026, 0.0466803, 2026],
      JPY: [0.0550308, 0, 2026, 0.0550308, 2026],
      USD: [0.56332, 0, 2026, 0.56332, 2026],
    },
  }),
];
