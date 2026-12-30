/**
 * Why the same shock hits one country harder: each country runs again with one group of facts of the other. What that changes, on
 * average of both directions, is the part of the gap that this group explains.
 */
import type { PackedEffect } from './files';
import { chooseEffect } from './model/effects';
import {
  CONTRAST_CAUSES,
  type Contrast,
  type ContrastCause,
  type ContrastFact,
  type ContrastMetric,
  type ContrastPart,
  type Country,
  type IndicatorId,
  type Run,
  WORLD,
} from '../contract';

const FACTS: Readonly<Record<ContrastCause, readonly IndicatorId[]>> = {
  work: ['employment_by_group', 'pay_by_group', 'group_by_sector', 'employment_by_sector'],
  benefits: [
    'benefit_coverage',
    'benefit_right_after_job_loss',
    'benefit_replacement',
    'benefit_months',
    'assistance_coverage',
    'assistance_replacement',
  ],
  informal: ['informal_share'],
  finding: ['job_finding_rate', 'unemployment_rate'],
  homeLoans: ['mortgage_default_rate', 'bad_loans', 'savings_months'],
  taxes: ['tax_revenue', 'tax_by_type'],
  exports: ['exports'],
  investment: ['investment', 'construction_share_by_buyer'],
  spending: [
    'household_consumption',
    'government_consumption',
    'saving_rate_by_band',
    'income_share_by_band',
    'gini',
  ],
  pay: ['labour_share'],
  sectors: [
    'sector_value_added',
    'sector_inputs',
    'sector_household_share',
    'sector_export_share',
    'office_vacancy',
  ],
  // Who sets the rate and how, the rate at the start, and how far inflation stands from what people expect.
  money: [
    'monetary_regime',
    'policy_rate',
    'union_gdp_weight',
    'inflation',
    'inflation_expected',
    'inflation_target',
  ],
};

const isIn = (cause: ContrastCause, key: string): boolean =>
  (FACTS[cause] as readonly string[]).includes(key.split(':')[0]!);

const shareOf = ({ facts }: Country, indicator: IndicatorId): number =>
  facts[indicator]?.value ?? 0;

/** Imports as the model has them: what is left of all spending once GDP is taken off. */
const importsOf = (country: Country): number =>
  shareOf(country, 'household_consumption') +
  shareOf(country, 'government_consumption') +
  shareOf(country, 'investment') +
  shareOf(country, 'exports') -
  1;

/**
 * The country with one group of facts of the other. Imports take what is left, as always. Where that would be less than either of
 * the two imports, people at home buy the rest, because no country lives without buying abroad.
 */
export function withFactsOf(country: Country, giver: Country, cause: ContrastCause): Country {
  const mixed: Country = {
    ...country,
    facts: Object.fromEntries([
      ...Object.entries(country.facts).filter(([key]) => !isIn(cause, key)),
      ...Object.entries(giver.facts).filter(([key]) => isIn(cause, key)),
    ]),
  };
  const missing = Math.min(importsOf(country), importsOf(giver)) - importsOf(mixed);
  const bought = mixed.facts.household_consumption;
  return missing > 0 && bought
    ? {
        ...mixed,
        facts: {
          ...mixed.facts,
          household_consumption: { ...bought, value: bought.value + missing },
        },
      }
    : mixed;
}

/** Whether people can walk away from a home loan is no fact but a row of the evidence, chosen by place. */
function withLawOf(effects: readonly PackedEffect[], giver: Country): readonly PackedEffect[] {
  const id = 'price_fall_alone';
  const law = chooseEffect(effects, id, giver);
  return law === undefined
    ? effects
    : [...effects.filter(effect => effect.id !== id), { ...law, appliesTo: WORLD }];
}

type Changes = Readonly<Record<ContrastMetric, Float32Array>>;

function changesOf({ metrics: { gdp, employed }, total }: Run): Changes {
  return {
    gdp: Float32Array.from(gdp.values, value => value / gdp.baseline - 1),
    employed: Float32Array.from(employed.values, value => (value - employed.baseline) / total),
  };
}

/**
 * How much of its own slump a country's central bank looks at: all of it where it sets its own rate, its part of the union's GDP in
 * a currency union, and none where the rate follows another country's. Said as union_gdp_weight, which it is for a union.
 */
function ownWeight({ facts }: Country): number | undefined {
  const regime = Object.keys(facts).find(key => key.startsWith('monetary_regime:'));
  if (regime === undefined) {
    return undefined;
  }
  const kind = regime.split(':')[1]!.split('|');
  if (kind[0] === 'target') {
    return 1;
  }
  if (kind[0] === 'union' && kind[1] === 'none') {
    return facts.union_gdp_weight?.value;
  }
  return kind[0] === 'none' ? undefined : 0;
}

function mainFacts(cause: ContrastCause, own: Country, other: Country): ContrastFact[] {
  if (cause === 'money') {
    const [here, there] = [ownWeight(own), ownWeight(other)];
    const weight: ContrastFact[] =
      here === undefined || there === undefined
        ? []
        : [{ indicator: 'union_gdp_weight', own: here, other: there }];
    const [a, b] = [own.facts.policy_rate, other.facts.policy_rate];
    return [
      ...weight,
      ...(a && b ? [{ indicator: 'policy_rate' as const, own: a.value, other: b.value }] : []),
    ];
  }
  return FACTS[cause].flatMap(indicator => {
    const [here, there] = [own.facts[indicator], other.facts[indicator]];
    return here && there ? [{ indicator, own: here.value, other: there.value }] : [];
  });
}

export interface ContrastWork {
  /** The next piece: how much is done, 0 to 1, or the answer. */
  readonly next: () => Contrast | number;
}

export function beginContrast(
  own: Country,
  other: Country,
  effects: readonly PackedEffect[],
  run: (country: Country, effects: readonly PackedEffect[]) => Run,
): ContrastWork {
  const parts: ContrastPart[] = [];
  let start: readonly [Changes, Changes] | undefined;
  return {
    next: () => {
      if (start === undefined) {
        start = [changesOf(run(own, effects)), changesOf(run(other, effects))];
        return 1 / (CONTRAST_CAUSES.length + 1);
      }
      const [here, there] = start;
      const cause = CONTRAST_CAUSES[parts.length];
      if (cause !== undefined) {
        const swapped = (country: Country, giver: Country): Changes =>
          changesOf(
            run(
              withFactsOf(country, giver, cause),
              cause === 'homeLoans' ? withLawOf(effects, giver) : effects,
            ),
          );
        const [a, b] = [swapped(own, other), swapped(other, own)];
        const amounts = (metric: ContrastMetric): Float32Array =>
          here[metric].map(
            (value, m) => (value - a[metric][m]! + (b[metric][m]! - there[metric][m]!)) / 2,
          );
        const isEstimate = (country: Country): boolean =>
          Object.entries(country.facts).some(
            ([key, { quality }]) => isIn(cause, key) && quality === 'estimated',
          );
        parts.push({
          cause,
          amounts: { gdp: amounts('gdp'), employed: amounts('employed') },
          borrowed: {
            gdp: { own: a.gdp, other: b.gdp },
            employed: { own: a.employed, other: b.employed },
          },
          facts: mainFacts(cause, own, other),
          estimated: isEstimate(own) || isEstimate(other),
        });
        if (parts.length < CONTRAST_CAUSES.length) {
          return (parts.length + 1) / (CONTRAST_CAUSES.length + 1);
        }
      }
      return {
        own: own.iso3,
        other: other.iso3,
        changes: {
          gdp: { own: here.gdp, other: there.gdp },
          employed: { own: here.employed, other: there.employed },
        },
        parts,
      };
    },
  };
}
