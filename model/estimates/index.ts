/** What our methods gave for each country, by section and fact. A method that becomes a function takes its files away. */
import type { Results } from '../kit/estimate';
import * as abroad from './abroad';
import * as banks from './banks';
import * as baskets from './baskets';
import * as cohorts from './cohorts';
import * as companies from './companies';
import * as crime from './crime';
import * as economy from './economy';
import * as farms from './farms';
import * as homes from './homes';
import * as households from './households';
import * as industries from './industries';
import * as jobLoss from './jobLoss';
import * as jobs from './jobs';
import * as leavingWork from './leavingWork';
import * as links from './links';
import * as money from './money';
import * as population from './population';
import * as state from './state';
import * as taxLaw from './taxLaw';
import * as taxation from './taxation';
import * as work from './work';

export const ESTIMATES = {
  abroad,
  banks,
  baskets,
  cohorts,
  companies,
  crime,
  economy,
  farms,
  homes,
  households,
  industries,
  jobLoss,
  jobs,
  leavingWork,
  links,
  money,
  population,
  state,
  taxLaw,
  taxation,
  work,
} satisfies Results;
