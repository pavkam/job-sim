/**
 * Who entered the numbers of each table that model/ was written from. A look by the same person is not a second pair of eyes.
 *
 * It comes from the script that wrote the table, by the name that it signs with, or else from the words of the commit that brought the
 * numbers, never from the name of the table. For labour_more it is scripts/data/labour_checks2.mjs, which calls its checks the
 * researcher's own. A table that several people wrote stands under each of them, and none of them is a second pair of eyes there.
 * NOBODY_NAMED lists those for which no name is known: no look at them counts as somebody else's. Numbers that came later need no line
 * here, as whoever puts them in signs for them (scripts/world/records.mjs).
 */
export const ENTERED = {
  facts: {
    'lead': ['debt_due','company_creditors'],
    'architect': [
      'economy_inflation_expected', 'economy_monetary_regime', 'economy_policy_rate',
    ],
    'developer-2': [
      'economy', 'economy_cofog', 'economy_filled', 'economy_interest', 'economy_sector_inputs',
      'economy_taiwan',
    ],
    'researcher-1': [
      'company_loan_gap', 'economy_bank_savings', 'economy_capital_cost', 'economy_capital_cost_fill', 'economy_empty_offices',
      'economy_food_factories', 'economy_foreign_money_single', 'economy_household_debt',
      'economy_money_aims', 'economy_owners_ask', 'economy_running_loans', 'economy_running_loans_brazil',
      'economy_running_loans_turkey', 'economy_running_loans_usa', 'economy_short_of_money',
      'economy_wear_without_homes', 'flows', 'labour', 'labour_ai_countries', 'labour_banks',
      'labour_building', 'labour_buys', 'labour_capital', 'labour_congo', 'labour_contract_length',
      'labour_contribution', 'labour_detail_counts', 'labour_exposure', 'labour_health_pay',
      'labour_income_sources', 'labour_japan', 'labour_job_finding', 'labour_kind_pay', 'labour_letting_go',
      'labour_more', 'labour_occupation_fill', 'labour_oews', 'labour_robots', 'labour_short_time', 'labour_slumps',
      'labour_source', 'labour_spending', 'labour_state_investment', 'labour_worry', 'life_years', 'markets',
      'owners_wealth', 'tourism', 'wealth', 'wealth_more',
    ],
    'researcher-2': [
      'economy', 'economy_band_fill', 'economy_bands', 'economy_bank_currency', 'economy_benefit_laws',
      'economy_budget_rules', 'economy_business_lives', 'economy_cash_buffers', 'economy_closing_reasons',
      'economy_cofog', 'economy_commodity_prices', 'economy_company_losses', 'economy_costs',
      'economy_currency_shares', 'economy_debt_maturity', 'economy_debt_service', 'economy_early_exit',
      'economy_filled', 'economy_foreign_positions', 'economy_ilo', 'economy_imf', 'economy_income',
      'economy_inflation_aim_since', 'economy_inflation_path', 'economy_inflation_target',
      'economy_interest', 'economy_machine_imports', 'economy_managed_money', 'economy_money_held_down',
      'economy_oecd', 'economy_own_business', 'economy_pip', 'economy_place_sizes',
      'economy_policy_rate_more', 'economy_sector_exports', 'economy_sector_households', 'economy_sectors',
      'economy_slump_scar', 'economy_state_budget', 'economy_sut', 'economy_taiwan', 'economy_tax',
      'economy_tax_laws', 'economy_trade', 'economy_wealth', 'economy_wiod', 'labour_farming',
      'labour_households', 'labour_informal_nonfarm', 'labour_job_end', 'labour_migrants',
      'labour_migrants_home', 'labour_moving_home', 'labour_pay_floor', 'labour_temporary',
      'labour_workplaces', 'society_infant_deaths',
    ],
    'researcher-3': [
      'cohorts', 'countries_company_debt', 'countries_figaro', 'countries_ind_chn_bra',
      'countries_profits_abroad', 'countries_profits_received', 'countries_sau_nga',
      'countries_spending_bands', 'countries_state_taxes', 'economy_bank_loans',
      'economy_consumption_imports', 'economy_countries', 'economy_crossborder', 'economy_debt_holders',
      'economy_direct_investment', 'economy_foreign_debt_currency', 'economy_foreign_positions',
      'economy_fund_rules', 'economy_home_costs', 'economy_household_purchases', 'economy_invoicing',
      'economy_mining_exports', 'economy_mining_fuel', 'economy_mining_state', 'economy_policy_rate_abroad',
      'economy_policy_rate_anchor', 'economy_rent_fill', 'economy_rent_rules', 'economy_rent_total',
      'economy_rents', 'economy_sectors_tiva', 'economy_sectors_un', 'economy_state_debt_currency',
      'economy_state_funds', 'economy_state_wealth', 'economy_taiwan_money', 'economy_world_price_share',
      'labour_actual_rent', 'labour_pay_spread', 'labour_poverty_line', 'labour_sectors_workplace',
      'society', 'society_religion', 'support', 'trade_customs', 'world',
    ],
  },
  episodes: {
    'lead': ['crisis_policy'],
    'architect': [
      'price_crises',
    ],
    'researcher-1': [
      'labour_contract_length', 'labour_crises', 'labour_crisis_demand', 'labour_crisis_demand_oecd',
      'labour_letting_go', 'labour_short_time', 'labour_slumps',
    ],
    'researcher-2': [
      'economy', 'price_crises',
    ],
    'researcher-3': [
      'rents', 'society', 'support',
    ],
  },
};
/** Tables for which no script and no commit names anybody. */
export const NOBODY_NAMED = {
  facts: ['economy_guam', 'economy_home_lending'],
  episodes: ['labour'],
};
