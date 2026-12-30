/** Contributions that the company owes for an hour without work, as a share of the pay for it: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'estimated',
    from.ecShortTime,
    '"Employers pay SSC for pensions and health insurance on 80%of forgone earnings"',
    {
      note: 'The same share of the pay as today, with the rates of 2026',
      method: method.shortTime,
    },
  ).of({ DEU: { 2008: 0.3176 } }),
  ...past(
    'estimated',
    from.ecShortTime,
    '"SSC reimbursed to employers by PES at 50% in the first 6 months of STW"',
    {
      note: 'Half of the contributions, with the rates of 2026. From the seventh month the state paid all of them, so this is at most',
      method: method.shortTime,
    },
  ).of({ DEU: { 2009: 0.1588 } }),
  ...past(
    'estimated',
    from.ecShortTime,
    '"in Spain the employer and the state pay pensions and sickness insurance contributions also for inactive periods of work"',
    { note: 'All contributions of the company, so this is at most', method: method.shortTime },
  ).of({ ESP: { 2008: 0.3057 } }),
];
export const checks: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Within what laws allow; no second source for this year',
  )
    .own()
    .of({ DEU: every(2), ESP: '2008' }),
];
