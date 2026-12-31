/** Of people at work, how many would have nothing to live on one month after their pay stopped: nobody else at home earns, and the money at the bank is gone. */
import { estimated, share, words } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const noChoiceAfterMonth = {
  DEU: estimated(
    share({ level1: 0.149, level2: 0.103, level3: 0.0618, level4: 0.0318 }),
    method.noChoiceAfterGermany,
    from.oecdWealth.at(
      'SH_LFA_B, PL_25 and PL_50, DEU 2021 and USA 2022',
      2021,
      words(
        'From ',
        { level1: '17.7%', level2: '13.1%', level3: '8.6%', level4: '4.9%' },
        ' in the United States',
      ),
    ),
  ).between(
    {
      level1: { low: 0.121, high: 0.245 },
      level2: { low: 0.0818, high: 0.188 },
      level3: { low: 0.0498, high: 0.13 },
      level4: { low: 0.0261, high: 0.0778 },
    },
    'Both ends of the American number, of who else earns here, and of the four years of savings that the OECD has for Germany, all at once',
  ),
  USA: estimated(
    share({ level1: 0.177, level2: 0.131, level3: 0.0858, level4: 0.0489 }),
    method.noChoiceAfter,
    from.censusSipp2024.at(
      'pu2024.csv and pu2023.csv, weight WPFINWGT, TPEARN of the others at home, THVAL_BANK below 1 x RHPOV, TJB1_OCC by level',
      2023,
      words('Counted from ', {
        level1:
          '2,844 people, about 2022 and 2023. The error of the sample alone, 95%: 15.8% to 19.5%',
        level2:
          '10,668 people, about 2022 and 2023. The error of the sample alone, 95%: 12.3% to 14.0%',
        level3:
          '3,717 people, about 2022 and 2023. The error of the sample alone, 95%: 7.6% to 9.6%',
        level4:
          '9,456 people, about 2022 and 2023. The error of the sample alone, 95%: 4.4% to 5.4%',
      }),
    ),
  ).between(
    {
      level1: { low: 0.159, high: 0.207 },
      level2: { low: 0.116, high: 0.164 },
      level3: { low: 0.0766, high: 0.118 },
      level4: { low: 0.0443, high: 0.0738 },
    },
    'Low: only homes where what others get, such as a pension, does not reach the line of poverty either. High: a home needs twice the line of poverty',
  ),
} satisfies ByCountry;
