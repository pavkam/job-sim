/** Link the bank's own accounts to households, companies, their owners and the state. */
import { beginBankCapital, type BankTerms } from './bankCapital';
import type { Book } from './book';
import type { OpenDoors } from './openDoors';
import type { ReadFacts } from './readFacts';

export function beginLending(
  terms: BankTerms,
  inputs: ReadFacts,
  gdp: number,
  months: number,
  debts: number,
  lossOnDefault: number,
  doors: OpenDoors | undefined,
) {
  const bank = beginBankCapital(terms, inputs.need('bank_capital_to_risk_assets'));
  const capital = new Float64Array(months + 1);
  const lending = new Float64Array(months + 1);
  const kept = new Float64Array(months + 1);
  capital[0] = bank.target;
  lending[0] = 1;
  const first = terms.first ?? 'lenders';
  const companies = doors?.lostThisMonth(0, first) !== undefined;
  const companyLoans = inputs.or(0, 'bank_loans_companies');
  // Mortgages, consumer loans and offices are also held outside banks. Deduct business loans excluding offices before assigning the rest.
  const offices = inputs.need('office_loans');
  const held = Math.min(
    debts / gdp,
    Math.max(0, terms.credit - Math.max(0, companyLoans - offices)),
  );
  return {
    kept,
    lending,
    step(month: number, bad: number, book: Book, foreign: number, exchange = 0): void {
      const firms = doors?.lostThisMonth(month, first) ?? 0;
      const now = bank.step(held * bad + foreign / gdp, lossOnDefault, firms / gdp, exchange / gdp);
      capital[month] = now.capital;
      lending[month] = now.lending;
      kept[month] = now.kept * gdp * 12;
      book.add('bankLosses', month, {
        loans: now.onLoans * gdp * 12,
        companies: firms * 12,
        currency: exchange * 12,
      });
      book.add('bankRescue', month, { loans: 0, capital: now.paidIn });
    },
    told: (until: number) => ({
      capital: capital.slice(0, until + 1),
      lending: lending.slice(0, until + 1),
      kept: kept.slice(0, until + 1),
      companies,
    }),
  };
}
