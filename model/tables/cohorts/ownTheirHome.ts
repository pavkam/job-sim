/** Share of people in this cohort who own their home. */
import { COHORTS } from '../../kit/names';
import { measured, share, words } from '../../kit/number';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const ownTheirHome = {
  USA: measured(
    share(
      row(COHORTS)([
        0.68, 0.564, 0.622, 0.564, 0.506, 0.507, 0.755, 0.691, 0.55, 0.748, 0.635, 0.648, 0.74,
        0.627, 0.612, 0.578, 0.665, 0.667, 0.598, 0.751, 0.565, 0.705, 0.776, 0.686, 0.694, 0.663,
        0.634,
      ]),
    ),
    from.cpsDws2026.at(
      'CPS January 2020, 2022, 2024 and 2026 basic monthly microdata, employed people (PEMLR 1-2) weighted by PWCMPWGT, occupation PTIO1OCD (PEIO1OCD in 2020) mapped Census 2018 > SOC 2018 > ISCO-08 > cohort, HETENURE 1 (living quarters owned by a member of the household)',
      2025,
      words(
        '',
        {
          factory: 'Factory workers:',
          farm_labour: 'Hired farm hands:',
          drivers: 'Drivers and delivery:',
          labourers: 'Labourers and refuse collectors:',
          fast_food: 'Fast food and kitchen helpers:',
          cleaners: 'Cleaners and domestic workers:',
          teachers: 'Teachers:',
          software: 'Software and IT professionals:',
          cashiers: 'Cashiers:',
          health: 'Doctors, nurses and health staff:',
          builders_drivers: 'Builders, electricians and drivers:',
          builders: 'Builders and electricians:',
          business_pro: 'Finance and business professionals:',
          call_centre: 'Customer service and call-centre clerks:',
          care_protect: 'Care workers, police, fire, security and armed forces:',
          care_workers: 'Care workers and childcare:',
          clerks: 'Office, customer service and call-centre clerks:',
          farm_sellers: 'Farmers and fishers who sell:',
          farm_workers: 'Farm hands, and farmers and fishers who sell:',
          health_teaching: 'Health staff and teachers:',
          hospitality: 'Cooks, waiters and hairdressers:',
          knowledge_other: 'Engineers, scientists, lawyers and creative professionals:',
          managers: 'Managers and executives:',
          office_clerks: 'Office clerks and secretaries:',
          protect_armed: 'Police, fire, security and armed forces:',
          shop_market: 'Shop and market sellers:',
          shops: 'Shop and market sellers and cashiers:',
        },
        ' share living in a home their household owns (CPS asks about the household, not who holds the deed).',
      ),
    ),
    method.cohortFromCps,
  ),
} satisfies ByCountry;
