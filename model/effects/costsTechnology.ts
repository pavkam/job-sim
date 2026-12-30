/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const costsTechnology: readonly Effect[] = [
  effect({
    id: 'cost_price_pass_through',
    cause: 'sector_cost',
    outcome: 'sector_price',
    form: 'share',
    default: 0.85,
    low: 0.55,
    high: 1,
    unit: 'share of a fall in costs that reaches the prices buyers pay, after some years',
    lagMonths: 24,
    appliesTo: 'WLD',
    locator:
      'Nordhaus (2008), US industries 1948-2001: "at least 95 percent of productivity growth is passed on to consumers in lower prices"; "the summary coefficient is -0.965" (relative prices on relative productivity). Ganapati, Shapiro and Walker (2020), six US manufacturing industries: "a $1 increase in marginal costs due to higher energy prices translates into a $0.70 increase in unit output prices". Amiti, Itskhoki and Konings (2019), Belgian manufacturers: "with an elasticity of 65 percent in response to its own cost shocks"; "small firms showing no strategic complementarities and a complete cost pass-through"; large firms about 55%.',
    confidence: 'medium',
    note: 'Over decades nearly all of a fall in costs reaches buyers (Nordhaus); within a year or two firms keep a third of it, large firms more (0.55 to 0.70). 0.85 for a change that takes some years. A low of 0.55 where few large firms sell.',
    sources: [from.nordhaus2008, from.ganapati2020, from.amiti2019],
  }),
  effect({
    id: 'cost_disease_relative_price',
    cause: 'sector_productivity_gap',
    outcome: 'sector_relative_price',
    form: 'slope',
    default: -0.965,
    low: -0.9,
    high: -1,
    unit: "per cent change of a sector's relative price per per cent its productivity grows faster than the average",
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Nordhaus (2008), well-measured US industries 1948-2001: "the summary coefficient is -0.965"; abstract: "technologically stagnant sectors clearly have rising relative prices and declining relative real outputs"',
    confidence: 'high',
    note: 'A check, not a new force: kinds of business whose productivity grew slowly, mostly services, became dearer against the others by about as much as they fell behind. If the model gives AI-exposed services falling prices, this is the same rule run the other way.',
    sources: [from.nordhaus2008],
  }),
];
