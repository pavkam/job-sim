/** What companies of this kind pay in rent, as a part of their sales. */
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

export const costRent = {
  USA: measured(
    share(
      row(columns)([
        0.0545, 0.0117, 0.0116, 0.0166, 0.00768, 0.0117, 0.0064, 0.00868, 0.0161, 0.0085, 0.0191,
        0.045, 0.0355, 0.105, 0.0654, 0.0204, 0.00514, 0.0722, 0.0315, 0.0227, 0.0214, 0.0576,
        0.026, 0.0584, 0.0599,
      ]),
    ),
    from.irsCorporations.at(
      words('Publication 16, table 5.1, Rents paid over Business receipts, ', {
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
      {
        hotels:
          'Probably too high for what a hotel pays to others: people who own a hotel alone pay 4.6% of their sales, hotels in Canada 3.8% of their costs in 2023 (Statistics Canada, table 33-10-0103). We think that American hotel companies let their buildings to a sister company, but we found no source that says how much. Take 0.03 to 0.05 for rent to others',
        rest: '',
      },
    ),
    method.companyCosts,
  ),
} satisfies ByCountry;
