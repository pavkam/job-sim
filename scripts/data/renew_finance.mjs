// node scripts/data/renew_finance.mjs [group ...] [--apply | --verify]
// Recalculate the review using the local editions in docs/research/checking_finance.md.
import assert from 'node:assert/strict';
import { review } from './lib/review-edition.mjs';
import { releaseStatus } from './lib/releases.mjs';
import { confirm as payroll, growth } from './lib/confirm-payroll.mjs';
import { confirm as markets, floating } from './lib/confirm-markets.mjs';
import { confirm as currency } from './lib/confirm-currency.mjs';
import { confirm as borrowers } from './lib/confirm-borrowers.mjs';
import { confirm as holders } from './lib/confirm-holders.mjs';
import { confirm as budget } from './lib/confirm-budget.mjs';
import { confirm as capital, cash, losses } from './lib/confirm-capital.mjs';
import { confirm as stock } from './lib/confirm-stock.mjs';

const methods = {
  payroll,
  growth,
  markets,
  floating,
  currency,
  borrowers,
  holders,
  budget,
  capital,
  cash,
  losses,
  stock,
};
const selected = process.argv.slice(2).filter(s => !s.startsWith('--'));
const input = [
  'foreign_owed_in_currency',
  'foreign_owned_in_currency',
  'foreign_debt_in_currency',
  'state_foreign_debt_in_currency',
  'loans_in_foreign_currency_by_borrower',
  'public_debt_held_abroad',
  'remittances_in_share_gdp',
  'remittances_out_share_gdp',
  'reserve_currency_share',
  'public_debt_held_by',
  'debt_maturity',
  'state_debt_floating',
  'budget_rule_limit',
  'budget_rule_state',
  'budget_rule_years',
  'spending_growth_limit',
  'company_contribution_from',
  'company_contribution_rate',
  'income_tax_from',
  'income_tax_rate',
  'tax_average_pay',
  'worker_contribution_from',
  'worker_contribution_rate',
  'trend_growth_prices',
  'trend_growth_real',
  'company_capital_borrowed',
  'new_capital_tax',
  'profit_tax_rate',
  'company_loss_ends',
  'company_loss_share',
  'company_loss_years',
  'capital_output_ratio',
  'depreciation_rate',
  'government_bond_yield_10y',
  'stock_market_cap_share_gdp',
  'equity_price_per_profit',
  'monetary_regime',
  'gdp',
  'public_debt',
  'population',
  'gdp_ppp',
  'state_debt_in_currency',
  'borrowing_rate',
  'foreign_debt',
  'public_debt_floating_share',
  'new_investment_share',
  'company_cash',
  'bank_loans_companies',
];
const r = await review(input);
for (const name of selected.length ? selected : Object.keys(methods)) {
  assert(Object.hasOwn(methods, name), 'No such finance group ' + name);
  if (name === 'stock' && !selected.length) {
    const status = releaseStatus('pwt11');
    if (status.state === 'unavailable') {
      console.log('stock skipped.', status.reason);
      continue;
    }
  }
  const before = r.checks.length;
  const waiting = r.needsReader.length;
  await methods[name](r);
  console.log(
    name,
    r.checks.length - before,
    'comparisons,',
    r.needsReader.length - waiting,
    'reserved for another reader',
  );
}
await r.save();
