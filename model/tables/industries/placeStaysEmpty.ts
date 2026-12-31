/** Months that a place in this kind of business stays empty until somebody starts there. */
import { measured, months, words } from '../../kit/number';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;

export const placeStaysEmpty = {
  CAN: measured(
    months(
      row(columns)([
        1.77, 1.77, 1.77, 1.77, 1.77, 1.38, 1.36, 1.36, 1.78, 1.78, 1.87, 1.87, 1.17, 1.96, 1.96,
        1.96, 1.36, 1.36, 2.13, 0.927, 0.897, 2.51, 2.51, 1.17, 1.86,
      ]),
    ),
    from.statcanOpenPlaces.at(
      words(
        '',
        {
          construction:
            'Construction: table 14-10-0372, series v1212389415, over a third of table 14-10-0054, series v2085345; mean of 132',
          'wholesale retail':
            'Wholesale and retail trade: table 14-10-0372, series v1212389421 + v1212389424, over a third of table 14-10-0054, series v2085372; mean of 133',
          'transport logistics':
            'Transportation and warehousing: table 14-10-0372, series v1212389427, over a third of table 14-10-0054, series v2085381; mean of 133',
          'hotels food_service':
            'Accommodation and food services: table 14-10-0372, series v1212389457, over a third of table 14-10-0054, series v2085435; mean of 133',
          'info_comms arts_sport':
            'Information, culture and recreation: table 14-10-0372, series v1212389430 + v1212389454, over a third of table 14-10-0054, series v2085426; mean of 133',
          'banking insurance real_estate':
            'Finance, insurance, real estate, rental and leasing: table 14-10-0372, series v1212389433 + v1212389436, over a third of table 14-10-0054, series v2085390; mean of 131',
          'legal_account prof_other':
            'Professional, scientific and technical services: table 14-10-0372, series v1212389439, over a third of table 14-10-0054, series v2085471; mean of 132',
          admin_support:
            'Business, building and other support services: table 14-10-0372, series v1212389442 + v1212389445, over a third of table 14-10-0054, series v2085399; mean of 133',
          public_admin:
            'Public administration: table 14-10-0372, series v1212389463, over a third of table 14-10-0054, series v2085480; mean of 133',
          education:
            'Educational services: table 14-10-0372, series v1212389448, over a third of table 14-10-0054, series v2085408; mean of 133',
          'health social_care':
            'Health care and social assistance: table 14-10-0372, series v1212389451, over a third of table 14-10-0054, series v2085417; mean of 133',
          personal_household:
            'Other services (except public administration): table 14-10-0372, series v1212389460, over a third of table 14-10-0054, series v2085444; mean of 133',
          rest: 'Manufacturing: table 14-10-0372, series v1212389418, over a third of table 14-10-0054, series v2085354; mean of 133',
        },
        ' months, 2015 to 2026',
      ),
      2026,
      words('', {
        construction: '0.676 months in 2015, the shortest year, and 2.53 in 2022, the longest.',
        'wholesale retail':
          '1.03 months in 2016, the shortest year, and 2 in 2022, the longest. Published for wholesale and retail trade together.',
        'transport logistics':
          '1.16 months in 2016, the shortest year, and 2.62 in 2023, the longest. Published for transportation and warehousing together.',
        'hotels food_service':
          '1.11 months in 2016, the shortest year, and 3.26 in 2022, the longest. Published for accommodation and food services together.',
        'info_comms arts_sport':
          '0.775 months in 2025, the shortest year, and 1.68 in 2020, the longest. Published for information, culture and recreation together.',
        'banking insurance real_estate':
          '1.48 months in 2026, the shortest year, and 2.57 in 2020, the longest. Published for finance, insurance, real estate, rental and leasing together.',
        'legal_account prof_other':
          '0.911 months in 2015, the shortest year, and 1.88 in 2022, the longest. Published for professional, scientific and technical services together.',
        admin_support: '1.35 months in 2016, the shortest year, and 3.31 in 2022, the longest.',
        public_admin: '0.651 months in 2015, the shortest year, and 1.25 in 2026, the longest.',
        education: '0.568 months in 2016, the shortest year, and 1.28 in 2022, the longest.',
        'health social_care':
          '1.17 months in 2015, the shortest year, and 3.87 in 2023, the longest. Published for health care and social assistance together.',
        personal_household:
          '1.07 months in 2016, the shortest year, and 2.87 in 2022, the longest.',
        rest: '1.14 months in 2016, the shortest year, and 2.76 in 2022, the longest. Published for manufacturing together.',
      }),
    ),
    method.placesOverStarts,
  ),
} satisfies ByCountry;
