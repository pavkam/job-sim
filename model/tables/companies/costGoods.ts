/** What companies of this kind pay for the goods they sell or use up, as a part of their sales. */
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

export const costGoods = {
  USA: measured(
    share(
      row(columns)([
        0.503, 0.531, 0.691, 0.63, 0.745, 0.682, 0.703, 0.516, 0.718, 0.817, 0.713, 0.345, 0.273,
        0.13, 0.409, 0.205, 0.715, 0.0756, 0.0432, 0.376, 0.394, 0.165, 0.366, 0.209, 0.313,
      ]),
    ),
    from.irsCorporations.at(
      words('Publication 16, table 5.1, Cost of goods sold over Business receipts, ', {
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
