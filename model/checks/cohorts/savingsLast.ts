import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const savingsLast: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Worked out again with my own code from SCFP2022.csv (heads 25-64, OCCAT1 1, OCCAT2 {a}, weight WGT): same value to three decimals. Same survey, so this is not an independent source; no other source publishes it by occupation',
    from.scf2022,
  ).with(['value', 'off', 'a'], {
    USA: {
      health: [1.731, 0, 1],
      teachers: [1.731, 0, 1],
      software: [1.731, 0, 1],
      business_pro: [1.731, 0, 1],
      knowledge_other: [1.731, 0, 1],
      managers: [1.731, 0, 1],
      cashiers: [0.895, 0, 2],
      shop_market: [0.895, 0, 2],
      fast_food: [0.895, 0, 2],
      hospitality: [0.895, 0, 2],
      cleaners: [0.895, 0, 2],
      care_workers: [0.895, 0, 2],
      protect_armed: [0.895, 0, 2],
      office_clerks: [0.895, 0, 2],
      call_centre: [0.895, 0, 2],
      farm_labour: [0.617, 0, 3],
      farm_sellers: [0.617, 0, 3],
      factory: [0.617, 0, 3],
      builders: [0.617, 0, 3],
      drivers: [0.617, 0, 3],
      labourers: [0.617, 0, 3],
    },
  }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'All parts are in SCF class {a}; worked out again with my own code from SCFP2022.csv (heads 25-64, OCCAT1 1, weight WGT). Same survey, not an independent source',
    from.scf2022,
  ).with(['value', 'off', 'a'], {
    USA: {
      farm_workers: [0.617, 0, 3],
      builders_drivers: [0.617, 0, 3],
      shops: [0.895, 0, 2],
      health_teaching: [1.731, 0, 1],
      care_protect: [0.895, 0, 2],
      clerks: [0.895, 0, 2],
    },
  }),
];
