/** What the world map can be coloured by, and how the colours are shared out. */
import { factKey, type Country, type FactKey } from '../contract';
import { mapRamp } from '../design/tokens';
import type { Paint } from '../map/scene';
import { formatMoney, formatPercent } from './format';

export interface MapTopic {
  readonly id: string;
  /** Title of the legend and entry of its menu. */
  readonly name: string;
  /** Under the name of a country: "7% out of work". */
  readonly phrase: (value: string) => string;
  readonly format: (value: number) => string;
  /** Records it is made of, for the (i). */
  readonly keys: readonly FactKey[];
  readonly combine: (...values: number[]) => number;
}

export interface Reading {
  readonly value: number;
  readonly estimated: boolean;
  /** The survey counted what people spend, not what they earn. */
  readonly spending: boolean;
}

/** What a country says on a topic. Undefined when one of the records is missing. */
export function readTopic({ keys, combine }: MapTopic, country: Country): Reading | undefined {
  const facts = keys.flatMap(key => country.facts[key] ?? []);
  return facts.length === keys.length
    ? {
        value: combine(...facts.map(({ value }) => value)),
        estimated: facts.some(fact => fact.quality === 'estimated'),
        spending: facts.some(fact => fact.counts === 'spending'),
      }
    : undefined;
}

const sum = (...values: number[]) => values.reduce((a, b) => a + b, 0);

export const MAP_TOPICS: readonly MapTopic[] = [
  {
    id: 'unemployment',
    name: 'Out of work',
    phrase: value => `${value} out of work`,
    format: value => formatPercent(value),
    keys: ['unemployment_rate'],
    combine: sum,
  },
  {
    id: 'gdp-per-person',
    name: 'Economy per person',
    phrase: value => `${value} for each person a year`,
    format: value => formatMoney(value),
    keys: ['gdp', 'population'],
    combine: (gdp, people) => gdp / people,
  },
  {
    id: 'inequality',
    name: 'Inequality (Gini)',
    phrase: value => `Gini ${value}, where 0 is equal and 100 is one person having it all`,
    format: value => (value * 100).toFixed(0),
    keys: ['gini'],
    combine: sum,
  },
  {
    id: 'farming',
    name: 'Working in farming',
    phrase: value => `${value} of workers farm or fish`,
    format: value => formatPercent(value),
    keys: [factKey('employment_by_group', 'farming')],
    combine: sum,
  },
  {
    id: 'desk-work',
    name: 'Working at a desk',
    phrase: value => `${value} of workers are office staff, professionals or managers`,
    format: value => formatPercent(value),
    keys: ['office', 'knowledge', 'executive'].map(id => factKey('employment_by_group', id)),
    combine: sum,
  },
  {
    id: 'tax',
    name: 'Tax income',
    phrase: value => `Tax income is ${value} of the economy`,
    format: value => formatPercent(value),
    keys: ['tax_revenue'],
    combine: sum,
  },
  {
    id: 'debt',
    name: 'State debt',
    phrase: value => `State debt is ${value} of a year's economy`,
    format: value => formatPercent(value),
    keys: ['public_debt'],
    combine: sum,
  },
];

/** The four values between the five colours, so that each colour holds about as many countries. */
export function breaksOf(values: readonly number[]): number[] {
  const sorted = [...values].sort((a, b) => a - b);
  return [1, 2, 3, 4].map(k => sorted[Math.floor((k * sorted.length) / mapRamp.length)] ?? 0);
}

export function classOf(value: number, breaks: readonly number[]): number {
  return breaks.filter(limit => value >= limit).length;
}

export interface Colouring {
  readonly paints: ReadonlyMap<string, Paint>;
  readonly breaks: readonly number[];
  readonly lowest: number;
  readonly highest: number;
  readonly anyEstimated: boolean;
  /** Countries where spending was counted. */
  readonly spending: number;
}

export function colourBy(topic: MapTopic, countries: readonly Country[]): Colouring {
  const readings = countries.flatMap(country => {
    const found = readTopic(topic, country);
    return found ? [{ iso3: country.iso3, ...found }] : [];
  });
  const values = readings.map(({ value }) => value);
  const breaks = breaksOf(values);
  return {
    paints: new Map(
      readings.map(({ iso3, value, estimated }) => [
        iso3,
        { colour: mapRamp[classOf(value, breaks)]!, estimated },
      ]),
    ),
    breaks,
    lowest: Math.min(...values),
    highest: Math.max(...values),
    anyEstimated: readings.some(({ estimated }) => estimated),
    spending: readings.filter(({ spending }) => spending).length,
  };
}

/** Dollars of a thousand and more in thousands, "$13.9k", so that six of them fit on one line (UX, task 208). */
const inThousands = (value: number, text: string) =>
  /^\$[\d,]+$/.test(text) && value >= 1000
    ? `$${(value / 1000).toFixed(value < 9950 ? 1 : 0).replace('.0', '')}k`
    : text;

/** The numbers under the edges: both ends with their unit, the inner edges without a percent or dollar sign. */
export function edgeLabels(topic: MapTopic, { lowest, breaks, highest }: Colouring): string[] {
  return [lowest, ...breaks, highest].map((value, index, all) => {
    const text = inThousands(value, topic.format(value));
    return index === 0 || index === all.length - 1
      ? text
      : text.replace(/%$/, '').replace(/^\$/, '');
  });
}
