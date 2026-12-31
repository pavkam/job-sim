/** What machines and buildings of this kind lose in worth in a year, as a part of the sales. */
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

export const costWear = {
  USA: measured(
    share(
      row(columns)([
        0.0645, 0.0692, 0.0248, 0.0302, 0.0249, 0.0272, 0.0441, 0.0947, 0.0166, 0.0129, 0.0191,
        0.0819, 0.0311, 0.05, 0.0262, 0.0606, 0.00538, 0.159, 0.00896, 0.0135, 0.0852, 0.0208,
        0.00753, 0.0448, 0.0256,
      ]),
    ),
    from.irsCorporations.at(
      words('Publication 16, table 5.1, Depreciation over Business receipts, ', {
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
