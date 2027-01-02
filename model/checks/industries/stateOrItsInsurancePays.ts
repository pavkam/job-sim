import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const stateOrItsInsurancePays: readonly Check[] = [
  check(
    'total',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'All payers of each of the five branches add up to its total in the table',
  )
    .own()
    .with(['saw', 'sawYear'], { USA: { health: [0.467, 2024] } }),
  check(
    'total',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'What the state pays, added up, is all spending less what the five other payers give, within two million dollars for each service, in both years',
  )
    .own()
    .of({ USA: every(2) }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'CMS 2025 service totals less out-of-pocket, private insurance, worksite, private revenues and workers’ compensation. ${a} million of ${b} million. The same calculation gives {c}% in 2024. The service rows include people of all ages.',
    from.cmsHealthAccounts,
  ).with(['value', 'off', 'year', 'saw', 'sawYear', 'a', 'b', 'c'], {
    USA: {
      health: [
        0.46543040912413736, 0.09256110196502743, 2025, 0.465, 2025, 1668750, 3585391, 46.71,
      ],
      social_care: [0.709660584177368, -0.0478050454411183, 2025, 0.71, 2025, 417455, 588246, 70.8],
    },
  }),
  check(
    'range',
    'differs_explained',
    'researcher-2',
    '2026-12-31',
    'The same accounts, one edition before, printed by the commission that advises Congress. Not an independent source. It is lower because it mixes the smaller state programmes with private money, and we leave that mix out',
    from.macpacSpending,
  )
    .own()
    .with(['value', 'off', 'year', 'saw', 'sawYear'], {
      USA: { social_care: [0.632, 12, 2024, 0.708, 2024] },
    }),
];
