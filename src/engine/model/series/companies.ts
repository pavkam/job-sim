/** What companies make, build and earn: what moves each series, which facts it starts from, and which studies it is only held against. */
import { MATERIAL_EFFECTS } from '../../commodities';
import type { Causes, Facts } from './cause';
import { TRADE, WORTH } from './facts';

export const COMPANIES_CAUSES = {
  investment: [
    {
      id: 'market',
      up: 'Lower prices buy more machines and buildings',
      down: 'Higher prices buy fewer machines and buildings',
      effects: ['spending_put_off'],
    },
    {
      id: 'sales',
      // It can go up while sales are still down: capital that wore out in the slump is built up again.
      up: 'Companies build up machines and buildings that they lack',
      down: 'Companies need fewer machines and buildings, or have fewer to replace',
      from: 'gdp',
      effects: ['sales_expected_months', 'capital_gap_months'],
    },
    {
      id: 'newHomes',
      up: 'Homes are worth more than they cost to build, so builders start more',
      down: 'Existing homes meet more of the demand, so builders start fewer',
      from: 'housePrices',
      effects: ['capital_gap_months'],
    },
    {
      id: 'homes',
      up: 'Households earn more, so they build and repair more homes',
      down: 'Households earn less, so they build and repair fewer homes',
      moves: 'same',
      from: 'labourIncome',
      effects: [
        'construction_cut_homes_new',
        'construction_cut_homes_new_wait',
        'construction_homes_wait_months',
        'construction_cut_homes_renovation',
      ],
    },
    {
      id: 'capital',
      up: 'Banks have more capital to support new lending',
      down: 'Banks lack capital and lend less to companies and home buyers',
    },
    {
      id: 'credit',
      up: 'Banks lend more',
      down: 'Banks lend less',
      moves: 'opposite',
      from: 'badLoans',
      effects: ['credit_tightening', 'credit_threshold'],
    },
    {
      id: 'shortage',
      up: 'Companies can’t get all the machines and buildings they want',
      down: 'Companies can’t get all the machines and buildings they want',
      only: true,
      from: 'capacity',
    },
    {
      id: 'unrest',
      up: 'Less damage from unrest',
      down: 'Damage from unrest',
      moves: 'opposite',
      from: 'unrestCost',
    },
    {
      id: 'rate',
      up: 'Borrowing is cheaper, so companies invest more',
      down: 'Borrowing costs more after inflation, so companies invest less',
      effects: [
        'rate_on_gdp',
        'rate_on_gdp_slump',
        'phillips_slope',
        'pay_never_cut',
        'inflation_anchoring',
        'rate_rule_inflation',
        'rate_unemployment_fade',
        'bank_gap_unsure',
        'rate_smoothing',
        'rate_floor',
        'qe_points',
      ],
    },
    {
      id: 'policy',
      up: 'Companies pay more tax on profits',
      down: 'Companies pay more tax on profits',
      only: true,
      effects: ['profit_tax_investment', 'profit_tax_collected'],
    },
  ],
  capacity: [
    {
      id: 'lost',
      up: 'Companies make more without the lost workers than with them',
      down: 'Companies have fewer hands',
      from: 'jobsLostShock',
    },
    {
      id: 'created',
      up: 'New jobs add output',
      down: 'New jobs add output',
      only: true,
      from: 'jobsCreated',
    },
    {
      id: 'grown',
      up: 'Companies hire more because they sell more',
      down: 'Companies hire fewer because they sell less',
      moves: 'same',
      from: 'gdp',
    },
    {
      id: 'moved',
      up: 'Some whose old place stands empty work elsewhere now',
      down: 'Some whose old place stands empty work elsewhere now',
      only: true,
      from: 'jobsLostKnockOn',
    },
    {
      id: 'worry',
      up: 'People who fear for their jobs get a little less done',
      down: 'People who fear for their jobs get a little less done',
      only: true,
      from: 'worry',
      effects: ['worry_output'],
    },
  ],
  gdp: [
    {
      id: 'consumption',
      up: 'Households spend more',
      down: 'Households spend less',
      moves: 'same',
      from: 'consumption',
    },
    {
      id: 'investment',
      up: 'Companies invest more',
      down: 'Companies invest less',
      moves: 'same',
      from: 'investment',
    },
    {
      id: 'imports',
      up: 'Less is bought from other countries',
      down: 'More is bought from other countries',
    },
    {
      id: 'missing',
      up: 'The state and buyers abroad get more of what they want',
      down: 'The state and buyers abroad can’t get all they want',
    },
    { id: 'abroad', up: 'Other countries buy more', down: 'Other countries buy less' },
    { id: 'state', up: 'The state buys more', down: 'The state buys less' },
    {
      id: 'health',
      up: 'More medical care is needed',
      down: 'Less medical care is needed',
      from: 'healthCost',
    },
    {
      id: 'policing',
      up: 'More police work is needed',
      down: 'Less police work is needed',
      from: 'policingCost',
    },
    {
      id: 'policy',
      up: 'Work in jobs from the state',
      down: 'Work in jobs from the state',
      only: true,
      from: 'policyCost',
    },
    {
      id: 'training',
      up: 'Schools train people without work, and the state pays',
      down: 'Schools train people without work, and the state pays',
      only: true,
      from: 'policyCost',
    },
    {
      id: 'machines',
      up: 'Companies pay for AI and robots. Part of that money goes to makers abroad',
      down: 'Companies pay for AI and robots. Part of that money goes to makers abroad',
      only: true,
      effects: ['automation_cost_share_ai', 'automation_cost_share_robots'],
    },
  ],
  profits: [
    {
      id: 'makers',
      up: 'Producers earn more from fuel, ores and food',
      down: 'Producers earn less from fuel, ores and food',
      effects: MATERIAL_EFFECTS,
    },
    {
      id: 'materials',
      up: 'Companies pay less for fuel, ores and food',
      down: 'Companies pay more for fuel, ores and food',
      effects: MATERIAL_EFFECTS,
    },
    {
      id: 'market',
      up: 'Buyers pay extra for goods in short supply',
      down: 'Sellers discount goods left on their hands',
      effects: ['spending_put_off'],
    },
    {
      id: 'sales',
      up: 'Companies sell more',
      down: 'Companies sell less',
      moves: 'same',
      from: 'gdp',
    },
    {
      id: 'pay',
      up: 'Companies pay less in wages',
      down: 'Companies pay more in wages',
      moves: 'opposite',
      from: 'labourIncome',
    },
    {
      id: 'policy',
      up: 'The state pays a part of new hires',
      down: 'The state pays a part of new hires',
      only: true,
      effects: ['policy_hiring_credit'],
    },
    {
      id: 'theft',
      up: 'Less is stolen from companies',
      down: 'More is stolen from companies',
      moves: 'opposite',
      from: 'crimeCost',
      effects: ['crime_property_unemployment'],
    },
    {
      id: 'moneys',
      up: 'The country’s money moved, and companies gain on what they buy and sell abroad',
      down: 'The country’s money moved, and companies lose on what they buy and sell abroad',
      effects: ['rate_gap_lasts_months', 'debt_abroad_premium', 'trade_price_years'],
    },
  ],
} as const satisfies Causes;

export const COMPANIES_FACTS = {
  investment: [
    'gdp',
    'investment',
    'construction_share_by_buyer',
    'business_capital_to_gdp',
    'state_investment_share_gdp',
    'capital_per_value_added',
  ],
  capacity: ['gdp', 'employment_by_group', 'pay_by_group', 'employment_by_sector'],
  gdp: [
    'gdp',
    'household_consumption',
    'investment',
    'machine_import_share',
    'government_consumption',
    'exports',
    'exports_billed_in',
    'world_price_share_exports',
    'world_price_share_imports',
    'employment_by_sector',
    ...TRADE,
    ...WORTH,
  ],
  profits: ['gdp', 'labour_share', 'business_crime_cost', 'insured_theft_losses'],
} as const satisfies Facts;

/** What studies found on questions that the model answers in another way. The reader sees them, no run changes with them. */
export const COMPANIES_EVIDENCE: readonly string[] = [
  // A check on cost_price_pass_through, not a force of its own (model/effects/costsTechnology.ts).
  'cost_disease_relative_price',
  // How much investment fell with GDP: our judgement, then measured in Europe as a cut for good and a waiting part. The run builds
  // up capital instead, and these are what its investment is held against.
  'investment_response',
  'investment_response_long',
  'investment_response_wait',
  // Read under the new rules only (NewRules in simulation.ts). Leaves this list when they go live, and a test asks for it then.
  'machines_replace_people',
  // How builders lost businesses and the state in real slumps. Businesses build by the model's investment, and the state keeps its
  // budget, so its cuts wait for a rule that cuts it.
  'construction_cut_business',
  'construction_cut_state',
  'construction_cut_state_late',
  // Not read by any implementation yet: loans to companies, except those on offices, are left out (docs/model/homes.md).
  'company_default_output',
];
