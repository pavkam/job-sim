/** The words for what a category stands for. */
export const AGE_IDS = ['0_14', '15_64', '65_plus'] as const;
/** Steps of a tax or a contribution, from the lowest pay up. */
export const STEP_IDS = Array.from({ length: 24 }, (_, i) => `s${i + 1}`);
/** Years in the job. */
export const TENURE_IDS = ['y1', 'y5', 'y10'] as const;
export const TAX_IDS = [
  'income',
  'social',
  'profit',
  'consumption',
  'property',
  'trade',
  'other',
] as const;
export const INCOME_IDS = ['wages', 'self_employment', 'capital', 'pensions', 'benefits'] as const;
/** Tenths of the people from poorest to richest. 'top1' is part of d10 and never added to the tenths. */
/** Where people stand when they are lined up by what they have, in 100 people. */
export const BAND_NAMES: Readonly<Record<string, string>> = {
  d1: 'Lowest 10%',
  d2: '11% to 20%',
  d3: '21% to 30%',
  d4: '31% to 40%',
  d5: '41% to 50%',
  d6: '51% to 60%',
  d7: '61% to 70%',
  d8: '71% to 80%',
  d9: '81% to 90%',
  d10: 'Highest 10%',
  top1: 'Highest 1%',
};
export const BAND_IDS = [
  'd1',
  'd2',
  'd3',
  'd4',
  'd5',
  'd6',
  'd7',
  'd8',
  'd9',
  'd10',
  'top1',
] as const;

export const ASSET_IDS = [
  'equity_listed',
  'business_unlisted',
  'housing',
  'deposits',
  'bonds',
  'pensions',
] as const;
export const ASSET_NAMES = {
  equity_listed: 'Shares of listed companies',
  business_unlisted: 'Own businesses',
  housing: 'Homes and land',
  deposits: 'Money in the bank',
  bonds: 'Bonds',
  pensions: 'Pension savings',
} as const satisfies Record<(typeof ASSET_IDS)[number], string>;

export const INCOME_NAMES = {
  wages: 'Wages',
  self_employment: 'Own work or business',
  capital: 'Rent, interest, profits',
  pensions: 'Pensions',
  benefits: 'Benefits',
} as const satisfies Record<(typeof INCOME_IDS)[number], string>;
export const TAX_NAMES = {
  income: 'Tax on income',
  social: 'Social contributions',
  profit: 'Tax on company profits',
  consumption: 'Tax on spending',
  property: 'Tax on property',
  trade: 'Tax on trade',
  other: 'Other taxes',
} as const satisfies Record<(typeof TAX_IDS)[number], string>;
/** To whom a state owes its debt. */
export const HOLDER_NAMES = {
  abroad: 'Owners abroad',
  central_bank: 'The central bank',
  banks: 'Banks',
  funds: 'Insurers, pension funds and other funds',
  others: 'Households, companies and public bodies',
} as const;
/** Ways to live in a home. */
export const HOME_TENURE_NAMES = {
  own_outright: 'Own it without a mortgage',
  own_mortgage: 'Own it with a mortgage',
  rent_market: 'Rent at the market price',
  rent_reduced: 'Rent at a reduced price',
  other: 'Live there free or in another way',
} as const;
/** What happens to the rent of a tenant who stays. */
export const RENT_RULE_NAMES = {
  prices: 'Follows prices, or may rise no more than they do',
  steps: 'Rises by steps written in the lease',
  local_level: 'May rise up to what is usual in the area',
  contract_end: 'Is set anew when the lease ends',
  landlord: 'The landlord may raise it from time to time',
  costs: 'Follows the costs of the landlord',
  other: 'Another rule, or not known',
} as const;
/** Kinds of what one country owns in another. */
export const CLAIM_NAMES = {
  all: 'Everything',
  direct: 'Companies owned or controlled',
  shares: 'Shares',
  bonds: 'Bonds',
  loans: 'Loans, deposits and unpaid bills',
  reserves: 'Reserves of the central bank',
  derivatives: 'Derivatives',
} as const;
export const RELIGION_NAMES = {
  christian: 'Christians',
  muslim: 'Muslims',
  unaffiliated: 'No religion',
  hindu: 'Hindus',
  buddhist: 'Buddhists',
  jewish: 'Jews',
  other: 'Other religions',
} as const;

const ARRANGEMENT_NAMES: Readonly<Record<string, string>> = {
  foreign: "Uses another country's money",
  board: 'Fixed by law, every note backed by foreign money',
  peg: 'Fixed',
  stabilised: 'Kept within a narrow band',
  crawling: 'Moves by small steps set in advance',
  crawl_like: 'Follows a steady trend within a narrow band',
  band: 'Kept within a wider band',
  managed: 'Steered without a fixed path',
  floating: 'Set by the market, the central bank steps in at times',
  free: 'Set by the market',
};
const ANCHOR_NAMES: Readonly<Record<string, string>> = {
  USD: 'US dollar',
  EUR: 'Euro',
  composite: 'A basket of currencies',
  none: 'No currency named',
};
const STEERS_NAMES: Readonly<Record<string, string>> = {
  money: 'The amount of money',
  indicators: 'No stated target, it watches several numbers',
  nothing: 'Nothing yet',
};
const RULE_NAMES: Readonly<Record<string, string>> = {
  national: 'Its own rule',
  union: 'Rule of its union',
  debt: 'Highest debt',
  deficit: 'Highest deficit',
  structural_deficit: 'Highest deficit without the business cycle',
  structural_deficit_regions: 'The same for the regions together',
  debt_fall_high: 'How much debt must fall a year above 90% of GDP',
  debt_fall: 'How much debt must fall a year between 60 and 90% of GDP',
  deficit_cut: 'How much a deficit that is too high must fall a year',
  freeze_pay: 'Debt above which public pay is frozen',
  freeze_social: 'Debt above which social assistance is frozen too',
  plan: 'Length of the plan',
  plan_longest: 'Longest plan',
};
const FARM_WORKER_NAMES: Readonly<Record<string, string>> = {
  employees: 'Hired',
  employers: 'Employers',
  alone: 'On their own',
  helping: 'Helping their family',
};
const HOUSEHOLD_NAMES: Readonly<Record<string, string>> = {
  alone: 'Alone',
  couple: 'As a couple',
  couple_children: 'As a couple with children',
  parent_alone: 'Alone with children',
  wider: 'In a wider household',
  women: 'Women',
  men: 'Men',
};
const MEASURE_NAMES: Readonly<Record<string, string>> = {
  money: 'In dollars',
  buys: 'By what it buys there',
};
const LOSS_NAMES: Readonly<Record<string, string>> = { yes: 'After some years', no: 'Never' };
const LAWFUL_NAMES: Readonly<Record<string, string>> = {
  prices: 'Steady prices',
  prices_first: 'Steady prices first, then what helps the economy',
  several: 'Several aims side by side',
  worth: 'The worth of the money',
};
const DECIDER_NAMES: Readonly<Record<string, string>> = {
  bank: 'The central bank itself',
  government: 'The government has to agree',
};
const LEVER_NAMES: Readonly<Record<string, string>> = {
  rate: 'An interest rate',
  amount: 'The amount of money and loans',
  both: 'A rate and an amount',
};
const LEAVING_NAMES: Readonly<Record<string, string>> = {
  permit: 'Only if the central bank says yes',
  limit: 'Freely up to a sum',
  rationed: 'Free by law, but there are too few dollars',
  free: 'Freely',
};
const AIM_NAMES: Readonly<Record<string, string>> = {
  law: 'Held at a rate by a law or a treaty',
  promise: 'Held at a rate by a promise of its own',
  steered: 'Steered, without a promised rate',
  level: 'Set by the market, but the central bank may move it when it is too high or too low',
  calm: 'Set by the market, the central bank only calms wild days',
  market: 'Set by the market',
};
const HELD_NAMES: Readonly<Record<string, string>> = { yes: 'It did', no: 'It did not' };
const EDGE_NAMES: Readonly<Record<string, string>> = { from: 'From', to: 'To' };
const MONEY_NAMES: Readonly<Record<string, string>> = {
  own: 'Its own money',
  USD: 'Dollars',
  EUR: 'Euros',
  other: 'Other money',
};
const SIZE_NAMES: Readonly<Record<string, string>> = {
  small: '1 to 9 people',
  middle: '10 to 49 people',
  large: '50 people or more',
};
const COMPANY_SIZE_NAMES: Readonly<Record<string, string>> = {
  all: 'All sizes',
  '1_4': '1 to 4 people',
  '5_9': '5 to 9 people',
  '10_plus': '10 people or more',
  under_500: 'Fewer than 500 people',
  '500_plus': '500 people or more',
};
const BORROWER_NAMES: Readonly<Record<string, string>> = {
  households: 'Loans to people',
  companies: 'Loans to companies',
};
const GROWTH_NAMES: Readonly<Record<string, string>> = {
  of_revenue_growth: 'Share of the growth of revenue',
  lowest: 'Always allowed',
  highest: 'Never more than',
};
const ANSWER_NAMES: Readonly<Record<string, string>> = {
  number: 'A rule with a number that we read',
  no_number: 'A rule without a number for debt or deficit as a share of GDP',
  unread: 'A rule whose number we have not read',
};
const FUND_IN_NAMES: Readonly<Record<string, string>> = {
  all: 'All that the state gets from oil, gas or ores',
  above_price: 'Only what comes in above the price or income that the budget counts on',
  surplus: "What the budget doesn't need",
  none: 'The state has no such fund',
};
const FUND_OUT_NAMES: Readonly<Record<string, string>> = {
  return: 'About what the fund earns in the long run, or a part of it',
  shortfall: 'What oil brings in less than planned',
  budget: 'What the budget of the year says',
  ceiling: 'Up to a limit that follows what came in the year before',
  loan: 'Only as a loan that must be paid back',
  emergency: 'Only in hard times or an emergency',
  need: 'What the state asks for',
};
/** m1 to m61: the month without work from which something holds. */
const MONTH_NAMES: Readonly<Record<string, string>> = Object.fromEntries(
  Array.from({ length: 61 }, (_, i) => [`m${i + 1}`, `From month ${i + 1}`]),
);
/** By the level of schooling that the work asks for, as the list of occupations of the ILO has it. */
const SCHOOLING_NAMES: Readonly<Record<string, string>> = {
  level1: 'Simple work',
  level2: 'Work that asks for some training',
  level3: 'Work that asks for a diploma',
  level4: 'Work that asks for a degree',
};
const TENURE_NAMES: Readonly<Record<string, string>> = {
  y1: 'After 1 year in the job',
  y5: 'After 5 years in the job',
  y10: 'After 10 years in the job',
};

/** Categories that are the same word in several indicators and mean something else in each. */
export const PART_NAMES: Readonly<Partial<Record<string, Readonly<Record<string, string>>>>> = {
  income_source_by_band: INCOME_NAMES,
  income_source_by_group: INCOME_NAMES,
  tax_by_type: TAX_NAMES,
  wealth_by_asset: ASSET_NAMES,
  public_debt_held_by: HOLDER_NAMES,
  home_tenure_share: HOME_TENURE_NAMES,
  home_tenure_by_income: HOME_TENURE_NAMES,
  rent_running_rule: RENT_RULE_NAMES,
  foreign_assets_share_gdp: CLAIM_NAMES,
  foreign_liabilities_share_gdp: CLAIM_NAMES,
  investment_income_received_share_gdp: CLAIM_NAMES,
  investment_income_paid_share_gdp: CLAIM_NAMES,
  religion: RELIGION_NAMES,
  currency_arrangement: ARRANGEMENT_NAMES,
  managed_against: ANCHOR_NAMES,
  policy_steers: STEERS_NAMES,
  budget_rule_limit: RULE_NAMES,
  budget_rule_years: RULE_NAMES,
  spending_growth_limit: GROWTH_NAMES,
  budget_rule_state: ANSWER_NAMES,
  swf_in_rule: FUND_IN_NAMES,
  swf_out_rule: FUND_OUT_NAMES,
  loans_in_foreign_currency_by_borrower: BORROWER_NAMES,
  foreign_owed_in_currency: MONEY_NAMES,
  money_aim: AIM_NAMES,
  money_may_leave: LEAVING_NAMES,
  bank_aim_by_law: LAWFUL_NAMES,
  bank_decided_by: DECIDER_NAMES,
  bank_moves: LEVER_NAMES,
  money_held_down: HELD_NAMES,
  company_loss_ends: LOSS_NAMES,
  farm_workers_by_status: FARM_WORKER_NAMES,
  origin_pay: MEASURE_NAMES,
  household_kind: HOUSEHOLD_NAMES,
  at_work_by_household_kind: HOUSEHOLD_NAMES,
  money_held_down_years: EDGE_NAMES,
  foreign_owned_in_currency: MONEY_NAMES,
  people_by_workplace_size: SIZE_NAMES,
  employers_closing_by_size: COMPANY_SIZE_NAMES,
  staff_in_closing_by_size: COMPANY_SIZE_NAMES,
  benefit_steps: MONTH_NAMES,
  no_choice_after_1_month: SCHOOLING_NAMES,
  no_choice_after_3_months: SCHOOLING_NAMES,
  no_choice_after_6_months: SCHOOLING_NAMES,
  no_choice_after_12_months: SCHOOLING_NAMES,
  no_choice_after_24_months: SCHOOLING_NAMES,
  nobody_else_earns: SCHOOLING_NAMES,
  notice_months: TENURE_NAMES,
  severance_months: TENURE_NAMES,
  population_by_age: {
    '0_14': '0 to 14 years',
    '15_64': '15 to 64 years',
    '65_plus': '65 and older',
  },
};
