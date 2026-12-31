/** Of people at work, how many would have nothing to live on a year after their pay stopped: nobody else at home earns, and the money at the bank is gone. */
import { estimated, share, words } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const noChoiceAfterAYear = {
  DEU: estimated(
    share({ level1: 0.277, level2: 0.241, level3: 0.2, level4: 0.155 }),
    method.noChoiceAfterGermany,
    from.oecdWealth.at(
      'SH_LFA_B, PL_25 and PL_50, DEU 2021 and USA 2022',
      2021,
      words(
        'From ',
        { level1: '27.7%', level2: '25.0%', level3: '21.6%', level4: '17.6%' },
        ' in the United States',
      ),
    ),
  ).between(
    {
      level1: { low: 0.206, high: 0.371 },
      level2: { low: 0.182, high: 0.348 },
      level3: { low: 0.158, high: 0.32 },
      level4: { low: 0.121, high: 0.271 },
    },
    'Both ends of the American number, of who else earns here, and of the four years of savings that the OECD has for Germany, all at once',
  ),
  USA: estimated(
    share({ level1: 0.277, level2: 0.25, level3: 0.216, level4: 0.176 }),
    method.noChoiceAfter,
    from.censusSipp2024.at(
      'pu2024.csv and pu2023.csv, weight WPFINWGT, TPEARN of the others at home, THVAL_BANK below 12 x RHPOV, TJB1_OCC by level',
      2023,
      words('Counted from ', {
        level1:
          '2,844 people, about 2022 and 2023. The error of the sample alone, 95%: 25.5% to 29.8%',
        level2:
          '10,668 people, about 2022 and 2023. The error of the sample alone, 95%: 23.9% to 26.0%',
        level3:
          '3,717 people, about 2022 and 2023. The error of the sample alone, 95%: 20.1% to 23.1%',
        level4:
          '9,456 people, about 2022 and 2023. The error of the sample alone, 95%: 16.6% to 18.6%',
      }),
    ),
  ).between(
    {
      level1: { low: 0.234, high: 0.292 },
      level2: { low: 0.212, high: 0.276 },
      level3: { low: 0.189, high: 0.256 },
      level4: { low: 0.152, high: 0.221 },
    },
    'Low: only homes where what others get, such as a pension, does not reach the line of poverty either. High: a home needs twice the line of poverty',
  ),
} satisfies ByCountry;
