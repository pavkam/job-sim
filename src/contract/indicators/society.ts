/** Crime, trust and unrest. */
import type { Indicator } from './indicator';

export const SOCIETY = [
  {
    id: 'homicide_rate',
    unit: 'per_100k',
    by: '',
    topic: 'society',
    need: 'app',
    what: 'Homicides in a year',
  },
  {
    id: 'theft_rate',
    unit: 'per_100k',
    by: '',
    topic: 'society',
    need: 'engine',
    what: 'Recorded thefts, burglaries and robberies in a year',
  },
  {
    id: 'police_officers',
    unit: 'per_100k',
    by: '',
    topic: 'society',
    need: 'app',
    what: 'Police officers',
  },
  {
    id: 'protest_events',
    unit: 'per_million',
    by: '',
    topic: 'society',
    need: 'app',
    what: 'Protests and riots in a year',
  },
  {
    id: 'trust_in_others',
    unit: 'share',
    by: '',
    topic: 'society',
    need: 'app',
    what: 'Share who say that most people can be trusted',
  },
  {
    id: 'religious_attendance',
    unit: 'share',
    by: '',
    topic: 'society',
    need: 'app',
    what: 'Share who attend a service at least monthly',
  },
] as const satisfies readonly Indicator[];
