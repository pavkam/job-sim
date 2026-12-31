/** The share of companies of this kind that end a year with a loss or with nothing. */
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
  'banking',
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

export const withoutProfit = {
  USA: measured(
    share(
      row(columns)([
        0.439, 0.435, 0.439, 0.418, 0.366, 0.312, 0.415, 0.335, 0.304, 0.371, 0.378, 0.378, 0.44,
        0.479, 0.383, 0.454, 0.348, 0.252, 0.593, 0.274, 0.372, 0.336, 0.374, 0.273, 0.402, 0.357,
      ]),
    ),
    from.irsCorporations.at(
      words('Publication 16, tables 5.1 and 5.2, Number of returns, ', {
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
        banking: 'Commercial banking to Securities, commodity',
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
        mfg_food:
          'Without 666 companies in branches where the count of those with a profit is kept back',
        mfg_light:
          'Without 860 companies in branches where the count of those with a profit is kept back',
        rest: '',
      },
    ),
    method.companiesWithoutProfit,
  ),
} satisfies ByCountry;
