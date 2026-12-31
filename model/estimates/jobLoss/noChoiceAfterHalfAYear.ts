/** Of people at work, how many would have nothing to live on half a year after their pay stopped: nobody else at home earns, and the money at the bank is gone. */
import { estimated, share, words } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const noChoiceAfterHalfAYear = {
  DEU: estimated(
    share({ level1: 0.242, level2: 0.203, level3: 0.153, level4: 0.106 }),
    method.noChoiceAfterGermany,
    from.oecdWealth.at(
      'SH_LFA_B, PL_25 and PL_50, DEU 2021 and USA 2022',
      2021,
      words(
        'From ',
        { level1: '25.1%', level2: '21.9%', level3: '17.4%', level4: '12.9%' },
        ' in the United States',
      ),
    ),
  ).between(
    {
      level1: { low: 0.185, high: 0.349 },
      level2: { low: 0.157, high: 0.31 },
      level3: { low: 0.122, high: 0.264 },
      level4: { low: 0.0837, high: 0.21 },
    },
    'Both ends of the American number, of who else earns here, and of the four years of savings that the OECD has for Germany, all at once',
  ),
  USA: estimated(
    share({ level1: 0.251, level2: 0.219, level3: 0.174, level4: 0.129 }),
    method.noChoiceAfter,
    from.censusSipp2024.at(
      'pu2024.csv and pu2023.csv, weight WPFINWGT, TPEARN of the others at home, THVAL_BANK below 6 x RHPOV, TJB1_OCC by level',
      2023,
      words('Counted from ', {
        level1:
          '2,844 people, about 2022 and 2023. The error of the sample alone, 95%: 23.0% to 27.2%',
        level2:
          '10,668 people, about 2022 and 2023. The error of the sample alone, 95%: 20.8% to 22.9%',
        level3:
          '3,717 people, about 2022 and 2023. The error of the sample alone, 95%: 16.0% to 18.9%',
        level4:
          '9,456 people, about 2022 and 2023. The error of the sample alone, 95%: 12.0% to 13.7%',
      }),
    ),
  ).between(
    {
      level1: { low: 0.215, high: 0.277 },
      level2: { low: 0.189, high: 0.25 },
      level3: { low: 0.153, high: 0.216 },
      level4: { low: 0.112, high: 0.176 },
    },
    'Low: only homes where what others get, such as a pension, does not reach the line of poverty either. High: a home needs twice the line of poverty',
  ),
} satisfies ByCountry;
