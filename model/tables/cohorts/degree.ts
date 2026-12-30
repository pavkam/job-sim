/** Share of people in this cohort with a university degree. */
import { COHORTS } from '../../kit/names';
import { measured, share, words } from '../../kit/number';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const degree = {
  USA: measured(
    share(
      row(COHORTS)([
        0.129, 0.087, 0.122, 0.092, 0.074, 0.085, 0.83, 0.793, 0.091, 0.596, 0.132, 0.115, 0.249,
        0.151, 0.196, 0.266, 0.271, 0.273, 0.594, 0.639, 0.596, 0.102, 0.118, 0.208, 0.695, 0.216,
        0.272,
      ]),
    ),
    from.cpsDws2026.at(
      'CPS January 2020, 2022, 2024 and 2026 basic monthly microdata, employed people (PEMLR 1-2) weighted by PWCMPWGT, occupation PTIO1OCD (PEIO1OCD in 2020) mapped Census 2018 > SOC 2018 > ISCO-08 > cohort, PEEDUCA 43 or more',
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
        " share with a bachelor's degree or more, people at work in January 2020-2026.",
      ),
    ),
    method.cohortFromCps,
  ),
} satisfies ByCountry;
