/** What companies of this kind pay in interest, as a part of their sales. */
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

export const costInterest = {
  USA: measured(
    share(
      row(columns)([
        0.0196, 0.0185, 0.0287, 0.0219, 0.0284, 0.0185, 0.0517, 0.0551, 0.00546, 0.00748, 0.00711,
        0.0192, 0.0115, 0.0547, 0.0124, 0.0359, 0.0162, 0.19, 0.00817, 0.0157, 0.0198, 0.0116,
        0.00763, 0.0165, 0.0137,
      ]),
    ),
    from.irsCorporations.at(
      words('Publication 16, table 5.1, Interest paid over Business receipts, ', {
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
      }),
      2023,
    ),
    method.companyCosts,
  ),
} satisfies ByCountry;
