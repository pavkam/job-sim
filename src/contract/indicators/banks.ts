/** What banks lend, and what is not paid back. */
import type { Indicator } from './indicator';

export const BANKS = [
  {
    id: 'loans_in_foreign_currency_by_borrower',
    unit: 'share',
    by: 'borrower',
    topic: 'economy',
    need: 'app',
    what: 'Loans of banks in foreign money, as a share of all loans to the same borrowers',
  },
  {
    id: 'short_debt_abroad_share_gdp',
    unit: 'share_of_gdp',
    by: '',
    topic: 'economy',
    need: 'app',
    what: 'What the country owes abroad and must pay back within a year',
  },
  {
    id: 'bank_capital_to_risk_assets',
    unit: 'share',
    by: '',
    topic: 'economy',
    need: 'engine',
    what: "Banks' capital against their assets weighted by risk",
  },
  {
    id: 'bank_capital_to_assets',
    unit: 'share',
    by: '',
    topic: 'economy',
    need: 'engine',
    what: "Banks' capital against all their assets",
  },
  {
    id: 'bad_loans',
    unit: 'share',
    by: '',
    topic: 'economy',
    need: 'engine',
    what: 'Share of bank loans that are not being repaid',
  },
  {
    id: 'office_vacancy',
    unit: 'share',
    by: '',
    topic: 'economy',
    need: 'engine',
    what: 'Share of office space that stands empty',
  },
  {
    id: 'office_loans',
    unit: 'share_of_gdp',
    by: '',
    topic: 'economy',
    need: 'engine',
    what: 'Bank loans on offices and shops',
  },
  {
    id: 'bank_loans_to',
    unit: 'usd',
    // Bonds that banks hold are not in it. The row other makes the total of the lender whole. China, Singapore and others publish only that.
    by: 'country',
    topic: 'economy',
    need: 'app',
    what: 'Loans and deposits that banks in this country have with anyone in this partner, end of year',
  },
  {
    id: 'owes_banks_abroad',
    unit: 'usd',
    // The frame for bank_loans_to by borrower: what no named lender explains comes from lenders that publish no pairs.
    by: '',
    topic: 'economy',
    need: 'app',
    what: 'Loans and deposits that banks abroad have given to banks, companies, households and the state here, end of year',
  },
  {
    id: 'private_credit_share_gdp',
    unit: 'share_of_gdp',
    by: '',
    topic: 'economy',
    need: 'app',
    what: 'Loans to people and companies',
  },
] as const satisfies readonly Indicator[];
