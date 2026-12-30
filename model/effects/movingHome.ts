/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const movingHome: readonly Effect[] = [
  effect({
    id: 'moving_cost',
    cause: 'moving_home',
    outcome: 'personal_income',
    form: 'months',
    default: 8,
    low: 5,
    high: 24,
    unit: 'months of the pay before tax that the person had here, paid once',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Bayer and Juessen (2012), abstract: two thirds of a year of household income; working paper of 2007, section 6: 0.4 of a year, and 2 years with the older method; Kennan and Walker, Table 5: $18,065 for a move back home, Table 3: pay at 20 and at 30',
    confidence: 'low',
    note: 'What a move costs a person once, in money and in what they give up: friends, a home, the search for a new one. It is a mean, some pay far less. Bayer and Juessen: "we obtain a cost estimate of roughly two-thirds of an average annual household income", for moves between US states. An earlier version of their paper has 0.4 of a year, our low end. The older method, which they show to overstate it, gives two years, our high end. A move back home is measured on its own by Kennan and Walker, for young men in the USA: $18,065 on average, 5 to 8 months of the pay at 30 or at 20. No study we could open measures it for people who go back to another country. Then the way is longer, but they know the place, and some laws make the employer pay the ticket. No crisis was used to choose it.',
    sources: [from.bayerJuessen2012, from.kennanWalker2003],
  }),
];
