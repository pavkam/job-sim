/** Made-up facts for the example countries of the tests. Not one number here is real, and none reaches the app. */
import {
  factKey,
  GROUP_IDS,
  TAX_IDS,
  type Fact,
  type FactKey,
  type GroupId,
  type IndicatorId,
} from '../contract';
import { hash, random } from './random';
import { SPENDING_KINDS } from './spendingKinds';
import { TAXONOMY } from './taxonomy';

const PAY: Readonly<Record<GroupId, number>> = {
  farming: 0.6,
  factory: 0.9,
  trades: 0.9,
  services: 0.7,
  care: 1.1,
  office: 1,
  knowledge: 1.6,
  executive: 2.2,
};

/** Adds everything that the engine needs and `known` lacks. */
export function withExampleFacts(
  iso3: string,
  known: Readonly<Record<FactKey, Fact>>,
): Readonly<Record<FactKey, Fact>> {
  const draw = random(hash(iso3));
  const facts: Record<FactKey, Fact> = { ...known };
  const has = new Set(Object.keys(known).map(key => key.split(':')[0]!));
  const between = (low: number, high: number): number => low + (high - low) * draw();
  const set = (id: IndicatorId, value: number, ...category: string[]): void => {
    if (!has.has(id)) {
      facts[factKey(id, ...category)] = {
        value,
        year: 2025,
        quality: 'estimated',
      };
    }
  };
  const valueOf = (id: IndicatorId): number => facts[id]!.value;

  set('workforce', Math.round(10 ** between(5.5, 7.5)));
  set('unemployment_rate', between(0.03, 0.12));
  set('employment', Math.round(valueOf('workforce') * (1 - valueOf('unemployment_rate'))));
  set('population', 2 * valueOf('workforce'));
  set('gdp', valueOf('workforce') * between(8000, 90000));
  set('labour_share', between(0.5, 0.6));
  set('average_pay', (valueOf('gdp') * 0.4) / valueOf('employment'));
  set('household_consumption', between(0.55, 0.62));
  set('investment', between(0.2, 0.24));
  set('government_consumption', between(0.15, 0.2));
  set('exports', between(0.2, 0.4));
  const spent = (
    ['household_consumption', 'investment', 'government_consumption', 'exports'] as const
  )
    .map(valueOf)
    .reduce((a, b) => a + b, 0);
  set('imports', spent - 1);
  set('tax_revenue', between(0.25, 0.4));
  [0.25, 0.25, 0.1, 0.3, 0.05, 0.02, 0.03].forEach((part, k) =>
    set('tax_by_type', part * valueOf('tax_revenue'), TAX_IDS[k]!),
  );
  set('government_spending', valueOf('tax_revenue') + 0.06);
  set('government_balance', -0.02);
  const flat: Partial<Record<IndicatorId, readonly [number, number]>> = {
    welfare_spending: [0.06, 0.12],
    unemployment_spending: [0.005, 0.015],
    health_spending: [0.03, 0.07],
    police_spending: [0.008, 0.012],
    prison_spending: [0.002, 0.004],
    public_debt: [0.3, 1],
    interest_rate_debt: [0.02, 0.04],
    gini: [0.27, 0.45],
    benefit_coverage: [0.3, 0.8],
    benefit_replacement: [0.4, 0.6],
    benefit_months: [6, 18],
    mortgage_debt: [0.2, 0.6],
    consumer_debt: [0.1, 0.2],
    savings_months: [2, 5],
    mortgage_default_rate: [0.01, 0.03],
    bad_loans: [0.01, 0.05],
    office_vacancy: [0.06, 0.15],
    office_loans: [0.05, 0.1],
    business_crime_cost: [0.002, 0.008],
    insured_theft_losses: [0.0005, 0.002],
    theft_rate: [500, 3000],
    working_age_death_rate: [200, 500],
    trust_in_government: [0.3, 0.6],
    job_finding_rate: [0.08, 0.25],
    long_term_unemployed_share: [0.1, 0.5],
    informal_share: [0.05, 0.6],
    public_sector_share: [0.08, 0.25],
  };
  for (const [id, [low, high]] of Object.entries(flat)) {
    set(id as IndicatorId, between(low, high));
    // A fact that is gone left its place here, so that the examples stay the ones the tests were written for.
    if (id === 'theft_rate') {
      draw();
    }
  }

  const shares = (
    id: IndicatorId,
    names: readonly string[],
    weight: (k: number) => number,
  ): void => {
    const weights = names.map((_, k) => weight(k));
    const sum = weights.reduce((a, b) => a + b, 0);
    names.forEach((name, k) => set(id, weights[k]! / sum, name));
  };
  const tenths = Array.from({ length: 10 }, (_, k) => `d${k + 1}`);
  shares('employment_by_group', GROUP_IDS, () => between(0.5, 1.5));
  shares('income_share_by_band', tenths, k => (k + 1) ** 1.3);
  shares('consumption_share_by_band', tenths, k => k + 1);
  tenths.forEach((name, k) => set('saving_rate_by_band', 0.03 * k, name));
  GROUP_IDS.forEach(id => set('pay_by_group', PAY[id] * between(0.9, 1.1), id));
  const top = TAXONOMY.occupations.filter(({ parent }) => parent === undefined);
  shares(
    'employment_by_occupation',
    top.map(({ id }) => id),
    () => between(0.5, 1.5),
  );
  const sectors = TAXONOMY.sectors.map(({ id }) => id);
  shares('employment_by_sector', sectors, () => between(0.5, 1.5));
  shares('sector_value_added', sectors, () => between(0.5, 1.5));
  for (const id of sectors) {
    set('sector_household_share', between(0.1, 0.8), id);
    set('sector_export_share', between(0, 0.2), id);
  }
  // New facts go last: every draw moves the ones after it, and with them every example.
  set('assistance_replacement', between(0, 0.4));
  set('assistance_coverage', between(0.3, 0.7));
  set('profit_owned_abroad', between(0, 0.3));
  set('profit_received_abroad', between(0.005, 0.05));
  // Budgets by tenth without draws, so no example before them moves: the richer, the more of leisure, travel and eating out.
  const kinds = [
    ...new Set(
      [...SPENDING_KINDS.keys()].map(kind => (kind.startsWith('eat_out') ? 'eat_out' : kind)),
    ),
  ];
  const LUXURY = new Set(['eat_out', 'travel', 'leisure', 'care', 'goods_durable']);
  tenths.forEach((band, k) => {
    const weights = kinds.map(kind => (LUXURY.has(kind) ? 0.5 + 0.15 * k : 1.5 - 0.08 * k));
    const sum = weights.reduce((a, b) => a + b, 0);
    kinds.forEach((kind, j) => set('spending_share_by_band', weights[j]! / sum, band, kind));
    set('eating_out_cheap_share_by_band', 0.8 - 0.05 * k, band);
  });
  shares(
    'construction_share_by_buyer',
    ['homes_new', 'homes_renovation', 'business', 'state'],
    () => between(0.5, 1.5),
  );
  set('early_exit_retire_share', between(0.03, 0.06));
  set('early_exit_disabled_share', between(0.01, 0.03));
  set('pension_coverage', between(0.3, 1));
  set('disability_coverage', between(0.2, 1));
  set('pension_replacement', between(0.3, 0.7));
  set('early_exit_retire_years', between(1, 4));
  set('early_exit_disabled_years', between(12, 22));
  set('business_capital_to_gdp', between(1.5, 2.5));
  set('state_investment_share_gdp', between(0.03, 0.05));
  sectors.forEach(id => set('capital_per_value_added', between(1, 4), id));
  // Tenants without draws: fewer among the rich. Half of the leases follow prices, half end after a year.
  ['q1', 'q2', 'q3', 'q4', 'q5'].forEach((fifth, k) =>
    set('home_tenure_by_income', 0.5 - 0.08 * k, fifth, 'rent_market'),
  );
  ['q1', 'q2', 'q3', 'q4', 'q5'].forEach((fifth, k) =>
    set('actual_rent_share_by_income', 0.15 - 0.03 * k, fifth),
  );
  set('actual_rent_share', 0.05);
  set('tenants_moved_share', 0.12);
  set('rent_running_rule', 0.5, 'prices');
  set('rent_running_rule', 0.5, 'contract_end');
  set('rent_contract_months', 12);
  sectors.forEach(id => {
    set('sector_pay_share', between(0.3, 0.7), id);
    set('sector_self_employed_share', between(0, 0.5), id);
  });
  return facts;
}
