/**
 * Why the same shock hits one country harder: each country runs again with one group of facts of the other. What that changes, on
 * average of both directions, is the part of the gap that this group explains.
 */
import type { PackedEffect } from './files';
import { ownCode } from './model/currency';
import { definitionOf } from './model/define';
import { chooseEffect } from './model/effects';
import {
  CONTRAST_CAUSES,
  type Contrast,
  type ContrastCause,
  type ContrastFact,
  type ContrastMetric,
  type ContrastPart,
  type Country,
  type Fact,
  factKey,
  type IndicatorId,
  type Run,
  WORLD,
} from '../contract';

/**
 * Every fact that a run reads is in exactly one group, or in OF_NO_GROUP with its reason. A test reads along with real runs, so a new
 * rule can't leave its fact out: then a part of the gap between two countries would have no reason, and nobody would see it.
 */
export const FACTS: Readonly<Record<ContrastCause, readonly IndicatorId[]>> = {
  work: [
    'employment_by_group',
    'employment_by_occupation',
    'pay_by_group',
    'pay_by_occupation',
    'pay_spread_within',
    'automation_exposure',
    'robot_exposure',
    'group_by_sector',
    'employment_by_sector',
  ],
  benefits: [
    'benefit_coverage',
    'benefit_right_after_job_loss',
    'benefit_replacement',
    'benefit_months',
    'benefit_paid_months',
    'benefit_steps',
    'assistance_coverage',
    'assistance_replacement',
    // Who leaves work for good after a job loss, and what they then get.
    'early_exit_retire_share',
    'early_exit_retire_years',
    'early_exit_disabled_share',
    'early_exit_disabled_years',
    'pension_coverage',
    'pension_replacement',
    'disability_coverage',
  ],
  informal: ['informal_share', 'informal_share_nonfarm'],
  // With how many of them die: more of those out of work do.
  finding: ['job_finding_rate', 'unemployment_rate', 'working_age_death_rate'],
  // All that people and companies owe, what they could fall back on, and what makes loans fail.
  homeLoans: [
    'company_debt',
    'bank_loans_companies',
    'company_monetary_loan_share',
    'company_foreign_creditor_share',
    'mortgage_debt',
    'consumer_debt',
    'mortgage_default_rate',
    'bad_loans',
    'savings_months',
    'office_loans',
    'office_vacancy',
  ],
  // With what the state owes, for how long and to whom.
  taxes: [
    'tax_revenue',
    'tax_by_type',
    'tax_average_pay',
    'income_tax_from',
    'income_tax_rate',
    'worker_contribution_from',
    'worker_contribution_rate',
    'company_contribution_from',
    'company_contribution_rate',
    'government_balance',
    'public_debt',
    'interest_rate_debt',
    'debt_maturity',
    'state_debt_due_year',
    'state_debt_floating',
    'public_debt_held_by',
  ],
  // With the money that they are billed in, and how much of what is sold and bought has one price in the whole world.
  exports: [
    'exports',
    'exports_billed_in',
    'world_price_share_exports',
    'world_price_share_imports',
  ],
  investment: [
    'investment',
    'machine_import_share',
    'construction_share_by_buyer',
    'capital_per_value_added',
    'business_capital_to_gdp',
    'state_investment_share_gdp',
    // What a dollar of machines and buildings costs a year: its wear, and what owners and lenders ask for the money in it.
    'depreciation_rate',
    'safe_return',
    'owners_ask_for_risk',
    'lenders_ask_for_risk',
    'company_capital_borrowed',
  ],
  spending: [
    'household_consumption',
    'consumption_import_share',
    'government_consumption',
    'government_spending',
    'welfare_spending',
    'health_spending',
    'police_spending',
    'prison_spending',
    'saving_rate_by_band',
    'spending_share_by_band',
    'eating_out_cheap_share_by_band',
    'income_share_by_band',
    'consumption_share_by_band',
    'gini',
    // Who rents, and how fast a rent follows what people can pay.
    'actual_rent_share',
    'actual_rent_share_by_income',
    'home_tenure_by_income',
    'tenants_moved_share',
    'rent_running_rule',
    'rent_contract_months',
    'rent_level_months',
    'rent_rise_cap_3y',
  ],
  // Pay as surveys find it is a part of labour income, and says what people's time is worth to them against what they are offered.
  pay: ['labour_share', 'average_pay', 'profit_owned_abroad', 'profit_received_abroad'],
  sectors: [
    'sector_value_added',
    'sector_inputs',
    'sector_household_share',
    'sector_export_share',
    'sector_pay_share',
    'sector_self_employed_share',
  ],
  // Who sets the rate and how, the rate at the start, and how far inflation stands from what people expect.
  money: [
    'monetary_regime',
    'policy_rate',
    'union_gdp_weight',
    'inflation',
    'inflation_expected',
    'inflation_expected_by_year',
    'inflation_target',
    // What its money is worth: the rate of the others, what is owned and owed abroad and in which money, and what a bank did at zero.
    'policy_rate_abroad',
    'foreign_assets_share_gdp',
    'foreign_liabilities_share_gdp',
    'foreign_owned_in_currency',
    'foreign_owed_in_currency',
    'investment_income_received_share_gdp',
    'investment_income_paid_share_gdp',
    'state_debt_in_currency',
    'trend_growth_real',
    'trend_growth_prices',
    'money_held_down',
    'money_held_down_bought',
    // What a bank steers of which nobody knows how it decides.
    'policy_steers',
    'managed_against',
    'money_may_leave',
    'bank_price_target',
  ],
};

const SIZE =
  'How large the country is and what it earns in dollars. Changes are shares, so this changes none.';
const SOCIETY = 'What the shock does to people’s lives. It hardly acts back on GDP and jobs.';

/** These move nothing in a run, so for what makes a country different they don't count as read. */
export const EARNINGS =
  'Only read for what people earn and who is poor, after the run. It moves nothing in it.';

/** What a run reads and no group swaps. A test proves that all of it together moves GDP and jobs by next to nothing. */
export const OF_NO_GROUP: Partial<Record<IndicatorId, string>> = {
  gdp: SIZE,
  workforce: SIZE,
  population: SIZE,
  pay_median: EARNINGS,
  pay_top_tenth_from: EARNINGS,
  poverty_line: EARNINGS,
  below_poverty_line: EARNINGS,
  population_by_age: EARNINGS,
  trust_in_government: SOCIETY,
  birth_rate: SOCIETY,
  sex_ratio_at_birth: SOCIETY,
  infant_mortality_girls: SOCIETY,
  infant_mortality_boys: SOCIETY,
  theft_rate: SOCIETY,
  insured_theft_losses: SOCIETY,
  business_crime_cost: SOCIETY,
};

/** The facts that can be said as the reason, where a group has more than its main ones: at most those that contrastAt has words for. */
const SAID: Partial<Record<ContrastCause, readonly IndicatorId[]>> = {
  // Not benefit_coverage: it counts who was out of work before, and with the right after a job loss known it says nothing about the loss.
  benefits: [
    'benefit_right_after_job_loss',
    'benefit_replacement',
    'benefit_months',
    'assistance_coverage',
    'assistance_replacement',
  ],
  informal: ['informal_share'],
  finding: ['job_finding_rate'],
  homeLoans: ['savings_months'],
  taxes: ['tax_revenue'],
  investment: ['investment', 'machine_import_share'],
  spending: ['government_consumption'],
  pay: ['labour_share'],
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

const perWorker = (country: Country): number =>
  shareOf(country, 'gdp') / shareOf(country, 'workforce');

/** What is counted by the money it is in. */
const BY_MONEY: readonly IndicatorId[] = [
  'exports_billed_in',
  'state_debt_in_currency',
  'foreign_owned_in_currency',
  'foreign_owed_in_currency',
];
/** Amounts of money. Lent to another country they count as the same part of what a worker makes there. */
export const IN_DOLLARS: readonly IndicatorId[] = ['average_pay', 'tax_average_pay'];

/** The moneys that these facts have a name for. All others are together. */
const NAMED: readonly string[] = ['USD', 'EUR'];
/**
 * What a country bills, owns and owes in its own money, called so also where that is the dollar or the euro. Lent to another country,
 * it is in that one's own money: the United States owe in their own, so with their facts Germany does too. And foreign money stays
 * foreign: the euros that the United States owe are dollars where Germany has their facts.
 */
function inOwnMoney(country: Country, taker = country): readonly (readonly [string, Fact])[] {
  const [code, takers] = [country, taker].map(one => ownCode(definitionOf(one).money.currency));
  const elsewhere = code !== undefined && NAMED.includes(code) ? code : 'other';
  const facts = new Map<string, Fact>();
  for (const [key, fact] of Object.entries(country.facts)) {
    const id = BY_MONEY.find(one => key.startsWith(`${one}:`));
    const money = id && key.slice(id.length + 1);
    const lent =
      id === undefined || money === undefined
        ? key
        : money === code
          ? factKey(id, 'own')
          : money === takers
            ? factKey(id, elsewhere)
            : key;
    const there = facts.get(lent);
    facts.set(lent, there ? { ...there, value: there.value + fact.value } : fact);
  }
  return [...facts];
}

/**
 * The country with one group of facts of the other. Imports take what is left, as always. Where that would be less than either of
 * the two imports, people at home buy the rest, because no country lives without buying abroad.
 */
export function withFactsOf(country: Country, giver: Country, cause: ContrastCause): Country {
  const mixed: Country = {
    ...country,
    facts: Object.fromEntries([
      ...inOwnMoney(country).filter(([key]) => !isIn(cause, key)),
      ...inOwnMoney(giver, country).filter(([key]) => isIn(cause, key)),
    ]),
  };
  const missing = Math.min(importsOf(country), importsOf(giver)) - importsOf(mixed);
  const { household_consumption: bought } = mixed.facts;
  const richer = perWorker(country) / perWorker(giver);
  return {
    ...mixed,
    facts: {
      ...mixed.facts,
      ...(missing > 0 && bought
        ? { household_consumption: { ...bought, value: bought.value + missing } }
        : {}),
      // Amounts in dollars: they are borrowed as the same part of what a worker makes.
      ...Object.fromEntries(
        IN_DOLLARS.flatMap(id => {
          const own = mixed.facts[id];
          return isIn(cause, id) && own && Number.isFinite(richer)
            ? [[id, { ...own, value: own.value * richer }] as const]
            : [];
        }),
      ),
    },
  };
}

/** Whether people can walk away from a home loan is no fact but a row of the evidence, chosen by place. */
export function withLawOf(
  effects: readonly PackedEffect[],
  giver: Country,
): readonly PackedEffect[] {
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
  return (SAID[cause] ?? FACTS[cause]).flatMap(indicator => {
    if (
      indicator === 'benefit_months' &&
      (own.facts.benefit_paid_months || other.facts.benefit_paid_months)
    ) {
      const here = own.facts.benefit_paid_months;
      const there = other.facts.benefit_paid_months;
      // A replacement threshold cannot be compared to the last actual payment.
      return here && there
        ? [{ indicator: 'benefit_paid_months' as const, own: here.value, other: there.value }]
        : [];
    }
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
