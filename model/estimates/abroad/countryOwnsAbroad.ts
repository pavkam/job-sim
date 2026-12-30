/** What the country owns abroad at the end of the year, by kind. */
import { estimated, joined, ofGdp, words } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const countryOwnsAbroad = {
  KWT: joined(
    estimated(
      ofGdp({ all: 9.773 }),
      method.foreignReckoned,
      from.imfIipKinds.at(
        'IMF IIP, KWT, A_P, IIP, US dollars, 2025',
        2025,
        'Published are 157.7% of GDP, without the Kuwait Investment Authority. Shares and bonds are reckoned back from what they earned. The fund also stands in swf_assets_share_gdp: never add the two.',
      ),
    ),
    estimated(
      ofGdp({ shares: 6.915, bonds: 1.491 }),
      method.foreignReckoned,
      from.imfBopIncome.at(
        words(
          'IMF BOP, KWT, CD_T, ',
          { shares: 'P_F5_D4S,', bonds: 'P_F3_D41,' },
          ' US dollars, 2025, over the middle return',
        ),
        2025,
        words(
          'Earned ',
          {
            shares: '10.5% of GDP, at the middle return of 102 places, 1.5%. The published 7.1%',
            bonds: '4.3% of GDP, at the middle return of 115 places, 2.9%. The published 13.9%',
          },
          ' leave out the Kuwait Investment Authority. The fund also stands in swf_assets_share_gdp: never add the two.',
        ),
      ),
    ),
  ),
} satisfies ByCountry;
