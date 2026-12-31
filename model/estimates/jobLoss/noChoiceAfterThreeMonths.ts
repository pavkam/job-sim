/** Of people at work, how many would have nothing to live on three months after their pay stopped: nobody else at home earns, and the money at the bank is gone. */
import { estimated, share, words } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const noChoiceAfterThreeMonths = {
  DEU: estimated(
    share({ level1: 0.198, level2: 0.155, level3: 0.105, level4: 0.0643 }),
    method.noChoiceAfterGermany,
    from.oecdWealth.at(
      'SH_LFA_B, PL_25 and PL_50, DEU 2021 and USA 2022',
      2021,
      words(
        'From ',
        { level1: '22.0%', level2: '18.2%', level3: '13.3%', level4: '8.9%' },
        ' in the United States',
      ),
    ),
  ).between(
    {
      level1: { low: 0.154, high: 0.307 },
      level2: { low: 0.121, high: 0.262 },
      level3: { low: 0.0848, high: 0.202 },
      level4: { low: 0.0515, high: 0.144 },
    },
    'Both ends of the American number, of who else earns here, and of the four years of savings that the OECD has for Germany, all at once',
  ),
  USA: estimated(
    share({ level1: 0.22, level2: 0.182, level3: 0.133, level4: 0.0888 }),
    method.noChoiceAfter,
    from.censusSipp2024.at(
      'pu2024.csv and pu2023.csv, weight WPFINWGT, TPEARN of the others at home, THVAL_BANK below 3 x RHPOV, TJB1_OCC by level',
      2023,
      words('Counted from ', {
        level1:
          '2,844 people, about 2022 and 2023. The error of the sample alone, 95%: 20.0% to 23.9%',
        level2:
          '10,668 people, about 2022 and 2023. The error of the sample alone, 95%: 17.3% to 19.2%',
        level3:
          '3,717 people, about 2022 and 2023. The error of the sample alone, 95%: 12.1% to 14.5%',
        level4:
          '9,456 people, about 2022 and 2023. The error of the sample alone, 95%: 8.2% to 9.6%',
      }),
    ),
  ).between(
    {
      level1: { low: 0.192, high: 0.251 },
      level2: { low: 0.159, high: 0.219 },
      level3: { low: 0.119, high: 0.174 },
      level4: { low: 0.0789, high: 0.129 },
    },
    'Low: only homes where what others get, such as a pension, does not reach the line of poverty either. High: a home needs twice the line of poverty',
  ),
} satisfies ByCountry;
