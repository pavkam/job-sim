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
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    '2021. OECD PF3.1 care without preschool over this amount plus the household CP12401 basket. Removed imputed rent before applying the per mille weight.',
    from.oecdFamilyPf31,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    BEL: [0.65, 0, 2021, 0.65, 2021],
    DEU: [0.567, 0, 2021, 0.567, 2021],
    DNK: [0.528, 0, 2021, 0.528, 2021],
    FIN: [0.725, 0, 2021, 0.725, 2021],
    FRA: [0.867, 0, 2021, 0.867, 2021],
    HUN: [0.775, 0, 2021, 0.775, 2021],
    ISL: [0.962, 0, 2021, 0.962, 2021],
    ITA: [0.375, 0, 2021, 0.375, 2021],
    LTU: [0.847, 0, 2021, 0.847, 2021],
    LVA: [0.794, 0, 2021, 0.794, 2021],
    NLD: [0.618, 0, 2021, 0.618, 2021],
    SVK: [0.656, 0, 2021, 0.656, 2021],
    SWE: [0.802, 0, 2021, 0.802, 2021],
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
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    '2021. PF3.1 excluding preschool times BEA A191RC, divided by SAS plus nonemployer sales for NAICS 6244 in the same year, million dollars.',
    from.oecdFamilyPf31,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { USA: [0.233, 0, 2021, 0.233, 2021] }),
];
