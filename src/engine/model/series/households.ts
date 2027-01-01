/** What people spend, and how it is spread: what moves each series, which facts it starts from, and which studies it is only held against. */
import { TAXONOMY } from '../../taxonomy';
import type { CauseInfo, Causes, Facts } from './cause';
import { SUPPORT, WHO_SAVES, WHO_RENTS } from './facts';

export const HOUSEHOLDS_CAUSES = {
  consumption: [
    {
      id: 'market',
      up: 'Lower prices let households buy more',
      down: 'Higher prices leave households with fewer goods',
      effects: ['spending_put_off'],
    },
    {
      id: 'jobless',
      up: 'People who found work spend more',
      down: 'People without work spend less',
      moves: 'same',
      from: 'employed',
      effects: ['consumption_drop_no_income', 'consumption_drop_per_replacement', 'mpc_by_band'],
    },
    {
      id: 'pay',
      up: 'People who earn more spend more',
      down: 'People who earn less spend less',
      moves: 'same',
      from: 'averagePay',
      effects: ['mpc_by_band'],
    },
    {
      id: 'owners',
      up: 'Owners spend part of the higher profits',
      down: 'Owners get less from profits and spend less',
      moves: 'same',
      from: 'profits',
      effects: ['profit_payout_households', 'mpc_dividends', 'profit_payout_months'],
    },
    {
      id: 'ownersAbroad',
      up: 'Owners abroad bear a part of the lost profits',
      down: 'A part of the higher profits goes to owners abroad',
      moves: 'opposite',
      from: 'profits',
      effects: ['profit_abroad_reference', 'profit_payout_households', 'mpc_dividends'],
    },
    {
      id: 'profitsAbroad',
      up: 'Owners here get more from companies abroad',
      down: 'Owners here get less from companies abroad',
      effects: ['profit_abroad_payout_share', 'profit_payout_households', 'mpc_dividends'],
    },
    {
      id: 'interest',
      up: 'Who holds the state’s debt gets more interest and spends part of it',
      down: 'Who holds the state’s debt gets less interest and spends less',
      moves: 'same',
      from: 'interestHere',
      effects: ['mpc_dividends'],
    },
    {
      id: 'theft',
      up: 'More is stolen, and those who took it use most of it',
      down: 'Less is stolen',
      moves: 'same',
      from: 'crimeCost',
      effects: ['crime_property_unemployment', 'mpc_by_band'],
    },
    {
      id: 'shop',
      up: 'A tax cut lets the same money buy more',
      down: 'A higher tax leaves less to buy goods and services',
    },
    {
      id: 'homeTax',
      up: 'Homeowners spend some of their tax saving',
      down: 'Homeowners pay more tax and spend less',
      from: 'housePrices',
      moves: 'opposite',
      effects: ['mpc_dividends'],
    },
    {
      id: 'homes',
      up: 'Homes are worth more, so their owners spend more',
      down: 'Homes are worth less, so their owners spend less',
      moves: 'same',
      from: 'housePrices',
      effects: ['wealth_effect_housing'],
    },
    {
      id: 'rents',
      up: 'Tenants pay less rent and spend more on other things than their landlords cut',
      down: 'Landlords get less rent and cut more than their tenants spend on other things',
      effects: ['rent_new_contract_income', 'mpc_by_band', 'mpc_dividends'],
    },
    {
      id: 'benefits',
      up: 'The state pays people more than its rules at the start say, and they spend a part of it',
      down: 'The state pays people less than its rules at the start say, so they spend less',
      effects: ['mpc_by_band'],
    },
    {
      id: 'owned',
      up: 'People have put aside more than they want to own, so they spend a part of it',
      down: 'People own less than they want to, so they save and spend less',
      effects: ['wealth_effect_stocks'],
    },
    {
      id: 'worry',
      up: 'People who have work save more, because they fear for their jobs',
      down: 'People who have work save more, because they fear for their jobs',
      only: true,
      from: 'unemploymentRate',
      effects: [
        'precautionary_saving_rise',
        'precautionary_saving_rise_later',
        'precautionary_saving_ceiling',
      ],
    },
    {
      id: 'shortage',
      up: 'Shops can’t get all that people want to buy',
      down: 'Shops can’t get all that people want to buy',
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
      up: 'Borrowing is cheaper, so people buy more',
      down: 'Borrowing costs more after inflation, so people buy less',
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
      id: 'prices',
      up: 'Things cost less to make than they would, so the same money buys more',
      down: 'Things cost more to make than they would, so the same money buys less',
      effects: ['cost_price_pass_through', 'wage_curve'],
    },
    {
      id: 'debts',
      up: 'Prices are higher than people expected, so debts owed in money weigh less and those who owe spend more',
      down: 'Prices are lower than people expected, so debts owed in money weigh more and those who owe spend less',
      effects: ['fisher_consumption_elasticity', 'household_loan_years'],
    },
    {
      id: 'policy',
      up: 'Everyone gets the same payment',
      down: 'Everyone gets the same payment',
      only: true,
      from: 'policyCost',
      effects: ['policy_budget', 'mpc_by_band'],
    },
  ],
  gini: [
    {
      id: 'jobless',
      up: 'More people are without pay',
      down: 'Fewer people are without pay',
      moves: 'opposite',
      from: 'employed',
      effects: ['household_sharing'],
    },
    {
      id: 'pay',
      up: 'Pay differs more',
      down: 'Pay differs less',
      from: 'averagePay',
      effects: ['household_sharing'],
    },
    {
      id: 'owners',
      up: 'Owners get more from profits',
      down: 'Owners get less from profits',
      moves: 'same',
      from: 'profits',
      effects: [
        'profit_payout',
        'profit_payout_months',
        'profit_abroad_reference',
        'profits_in_inequality',
        'owners_share',
      ],
    },
    {
      id: 'policy',
      up: 'Everyone gets the same payment',
      down: 'Everyone gets the same payment',
      only: true,
      from: 'policyCost',
    },
  ],
} as const satisfies Causes;

/** The gap with every dollar that owners have: the same reasons, but no part of profits is left out and none waits to be paid out. */
export const GINI_ALL_CAUSES: readonly CauseInfo[] = HOUSEHOLDS_CAUSES.gini.map(cause =>
  cause.id === 'owners'
    ? {
        ...cause,
        up: 'Owners have more, paid out or kept in companies',
        down: 'Owners have less, paid out or kept in companies',
        effects: ['owners_share'],
      }
    : cause,
);

export const HOUSEHOLDS_FACTS = {
  consumption: [
    'gdp',
    'household_consumption',
    ...WHO_SAVES,
    'profit_owned_abroad',
    'spending_share_by_band',
    'eating_out_cheap_share_by_band',
    ...WHO_RENTS,
    'business_crime_cost',
    'insured_theft_losses',
  ],
  gini: ['gini', 'income_share_by_band', 'benefit_replacement', ...SUPPORT, 'profit_owned_abroad'],
} as const satisfies Facts;

/** What studies found on questions that the model answers in another way. The reader sees them, no run changes with them. */
export const HOUSEHOLDS_EVIDENCE: readonly string[] = [
  'consumption_drop_benefits',
  // How much each kind of business lost in real slumps. The run cuts by income tenth instead; these are what it can be held against.
  ...TAXONOMY.sectors.flatMap(({ id }) => [
    `spending_elasticity_${id}_rich`,
    `spending_elasticity_${id}_poorer`,
  ]),
  // How many put off large purchases when they worry. The run counts it in money, by precautionary_saving_rise.
  'large_purchases_per_worry',
  // Read under the new rules only (NewRules in simulation.ts). Leaves this list when they go live, and a test asks for it then.
  'spending_put_off',
  // What worry foretells, and what people save by the unemployment they expect. The run counts saving by how much unemployment rose.
  'expected_unemployment_per_worry',
  'precautionary_saving',
];
