import { review } from './lib/review-edition.mjs';
import { moneyReview } from './lib/survey-money.mjs';
import { householdReview } from './lib/household-editions.mjs';
import { workforceReview } from './lib/household-work.mjs';
import { panelReview, riskReview } from './lib/household-transitions.mjs';
import { careReview } from './lib/household-care.mjs';
import { wealthReview } from './lib/household-wealth.mjs';
import { spendingReview } from './lib/household-spending.mjs';
import { tenureReview } from './lib/household-tenure.mjs';
import { rentReview } from './lib/household-rent.mjs';
const methods = {
  rent: rentReview,
  tenure: tenureReview,
  spend: spendingReview,
  wealth: wealthReview,
  care: careReview,
  worry: riskReview,
  panel: panelReview,
  work: workforceReview,
  money: moneyReview,
  family: householdReview,
};
const selected = process.argv.slice(2).filter(s => !s.startsWith('--'));
const input = [
  'consumption_share_by_band',
  'gdp',
  'gdp_ppp',
  'mortgage_debt',
  'consumer_debt',
  'population',
  'foreign_worker_share',
  'foreign_born_worker_share',
  'at_work_by_household_kind',
  'household_kind',
  'other_earner_share',
  'child_care_paid_by_state',
  'child_care_part_alone',
  'child_care_part_of_care_jobs',
  'child_care_part_of_care_sales',
  'nobody_else_earns',
  'cannot_pay_a_month_of_basics',
  'households_short_of_money',
  'short_of_money_owe_home_loans',
  'short_of_money_owe_other_loans',
  'short_of_money_part_of_income',
  'short_of_money_part_of_spending',
  'short_of_money_part_of_wealth',
  'unemployment_worry',
  'becomes_short_of_money',
  'no_choice_after_1_month',
  'no_choice_after_12_months',
  'no_choice_after_24_months',
  'no_choice_after_3_months',
  'no_choice_after_6_months',
  'spending_ratio_by_band',
  'eating_out_cheap_share_by_band',
  'spending_share_by_band',
  'household_wealth',
  'wealth_by_asset',
  'equity_share_by_band',
  'actual_rent_share_by_income',
  'home_tenure_by_income',
  'home_tenure_share',
  'rent_running_rule',
  'tenants_moved_share',
  'actual_rent_share',
  'liquid_savings_months',
  'equity_holding_share',
  'mortgage_share',
];
const r = await review(input);
for (const name of selected.length ? selected : Object.keys(methods)) {
  const before = r.checks.length;
  await methods[name](r);
  console.log(name, r.checks.length - before, 'signed');
}
await r.save();
