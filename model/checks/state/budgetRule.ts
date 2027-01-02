import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const budgetRule: readonly Check[] = [
  check('range', 'no_second_source', 'researcher-2', '2026-12-30', 'Read once').own().of({
    'AND ARG ARM AUS AZE BDI BEN BFA BHS BWA CHE CHL CIV COL CPV CRI ECU GEO GNB HKG IDN IRN ISL ISR JAM JPN KAZ KHM LBR LKA MDV MEX MLI MNE MNG MUS MYS NAM NER NZL PAK PAN PER PRY RUS RWA SEN SGP SRB SSD TGO THA TKM TLS TZA UGA URY VNM XKX':
      'unread',
  }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    "The IMF's list of 2021 has rules on spending, revenue, debt for this country",
    from.imfFiscalRulesWb,
  )
    .own()
    .with(['value', 'off', 'year'], { ATG: { number: [1, 0, 2021] } }),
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
      ATG: { number: [1, 0, 2023, 1, 2026] },
      DMA: { number: [1, 0, 2023, 1, 2026] },
      GRD: { number: [1, 0, 2023, 1, 2026] },
      KNA: { number: [1, 0, 2023, 1, 2026] },
      LCA: { number: [1, 0, 2023, 1, 2026] },
      VCT: { number: [1, 0, 2023, 1, 2026] },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    "The IMF's list of 2021 has rules on spending, balance, debt for this country",
    from.imfFiscalRulesWb,
  )
    .own()
    .with(['value', 'off', 'year'], {
      AUT: { number: [1, 0, 2021] },
      BEL: { number: [1, 0, 2021] },
      BGR: { number: [1, 0, 2021] },
      CYP: { number: [1, 0, 2021] },
      CZE: { number: [1, 0, 2021] },
      DEU: { number: [1, 0, 2021] },
      DNK: { number: [1, 0, 2021] },
      ESP: { number: [1, 0, 2021] },
      EST: { number: [1, 0, 2021] },
      FIN: { number: [1, 0, 2021] },
      GRC: { number: [1, 0, 2021] },
      GRD: { number: [1, 0, 2021] },
      HRV: { number: [1, 0, 2021] },
      HUN: { number: [1, 0, 2021] },
      IRL: { number: [1, 0, 2021] },
      ITA: { number: [1, 0, 2021] },
      LTU: { number: [1, 0, 2021] },
      LUX: { number: [1, 0, 2021] },
      LVA: { number: [1, 0, 2021] },
      MLT: { number: [1, 0, 2021] },
      POL: { number: [1, 0, 2021] },
      PRT: { number: [1, 0, 2021] },
      ROU: { number: [1, 0, 2021] },
      SVK: { number: [1, 0, 2021] },
      SVN: { number: [1, 0, 2021] },
      SWE: { number: [1, 0, 2021] },
      VCT: { number: [1, 0, 2021] },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    "The IMF's list of 2021 has rules on spending, balance for this country",
    from.imfFiscalRulesWb,
  )
    .own()
    .with(['value', 'off', 'year'], { BRA: { number: [1, 0, 2021] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    "The IMF's list of 2021 has rules on balance, debt for this country",
    from.imfFiscalRulesWb,
  )
    .own()
    .with(['value', 'off', 'year'], {
      CAF: { number: [1, 0, 2021] },
      CMR: { number: [1, 0, 2021] },
      COG: { number: [1, 0, 2021] },
      DMA: { number: [1, 0, 2021] },
      GAB: { number: [1, 0, 2021] },
      GBR: { no_number: [1, 0, 2021] },
      GNQ: { number: [1, 0, 2021] },
      IND: { number: [1, 0, 2021] },
      TCD: { number: [1, 0, 2021] },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    "The IMF's list of 2021 has rules on spending, revenue, balance, debt for this country",
    from.imfFiscalRulesWb,
  )
    .own()
    .with(['value', 'off', 'year'], {
      FRA: { number: [1, 0, 2021] },
      NLD: { number: [1, 0, 2021] },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    "The IMF's list of 2021 has rules on revenue, balance, debt for this country",
    from.imfFiscalRulesWb,
  )
    .own()
    .with(['value', 'off', 'year'], { KEN: { number: [1, 0, 2021] } }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    "The IMF's list of 2021 has rules on debt for this country",
    from.imfFiscalRulesWb,
  )
    .own()
    .with(['value', 'off', 'year'], {
      KNA: { number: [1, 0, 2021] },
      LCA: { number: [1, 0, 2021] },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    "The IMF's list of 2021 has rules on balance for this country",
    from.imfFiscalRulesWb,
  )
    .own()
    .with(['value', 'off', 'year'], {
      NGA: { number: [1, 0, 2021] },
      NOR: { no_number: [1, 0, 2021] },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    "The IMF's list of 2021 has rules on spending for this country",
    from.imfFiscalRulesWb,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { no_number: [1, 0, 2021] } }),
  check(
    'second_source',
    'agrees',
    'lead',
    '2027-01-02',
    'The Act gives the dollar increase, Treasury the resulting level. Both support the classification only.',
    from.usaDebtIncrease2025,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { no_number: [1, 0, 2025] } }),
];
