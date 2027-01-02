import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const ruleLimits: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The words of the source were compared with the number. No second source was read',
  )
    .own()
    .of({
      'ATG DMA GRD KNA LCA VCT': 'union.debt',
      'AUT BEL BGR CYP CZE DNK ESP EST FIN FRA GRC HRV HUN IRL ITA LTU LUX LVA MLT NLD POL PRT SVK SVN':
        'union.debt_fall_high union.debt_fall union.deficit_cut',
      'CAF CMR COG GAB GNQ IND TCD': every(2),
      DEU: 'national.structural_deficit_regions union.debt_fall_high union.debt_fall union.deficit_cut',
      KEN: 'national.debt',
      NGA: 'national.deficit',
      ROU: 'national.freeze_pay national.freeze_social national.structural_deficit union.debt_fall_high union.debt_fall union.deficit_cut',
      SWE: 'national.debt national.structural_deficit union.debt_fall_high union.debt_fall union.deficit_cut',
    }),
  check(
    'second_source',
    'agrees',
    'lead',
    '2027-01-02',
    'Saint Lucia’s debt strategy, 7 July 2023, p. 9, and Antigua and Barbuda’s 2 March 2023 budget, published 6 March. ECCU public debt goal of 60% of GDP by 2035. A regional target for the stock of public debt. It puts no annual ceiling on national borrowing. Domestic rules apply separately.',
    from.atgBudget2023,
  )
    .own()
    .with(['value', 'off', 'year', 'saw', 'sawYear'], {
      ATG: { 'union.debt': [0.6, 0, 2023, 0.6, 2026] },
      DMA: { 'union.debt': [0.6, 0, 2023, 0.6, 2026] },
      GRD: { 'union.debt': [0.6, 0, 2023, 0.6, 2026] },
      KNA: { 'union.debt': [0.6, 0, 2023, 0.6, 2026] },
      LCA: { 'union.debt': [0.6, 0, 2023, 0.6, 2026] },
      VCT: { 'union.debt': [0.6, 0, 2023, 0.6, 2026] },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    '"government debt not exceeding 60 % of GDP"',
    from.eu20241263,
  )
    .own()
    .with(['value', 'off'], {
      AUT: { 'union.debt': [0.6, 0] },
      BEL: { 'union.debt': [0.6, 0] },
      BGR: { 'union.debt': [0.6, 0] },
      CYP: { 'union.debt': [0.6, 0] },
      CZE: { 'union.debt': [0.6, 0] },
      DEU: { 'union.debt': [0.6, 0] },
      DNK: { 'union.debt': [0.6, 0] },
      ESP: { 'union.debt': [0.6, 0] },
      EST: { 'union.debt': [0.6, 0] },
      FIN: { 'union.debt': [0.6, 0] },
      FRA: { 'union.debt': [0.6, 0] },
      GRC: { 'union.debt': [0.6, 0] },
      HRV: { 'union.debt': [0.6, 0] },
      HUN: { 'union.debt': [0.6, 0] },
      IRL: { 'union.debt': [0.6, 0] },
      ITA: { 'union.debt': [0.6, 0] },
      LTU: { 'union.debt': [0.6, 0] },
      LUX: { 'union.debt': [0.6, 0] },
      LVA: { 'union.debt': [0.6, 0] },
      MLT: { 'union.debt': [0.6, 0] },
      NLD: { 'union.debt': [0.6, 0] },
      POL: { 'union.debt': [0.6, 0] },
      PRT: { 'union.debt': [0.6, 0] },
      ROU: { 'union.debt': [0.6, 0] },
      SVK: { 'union.debt': [0.6, 0] },
      SVN: { 'union.debt': [0.6, 0] },
      SWE: { 'union.debt': [0.6, 0] },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    '"reference value of 3 % of the GDP"',
    from.eu20241264,
  )
    .own()
    .with(['value', 'off'], {
      AUT: { 'union.deficit': [0.03, 0] },
      BEL: { 'union.deficit': [0.03, 0] },
      BGR: { 'union.deficit': [0.03, 0] },
      CYP: { 'union.deficit': [0.03, 0] },
      CZE: { 'union.deficit': [0.03, 0] },
      DEU: { 'union.deficit': [0.03, 0] },
      DNK: { 'union.deficit': [0.03, 0] },
      ESP: { 'union.deficit': [0.03, 0] },
      EST: { 'union.deficit': [0.03, 0] },
      FIN: { 'union.deficit': [0.03, 0] },
      FRA: { 'union.deficit': [0.03, 0] },
      GRC: { 'union.deficit': [0.03, 0] },
      HRV: { 'union.deficit': [0.03, 0] },
      HUN: { 'union.deficit': [0.03, 0] },
      IRL: { 'union.deficit': [0.03, 0] },
      ITA: { 'union.deficit': [0.03, 0] },
      LTU: { 'union.deficit': [0.03, 0] },
      LUX: { 'union.deficit': [0.03, 0] },
      LVA: { 'union.deficit': [0.03, 0] },
      MLT: { 'union.deficit': [0.03, 0] },
      NLD: { 'union.deficit': [0.03, 0] },
      POL: { 'union.deficit': [0.03, 0] },
      PRT: { 'union.deficit': [0.03, 0] },
      ROU: { 'union.deficit': [0.03, 0] },
      SVK: { 'union.deficit': [0.03, 0] },
      SVN: { 'union.deficit': [0.03, 0] },
      SWE: { 'union.deficit': [0.03, 0] },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    '"wenn die Einnahmen aus Krediten 0,35 vom Hundert im Verhältnis zum nominalen Bruttoinlandsprodukt nicht überschreiten"',
    from.deuBasicLaw,
  )
    .own()
    .with(['value', 'off'], { DEU: { 'national.structural_deficit': [0.0035, 0] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    '"în situația depășirii pragului de 60% din PIB, Guvernul are obligația de a iniția un program de reducere a datoriei"',
    from.rouCeilings2026,
  )
    .own()
    .with(['value', 'off'], { ROU: { 'national.debt': [0.6, 0] } }),
];
