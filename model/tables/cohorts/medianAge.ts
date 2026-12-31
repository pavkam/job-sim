/** Age of the middle person in this cohort. */
import { COHORTS } from '../../kit/names';
import { measured, words, years } from '../../kit/number';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const medianAge = {
  USA: measured(
    years(
      row(COHORTS)([
        41, 40, 45, 37, 32, 45, 43, 39, 25, 40, 43, 41, 44, 37, 39, 39, 41, 42, 40, 41, 35, 42, 46,
        43, 40, 37, 34,
      ]),
    ),
    from.cpsDws2026.at(
      'CPS January 2020, 2022, 2024 and 2026 basic monthly microdata, employed people (PEMLR 1-2) weighted by PWCMPWGT, occupation PTIO1OCD (PEIO1OCD in 2020) mapped Census 2018 > SOC 2018 > ISCO-08 > cohort, PRTAGE',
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
        ' age of the middle person at work, January 2020-2026.',
      ),
    ),
    method.cohortFromCps,
  ),
} satisfies ByCountry;
