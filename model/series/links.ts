/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown, words } from '../kit/number';
import { measures } from '../kit/series';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';

export const holdsStateBondsOf = {
  imfHoldings: measures(
    'dollars',
    from.imfHoldings,
    'IMF PIP (formerly CPIS), {code} on {cell}, debt securities, issuer general government (S13), end of {year}',
    {
      error: noneKnown,
      note: 'Bonds of the state of {cell} held by residents of {code}, end of {year}, as {code} reports them.',
    },
  ),
  imfHoldingsPairsFloor: measures(
    'dollars',
    from.imfHoldings,
    'Sum of 224 smaller pairs of the same source',
    {
      error: noneKnown,
      note: 'All partners each below 0.1% of the GDP of {code}, 224 of them, added up.',
      method: method.pairsFloor,
    },
  ),
  usTicHolders: measures(
    'dollars',
    from.usTicHolders,
    'US Treasury TIC, table 3, column for_treas_pos, {country}, {year}-12: 95656 million dollars',
    {
      error: noneKnown,
      note: 'US Treasury securities held in {country}, by households, companies, banks, funds and the central bank, end of {year}. Counted for all countries by where they are kept, not by who owns them.',
    },
  ),
};
export const ownsCompaniesIn = {
  imfDip: measures(
    'dollars',
    from.imfDip,
    'IMF DIP, {cell}, reported, INWD_D_NETLA_FALL_ALL, counterpart {code}, {year}',
    { error: noneKnown, note: '{code} does not report, so this is what {cell} reports.' },
  ),
  imfDipCompaniesOther: measures(
    'dollars',
    from.imfDip,
    'IMF DIP, {code}, reported, OTWD_D_NETAL_FALL_ALL, world (G001) less the pairs named, {year}',
    { error: noneKnown, note: note.ownsCompaniesIn6, method: method.companiesOther },
  ),
};
export const holdsSharesOf = {
  imfHoldings: measures(
    'dollars',
    from.imfHoldings,
    'Sum of 225 smaller pairs of the same source',
    {
      error: noneKnown,
      note: 'All partners each below 0.1% of the GDP of {code}, 225 of them, added up.',
      method: method.pairsFloor,
    },
  ),
  imfHoldingsMeasured: measures(
    'dollars',
    from.imfHoldings,
    'IMF PIP (formerly CPIS), {code} on {cell}, equity and investment fund shares, all issuers, end of {year}',
    {
      error: noneKnown,
      note: 'Shares of companies and funds of USA held by residents of {code} as portfolio (stakes under 10%), end of {year}.',
    },
  ),
};
export const holdsBondsOf = {
  imfHoldings: measures(
    'dollars',
    from.imfHoldings,
    'IMF PIP (formerly CPIS), {code} on {cell}, debt securities, all issuers, end of {year}',
    {
      error: noneKnown,
      note: 'Bonds of the state, banks and companies of {cell} held by residents of {code} as portfolio (stakes under 10%), end of {year}.',
    },
  ),
  imfHoldingsPairsFloor: measures(
    'dollars',
    from.imfHoldings,
    'Sum of 225 smaller pairs of the same source',
    {
      error: noneKnown,
      note: 'All partners each below 0.1% of the GDP of {code}, 225 of them, added up.',
      method: method.pairsFloor,
    },
  ),
};
export const banksLendTo = {
  bisLbs: measures(
    'dollars',
    from.bisLbs,
    'WS_LBS_D_PUB, {year}-Q4, stocks, claims, loans and deposits (G), reporting BH, all countries (5J)',
    {
      error: noneKnown,
      note: 'This country publishes only the total, not the borrowers. All pairs come to 146.6 billion dollars. All loans and deposits abroad of the whole country, not only of banks, are 93 billion dollars in the record by kind (2024).',
      method: method.bankLoansOther,
    },
  ),
  bisLbsMeasured: measures(
    'dollars',
    from.bisLbs,
    words(
      'WS_LBS_D_PUB, {year}-Q4, stocks, claims, loans and deposits (G), all currencies, reporting BR, counterparty ',
      { CYM: 'KY,', USA: 'US,' },
      ' all sectors, cross-border',
    ),
    { error: noneKnown, note: note.bankLoansTo },
  ),
};
export const sellsTo = measures(
  'of GDP',
  from.imfTrade,
  'IMF IMTS XG_FOB_USD {year}, exporter {code}, counterpart {cell}; GDP {year} (NY.GDP.MKTP.CD)',
  { error: noneKnown, note: "Goods only. Divided by the exporter's GDP of {year} in US dollars" },
);
