/** Who works on farms, with what, and for whom. */
import type { Indicator } from './indicator';

export const FARMS = [
  {
    id: 'farm_workers_by_status',
    unit: 'share',
    by: 'status',
    topic: 'labour',
    need: 'app',
    what: 'People at work on farms, in forests and in fishing, by whether they are hired, hire others, work on their own or help their family',
  },
  {
    id: 'farm_eaten_share',
    unit: 'share',
    by: '',
    topic: 'economy',
    need: 'app',
    what: 'How much of its crop a farm household uses itself: the average over households, not a part of the harvest',
  },
  {
    id: 'farm_capital_per_worker',
    unit: 'usd',
    by: '',
    topic: 'economy',
    need: 'app',
    what: 'Machines, buildings, herds and planted trees behind each person who works in farming, forestry and fishing',
  },
  {
    id: 'farm_family_output_share',
    unit: 'share',
    by: '',
    topic: 'economy',
    need: 'app',
    what: 'How much of all farm output comes from farms of people and families. Every country draws the line in its own way',
  },
] as const satisfies readonly Indicator[];
