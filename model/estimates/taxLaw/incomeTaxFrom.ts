/** From which pay on this step of income tax holds, against the average pay of a full-time employee. */
import { TAX_STEPS } from '../../kit/names';
import { estimated, noneKnown, ratio } from '../../kit/number';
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
  'ratio',
  from.oecdTaxSteps,
  'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, {code}, {year}, over the average wage 108674',
  { error: noneKnown, note: note.incomeTaxFrom2, method: method.taxStepsLaw },
);
const listOecdTaxStepsTaxStepsPaid = guesses(
  'ratio',
  from.oecdTaxSteps,
  'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, {code}, {year}, over the average wage 63054',
  { error: noneKnown, note: note.incomeTaxFrom, method: method.taxStepsPaid },
);

export const incomeTaxFrom = {
  AUS: listOecdTaxSteps.of({ s1: 0, s2: 0.1162, s3: 0.3628, s4: 1.191, s5: 1.6971 }, 2025),
  AUT: listOecdTaxStepsTaxStepsPaid.of(row(columns)([0, 0.2111, 0.67, 1, 1.33, 15.8594]), 2025),
  BEL: listOecdTaxSteps.of({ s1: 0, s2: 0.2936, s3: 0.5553, s4: 0.7555, s5: 1.093 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, BEL, 2025, over the average wage 62348',
  }),
  CAN: listOecdTaxStepsTaxStepsPaid.of(
    row(columns2)([0, 0.1905, 0.67, 1, 1.33, 1.9251, 2.7426]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, CAN, 2025, over the average wage 92401',
    },
  ),
  CHE: listOecdTaxStepsTaxStepsPaid.of(
    row(columns2)([0, 0.1509, 0.67, 1, 1.33, 1.8359, 7.8767]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, CHE, 2025, over the average wage 100715',
    },
  ),
  CHL: listOecdTaxSteps.of(
    row(columns3)([0, 0.9721, 1.9311, 3.0935, 4.2559, 5.4184, 7.162, 18.2049]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, CHL, 2025, over the average wage 14201852',
    },
  ),
  COL: listOecdTaxSteps.of(
    row(columns2)([0, 1.7209, 2.684, 6.4731, 13.6882, 29.9499, 48.9428]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, COL, 2025, over the average wage 31542293',
    },
  ),
  CRI: listOecdTaxSteps.of({ s1: 0, s2: 1.07, s3: 1.569, s4: 2.7538, s5: 5.5065 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, CRI, 2025, over the average wage 10340494',
  }),
  CYP: estimated(
    ratio(row(columns2)([0, 0.63477, 0.911465, 1.18165, 1.920097, 1.950153, 5.188516])),
    method.taxLaws,
    from.taxLawCyp.at(
      'Income tax registration, allowance to 2025. 2025 employee declaration, Eurostat earnings examples and upper rate above €60,000; over average pay 34692, Eurostat earn_nt_net',
      2025,
      'The law taxes what is left after contributions: nothing up to €19,500, then 20%, 25%, 30% and 35% from €60,000. The steps count pay before contributions, so they also change at the ceilings of these. No other deductions. The higher allowance of 2026 is not in here',
    ),
  ),
  CZE: listOecdTaxSteps.of({ s1: 0, s2: 0.3516, s3: 4.1733 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, CZE, 2025, over the average wage 584744',
  }),
  DEU: listOecdTaxStepsTaxStepsPaid.of(row(columns)([0, 0.1813, 0.67, 1, 1.33, 4.1653]), 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, DEU, 2025, over the average wage 66700',
  }),
  DNK: listOecdTaxStepsTaxStepsPaid.of({ s1: 0, s2: 0.0303, s3: 0.67, s4: 1, s5: 1.33 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, DNK, 2025, over the average wage 537071',
  }),
  ESP: listOecdTaxStepsTaxStepsPaid.of(
    row(columns2)([0, 0.1698, 0.67, 1, 1.33, 2.0059, 9.3502]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, ESP, 2025, over the average wage 32678',
    },
  ),
  EST: listOecdTaxStepsTaxStepsPaid.of({ s1: 0, s2: 0.3065, s3: 0.67, s4: 1 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, EST, 2025, over the average wage 25603',
  }),
  FIN: listOecdTaxStepsTaxStepsPaid.of({ s1: 0, s2: 0.67, s3: 1, s4: 1.33, s5: 2.7045 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, FIN, 2025, over the average wage 55462',
  }),
  FRA: listOecdTaxStepsTaxStepsPaid.of(
    row(columns2)([0, 0.2524, 0.67, 1, 1.33, 1.8401, 3.9578]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, FRA, 2025, over the average wage 45964',
    },
  ),
  GBR: listOecdTaxSteps.of({ s1: 0, s2: 0.2245, s3: 0.898, s4: 2.4599 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, GBR, 2025, over the average wage 55983',
  }),
  GRC: listOecdTaxSteps.of(row(columns)([0, 0.2086, 0.585, 0.9615, 1.338, 1.7144]), 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, GRC, 2025, over the average wage 26563',
  }),
  HUN: listOecdTaxSteps.of({ s1: 0 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, HUN, 2025, over the average wage 8455487',
  }),
  IRL: listOecdTaxStepsTaxStepsPaid.of({ s1: 0, s2: 0.1537, s3: 0.67, s4: 1, s5: 1.33 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, IRL, 2025, over the average wage 60258',
  }),
  ISL: listOecdTaxSteps.of({ s1: 0, s2: 0.21, s3: 0.6655, s4: 1.4889 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, ISL, 2025, over the average wage 12433527',
  }),
  ISR: listOecdTaxSteps.of(
    row(columns3)([0, 0.114, 0.5151, 0.6896, 1.038, 1.3979, 2.7853, 3.5543]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, ISR, 2025, over the average wage 209735',
    },
  ),
  ITA: listOecdTaxStepsTaxStepsPaid.of({ s1: 0, s2: 0.2029, s3: 0.67, s4: 1, s5: 1.33 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, ITA, 2025, over the average wage 36594',
  }),
  JPN: listOecdTaxStepsTaxStepsPaid.of(
    row(columns3)([0, 0.1666, 0.67, 1, 1.33, 1.7447, 3.3228, 7.1804]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, JPN, 2025, over the average wage 5703038',
    },
  ),
  KOR: listOecdTaxSteps.of(
    row(columns4)([0, 0.3766, 0.6233, 1.2577, 1.9273, 3.0198, 5.663, 9.1872, 17.9978]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, KOR, 2025, over the average wage 56749797',
    },
  ),
  LTU: listOecdTaxStepsTaxStepsPaid.of(row(columns)([0, 0.3148, 0.67, 1, 1.33, 4.7587]), 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, LTU, 2025, over the average wage 28474',
  }),
  LUX: listOecdTaxStepsTaxStepsPaid.of(
    row(columns2)([0, 0.2731, 0.67, 1, 1.33, 2.2761, 3.0303]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, LUX, 2025, over the average wage 77844',
    },
  ),
  LVA: listOecdTaxSteps.of({ s1: 0, s2: 0.392, s3: 5.3309 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, LVA, 2025, over the average wage 21321',
  }),
  MEX: listOecdTaxSteps.of(
    row(TAX_STEPS)([
      0, 0.0232, 0.0639, 0.3692, 0.6312, 0.73, 0.8695, 1.73, 2.7134, 5.1593, 6.8713, 20.5675,
    ]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, MEX, 2025, over the average wage 219608',
    },
  ),
  NLD: listOecdTaxSteps.of({ s1: 0, s2: 0.0884, s3: 0.6452, s4: 1.2012 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, NLD, 2025, over the average wage 69028',
  }),
  NOR: listOecdTaxStepsTaxStepsPaid.of(row(columns)([0, 0.2502, 0.67, 1, 1.33, 2.0099]), 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, NOR, 2025, over the average wage 801695',
  }),
  NZL: listOecdTaxSteps.of({ s1: 0, s2: 0.1878, s3: 0.644, s4: 0.9401, s5: 2.1668 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, NZL, 2025, over the average wage 83073',
  }),
  POL: listOecdTaxStepsTaxStepsPaid.of({ s1: 0, s2: 0.3121, s3: 0.67, s4: 1.33 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, POL, 2025, over the average wage 105738',
  }),
  PRT: listOecdTaxSteps.of(
    row(columns5)([0, 0.1979, 0.5302, 0.6993, 0.9084, 1.1176, 1.3688, 1.9143, 2.0527, 3.6487]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, PRT, 2025, over the average wage 24254',
    },
  ),
  ROU: estimated(
    ratio({ s1: 0, s2: 0.125, s3: 0.4063, s4: 0.6069 }),
    method.taxLaws,
    from.taxLawRou.at(
      'tax_law_rou, art. 78, 138, 156 and 220^3; tax_law_rou_free, art. 77; tax_law_rou_minimum, preamble; over average pay 119616',
      2025,
      'By law 10% of what is left after contributions of 35%, so 6.5% of pay. 20% of the minimum wage stays free of tax up to that wage and shrinks to nothing within the next 2,000 lei a month. There one more leu is taxed higher, which is why the rate goes up and down again. The 300 lei free of tax at exactly the minimum wage are left out',
    ),
  ),
  SVK: listOecdTaxSteps.of({ s1: 0, s2: 0.4277, s3: 2.9004 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, SVK, 2025, over the average wage 19590',
  }),
  SVN: listOecdTaxStepsTaxStepsPaid.of(
    row(columns)([0, 0.1745, 0.67, 1.33, 1.9724, 2.7634]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, SVN, 2025, over the average wage 30135',
    },
  ),
  SWE: listOecdTaxStepsTaxStepsPaid.of({ s1: 0, s2: 0.0311, s3: 0.67, s4: 1, s5: 1.33 }, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, SWE, 2025, over the average wage 557053',
  }),
  TUR: listOecdTaxSteps.of(row(columns)([0, 0.3371, 0.5268, 0.7332, 1.7775, 5.4984]), 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, TUR, 2025, over the average wage 833120',
  }),
  USA: listOecdTaxSteps.of(
    row(columns3)([0, 0.1769, 0.3391, 0.8362, 1.5826, 2.8605, 3.5845, 8.6963]),
    2025,
    {
      at: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG with DF_PIT_AV, USA, 2025, over the average wage 73520',
    },
  ),
  ZAF: estimated(
    ratio(row(columns3)([0, 0.272531, 0.674853, 1.054546, 1.459571, 1.915545, 2.441822, 5.171688])),
    method.taxLaws,
    from.taxLawZaf.at(
      'Act 3 of 2026, schedule I, paragraph 1, p. 12. Primary rebate in the 2025 budget guide. Annual reference pay R351336',
      2025,
      'One employee below 65. The primary rebate of R17235 leaves the first R95750 free. No medical credits, retirement deductions or other income.',
    ),
  ),
} satisfies ByCountry;
