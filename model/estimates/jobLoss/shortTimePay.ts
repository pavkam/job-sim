/** What a worker on shorter hours gets for an hour without work, as a share of its pay. */
import { estimated, noneKnown, share } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses('share', from.missoc, '"This is based on the unemployment benefit"', {
  error: noneKnown,
  note: note.shortTimePay,
  method: method.shortTime,
});

export const shortTimePay = {
  USA: estimated(
    share(0.38),
    method.shortTime,
    from.lawUsa.at(
      '"the amount of unemployment compensation payable to any such employee is a pro rata portion of the unemployment compensation"',
      2026,
      note.shortTimePay,
    ),
  ),
  AUT: list.of(0.55, 2026),
  BEL: list.of(0.61, 2026, {
    at: '"60% of the reference salary"',
    note: 'As the unemployment benefit, which has a highest sum',
  }),
  BRA: estimated(
    share(0.6965),
    method.shortTime,
    from.lawBra.at('"valor da bolsa de qualificação profissional"', 2026, note.shortTimePay),
  ),
  CAN: estimated(
    share(0.46),
    method.shortTime,
    from.lawCan.at(
      '"The Work-Sharing benefit is 55% of normal earnings, capped at the EI maximum"',
      2026,
      'As the unemployment benefit, which has a highest sum',
    ),
  ),
  DNK: list.of(0.59, 2026, {
    at: '"Normal rate, which is reduced by the number of hours worked."',
    note: 'As the unemployment benefit, which has a highest sum',
  }),
  ESP: list.of(0.52, 2026, {
    at: '"the benefit paid is calculated in the same way as for full unemployment insurance benefits"',
    note: 'As the unemployment benefit, which has a highest sum',
  }),
  FIN: estimated(
    share(0.43),
    method.shortTime,
    from.ecShortTime.at(
      '"adjustment unemployment benefit set at a lower level than general unemployment benefits"',
      2026,
      note.shortTimePay,
    ),
  ),
  GRC: list.of(0.6, 2026, {
    at: '"DYPA grants the employees an extra 10% of the average salary"',
    note: 'Half from the company and a tenth from the state',
  }),
  IRL: list.of(0.28, 2026, {
    at: '"One fifth of the weekly Jobseeker’s Benefit rate for each day of unemployment"',
  }),
  ISL: list.of(0.62, 2026, { at: '"Proportional benefits."' }),
  ITA: list.of(0.4335, 2026, {
    at: '"up to a maximum amount of €1,322.05"',
    note: '80% of the pay, but at most 1,322.05 euros a month, against average pay of 36,594 euros a year (OECD)',
  }),
  KOR: estimated(
    share(0.6),
    method.shortTime,
    from.lawKor.at(
      '"근로자에게 지급한 금품의 2/3 지원"',
      2026,
      'We didn’t find the least that a company must pay in a text of the law that we could open. We take Japan’s 60%',
    ),
  ),
  NOR: estimated(
    share(0.6683),
    method.shortTime,
    from.lawNor.at(
      '"betale lønn til den permitterte i 15 arbeidsdager"',
      2026,
      'Full pay for 15 working days, then the unemployment benefit',
    ),
  ),
  SWE: estimated(
    share(0.6),
    method.shortTime,
    from.lawSwe.at(
      '"16 procent av ordinarie lön, om arbetstidsminskningen är 40 procent"',
      2026,
      'With 40% fewer hours people lose 16% of their pay',
    ),
  ),
} satisfies ByCountry;
