/** Money with which the middle business of this kind that has employees was started. */
import { dollars, estimated, words } from '../../kit/number';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'mining',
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
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;

export const employerStartMoney = {
  USA: estimated(
    dollars(
      row(columns)([
        40_200, 38_700, 38_700, 38_700, 38_700, 38_700, 8530, 28_600, 49_400, 25_500, 25_500,
        81_900, 81_900, 17_000, 19_300, 19_300, 16_600, 7900, 7900, 9320, 14_200, 45_300, 45_300,
        27_700, 26_400,
      ]),
    ),
    method.startMoney,
    from.censusSboStartMoney.at(
      words('SB1200CSCB16, ACQBUSCAP GM to GS02, FIRMPDEMP, CBGROUP 9996, NAICS ', {
        mining: '21',
        construction: '23',
        wholesale: '42',
        info_comms: '51',
        'banking insurance': '52',
        real_estate: '53',
        'legal_account prof_other': '54',
        admin_support: '56',
        education: '61',
        'health social_care': '62',
        arts_sport: '71',
        'hotels food_service': '72',
        personal_household: '81',
        retail: '44-45',
        'transport logistics': '48-49',
        rest: '31-33',
      }),
      2012,
      words(
        'What the owner of the middle business with employees started or bought it with, among those who named an amount. Dollars of the year it ',
        {
          'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
            'began. The survey has one number for mfg_food and mfg_light and mfg_process and mfg_metal and mfg_elec_veh, which we use for each',
          'transport logistics':
            'began. The survey has one number for transport and logistics, which we use for each',
          'hotels food_service':
            'began. The survey has one number for hotels and food_service, which we use for each',
          'banking insurance':
            'began. The survey has one number for banking and insurance, which we use for each',
          'legal_account prof_other':
            'began. The survey has one number for legal_account and prof_other, which we use for each',
          'health social_care':
            'began. The survey has one number for health and social_care, which we use for each',
          rest: 'began',
        },
      ),
    ),
  ),
} satisfies ByCountry;
