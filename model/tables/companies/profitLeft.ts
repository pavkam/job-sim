/** What companies of this kind have left after all costs, as a part of their sales. */
import { measured, share, words } from '../../kit/number';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;

export const profitLeft = {
  USA: measured(
    share(
      row(columns)([
        0.0424, 0.127, 0.0704, 0.0681, 0.1, 0.099, 0.111, 0.0498, 0.0648, 0.0477, 0.0458, 0.0379,
        0.0519, 0.0963, 0.0646, 0.194, 0.0592, 0.293, 0.152, 0.0588, 0.0658, 0.0779, 0.0597, 0.0819,
        0.0808,
      ]),
    ),
    from.irsCorporations.at(
      words(
        'Publication 16, table 5.1, Net income less Foreign deemed income plus Tax-exempt interest over Business receipts, ',
        {
          agri: 'Agriculture, total',
          mining: 'Mining, total',
          mfg_food: 'Animal food to Tobacco manufacturing',
          mfg_light:
            'Textile mills to Printing and related; Furniture and related product to Other miscellaneous manufacturing',
          mfg_process: 'Petroleum refineries to Cement, concrete',
          mfg_metal: 'Iron, steel to Other general purpose',
          mfg_elec_veh: 'Computer and peripheral to Other transportation equipment',
          utilities: 'Utilities, total; Waste management',
          construction: 'Construction, total',
          wholesale: 'Wholesale, total',
          retail: 'Retail, total; Automotive repair',
          transport: 'Air transportation to Pipeline transportation',
          logistics: 'Other transportation and support to Warehousing',
          hotels: 'Accommodation',
          food_service: 'Food services',
          info_comms: 'Information, total; Computer systems design',
          insurance: 'Life insurance to Other insurance',
          real_estate: 'Lessors of buildings to Other real estate activities',
          legal_account: 'Legal services to Accounting, tax',
          prof_other:
            'Architectural, engineering to Specialized design; Management, scientific to Other professional',
          admin_support:
            'Automotive equipment rental to Lessors of nonfinancial; Employment services to Other administrative',
          education: 'Educational, total',
          health: 'Offices of physicians to Outpatient care',
          arts_sport: 'Arts, total',
          personal_household: 'Other repair to Religious',
        },
      ),
      2023,
      {
        mfg_food:
          'The middle. Small lines are kept back in some branches, so it lies between 0.0638 and 0.0769',
        mfg_light:
          'The middle. Small lines are kept back in some branches, so it lies between 0.064 and 0.0722',
        mfg_process:
          'The middle. Small lines are kept back in some branches, so it lies between 0.1 and 0.1',
        mfg_metal:
          'The middle. Small lines are kept back in some branches, so it lies between 0.0908 and 0.107',
        mfg_elec_veh:
          'The middle. Small lines are kept back in some branches, so it lies between 0.111 and 0.111',
        insurance:
          'The middle. Small lines are kept back in some branches, so it lies between 0.0591 and 0.0593',
        real_estate:
          'The middle. Small lines are kept back in some branches, so it lies between 0.292 and 0.293',
        admin_support:
          'The middle. Small lines are kept back in some branches, so it lies between 0.0657 and 0.0659',
        education:
          'The middle. Small lines are kept back in some branches, so it lies between 0.0776 and 0.0781',
        personal_household:
          'The middle. Small lines are kept back in some branches, so it lies between 0.0807 and 0.0809',
        rest: '',
      },
    ),
    method.companyCosts,
  ),
} satisfies ByCountry;
