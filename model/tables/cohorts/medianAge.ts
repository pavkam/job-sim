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
        41, 40, 45, 37, 32, 45, 43, 39, 25, 40, 42, 41, 37, 35, 39, 40, 43, 37, 44, 42, 46, 40, 43,
        34, 41, 39, 41,
      ]),
    ),
    from.cpsDws2026.at(
      'CPS January 2020, 2022, 2024 and 2026 basic monthly microdata, employed people (PEMLR 1-2) weighted by PWCMPWGT, occupation PTIO1OCD (PEIO1OCD in 2020) mapped Census 2018 > SOC 2018 > ISCO-08 > cohort, PRTAGE',
      2025,
      words(
        '',
        {
          farm_labour: 'Hired farm hands:',
          farm_sellers: 'Farmers and fishers who sell:',
          factory: 'Factory workers:',
          builders: 'Builders and electricians:',
          drivers: 'Drivers and delivery:',
          labourers: 'Labourers and refuse collectors:',
          cashiers: 'Cashiers:',
          shop_market: 'Shop and market sellers:',
          fast_food: 'Fast food and kitchen helpers:',
          hospitality: 'Cooks, waiters and hairdressers:',
          cleaners: 'Cleaners and domestic workers:',
          health: 'Doctors, nurses and health staff:',
          teachers: 'Teachers:',
          care_workers: 'Care workers and childcare:',
          protect_armed: 'Police, fire, security and armed forces:',
          office_clerks: 'Office clerks and secretaries:',
          call_centre: 'Customer service and call-centre clerks:',
          software: 'Software and IT professionals:',
          business_pro: 'Finance and business professionals:',
          knowledge_other: 'Engineers, scientists, lawyers and creative professionals:',
          managers: 'Managers and executives:',
          farm_workers: 'Farm hands, and farmers and fishers who sell:',
          builders_drivers: 'Builders, electricians and drivers:',
          shops: 'Shop and market sellers and cashiers:',
          health_teaching: 'Health staff and teachers:',
          care_protect: 'Care workers, police, fire, security and armed forces:',
          clerks: 'Office, customer service and call-centre clerks:',
        },
        ' age of the middle person at work, January 2020-2026.',
      ),
    ),
    method.cohortFromCps,
  ),
} satisfies ByCountry;
