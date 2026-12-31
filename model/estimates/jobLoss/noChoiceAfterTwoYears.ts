/** Of people at work, how many would have nothing to live on two years after their pay stopped: nobody else at home earns, and the money at the bank is gone. */
import { estimated, share, words } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const noChoiceAfterTwoYears = {
  DEU: estimated(
    share({ level1: 0.298, level2: 0.276, level3: 0.251, level4: 0.206 }),
    method.noChoiceAfterGermany,
    from.oecdWealth.at(
      'SH_LFA_B, PL_25 and PL_50, DEU 2021 and USA 2022',
      2021,
      words(
        'From ',
        { level1: '29.2%', level2: '27.6%', level3: '25.6%', level4: '22.1%' },
        ' in the United States',
      ),
    ),
  ).between(
    {
      level1: { low: 0.216, high: 0.388 },
      level2: { low: 0.202, high: 0.379 },
      level3: { low: 0.19, high: 0.352 },
      level4: { low: 0.159, high: 0.324 },
    },
    'Both ends of the American number, of who else earns here, and of the four years of savings that the OECD has for Germany, all at once',
  ),
  USA: estimated(
    share({ level1: 0.292, level2: 0.276, level3: 0.256, level4: 0.221 }),
    method.noChoiceAfter,
    from.censusSipp2024.at(
      'pu2024.csv and pu2023.csv, weight WPFINWGT, TPEARN of the others at home, THVAL_BANK below 24 x RHPOV, TJB1_OCC by level',
      2023,
      words('Counted from ', {
        level1:
          '2,844 people, about 2022 and 2023. The error of the sample alone, 95%: 26.9% to 31.4%',
        level2:
          '10,668 people, about 2022 and 2023. The error of the sample alone, 95%: 26.4% to 28.7%',
        level3:
          '3,717 people, about 2022 and 2023. The error of the sample alone, 95%: 23.9% to 27.2%',
        level4:
          '9,456 people, about 2022 and 2023. The error of the sample alone, 95%: 21.0% to 23.2%',
      }),
    ),
  ).between(
    {
      level1: { low: 0.242, high: 0.303 },
      level2: { low: 0.23, high: 0.297 },
      level3: { low: 0.218, high: 0.278 },
      level4: { low: 0.19, high: 0.259 },
    },
    'Low: only homes where what others get, such as a pension, does not reach the line of poverty either. High: a home needs twice the line of poverty',
  ),
} satisfies ByCountry;
