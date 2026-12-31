/** Of people at work, how many live where nobody else earns. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const nobodyElseEarns = {
  BRA: estimated(
    share({ level1: 0.341, level2: 0.338, level3: 0.332, level4: 0.334 }),
    method.nobodyElseEarnsIlo,
    from.iloHouseholdWork.at(
      'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, by way of other_earner_share',
      2024,
      '33.8% of all who work. By level as in the United States',
    ),
  ).between(
    {
      level1: { low: 0.295, high: 0.37 },
      level2: { low: 0.294, high: 0.367 },
      level3: { low: 0.288, high: 0.36 },
      level4: { low: 0.29, high: 0.363 },
    },
    'Low: in homes of more than two grown-ups somebody else always earns. High: the guess before we mend it',
  ),
  DEU: estimated(
    share({ level1: 0.348, level2: 0.345, level3: 0.339, level4: 0.341 }),
    method.nobodyElseEarnsGermany,
    from.eurostatLfstHomes.at(
      'lfst_hhindws and lfst_hhwhnpt, DE, 2025',
      2025,
      '34.5% of all who work. By level as in the United States, where the four hardly differ',
    ),
  ).between(
    {
      level1: { low: 0.325, high: 0.417 },
      level2: { low: 0.323, high: 0.415 },
      level3: { low: 0.317, high: 0.407 },
      level4: { low: 0.319, high: 0.41 },
    },
    'Low: in homes of several adults who are no couple, at least two earn. High: only one does wherever somebody there does not work',
  ),
  IND: estimated(
    share({ level1: 0.377, level2: 0.375, level3: 0.368, level4: 0.37 }),
    method.nobodyElseEarnsIlo,
    from.iloHouseholdWork.at(
      'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, by way of other_earner_share',
      2024,
      '37.5% of all who work. By level as in the United States',
    ),
  ).between(
    {
      level1: { low: 0.24, high: 0.409 },
      level2: { low: 0.239, high: 0.407 },
      level3: { low: 0.234, high: 0.399 },
      level4: { low: 0.236, high: 0.402 },
    },
    'Low: in homes of more than two grown-ups somebody else always earns. High: the guess before we mend it',
  ),
} satisfies ByCountry;
