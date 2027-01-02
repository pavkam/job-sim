/** Income tax on each further unit of pay within this step, one person without children. */
import { TAX_STEPS } from '../../kit/names';
import { estimated, noneKnown, share } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = ['s1', 's2', 's3', 's4', 's5', 's6'] as const;
const columns2 = ['s1', 's2', 's3', 's4', 's5', 's6', 's7'] as const;
const columns3 = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8'] as const;
const columns4 = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9'] as const;
const columns5 = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10'] as const;
const listOecdTaxSteps = guesses(
  'share',
  from.oecdTaxSteps,
  'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, {code}, {year}, over the average wage 108674',
  { error: noneKnown, note: note.incomeTaxRate2, method: method.taxStepsLaw },
);
const listOecdTaxStepsTaxStepsPaid = guesses(
  'share',
  from.oecdTaxSteps,
  'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, {code}, {year}, over the average wage 63054',
  { error: noneKnown, note: note.incomeTaxRate, method: method.taxStepsPaid },
);

export const incomeTaxTakes = {
  AUS: listOecdTaxSteps.of({ s1: 0, s2: 0.1632, s3: 0.306, s4: 0.3774, s5: 0.459 }, 2025),
  AUT: listOecdTaxStepsTaxStepsPaid.of(
    row(columns)([0, 0.1312, 0.2585, 0.288, 0.3584, 0.4084]),
    2025,
  ),
  BEL: listOecdTaxSteps.of({ s1: 0, s2: 0.25, s3: 0.4, s4: 0.45, s5: 0.5 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, BEL, 2025, over the average wage 62348',
  }),
  CAN: listOecdTaxStepsTaxStepsPaid.of(
    row(columns2)([0, 0.1944, 0.2884, 0.351, 0.4357, 0.4657, 0.5057]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, CAN, 2025, over the average wage 92401',
    },
  ),
  CHE: listOecdTaxStepsTaxStepsPaid.of(
    row(columns2)([0, 0.1105, 0.1793, 0.2186, 0.2619, 0.2839, 0.3069]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, CHE, 2025, over the average wage 100715',
    },
  ),
  CHL: listOecdTaxSteps.of(row(columns3)([0, 0.04, 0.08, 0.135, 0.23, 0.304, 0.35, 0.4]), 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, CHL, 2025, over the average wage 14201852',
  }),
  COL: listOecdTaxSteps.of(row(columns2)([0, 0.19, 0.28, 0.33, 0.35, 0.37, 0.39]), 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, COL, 2025, over the average wage 31542293',
  }),
  CRI: listOecdTaxSteps.of({ s1: 0, s2: 0.1, s3: 0.15, s4: 0.2, s5: 0.25 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, CRI, 2025, over the average wage 10340494',
  }),
  CYP: estimated(
    share(row(columns2)([0, 0.1771, 0.221375, 0.26565, 0.29205, 0.340725, 0.35])),
    method.taxLaws,
    from.taxLawCyp.at(
      'Income tax registration, allowance to 2025. 2025 employee declaration, Eurostat earnings examples and upper rate above €60,000; over average pay 34692, Eurostat earn_nt_net',
      2025,
      'The law taxes what is left after contributions: nothing up to €19,500, then 20%, 25%, 30% and 35% from €60,000. The steps count pay before contributions, so they also change at the ceilings of these. No other deductions. The higher allowance of 2026 is not in here',
    ),
  ),
  CZE: listOecdTaxSteps.of({ s1: 0, s2: 0.15, s3: 0.23 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, CZE, 2025, over the average wage 584744',
  }),
  DEU: listOecdTaxStepsTaxStepsPaid.of(
    row(columns)([0, 0.1726, 0.2662, 0.3597, 0.4519, 0.4835]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, DEU, 2025, over the average wage 66700',
    },
  ),
  DNK: listOecdTaxStepsTaxStepsPaid.of(
    { s1: 0, s2: 0.3403, s3: 0.411, s4: 0.4585, s5: 0.559 },
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, DNK, 2025, over the average wage 537071',
    },
  ),
  ESP: listOecdTaxStepsTaxStepsPaid.of(
    row(columns2)([0, 0.1658, 0.2658, 0.3029, 0.3458, 0.3858, 0.4058]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, ESP, 2025, over the average wage 32678',
    },
  ),
  EST: listOecdTaxStepsTaxStepsPaid.of({ s1: 0, s2: 0.2608, s3: 0.3687, s4: 0.2165 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, EST, 2025, over the average wage 25603',
  }),
  FIN: listOecdTaxStepsTaxStepsPaid.of(
    { s1: 0.131, s2: 0.3758, s3: 0.4098, s4: 0.4142, s5: 0.4392 },
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, FIN, 2025, over the average wage 55462',
    },
  ),
  FRA: listOecdTaxStepsTaxStepsPaid.of(
    row(columns2)([0, 0.1988, 0.2535, 0.3182, 0.3196, 0.4403, 0.4842]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, FRA, 2025, over the average wage 45964',
    },
  ),
  GBR: listOecdTaxSteps.of({ s1: 0, s2: 0.2, s3: 0.4, s4: 0.45 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, GBR, 2025, over the average wage 55983',
  }),
  GRC: listOecdTaxSteps.of(row(columns)([0, 0.09, 0.22, 0.28, 0.36, 0.44]), 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, GRC, 2025, over the average wage 26563',
  }),
  HUN: listOecdTaxSteps.of({ s1: 0.15 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, HUN, 2025, over the average wage 8455487',
  }),
  IRL: listOecdTaxStepsTaxStepsPaid.of(
    { s1: 0, s2: 0.1553, s3: 0.3935, s4: 0.4554, s5: 0.48 },
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, IRL, 2025, over the average wage 60258',
    },
  ),
  ISL: listOecdTaxSteps.of({ s1: 0, s2: 0.3149, s3: 0.3799, s4: 0.4629 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, ISL, 2025, over the average wage 12433527',
  }),
  ISR: listOecdTaxSteps.of(row(columns3)([0, 0.1, 0.14, 0.2, 0.31, 0.35, 0.47, 0.5]), 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, ISR, 2025, over the average wage 209735',
  }),
  ITA: listOecdTaxStepsTaxStepsPaid.of(
    { s1: 0, s2: 0.1381, s3: 0.3844, s4: 0.5102, s5: 0.4286 },
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, ITA, 2025, over the average wage 36594',
    },
  ),
  JPN: listOecdTaxStepsTaxStepsPaid.of(
    row(columns3)([0, 0.078, 0.1218, 0.1821, 0.2751, 0.3772, 0.4487, 0.4997]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, JPN, 2025, over the average wage 5703038',
    },
  ),
  KOR: listOecdTaxSteps.of(
    row(columns4)([0, 0.06, 0.15, 0.24, 0.35, 0.38, 0.4, 0.42, 0.45]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, KOR, 2025, over the average wage 56749797',
    },
  ),
  LTU: listOecdTaxStepsTaxStepsPaid.of(row(columns)([0, 0.2642, 0.298, 0.2237, 0.2, 0.32]), 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, LTU, 2025, over the average wage 28474',
  }),
  LUX: listOecdTaxStepsTaxStepsPaid.of(
    row(columns2)([0, 0.1826, 0.377, 0.3728, 0.3713, 0.382, 0.3927]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, LUX, 2025, over the average wage 77844',
    },
  ),
  LVA: listOecdTaxSteps.of({ s1: 0, s2: 0.255, s3: 0.33 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, LVA, 2025, over the average wage 21321',
  }),
  MEX: listOecdTaxSteps.of(
    row(TAX_STEPS)([0, 0.0192, 0.064, 0.1088, 0.16, 0.1792, 0.2136, 0.2352, 0.3, 0.32, 0.34, 0.35]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, MEX, 2025, over the average wage 219608',
    },
  ),
  NLD: listOecdTaxSteps.of({ s1: 0, s2: 0.0817, s3: 0.3748, s4: 0.495 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, NLD, 2025, over the average wage 69028',
  }),
  NOR: listOecdTaxStepsTaxStepsPaid.of(
    row(columns)([0, 0.2519, 0.2983, 0.371, 0.387, 0.397]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, NOR, 2025, over the average wage 801695',
    },
  ),
  NZL: listOecdTaxSteps.of({ s1: 0.105, s2: 0.175, s3: 0.3, s4: 0.33, s5: 0.39 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, NZL, 2025, over the average wage 83073',
  }),
  POL: listOecdTaxStepsTaxStepsPaid.of({ s1: 0, s2: 0.0892, s3: 0.1035, s4: 0.267 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, POL, 2025, over the average wage 105738',
  }),
  PRT: listOecdTaxSteps.of(
    row(columns5)([0, 0.1281, 0.164, 0.2204, 0.2501, 0.3218, 0.3577, 0.4418, 0.4571, 0.492]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, PRT, 2025, over the average wage 24254',
    },
  ),
  ROU: estimated(
    share({ s1: 0, s2: 0.065, s3: 0.1055, s4: 0.065 }),
    method.taxLaws,
    from.taxLawRou.at(
      'tax_law_rou, art. 78, 138, 156 and 220^3; tax_law_rou_free, art. 77; tax_law_rou_minimum, preamble; over average pay 119616',
      2025,
      'By law 10% of what is left after contributions of 35%, so 6.5% of pay. 20% of the minimum wage stays free of tax up to that wage and shrinks to nothing within the next 2,000 lei a month. There one more leu is taxed higher, which is why the rate goes up and down again. The 300 lei free of tax at exactly the minimum wage are left out',
    ),
  ),
  SVK: listOecdTaxSteps.of({ s1: 0, s2: 0.19, s3: 0.25 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, SVK, 2025, over the average wage 19590',
  }),
  SVN: listOecdTaxStepsTaxStepsPaid.of(
    row(columns)([0, 0.1112, 0.2012, 0.2433, 0.3033, 0.4133]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, SVN, 2025, over the average wage 30135',
    },
  ),
  SWE: listOecdTaxStepsTaxStepsPaid.of(
    { s1: 0, s2: 0.1321, s3: 0.2181, s4: 0.395, s5: 0.5241 },
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, SWE, 2025, over the average wage 557053',
    },
  ),
  TUR: listOecdTaxSteps.of(row(columns)([0, 0.1511, 0.2015, 0.272, 0.3527, 0.403]), 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, TUR, 2025, over the average wage 833120',
  }),
  USA: listOecdTaxSteps.of(
    row(columns3)([0, 0.1665, 0.1865, 0.2865, 0.3065, 0.3865, 0.4165, 0.4365]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, USA, 2025, over the average wage 73520',
    },
  ),
  ZAF: estimated(
    share(row(columns3)([0, 0.18, 0.26, 0.31, 0.36, 0.39, 0.41, 0.45])),
    method.taxLaws,
    from.taxLawZaf.at(
      'Act 3 of 2026, schedule I, paragraph 1, p. 12. Primary rebate in the 2025 budget guide. Annual reference pay R351336',
      2025,
      'One employee below 65. The primary rebate of R17235 leaves the first R95750 free. No medical credits, retirement deductions or other income.',
    ),
  ),
} satisfies ByCountry;
