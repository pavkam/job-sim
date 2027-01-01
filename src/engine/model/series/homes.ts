/** Homes, offices and the banks that lend on them: what moves each series, which facts it starts from, and which studies it is only held against. */
import type { Causes, Facts } from './cause';

export const HOMES_CAUSES = {
  officeVacancy: [
    {
      id: 'desks',
      up: 'Fewer people work in offices',
      down: 'More people work in offices',
      from: 'employed',
      effects: ['office_vacancy_jobs'],
    },
  ],
  mortgageDefaults: [
    {
      id: 'bills',
      up: 'More borrowers exhaust their savings and miss payments',
      down: 'More borrowers can cover their payments again',
    },
    {
      id: 'currency',
      up: 'Loans in foreign money cost more to repay',
      down: 'Loans in foreign money cost less to repay',
    },
    {
      id: 'jobless',
      up: 'People who lost their income miss payments',
      down: 'More people have an income and can pay',
      moves: 'opposite',
      from: 'employed',
      effects: ['mortgage_arrears_without_work', 'mortgage_default_unemployment'],
    },
    {
      id: 'homes',
      up: 'Homes are worth less, so more people stop paying',
      down: 'Homes are worth more, so fewer people stop paying',
      moves: 'opposite',
      from: 'housePrices',
      effects: [
        'mortgage_default_unemployment',
        'price_fall_alone',
        'mortgage_arrears_without_work',
      ],
    },
    {
      id: 'prices',
      up: 'Prices stay lower than without the shock, but loans are owed in money, so more homes are worth less than their loan',
      down: 'Prices rise more than without the shock, but loans are owed in money, so fewer homes are worth less than their loan',
      effects: [
        'mortgage_default_unemployment',
        'price_fall_alone',
        'cost_price_pass_through',
        'household_loan_years',
      ],
    },
  ],
  badLoans: [
    {
      id: 'companies',
      up: 'Companies fall behind on loans in foreign money',
      down: 'Companies catch up on loans in foreign money',
    },
    {
      id: 'bills',
      up: 'Other household loans go unpaid after savings run out',
      down: 'More households can meet their bills',
    },
    {
      id: 'homes',
      up: 'More home loans fail',
      down: 'Fewer home loans fail',
      moves: 'same',
      from: 'mortgageDefaults',
    },
    {
      id: 'other',
      up: 'More other loans fail',
      down: 'Fewer other loans fail',
      moves: 'opposite',
      from: 'employed',
      effects: ['loan_default_unemployment'],
    },
    {
      id: 'offices',
      up: 'More loans on empty offices fail',
      down: 'Fewer loans on empty offices fail',
      moves: 'same',
      from: 'officeVacancy',
      effects: ['office_loan_default_vacancy'],
    },
  ],
  bankLosses: [
    {
      id: 'currency',
      up: 'Banks owe more in foreign money than their assets and hedges cover',
      down: 'Banks gain on their holdings and debts in foreign money',
    },
    {
      id: 'companies',
      up: 'Banks lose more on loans to businesses that shut or changed hands',
      down: 'Banks lose less on loans to businesses that shut or changed hands',
      effects: ['bank_loss_given_default'],
    },
    {
      id: 'loans',
      up: 'More loans fail',
      down: 'Fewer loans fail',
      moves: 'same',
      from: 'badLoans',
      effects: ['bank_loss_given_default'],
    },
  ],
  bankRescue: [
    {
      id: 'capital',
      up: 'The state makes up the shortfall in bank capital',
      down: 'The state makes up the shortfall in bank capital',
      only: true,
    },
    {
      id: 'loans',
      up: 'So many loans failed that the state helps the banks',
      down: 'So many loans failed that the state helps the banks',
      only: true,
      moves: 'same',
      from: 'badLoans',
      effects: ['bank_rescue_threshold', 'bank_rescue_cost_per_bad_loans'],
    },
  ],
  housePrices: [
    {
      id: 'rent',
      up: 'Buyers expect a home to bring or save more rent',
      down: 'Buyers expect a home to bring or save less rent',
      effects: ['rent_new_contract_income'],
    },
    {
      id: 'rate',
      up: 'Lower rates make future rents worth more today',
      down: 'Higher rates make future rents worth less today',
    },
    {
      id: 'credit',
      up: 'Buyers can pay less than the rents are worth',
      down: 'Buyers can pay less than the rents are worth',
      only: true,
    },
    {
      id: 'jobless',
      up: 'More people can buy',
      down: 'Fewer people can buy',
      moves: 'same',
      from: 'employed',
      effects: ['house_price_unemployment', 'house_price_adjust_months'],
    },
  ],
} as const satisfies Causes;

export const HOMES_FACTS = {
  officeVacancy: ['office_vacancy', 'employment_by_group'],
  mortgageDefaults: ['mortgage_default_rate'],
  badLoans: ['bad_loans', 'mortgage_debt', 'consumer_debt', 'office_loans'],
  bankLosses: ['gdp', 'bad_loans', 'mortgage_debt', 'consumer_debt', 'office_loans'],
  bankRescue: ['gdp', 'bad_loans'],
  housePrices: ['workforce'],
} as const satisfies Facts;

/** What studies found on questions that the model answers in another way. The reader sees them, no run changes with them. */
export const HOMES_EVIDENCE: readonly string[] = [
  'mortgage_default_unemployment_recourse',
  // How households of different means split their spending. Homes don't become fewer in a slump, so a fall in income makes them
  // cheaper instead (rent_new_contract_income), as fast as the leases of the country let it. These are held against that.
  'spending_cut_rent_lower',
  'spending_cut_rent_upper',
  'rent_average_follows_new',
  // Debt payments that the Fisher effect already holds for households, and company debt, which no run weighs yet.
  'household_debt_payment_rate',
  'company_debt_payment_rate',
];
