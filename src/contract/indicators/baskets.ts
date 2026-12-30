/** What each tenth of the people buys and lives from. */
import type { Indicator } from './indicator';

export const BASKETS = [
  {
    id: 'spending_ratio_by_band',
    unit: 'ratio',
    by: 'band|sector',
    topic: 'economy',
    need: 'app',
    what: 'Share of this band’s spending that goes to this kind of business, divided by the same share for all households',
  },
  {
    id: 'spending_share_by_band',
    unit: 'share',
    by: 'band|spending',
    topic: 'economy',
    need: 'engine',
    what: 'Share of this band’s spending that goes to one kind of spending: food for home, eating out, travel, leisure, paid care, housing, energy at home, home repairs, everyday goods, goods that can wait or everything else',
  },
  {
    id: 'income_source_by_band',
    unit: 'share',
    by: 'band|income',
    topic: 'economy',
    need: 'app',
    what: 'Where income comes from, by tenth of the people',
  },
] as const satisfies readonly Indicator[];
