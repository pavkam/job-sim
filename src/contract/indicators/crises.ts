/** Past crises, only for the tests of the engine. */
import type { Indicator } from './indicator';

export const CRISES = [
  {
    id: 'real_rent',
    unit: 'index',
    // Only in data/episodes, to test the engine.
    by: '',
    topic: 'economy',
    need: 'app',
    what: 'Average rent of all tenants over all consumer prices, 2008 = 100',
  },
  {
    id: 'unemployment_rate_national',
    unit: 'share',
    by: '',
    topic: 'labour',
    need: 'app',
    what: 'Unemployed as a share of the workforce, as the country itself counts them',
  },
  {
    id: 'crisis_exports',
    unit: 'share_of_gdp',
    by: '',
    topic: 'economy',
    need: 'app',
    what: 'Sold abroad in a crisis year against the last year before, as a share of GDP then',
  },
  {
    id: 'crisis_state_buys',
    unit: 'share_of_gdp',
    by: '',
    topic: 'economy',
    need: 'app',
    what: 'Bought by the state in a crisis year against the last year before, as a share of GDP then',
  },
  {
    id: 'crisis_homes_built',
    unit: 'share_of_gdp',
    by: '',
    topic: 'economy',
    need: 'app',
    what: 'Homes built in a crisis year against the last year before, as a share of GDP then',
  },
  {
    id: 'crisis_pay',
    unit: 'share',
    by: '',
    topic: 'economy',
    need: 'app',
    what: 'Pay of all employees in a crisis year against the last year before, over the prices of GDP',
  },
  {
    id: 'crisis_profits',
    unit: 'share',
    by: '',
    topic: 'economy',
    need: 'app',
    what: 'Profits in a crisis year against the last year before, over the prices of GDP',
  },
] as const satisfies readonly Indicator[];
