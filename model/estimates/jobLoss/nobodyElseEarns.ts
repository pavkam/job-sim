/** Of people at work, how many live where nobody else earns. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const nobodyElseEarns = {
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
} satisfies ByCountry;
