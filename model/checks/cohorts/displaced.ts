import { check, type Check } from '../../kit/check';

export const displaced: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    "Not worked out again. The ratio lies between 0.41 and 1.38 for all cohorts; teachers, health and protective services lowest and food, factory and building work highest, the order BLS displaced-worker reports give for industries. BLS's own tables by occupation could not be opened (the site refuses scripts)",
  ).of({
    USA: 'factory farm_labour drivers labourers fast_food cleaners teachers software cashiers health builders business_pro call_centre care_workers farm_sellers hospitality knowledge_other managers office_clerks protect_armed shop_market',
  }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Worked out again with my own code as the job-weighted mean (weight: employed people, PWCMPWGT) of builders and drivers from data/build/cohorts_dws.json, layoff rates per 100 weighted by jobs, divided by the rate of all workers. Same records, so not an independent source',
  ).with(['value', 'off'], { USA: { builders_drivers: [1.143, 0.03] } }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Worked out again with my own code as the job-weighted mean (weight: employed people, PWCMPWGT) of care_workers and protect_armed from data/build/cohorts_dws.json, layoff rates per 100 weighted by jobs, divided by the rate of all workers. Same records, so not an independent source',
  ).with(['value', 'off'], { USA: { care_protect: [0.587, 0.06] } }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Worked out again with my own code as the job-weighted mean (weight: employed people, PWCMPWGT) of office_clerks and call_centre from data/build/cohorts_dws.json, layoff rates per 100 weighted by jobs, divided by the rate of all workers. Same records, so not an independent source',
  ).with(['value', 'off'], { USA: { clerks: [1.106, 0.03] } }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Worked out again with my own code as the job-weighted mean (weight: employed people, PWCMPWGT) of farm_labour and farm_sellers from data/build/cohorts_dws.json, layoff rates per 100 weighted by jobs, divided by the rate of all workers. Same records, so not an independent source',
  ).with(['value', 'off'], { USA: { farm_workers: [1.215, 0.03] } }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Worked out again with my own code as the job-weighted mean (weight: employed people, PWCMPWGT) of health and teachers from data/build/cohorts_dws.json, layoff rates per 100 weighted by jobs, divided by the rate of all workers. Same records, so not an independent source',
  ).with(['value', 'off'], { USA: { health_teaching: [0.485, 0.1] } }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Worked out again with my own code as the job-weighted mean (weight: employed people, PWCMPWGT) of cashiers and shop_market from data/build/cohorts_dws.json, layoff rates per 100 weighted by jobs, divided by the rate of all workers. Same records, so not an independent source',
  ).with(['value', 'off'], { USA: { shops: [1.077, -0.01] } }),
];
