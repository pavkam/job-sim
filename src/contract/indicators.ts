/**
 * Every indicator in data/facts, with its unit and category. The researchers deliver to this list and the build checks against it.
 * need 'engine': the model can't run a country without it, so gaps are filled by a stated method. 'app': used where it is known.
 * Each part of a country has a file of its own in indicators/. A new indicator goes there.
 */
import { ABROAD } from './indicators/abroad.ts';
import { BANKS } from './indicators/banks.ts';
import { BASKETS } from './indicators/baskets.ts';
import { COHORTS } from './indicators/cohorts.ts';
import { COMPANIES } from './indicators/companies.ts';
import { CRISES } from './indicators/crises.ts';
import { ECONOMY } from './indicators/economy.ts';
import { FARMS } from './indicators/farms.ts';
import { HOMES } from './indicators/homes.ts';
import { HOUSEHOLDS } from './indicators/households.ts';
import { INDUSTRIES } from './indicators/industries.ts';
import { JOBS } from './indicators/jobs.ts';
import { JOB_LOSS } from './indicators/jobLoss.ts';
import { LEAVING_WORK } from './indicators/leavingWork.ts';
import { MACHINES } from './indicators/machines.ts';
import { MONEY } from './indicators/money.ts';
import { POPULATION } from './indicators/population.ts';
import { SOCIETY } from './indicators/society.ts';
import { STATE } from './indicators/state.ts';
import { TAXES } from './indicators/taxes.ts';
import { TRADE } from './indicators/trade.ts';
import { WORK } from './indicators/work.ts';

export type { Indicator } from './indicators/indicator.ts';
export * from './indicators/names.ts';

export const INDICATORS = [
  ...POPULATION,
  ...WORK,
  ...JOB_LOSS,
  ...LEAVING_WORK,
  ...HOUSEHOLDS,
  ...HOMES,
  ...STATE,
  ...TAXES,
  ...ECONOMY,
  ...COMPANIES,
  ...BANKS,
  ...MONEY,
  ...ABROAD,
  ...TRADE,
  ...SOCIETY,
  ...INDUSTRIES,
  ...FARMS,
  ...JOBS,
  ...BASKETS,
  ...COHORTS,
  ...MACHINES,
  ...CRISES,
] as const;

export type IndicatorId = (typeof INDICATORS)[number]['id'];
