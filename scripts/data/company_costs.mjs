// How many companies end a year without a profit, and what a company pays for goods, people, rooms, loans and worn machines, by kind of business. United States.
// Run: node scripts/data/company_costs.mjs (RESUME=1 reuses the downloads in data/raw/company_costs)
import { existsSync, mkdirSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { readXls, readXlsx } from './lib/office.mjs';

const READ = '2026-12-30';
const LATER = '2026-12-31';
const FREE = 'Not subject to copyright, may be freely copied, credit requested (irs.gov, Use of content)';
const RAW = 'data/raw/company_costs/';
const YEAR = 2023;
const BEFORE = 2022;
mkdirSync(RAW, { recursive: true });
const book = (name) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + name))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + name, 'https://www.irs.gov/pub/irs-soi/' + name]);
  }
  return (name.endsWith('.xls') ? readXls : readXlsx)(RAW + name);
};
const sheet = (year, table) => book(String(year).slice(2) + 'co' + table + 'ccr.xlsx');
const clean = (cell) => String(cell ?? '').replace(/\s+/g, ' ').trim();
/** The name of a branch. Table 5.1 misspells two of them. */
const branch = (cell) => clean(cell).replace(/^Sounds recording/, 'Sound recording').replace(/^Boradcasting/, 'Broadcasting');
/** A number of the table, or nothing where it is kept back (d) or a note stands. Stars mark a small sample. */
const number = (cell) => {
  const text = clean(cell).replace(/,|\*|\[\d+\]/g, '').trim();
  return /^-?[\d.]+$/.test(text) ? Number(text) : undefined;
};
const round = (x, n = 3) => Number(x.toPrecision(n));
const sum = (list) => list.reduce((a, b) => a + b, 0);

// The branches of the table that make a kind: a whole section, or from one branch to another as they stand in the table.
const KINDS = {
  agri: ['Agriculture'],
  mining: ['Mining'],
  mfg_food: [['Animal food', 'Tobacco manufacturing']],
  mfg_light: [
    ['Textile mills', 'Printing and related'],
    ['Furniture and related product', 'Other miscellaneous manufacturing'],
  ],
  mfg_process: [['Petroleum refineries', 'Cement, concrete']],
  mfg_metal: [['Iron, steel', 'Other general purpose']],
  mfg_elec_veh: [['Computer and peripheral', 'Other transportation equipment']],
  utilities: ['Utilities', ['Waste management', 'Waste management']],
  construction: ['Construction'],
  wholesale: ['Wholesale'],
  // Repairing cars belongs to the car trade in our list of kinds.
  retail: ['Retail', ['Automotive repair', 'Automotive repair']],
  transport: [['Air transportation', 'Pipeline transportation']],
  logistics: [['Other transportation and support', 'Warehousing']],
  hotels: [['Accommodation', 'Accommodation']],
  food_service: [['Food services', 'Food services']],
  info_comms: ['Information', ['Computer systems design', 'Computer systems design']],
  banking: [['Commercial banking', 'Securities, commodity']],
  insurance: [['Life insurance', 'Other insurance']],
  real_estate: [['Lessors of buildings', 'Other real estate activities']],
  legal_account: [['Legal services', 'Accounting, tax']],
  prof_other: [
    ['Architectural, engineering', 'Specialized design'],
    ['Management, scientific', 'Other professional'],
  ],
  admin_support: [
    ['Automotive equipment rental', 'Lessors of nonfinancial'],
    ['Employment services', 'Other administrative'],
  ],
  education: ['Educational'],
  health: [['Offices of physicians', 'Outpatient care']],
  arts_sport: ['Arts'],
  personal_household: [['Other repair', 'Religious']],
};
const COSTS = {
  company_cost_goods: ['Cost of goods sold'],
  company_cost_pay: ['Compensation of officers', 'Salaries and wages'],
  company_cost_rent: ['Rents paid'],
  company_cost_interest: ['Interest paid'],
  company_cost_wear: ['Depreciation'],
};

const readYear = (year) => {
  const all = sheet(year, '51');
  const winners = sheet(year, '52');
  const row = (table, words) => {
    const found = table.find((r) => clean(r[0]).startsWith(words));
    if (!found) {
      throw new Error(year + ': no line ' + words);
    }
    return found;
  };
  const [sections, names] = [4, 5].map((i) => [all[i], winners[i]]);
  const width = row(all, 'Number of returns').length;
  const columns = [];
  let section = '';
  for (let at = 1; at < width; at += 1) {
    section = clean(sections[0][at]) || section;
    if (branch(names[0][at]).slice(0, 12) !== branch(names[1][at]).slice(0, 12)) {
      throw new Error(year + ': the two tables have other branches at ' + at);
    }
    columns.push({ at, section, name: branch(names[0][at]) });
  }
  const branches = (part) => {
    if (typeof part === 'string') {
      return [columns.find((c) => c.section.startsWith(part) && (c.name.startsWith('Total') || c.name === ''))];
    }
    const from = columns.findIndex((c) => c.name.startsWith(part[0]));
    const to = columns.findIndex((c, i) => i >= from && c.name.startsWith(part[1]));
    if (from < 0 || to < 0) {
      throw new Error(year + ': no branch ' + part.join(' to '));
    }
    return columns.slice(from, to + 1);
  };
  /** One line of the table over some branches. Nothing if any of them is kept back: a hidden number is not a zero. */
  const total = (list, words) => {
    const line = row(all, words);
    const cells = list.map((c) => number(line[c.at]));
    return cells.includes(undefined) ? undefined : sum(cells);
  };
  // What is left is kept back for many branches, but it can be worked out from the lines around it. Where a small one of those is
  // kept back too, it lies between two ends. A hidden number is not below zero, and not above its section less the branches that are shown.
  const [firstCost, afterCosts] = ['Total deductions', 'Total receipts less total deductions'].map((words) => all.indexOf(row(all, words)));
  const most = (line, c) => {
    const others = columns.filter((o) => o.section === c.section && o !== c);
    const whole = others.find((o) => o.name.startsWith('Total'));
    const top = whole && number(line[whole.at]);
    if (top === undefined) {
      return number(line[columns[0].at]) ?? Infinity;
    }
    return Math.max(0, top - sum(others.filter((o) => o !== whole).map((o) => number(line[o.at]) ?? 0)));
  };
  const ends = (line, c) => {
    const value = number(line[c.at]);
    return value === undefined ? [0, most(line, c)] : [value, value];
  };
  const leftIn = (c) => {
    const [net, abroad, untaxed] = ['Net income (less deficit)', 'Foreign deemed income', 'Tax-exempt interest'].map((words) => ends(row(all, words), c));
    const costs = all.slice(firstCost + 1, afterCosts).map((line) => ends(line, c));
    const income = total([c], 'Total receipts');
    const exact = abroad[0] === abroad[1] && untaxed[0] === untaxed[1];
    const byIncome = [net[0] - abroad[1] + untaxed[0], net[0] - abroad[0] + untaxed[1]];
    const byCosts = [income - sum(costs.map((x) => x[1])), income - sum(costs.map((x) => x[0]))];
    return exact ? { low: byIncome[0], high: byIncome[0] } : { low: Math.max(byIncome[0], byCosts[0]), high: Math.min(byIncome[1], byCosts[1]) };
  };
  const left = (list) => {
    const each = list.map((c) => {
      const published = total([c], 'Total receipts less total deductions');
      return published === undefined ? leftIn(c) : { low: published, high: published };
    });
    const sales = total(list, 'Business receipts');
    const [low, high] = ['low', 'high'].map((end) => sum(each.map((e) => e[end])) / sales);
    return { low, high };
  };
  let compared = 0;
  for (const c of columns) {
    const published = total([c], 'Total receipts less total deductions');
    if (published !== undefined) {
      compared += 1;
      const { low, high } = leftIn(c);
      const slack = 0.0005 * total([c], 'Total receipts');
      if (published < low - slack || published > high + slack) {
        throw new Error(year + ', ' + c.name + ': what is left is ' + published + ' in the table, and by our sum between ' + low + ' and ' + high);
      }
    }
  }
  const work = (list) => {
    const counted = list.map((c) => [number(row(all, 'Number of returns')[c.at]), number(row(winners, 'Number of returns')[c.at])]);
    const known = counted.filter(([a, b]) => a !== undefined && b !== undefined);
    const sales = total(list, 'Business receipts');
    const rest = left(list);
    const share = (amounts) => (amounts.includes(undefined) || sales === undefined ? undefined : sum(amounts) / sales);
    return {
      rest,
      companies: sum(known.map(([a]) => a)),
      hidden: sum(counted.filter(([, b]) => b === undefined).map(([a]) => a ?? 0)),
      values: {
        companies_without_profit: 1 - sum(known.map(([, b]) => b)) / sum(known.map(([a]) => a)),
        ...Object.fromEntries(Object.entries(COSTS).map(([id, lines]) => [id, share(lines.map((words) => total(list, words)))])),
        company_profit_left: (rest.low + rest.high) / 2,
      },
    };
  };
  const kinds = Object.fromEntries(Object.entries(KINDS).map(([kind, parts]) => [kind, work(parts.flatMap(branches))]));
  return { kinds, whole: work([columns[0]]), compared };
};

const now = readYear(YEAR);
const before = readYear(BEFORE);
const facts = [];
const checks = [];
// A bank lives from interest, which is not in its sales. So its costs say nothing as a part of sales.
const NO_COSTS = new Set(['banking']);
// The national accounts, for rent: what a kind buys from real estate, as a part of what it makes. A shop makes its margin, not its sales.
const bought = new Map((await records('facts')).filter((r) => r.iso3 === 'USA' && r.indicator === 'sector_inputs' && r.category.endsWith('|real_estate')).map((r) => [r.category.split('|')[0], r]));
const MARGIN = new Set(['wholesale', 'retail']);
// The rent of others than companies, from their own tax returns: partnerships by whole section, and people who own a business alone.
// Each is the lines that make the kind, and the lines to take off.
const ALONE = {
  construction: [['Construction']],
  wholesale: [['Wholesale trade']],
  retail: [['Retail trade', 'Auto repair and maintenance']],
  hotels: [['Accommodation']],
  food_service: [['Accommodation, food services'], ['Accommodation']],
  legal_account: [['Legal services', 'Offices of certified public accountants', 'Other accounting services']],
  education: [['Educational services']],
  health: [['Ambulatory health care services']],
  arts_sport: [['Arts, entertainment, and recreation']],
  personal_household: [['Miscellaneous repairs', 'Personal and laundry services']],
};
const alone = book(String(YEAR).slice(2) + 'sp01br.xls');
const rentAlone = ([add, off = []]) => {
  const line = (name) => {
    const found = alone.find((r) => clean(r[0]) === name) ?? alone.find((r) => clean(r[0]).startsWith(name));
    const cells = found && [2, 4, 5].map((i) => number(found[i]));
    if (!cells || cells.includes(undefined)) {
      throw new Error('Sole owners: no line ' + name);
    }
    return cells;
  };
  const [sales, machines, rooms] = [0, 1, 2].map((i) => sum(add.map((n) => line(n)[i])) - sum(off.map((n) => line(n)[i])));
  return (machines + rooms) / sales;
};
const TOGETHER = { construction: 'Construction', wholesale: 'Wholesale trade', arts_sport: 'Arts, entertainment, and recreation' };
const together = book(String(YEAR).slice(2) + 'pa01.xlsx');
const rentTogether = (section) => {
  const at = together.find((r) => clean(r[0]) === 'Item').findIndex((x) => clean(x) === section);
  const [rent, sales] = ['Rent paid', 'Business receipts'].map((words) => number(together.find((r) => clean(r[0]).startsWith(words))[at]));
  return rent / sales;
};
const HOTELS =
  'Probably too high for what a hotel pays to others: people who own a hotel alone pay 4.6% of their sales, hotels in Canada 3.8% of their costs in 2023 (Statistics Canada, table 33-10-0103). We think that American hotel companies let their buildings to a sister company, but we found no source that says how much. Take 0.03 to 0.05 for rent to others';
const check = (indicator, category, rest) => ({
  iso3: 'USA',
  indicator,
  category,
  second_value: '',
  difference_pct: '',
  checked_by: 'researcher-2',
  checked_on: READ,
  second_year: '',
  compared_value: '',
  ...rest,
});
const compare = (value, other) => {
  const gap = (100 * (value - other)) / Math.abs(other);
  return { second_value: round(other), difference_pct: round(gap), result: Math.abs(gap) <= 15 ? 'agrees' : 'differs_open' };
};
const noteOf = (kind, indicator, hidden, { low, high }) => {
  if (indicator === 'companies_without_profit' && hidden > 0) {
    return 'Without ' + hidden + ' companies in branches where the count of those with a profit is kept back';
  }
  if (indicator === 'company_cost_rent' && kind === 'hotels') {
    return HOTELS;
  }
  return indicator === 'company_profit_left' && high - low >= 0.00005 ? 'The middle. Small lines are kept back in some branches, so it lies between ' + round(low) + ' and ' + round(high) : '';
};
for (const [kind, { values, hidden, rest }] of Object.entries(now.kinds)) {
  for (const [indicator, value] of Object.entries(values)) {
    const lost = indicator === 'companies_without_profit';
    if (value === undefined || (!lost && NO_COSTS.has(kind))) {
      continue;
    }
    const lines = lost
      ? 'tables 5.1 and 5.2, Number of returns'
      : 'table 5.1, ' + (COSTS[indicator]?.join(' + ') ?? 'Net income less Foreign deemed income plus Tax-exempt interest') + ' over Business receipts';
    const parts = KINDS[kind].map((p) => (typeof p === 'string' ? p + ', total' : p[0] === p[1] ? p[0] : p.join(' to '))).join('; ');
    facts.push({
      iso3: 'USA',
      indicator,
      category: kind,
      value: round(value),
      unit: 'share',
      year: YEAR,
      source_id: 'irs_corporations',
      locator: 'Publication 16, ' + lines + ', ' + parts,
      quality: 'measured',
      method_id: lost ? 'm_companies_without_profit' : 'm_company_costs',
      note: noteOf(kind, indicator, hidden, rest),
    });
    const other = before.kinds[kind].values[indicator];
    checks.push(
      check(
        indicator,
        kind,
        other === undefined
          ? { check: 'second_source', second_source_id: '', result: 'no_second_source', note: 'A part of the year before was kept back' }
          : { check: 'range', second_source_id: 'irs_corporations', ...compare(value, other), second_year: BEFORE, note: 'The same tables a year before. Not an independent source' },
      ),
    );
    if (indicator === 'company_cost_rent' && ALONE[kind]) {
      checks.push(
        check(indicator, kind, {
          check: 'second_source',
          second_source_id: 'irs_sole_owners',
 checked_on: LATER,
          ...compare(value, rentAlone(ALONE[kind])),
          second_year: YEAR,
          note: 'Rent of rooms and of machines that people who own a business alone pay, as a part of their sales. Other and far smaller businesses, counted by the same office',
        }),
      );
    }
    if (indicator === 'company_cost_rent' && TOGETHER[kind]) {
      checks.push(
        check(indicator, kind, {
          check: 'second_source',
          second_source_id: 'irs_partnerships',
 checked_on: LATER,
          ...compare(value, rentTogether(TOGETHER[kind])),
          second_year: YEAR,
          note: 'Rent that partnerships pay, as a part of their sales. Other businesses, counted by the same office',
        }),
      );
    }
    const accounts = bought.get(kind);
    if (indicator === 'company_cost_rent' && accounts && kind !== 'real_estate') {
      const ours = MARGIN.has(kind) ? value / (1 - values.company_cost_goods) : value;
      checks.push(
        check(indicator, kind, {
          check: 'second_source',
          second_source_id: accounts.source_id,
          ...compare(ours, Number(accounts.value)),
          second_year: accounts.year,
          compared_value: MARGIN.has(kind) ? round(ours) : '',
          note:
            'What the kind buys from real estate in the national accounts, as a part of what it makes. That counts all owners, not only companies, and fees of agents, but no rented machines. In 7 of 10 kinds the rent of people who own a business alone is nearer to the tax returns of companies than to the accounts' +
            (MARGIN.has(kind) ? '. Trade makes its margin there, so our rent is taken as a part of sales less goods' : ''),
        }),
      );
    }
  }
}

const methods = [
  {
    method_id: 'm_companies_without_profit',
    title: 'How many companies have no profit',
    explanation:
      'The tax office of the United States counts the tax returns of all companies, and those that show a profit. The rest had a loss or came out at nothing.\n\nThis is profit for the tax: after interest, after wear of machines as the law allows it, and after the pay of owners who are on the payroll. Companies that hardly do business are in it. Partnerships and people who work for themselves are not.',
    formula: '1 - returns with a profit / all returns',
    inputs: '',
  },
  {
    method_id: 'm_company_costs',
    title: 'What companies pay for goods, people, rooms, loans and wear',
    explanation:
      'Each cost is divided by the sales of all companies of a kind, from their tax returns. Large companies weigh more than small ones.\n\nThe cost of goods holds what a shop buys to sell again. In a factory or a building company it also holds a part of the pay, so pay alone looks too small there. Rent is what is paid for rooms, land and vehicles. Who owns the building pays none. What is missing to the whole are other costs, such as insurance, taxes and services.\n\nWhat is left also holds income beside the sales, such as interest or the gain from a building sold. So all parts together can be more than the sales. Banks are left out, since they live from interest and not from sales.',
    formula: 'cost / sales of the companies',
    inputs: '',
  },
];
const formulas = [
  { method_id: 'm_companies_without_profit', formula_tex: 'l = 1 - \\dfrac{G}{N}', where: 'l: share without a profit [companies_without_profit] | G: returns with a profit | N: all returns', numbers_tex: '', values: '' },
  { method_id: 'm_company_costs', formula_tex: 'c = \\dfrac{K}{Y}', where: 'c: part of sales that goes to this cost [company_cost_rent] | K: what the companies of a kind pay for it | Y: their sales', numbers_tex: '', values: '' },
];
const sources = [
  {
    source_id: 'irs_corporations',
    title: 'Corporation Income Tax Returns, Complete Report (Publication 16), returns by branch',
    publisher: 'U.S. Internal Revenue Service, Statistics of Income',
    url: 'https://www.irs.gov/statistics/soi-tax-stats-corporation-income-tax-returns-complete-report-publication-16',
    accessed: READ,
    licence: FREE,
  },
  {
    source_id: 'irs_sole_owners',
    title: 'Nonfarm Sole Proprietorships, returns by branch',
    publisher: 'U.S. Internal Revenue Service, Statistics of Income',
    url: 'https://www.irs.gov/statistics/soi-tax-stats-nonfarm-sole-proprietorship-statistics',
    accessed: LATER,
    licence: FREE,
  },
  {
    source_id: 'irs_partnerships',
    title: 'Partnership Returns, income and costs by section',
    publisher: 'U.S. Internal Revenue Service, Statistics of Income',
    url: 'https://www.irs.gov/statistics/soi-tax-stats-partnership-statistics-by-sector-or-industry',
    accessed: LATER,
    licence: FREE,
  },
];
const IDS = new Set(facts.map((f) => f.indicator));
const show = (values) =>
  Object.values(values)
    .map((v) => (v === undefined ? '-' : (100 * v).toFixed(1)).padStart(6))
    .join('');
console.log('kind, then without profit, goods, pay, rent, interest, wear, left, in %; then the year before');
for (const [kind, { values }] of Object.entries(now.kinds)) {
  console.log(kind.padEnd(19) + show(values) + '  |' + show(before.kinds[kind].values));
}
console.log('all'.padEnd(19) + show(now.whole.values) + '  |' + show(before.whole.values));
console.log(facts.length, 'numbers,', checks.filter((c) => c.result === 'agrees').length, 'agree with the year before; companies in the kinds', sum(Object.values(now.kinds).map((k) => k.companies)), 'of', now.whole.companies);
console.log('what is left compared with the published line in', now.compared, 'and', before.compared, 'branches');
for (const c of checks.filter((x) => x.check === 'second_source' && x.second_value !== '')) {
  console.log('rent', c.category, c.second_source_id, 'ours', c.compared_value || facts.find((f) => f.indicator === c.indicator && f.category === c.category).value, 'accounts', c.second_value, c.result);
}
if (process.env.DRY !== '1') {
  await keep({ by: 'researcher-2', mine: (row) => IDS.has(row.indicator), facts, checks, sources, methods, formulas });
}
