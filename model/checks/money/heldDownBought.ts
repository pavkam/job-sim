import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const heldDownBought: readonly Check[] = [
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'Only for 2020 to the middle of 2022, which the bank publishes, beside the estimate of the IMF for the same time',
    from.snbPurchases,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { CHE: [0.07233, -19.5, 2022, 0.08988] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We took the mean of the 160 months again, for a year. The IMF guesses these amounts from the reserves. The bank itself gave none by month',
    from.imfInterventions,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    CHE: [0.10835999999999997, -0.03690036900371174, 2022, 0.1084, 2022],
  }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    "The IMF's estimate from the reserves also has the money from the European Union that the bank changed",
    from.imfInterventions,
  )
    .own()
    .with(['value', 'off', 'year'], { CZE: [0.1447, 22.2, 2017] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We took the mean of the {a} months again, for a year. These are amounts that the country published',
    from.imfInterventions,
  ).with(['value', 'off', 'year', 'saw', 'sawYear', 'a'], {
    CZE: [0.11842857142857144, 0.024131274131278246, 2017, 0.1184, 2017, 42],
    ISR: [0.03158241758241758, 0.007655422474939222, 2022, 0.03158, 2022, 91],
    JPN: [0.03, 0, 2011, 0.03, 2011, 15],
  }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    "The IMF's estimate from the reserves",
    from.imfInterventions,
  )
    .own()
    .with(['value', 'off', 'year'], { ISR: [0.02533, -19.8, 2022] }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The list of the finance ministry, day by day, against the GDP of 2010 and 2011',
    from.mofOperations,
  )
    .own()
    .with(['value', 'off', 'year'], { JPN: [0.02437, -18.8, 2011] }),
];
