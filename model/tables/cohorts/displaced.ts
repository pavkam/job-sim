/** How often people in this cohort lose their job in a mass layoff, compared with all workers. */
import { COHORTS } from '../../kit/names';
import { measured, ratio, words } from '../../kit/number';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const displaced = {
  USA: measured(
    ratio(
      row(COHORTS)([
        1.369, 1.324, 0.94, 1.223, 1.38, 1.012, 0.414, 1.107, 0.909, 0.538, 0.995, 1.329, 1.135,
        1.242, 0.616, 0.517, 1.047, 1.211, 1.022, 0.981, 0.978, 1.215, 1.143, 1.077, 0.485, 0.587,
        1.106,
      ]),
    ),
    from.cpsDws2026.at(
      'CPS Displaced Worker Supplements January 2020-2026 (PESD2 1-3, PESD3 1-3, PESCOW1 1-5, weight PWSUPWGT) over employed people of the same surveys (PWCMPWGT)',
      2025,
      words(
        '',
        {
          farm_labour: 'Hired farm hands: 2.00',
          farm_sellers: 'Farmers and fishers who sell: 1.50',
          factory: 'Factory workers: 2.06',
          builders: 'Builders and electricians: 2.00',
          drivers: 'Drivers and delivery: 1.42',
          labourers: 'Labourers and refuse collectors: 1.84',
          cashiers: 'Cashiers: 1.37',
          shop_market: 'Shop and market sellers: 1.71',
          fast_food: 'Fast food and kitchen helpers: 2.08',
          hospitality: 'Cooks, waiters and hairdressers: 1.87',
          cleaners: 'Cleaners and domestic workers: 1.52',
          health: 'Doctors, nurses and health staff: 0.81',
          teachers: 'Teachers: 0.62',
          care_workers: 'Care workers and childcare: 0.93',
          protect_armed: 'Police, fire, security and armed forces: 0.78',
          office_clerks: 'Office clerks and secretaries: 1.58',
          call_centre: 'Customer service and call-centre clerks: 1.82',
          software: 'Software and IT professionals: 1.67',
          business_pro: 'Finance and business professionals: 1.54',
          knowledge_other: 'Engineers, scientists, lawyers and creative professionals: 1.48',
          managers: 'Managers and executives: 1.47',
          farm_workers: 'Farm hands, and farmers and fishers who sell: 1.83',
          builders_drivers: 'Builders, electricians and drivers: 1.72',
          shops: 'Shop and market sellers and cashiers: 1.62',
          health_teaching: 'Health staff and teachers: 0.73',
          care_protect: 'Care workers, police, fire, security and armed forces: 0.89',
          clerks: 'Office, customer service and call-centre clerks: 1.67',
        },
        ' in 100 lose a job in a layoff each year, all workers 1.51 (layoffs of 2017-2025).',
      ),
    ),
    method.cohortDisplacedPerYear,
  ),
} satisfies ByCountry;
