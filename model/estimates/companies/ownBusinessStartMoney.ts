/** Money with which the middle business of this kind without employees was started. */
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

export const ownBusinessStartMoney = {
  USA: estimated(
    dollars(
      row(columns)([
        12_400, 4690, 4690, 4690, 4690, 4690, 3960, 4810, 3790, 10_000, 10_000, 9070, 9070, 3760,
        4880, 4880, 22_800, 3660, 3660, 3660, 3250, 3630, 3630, 3510, 4080,
      ]),
    ),
    method.startMoney,
    from.censusSboStartMoney.at(
      words('SB1200CSCB16, ACQBUSCAP GM to GS02, FIRMNOPD, CBGROUP 9996, NAICS ', {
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
        'food_service hotels': '72',
        personal_household: '81',
        'logistics transport': '48-49',
        retail: '44-45',
        rest: '31-33',
      }),
      2012,
      words(
        'What the owner of the middle business without employees started or bought it with, among those who named an amount. Dollars of the year it ',
        {
          'banking insurance':
            'began. The survey has one number for banking and insurance, which we use for each',
          'food_service hotels':
            'began. The survey has one number for hotels and food_service, which we use for each',
          'health social_care':
            'began. The survey has one number for health and social_care, which we use for each',
          'legal_account prof_other':
            'began. The survey has one number for legal_account and prof_other, which we use for each',
          'logistics transport':
            'began. The survey has one number for transport and logistics, which we use for each',
          'mfg_elec_veh mfg_food mfg_light mfg_metal mfg_process':
            'began. The survey has one number for mfg_food and mfg_light and mfg_process and mfg_metal and mfg_elec_veh, which we use for each',
          rest: 'began',
        },
      ),
    ),
  ),
} satisfies ByCountry;
