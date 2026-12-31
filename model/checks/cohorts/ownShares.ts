import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const ownShares: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Worked out again with my own code from SCFP2022.csv (heads 25-64, OCCAT1 1, OCCAT2 {a}, weight WGT): same value to three decimals. Same survey, so this is not an independent source; no other source publishes it by occupation',
    from.scf2022,
  ).with(['value', 'off', 'a'], {
    USA: {
      factory: [0.523, 0, 3],
      farm_labour: [0.523, 0, 3],
      drivers: [0.523, 0, 3],
      labourers: [0.523, 0, 3],
      fast_food: [0.598, 0, 2],
      cleaners: [0.598, 0, 2],
      teachers: [0.815, 0, 1],
      software: [0.815, 0, 1],
      cashiers: [0.598, 0, 2],
      health: [0.815, 0, 1],
      builders: [0.523, 0, 3],
      business_pro: [0.815, 0, 1],
      call_centre: [0.598, 0, 2],
      care_workers: [0.598, 0, 2],
      farm_sellers: [0.523, 0, 3],
      hospitality: [0.598, 0, 2],
      knowledge_other: [0.815, 0, 1],
      managers: [0.815, 0, 1],
      office_clerks: [0.598, 0, 2],
      protect_armed: [0.598, 0, 2],
      shop_market: [0.598, 0, 2],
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
      builders_drivers: [0.523, 0, 3],
      care_protect: [0.598, 0, 2],
      clerks: [0.598, 0, 2],
      farm_workers: [0.523, 0, 3],
      health_teaching: [0.815, 0, 1],
      shops: [0.598, 0, 2],
    },
  }),
];
