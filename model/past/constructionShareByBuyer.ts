/** Share of all building that each kind of buyer pays for: new homes, repairs and improvements of homes, businesses, or the state: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_p5, DE, N111G and N112G, all kinds and O, P, Q, {year}',
  ).of({ DEU: { '2008.business': 0.27532, '2008.state': 0.16786 } }),
  ...past(
    'estimated',
    from.eurostatCrisisAccounts,
    'nama_10_a64_p5, DE, N111G and N112G, all kinds and O, P, Q, {year}',
    {
      note: 'All homes are published, split into new and repaired as today',
      method: method.crisisKinds,
    },
  ).of({ DEU: { '2008.homes_new': 0.31987, '2008.homes_renovation': 0.23694 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_p5, ES, N111G and N112G, all kinds and O, P, Q, {year}',
  ).of({ ESP: { '2007.business': 0.29653, '2007.state': 0.14019 } }),
  ...past(
    'estimated',
    from.eurostatCrisisAccounts,
    'nama_10_a64_p5, ES, N111G and N112G, all kinds and O, P, Q, {year}',
    {
      note: 'All homes are published, split into new and repaired as today',
      method: method.crisisKinds,
    },
  ).of({ ESP: { '2007.homes_new': 0.32335, '2007.homes_renovation': 0.23994 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_p5, EL, N111G and N112G, all kinds and O, P, Q, {year}',
  ).of({ GRC: { '2008.business': 0.25187, '2008.state': 0.15977 } }),
  ...past(
    'estimated',
    from.eurostatCrisisAccounts,
    'nama_10_a64_p5, EL, N111G and N112G, all kinds and O, P, Q, {year}',
    {
      note: 'All homes are published, split into new and repaired as today',
      method: method.crisisKinds,
    },
  ).of({ GRC: { '2008.homes_new': 0.33782, '2008.homes_renovation': 0.25054 } }),
];
export const checks: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between none and all; no second source for this year',
  )
    .own()
    .of({ 'DEU ESP GRC': every(4) }),
];
