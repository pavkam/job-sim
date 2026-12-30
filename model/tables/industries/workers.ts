/** Share of all workers in this kind of business. */
import { measured, share, words } from '../../kit/number';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'agri',
  'mining',
  'utilities',
  'construction',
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

export const workers = {
  LUX: measured(
    share(
      row(columns)([
        0.008028, 0.000479, 0.010691, 0.091815, 0.043397, 0.096126, 0.009369, 0.010787, 0.077023,
        0.033607, 0.067731, 0.064301, 0.05292, 0.04767, 0.071084, 0.01232, 0.029104,
      ]),
    ),
    from.eurostatNamaEmp.at(
      words(
        'Eurostat nama_10_a64_e, EMP_DC (employment in the country), THS_PER, LU, 2025: NACE ',
        {
          agri: 'A',
          mining: 'B',
          utilities: 'D + E',
          construction: 'F',
          info_comms: 'J',
          banking: 'K64 + K66',
          insurance: 'K65',
          real_estate: 'L',
          legal_account: 'M69_M70',
          prof_other: 'M + less M69_M70',
          admin_support: 'N',
          public_admin: 'O',
          education: 'P',
          health: 'Q86',
          social_care: 'Q87_Q88',
          arts_sport: 'R',
          personal_household: 'S + T',
        },
        ' over TOTAL (521.92)',
      ),
      2025,
      {
        legal_account: 'Eurostat counts head offices and consulting (M70) with law and accounting.',
        rest: 'Everyone who works in Luxembourg, also those who live across the border.',
      },
    ),
    method.jobsWorkplaceShare,
  ),
} satisfies ByCountry;
