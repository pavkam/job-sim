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
        0.129, 0.087, 0.122, 0.092, 0.074, 0.085, 0.83, 0.793, 0.091, 0.596, 0.118, 0.115, 0.594,
        0.273, 0.216, 0.196, 0.272, 0.132, 0.102, 0.695, 0.151, 0.639, 0.596, 0.271, 0.266, 0.249,
        0.208,
      ]),
    ),
    from.cpsDws2026.at(
      'CPS January 2020, 2022, 2024 and 2026 basic monthly microdata, employed people (PEMLR 1-2) weighted by PWCMPWGT, occupation PTIO1OCD (PEIO1OCD in 2020) mapped Census 2018 > SOC 2018 > ISCO-08 > cohort, PEEDUCA 43 or more',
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
        " share with a bachelor's degree or more, people at work in January 2020-2026.",
      ),
    ),
    method.cohortFromCps,
  ),
} satisfies ByCountry;
