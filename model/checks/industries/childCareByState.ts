import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const childCareByState: readonly Check[] = [
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'The same with what the state spends on child day care by Eurostat, {a}% of GDP. It agrees within a tenth',
    from.eurostatChildDayCare,
  )
    .own()
    .with(['value', 'off', 'year', 'a'], {
      BEL: [0.647, 0.5, 2021, 0.13],
      FRA: [0.867, 0.1, 2021, 0.57],
      HUN: [0.779, -0.5, 2021, 0.14],
      ISL: [0.961, 0.1, 2021, 1.02],
      ITA: [0.402, -6.6, 2021, 0.09],
      LTU: [0.841, 0.8, 2021, 0.16],
      LVA: [0.812, -2.2, 2021, 0.16],
      NLD: [0.607, 1.8, 2021, 0.39],
      SWE: [0.814, -1.5, 2021, 1.02],
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-31',
    'The same with what the state spends on child day care by Eurostat, {a}% of GDP. That can hold preschool too, which the OECD keeps apart',
    from.eurostatChildDayCare,
  )
    .own()
    .with(['value', 'off', 'year', 'a'], {
      DEU: [0.872, -35, 2021, 1.04],
      DNK: [0.645, -18.2, 2021, '1.20'],
      FIN: [0.819, -11.4, 2021, 1.15],
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-1',
    '2026-12-31',
    'The same with what the state spends on child day care by Eurostat, 0.01% of GDP. It is far less than the OECD has, and we did not find out why',
    from.eurostatChildDayCare,
  )
    .own()
    .with(['value', 'off', 'year'], { SVK: [0.155, 322.6, 2021] }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'Only what the part was taken from: all child care sold in 2021, billions of dollars, against the national accounts. For what the state pays we found no second figure of the same year',
    from.beaNipaAnnual,
  )
    .own()
    .with(['value', 'off', 'compared'], { USA: [62.6, -2.8, 60.9] }),
];
