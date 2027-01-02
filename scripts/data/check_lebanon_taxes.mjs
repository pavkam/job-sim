// Puts what Lebanon's ministry of finance has for wages and profits beside our two records, and says at the first that they don't fit.
// No amount changes. Run it after state_taxes.mjs: node scripts/data/check_lebanon_taxes.mjs
import { keep, records } from '../world/records.mjs';
import { LEBANON_SOURCE, ofAllTaxes } from './lib/tax/lebanon.ts';

const ME = 'job-shock-dev';
const facts = (await records('facts')).filter(({ iso3, indicator }) => iso3 === 'LBN' && ['tax_by_type', 'tax_revenue'].includes(indicator));
const of = category => facts.find(fact => fact.indicator === 'tax_by_type' && fact.category === category);
const all = Number(facts.find(({ indicator }) => indicator === 'tax_revenue').value);
const check = (category, part, result, note) => {
  const ours = Number(of(category).value);
  const theirs = Number((part * all).toPrecision(5));
  return {
    iso3: 'LBN', indicator: 'tax_by_type', category, check: 'second_source', second_source_id: 'lbn_finance_2024', second_value: String(theirs),
    difference_pct: (100 * (theirs / ours - 1)).toFixed(1), result, checked_by: ME, checked_on: LEBANON_SOURCE.read, second_year: '2024', compared_value: '', note,
  };
};
const NOTE = "The ministry of finance has 4.1% of its taxes of 2024 from wages alone, and this is 0.2%. Nobody has explained the gap. The IMF's record is of a mixed central government";
await keep({
  by: ME,
  mine: ({ iso3, indicator, category }) => iso3 === 'LBN' && indicator === 'tax_by_type' && category === 'income',
  facts: [{ ...of('income'), note: NOTE }],
});
await keep({
  by: ME,
  mine: () => false,
  checks: [
    check('income', ofAllTaxes.wages, 'differs_open', "Wages alone at the ministry, as a part of its taxes, times all taxes here. Our record should hold more than wages and has a twentieth of it. The return to the IMF behind it wasn't open to programs, so its units, year and headings are not traced"),
    check('profit', ofAllTaxes.profits, 'agrees', 'Income tax on profits at the ministry, as a part of its taxes, times all taxes here'),
  ],
  sources: [
    { source_id: 'lbn_finance_2024', title: LEBANON_SOURCE.title, publisher: 'Ministry of Finance, Lebanon', url: LEBANON_SOURCE.url, accessed: LEBANON_SOURCE.read, licence: 'No terms found. Only single figures are quoted, source named' },
  ],
});
