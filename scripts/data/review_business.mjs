// A second reading of records on the size, costs, life and money of businesses, from the publishers' own tables.
// node scripts/data/review_business.mjs [--write] [--verify] [--detail]
// The tables lie in data/raw/g7, see docs/research/review_business.md for where each comes from. Without one its records stay open.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { key, review } from './lib/review-edition.mjs';
import { parseLine } from './lib/csv.mjs';
import { readXls, readXlsx } from './lib/office.mjs';
import * as read from './lib/business-review.mjs';
import * as more from './lib/business-review-more.mjs';

const RAW = 'data/raw/g7/';
const TICKETS = {
  2340: [
    'people_per_place',
    'jobs_in_small_places',
    'people_by_workplace_size',
    'employers_closing_by_size',
    'large_company_places_closing',
    'staff_in_closing_by_size',
    'staff_in_closing_large_places',
    'staff_in_large_companies',
  ],
  2341: [
    'sector_automatable_cost_share',
    'sector_scarce_cost_share',
    'companies_without_profit',
    'company_cost_goods',
    'company_cost_interest',
    'company_cost_pay',
    'company_cost_rent',
    'company_cost_wear',
    'company_profit_left',
  ],
  2342: [
    'cash_months',
    'cash_over_quarter',
    'cash_under_month',
    'employer_start_money',
    'own_business_small',
    'own_business_start_money',
    'own_business_takings',
    'own_business_start_work',
  ],
  2339: [
    ...['businesses', 'employers'].flatMap(who =>
      ['alive_after_1', 'alive_after_3', 'alive_after_5', 'closing', 'opening'].map(what => who + '_' + what),
    ),
    'places_closing',
    'places_opening',
    'closings_for_money',
    'closings_low_sales',
    'closings_other_reason',
    'closings_owner_retired',
    'closings_sold',
  ],
  2329: [
    'home_loans_moving_rate',
    'loans_in_foreign_currency_by_borrower',
    'bank_loans_to',
    'bank_loans_companies',
    'company_cash',
    'small_company_loans',
  ],
};
const edition = await review(Object.values(TICKETS).flat(), 'dev-2', '2027-01-02');
const open = edition.facts.filter(f => edition.state(f) !== 'current');
const findings = [];
const diagnostics = {};
const has = name => existsSync(RAW + name);
const text = name => readFileSync(RAW + name, 'utf8');
const json = name => JSON.parse(text(name));
const table = content => {
  const [head, ...lines] = content.trim().split(/\r?\n/);
  const names = parseLine(head);
  return lines.map(line => Object.fromEntries(parseLine(line).map((v, i) => [names[i], v])));
};
const zipped = (name, member) =>
  execFileSync('unzip', ['-p', RAW + name, member], { encoding: 'latin1', maxBuffer: 1e9 });
/** Puts a check on a record when the second value is the same after rounding. A difference is listed and nothing is written. */
function compare(fact, second, rounded, note, options = {}) {
  if (second === undefined || !Number.isFinite(second)) {
    findings.push({ id: key(fact), why: 'not in the table, or kept back there' });
  } else if (!options.result && Math.abs(rounded - Number(fact.value)) > 1e-12) {
    findings.push({ id: key(fact), why: 'differs', ours: Number(fact.value), second: rounded });
  } else {
    edition.add(fact, second, note, { rounded, ...options });
  }
}
const of = (...names) => open.filter(f => names.includes(f.indicator));

// ---- 2340, sizes of workplaces
if (has('ilo_size.csv')) {
  const surveys = read.surveysOf(table(text('ilo_size.csv')));
  const pool = [...read.newest([...surveys.values()].filter(s => read.partOfFive(s))).values()].map(read.partOfFive);
  const part = read.median(pool);
  const gaps = [];
  const newer = [];
  for (const fact of of('people_by_workplace_size').filter(f => f.source_id === 'ilo_workplace_size')) {
    const source = /, (B[A-Z]:\d+),/.exec(fact.locator)[1];
    const survey = surveys.get([fact.iso3, source, fact.year].join('|'));
    const detailed = survey && read.detailedShares(survey);
    const shares = detailed ?? (survey && read.broadShares(survey, part));
    const later = [...surveys.values()].filter(s => s.place === fact.iso3 && s.year > Number(fact.year));
    if (fact.category === 'small' && later.length) {
      newer.push([fact.iso3, fact.year, later.filter(s => read.detailedShares(s)).length, later.filter(s => !read.detailedShares(s) && read.broadShares(s, part)).map(s => s.year).join(' ')]);
    }
    const gap = detailed && read.bandGap(survey);
    if (fact.category === 'small' && gap !== undefined) {
      gaps.push([fact.iso3, gap]);
    }
    const second = shares?.[fact.category];
    compare(
      fact,
      second,
      second && read.digits(second, 4),
      detailed
        ? 'We added the rows of the same survey again with a program of our own. Sizes that the survey leaves out or keeps back stay out'
        : fact.category === 'large'
          ? 'We added the rows of the same survey again with a program of our own. It shows only three sizes: 1–4, 5–49 and 50 or more'
          : 'We added the rows of the same survey again and worked out anew how the middle country splits 5–49. That tests the sum. Nobody has counted the split in this country',
    );
  }
  diagnostics.ilo = {
    pool: pool.length,
    part,
    bandsCompared: gaps.length,
    bandsWithinOneInHundred: gaps.filter(([, g]) => g < 0.01).length,
    bandsFurther: gaps.filter(([, g]) => g >= 0.01),
    newerDetailedThenBroad: newer,
  };
}
const statReader = file => {
  const { id, size, dimension, value } = json(file);
  return codes => {
    let at = 0;
    for (const [i, name] of id.entries()) {
      const { index } = dimension[name].category;
      const spot = size[i] === 1 && codes[name] === undefined ? 0 : index[codes[name]];
      if (spot === undefined) {
        return undefined;
      }
      at = at * size[i] + spot;
    }
    return value[at] ?? undefined;
  };
};
/** Sizes that come to the published total within one in a hundred are compared. Where they don't, the smallest gets what the total leaves. */
function bySize(fact, shares, all) {
  const gap = shares && shares.known / all - 1;
  if (!shares || Math.abs(gap) < 0.01) {
    const second = shares?.[fact.category];
    compare(fact, second, second && read.digits(second, 4), 'We divided the people in companies of each size by the sum of all sizes, with a program of our own. The sizes come to the published total. The size is that of the whole company');
    return;
  }
  const part = (shares.known * shares[fact.category]) / all;
  const second = fact.category === 'small' ? 1 - (shares.known * (shares.middle + shares.large)) / all : part;
  edition.add(
    fact,
    second,
    'The sizes in the table come to ' + Math.round(100 * (1 + gap)) + '% of its own total, so a share of their sum can be wrong. Here it is a share of the published total, and the smallest companies get what the others leave. We don’t know which of the published counts is off',
    { result: 'differs_open' },
  );
}
if (has('sbs.json')) {
  const cell = statReader('sbs.json');
  const sizes = Object.keys(json('sbs.json').dimension.size_emp.category.index);
  const TWO = new Map([['GRC', 'EL']]);
  const whole = new Map();
  for (const fact of of('people_by_workplace_size').filter(f => f.source_id === 'eurostat_company_size')) {
    const geo = / ([A-Z]{2}), (\d{4})$/.exec(fact.locator);
    const count = size => cell({ geo: TWO.get(fact.iso3) ?? geo[1], time: geo[2], size_emp: size });
    const shares = read.bandShares(count, { small: ['0-9'], middle: ['10-19', '20-49'], large: ['50-249', 'GE250'] });
    whole.set(fact.iso3, shares ? shares.known / count('TOTAL') - 1 : undefined);
    bySize(fact, shares, count('TOTAL'));
  }
  diagnostics.eurostat = { sizes, farFromTotal: [...whole].filter(([, gap]) => !(Math.abs(gap) < 0.005)) };
}
if (has('oecd_size.csv')) {
  const rows = new Map(
    table(text('oecd_size.csv'))
      .filter(r => r.ACTIVITY === 'BTNXK')
      .map(r => [[r.REF_AREA, r.MEASURE, r.SIZE_CLASS, r.TIME_PERIOD].join('|'), r.OBS_VALUE === '' ? undefined : Number(r.OBS_VALUE)]),
  );
  const whole = [];
  for (const fact of of('people_by_workplace_size').filter(f => f.source_id === 'oecd_company_size')) {
    const measure = /class, (EMP[EN]), BTNXK/.exec(fact.locator)[1];
    const count = size => rows.get([fact.iso3, measure, size, fact.year].join('|'));
    const middles = count('S10T19') === undefined ? ['S10T49'] : ['S10T19', 'S20T49'];
    const larges = count('S50T249') === undefined ? ['S_GE50'] : ['S50T249', 'S_GE250'];
    const shares = read.bandShares(count, { small: ['S1T9'], middle: middles, large: larges });
    if (shares) {
      whole.push([fact.iso3, shares.known / count('_T') - 1]);
    }
    bySize(fact, shares, count('_T'));
  }
  diagnostics.oecdSizes = Object.fromEntries(whole);
}
if (has('cbp23us.zip')) {
  const rows = table(zipped('cbp23us.zip', 'cbp23us.txt'));
  const bands = [];
  for (const fact of of('people_per_place', 'jobs_in_small_places')) {
    const codes = /^cbp23us, ([\d ]+), all legal forms/.exec(fact.locator)[1].split(' ');
    const found = read.placesOf(rows, codes);
    bands.push([fact.category, found.bands - 1]);
    const second = fact.indicator === 'people_per_place' ? found.perPlace : found.small;
    compare(
      fact,
      second,
      read.digits(second, 3),
      fact.indicator === 'people_per_place'
        ? 'We divided employees by places with employees, from the same table, with a program of our own'
        : 'We added employees in places of fewer than 20 and divided by all employees, from the same table. The size is that of one place, not of the company',
    );
  }
  diagnostics.placeBands = bands.toSorted((a, b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, 2);
}

// ---- 2341, costs of companies
if (has('23co51ccr.xlsx') && has('23co52ccr.xlsx')) {
  const [all, winners] = ['23co51ccr.xlsx', '23co52ccr.xlsx'].map(name => read.returnsOf(readXlsx(RAW + name)));
  const LINES = {
    company_cost_goods: ['Cost of goods sold'],
    company_cost_pay: ['Compensation of officers', 'Salaries and wages'],
    company_cost_rent: ['Rents paid'],
    company_cost_interest: ['Interest paid'],
    company_cost_wear: ['Depreciation'],
    company_profit_left: ['Total receipts less total deductions'],
  };
  const sheet = readXlsx(RAW + '23co51ccr.xlsx');
  const american = new Map();
  for (const fact of of('companies_without_profit', ...Object.keys(LINES)).filter(f => f.iso3 === 'USA')) {
    const lost = fact.indicator === 'companies_without_profit';
    const where = lost ? /Number of returns, (.+)$/ : /over Business receipts, (.+)$/;
    const columns = read.columnsOf(all.columns, where.exec(fact.locator)[1]);
    const shown = lost ? read.withoutProfit(all, winners, columns).share : read.overSales(all, columns, LINES[fact.indicator]);
    const ends = shown === undefined && fact.indicator === 'company_profit_left' ? read.leftAfterCosts(sheet, columns) : undefined;
    const second = shown ?? ends?.middle;
    american.set(fact.indicator + '/' + fact.category, second);
    compare(
      fact,
      second,
      second && read.digits(second, 3),
      lost
        ? 'We took one less the returns with a profit over all returns, from the two tables, only for kinds of business where both counts are shown'
        : ends
          ? 'The line itself is kept back for some kinds of business here. We went from all receipts through every line of cost, and from net income, and took the middle of what is possible'
          : fact.indicator === 'company_profit_left'
          ? 'We divided the line “total receipts less total deductions” by business receipts. The record gets there from net income, so this is another way to the same number'
          : 'We divided the same line of costs by business receipts, for the same kinds of business, with a program of our own',
    );
  }
  for (const fact of of('company_cost_rent', 'company_cost_interest').filter(f => f.iso3 === 'WLD' && f.locator === 'The number of the United States')) {
    const second = american.get(fact.indicator + '/' + fact.category);
    compare(fact, second, second && read.digits(second, 3), 'We worked the American share out again from the tax returns. That it holds elsewhere is a guess that nothing here tests');
  }
}
if (has('nasu_usa.csv') && has('useva_usa.csv') && has('23sp01br.xls')) {
  const YEAR = '2024';
  const bought = table(text('nasu_usa.csv')).filter(r => r.TIME_PERIOD === YEAR && r.TRANSACTION === 'P2' && r.PRODUCT === 'CPA08_L');
  const made = table(text('useva_usa.csv')).filter(r => r.TIME_PERIOD === YEAR && r.TRANSACTION === 'P1' && r.PRODUCT === '_T');
  const rooms = branch => Number(bought.find(r => r.ACTIVITY === branch).OBS_VALUE) / Number(made.find(r => r.ACTIVITY === branch).OBS_VALUE);
  const row = readXls(RAW + '23sp01br.xls').find(r => String(r[0]).trim() === 'Accommodation');
  const alone = (Number(row[4]) + Number(row[5])) / Number(row[2]);
  for (const fact of of('company_cost_rent', 'company_cost_interest').filter(f => f.iso3 === 'WLD')) {
    if (fact.category === 'hotels' && fact.indicator === 'company_cost_rent') {
      const three = [Number(edition.known('USA', 'company_cost_rent', 'hotels').value), alone, rooms('I55')];
      compare(fact, read.median(three), read.digits(read.median(three), 3), 'We worked out the rent of people who own a hotel alone and of hotels in the national accounts again, and the first is the middle of the three. That it holds elsewhere is a guess');
    } else if (fact.category === 'social_care' && fact.indicator === 'company_cost_rent') {
      compare(fact, rooms('Q87_88'), read.digits(rooms('Q87_88'), 3), 'We divided what care homes and social work buy from real estate by what they make, in the American national accounts of ' + YEAR + '. That it holds elsewhere is a guess');
    } else if (fact.category === 'social_care') {
      const clinics = Number(edition.known('USA', 'company_cost_interest', 'health').value);
      compare(fact, clinics, clinics, 'It is the number of American clinics and doctors, which has its own check. We know of no count for care homes alone, so this tests only that the right number was taken', { check: 'source_reread' });
    }
  }
}
if (has('cp1700.json')) {
  const cell = statReader('cp1700.json');
  const closes = [];
  for (const fact of of('sector_scarce_cost_share')) {
    const found = read.scarceShare((use, row) => cell({ prd_use: use, prd_ava: row }), fact.locator);
    closes.push([fact.category, found.value]);
    compare(fact, found.value, read.fixed(found.value, 4), 'We added the same inputs again from the table of the European Union and divided by output, with a program of our own. That the share holds for the world is a guess');
  }
  diagnostics.scarce = closes.length;
  if (has('occ.csv.gz')) {
    const { sectors } = await import('../../model/kit/taxonomy/sectors.ts');
    const kindOf = new Map(sectors.flatMap(s => s.isic4.map(code => [code, s.id])));
    // Read only: these records belong to another review.
    const work = await review(['employment_by_occupation', 'automation_exposure', 'robot_exposure'], 'dev-2', '2027-01-02');
    const world = (indicator, id) => Number(work.known('WLD', indicator, id)?.value);
    const finer = table(readFileSync('data/taxonomy/occupations.csv', 'utf8')).filter(o => o.level === '2');
    const exposure = read.exposureOf(
      finer
        .map(o => ({ group: o.isco08.split(';')[0][0], people: world('employment_by_occupation', o.id), ai: world('automation_exposure', o.id), robots: world('robot_exposure', o.id) }))
        .filter(o => o.people > 0 && Number.isFinite(o.ai) && Number.isFinite(o.robots)),
    );
    const rows = execFileSync('sh', ['-c', 'gzip -dc "$1" | LC_ALL=C grep -E "SEX_T,OCU_ISCO08_[0-9],EC2_ISIC4_[A-U][0-9]{2},"', 'sh', RAW + 'occ.csv.gz'], { encoding: 'utf8', maxBuffer: 1e9 }).trim().split(/\r?\n/).map(parseLine);
    const facts = of('sector_automatable_cost_share');
    const places = new Set(/EU countries: ([A-Z ]+)\)/.exec(facts[0]?.locator ?? '')?.[1].split(' '));
    const mine = rows.filter(r => places.has(r[0]) && Number(r[7]) > 0);
    const last = new Map();
    for (const r of mine) {
      last.set(r[0], Math.max(last.get(r[0]) ?? 0, Number(r[6])));
    }
    diagnostics.surveys = Object.fromEntries(last);
    const workers = {};
    for (const r of mine.filter(x => Number(x[6]) === last.get(x[0]))) {
      const kind = kindOf.get(r[5].slice(-3));
      if (kind) {
        workers[kind] ??= {};
        workers[kind][r[4].slice(-1)] = (workers[kind][r[4].slice(-1)] ?? 0) + Number(r[7]);
      }
    }
    for (const fact of facts) {
      const uses = /of CPA ([^;]+);/.exec(fact.locator)[1].split('+').map(code => 'CPA_' + code);
      const sum = row => uses.reduce((t, use) => t + (cell({ prd_use: use, prd_ava: row }) ?? 0), 0);
      const found = read.automatableShare(sum('D1') / sum('P1'), Object.fromEntries(Object.entries(workers[fact.category]).filter(([g]) => exposure[g])), exposure);
      compare(fact, found.value, read.fixed(found.value, 4), 'We multiplied pay in sales by what AI or robots could do of the work, from the table of the European Union and a count of workers by occupation. The exposure itself is a guess from other records, and nothing here tests it');
    }
  }
}

// ---- 2342, people who work for themselves
if (has('NONEMP2024.zip')) {
  const counts = new Map();
  const lines = execFileSync('sh', ['-c', 'unzip -p "$1" NONEMP2024.dat | LC_ALL=C grep -E "^01[|]"', 'sh', RAW + 'NONEMP2024.zip'], {
    encoding: 'latin1',
    maxBuffer: 1e9,
  }).split(/\r?\n/);
  for (const line of lines) {
    const r = line.split('|');
    if (r[1] === '0100000US' && r[11] === '001' && r[16]) {
      counts.set(r[8] + '|' + r[13], Number(r[16]));
    }
  }
  const classes = [];
  for (const fact of of('own_business_small', 'own_business_takings')) {
    const codes = /NAICS ([\d -]+)$/.exec(fact.locator)[1].split(' ');
    const found = read.takingsOf(size => codes.reduce((sum, code) => sum + (counts.get(code + '|' + size) ?? 0), 0));
    const small = fact.indicator === 'own_business_small';
    const second = small ? found?.small : found?.median;
    classes.push([fact.category, found?.classes]);
    compare(
      fact,
      second,
      second && read.digits(second, 3),
      small
        ? 'We added the three classes under 25,000 dollars and divided by all businesses without employees, with a program of our own'
        : 'We looked for the class that holds the middle business and placed it there on a scale of ratios, with a program of our own. Where it lies inside the class is a guess',
    );
  }
  diagnostics.takings = classes.filter(([, c]) => Math.abs(c - 1) > 0.001);
}

for (const fact of of('own_business_start_work').filter(() => has('kfw.pdf'))) {
  const words = execFileSync('pdftotext', ['-f', '8', '-l', '8', RAW + 'kfw.pdf', '-'], { encoding: 'utf8' }).replace(/-\n/g, '').replace(/\s+/g, ' ');
  const found = /wenden im Durchschnitt knapp zweieinhalb Monate auf/.test(words) ? 2.5 : undefined;
  compare(fact, found, found, 'We read page 8 again: people who start a business prepare it closely for just under two and a half months on average, and 56 in 100 for no longer than one. The mean is pulled up by a few. From the first idea it takes over seven months', { check: 'source_reread' });
}

// ---- 2339, openings, closings and survival
const gaps = [];
for (const place of ['BRA', 'CAN', 'ISR', 'KOR', 'NZL']) {
  if (!has('bd_' + place + '.csv')) {
    continue;
  }
  const cell = read.demographyOf(table(text('bd_' + place + '.csv')).filter(r => r.SIZE_CLASS === '_T'));
  for (const fact of open.filter(f => f.source_id === 'oecd_business_demography' && f.iso3 === place)) {
    const type = fact.indicator.startsWith('employers') ? 'ENT_EMP' : 'ENT_ALL';
    const asked = read.livesOf(fact.locator);
    const found = read.lifeShare(cell, asked, type);
    const printed = asked.age && asked.branches.length === 1 ? cell(asked.branches[0], 'YS' + asked.age + '_R', type, asked.year) : undefined;
    if (!found && type === 'ENT_ALL' && printed !== undefined) {
      compare(fact, printed / 100, read.digits(printed / 100, 4), 'For all businesses the table has no count of those still there, only its own rate. We read that rate, for the year named', { check: 'source_reread' });
      continue;
    }
    if (found?.gap !== undefined) {
      gaps.push([key(fact), found.gap]);
    }
    const alive = fact.indicator.includes('alive');
    compare(
      fact,
      found?.value,
      found && read.digits(found.value, 4),
      alive
        ? 'We divided those still there by those that opened in the year named, and that year lies as many years back as it should'
        : 'We divided the count of each year by all businesses active in it and took the mean of the years named',
    );
  }
}
diagnostics.published = { compared: gaps.length, furthest: gaps.toSorted((a, b) => b[1] - a[1]).slice(0, 4) };
for (const fact of open.filter(f => f.source_id === 'ours_lent' && f.indicator === 'employers_closing')) {
  const places = /: ([A-Z ]+)$/.exec(fact.locator)[1].split(' ');
  const values = places.map(p => Number(edition.known(p, fact.indicator, fact.category)?.value));
  const second = values.every(Number.isFinite) ? read.median(values) : undefined;
  compare(fact, second, second && read.digits(second, 3), 'We took the middle of the countries named again. This tests the middle, not the numbers of those countries and not that they stand for others');
}

// ---- 2329, loans and cash
if (has('sme.csv')) {
  const rows = new Map(
    table(text('sme.csv'))
      .filter(r => r.MEASURE === 'LOAN' && r.TRANSACTION_TYPE === 'OUTSTANDING')
      .map(r => [[r.REF_AREA, r.ENTR_SIZE, r.UNIT_MEASURE, r.PRICES, r.TIME_PERIOD].join('|'), Number(r.OBS_VALUE) * 10 ** Number(r.UNIT_MULT)]),
  );
  const units = [...new Set([...rows.keys()].map(id => id.split('|')[2]))].filter(unit => /^[A-Z]{3}$/.test(unit));
  const apart = [];
  let counted = 0;
  for (const fact of of('small_company_loans')) {
    const at = (size, unit, prices) => rows.get([fact.iso3, size, unit, prices, fact.year].join('|'));
    const quoted = at('SME', 'PT_LOAN_OUT', '_Z') / 100;
    const shares = units.map(unit => at('SME', unit, 'V') / at('T', unit, 'V')).filter(Number.isFinite);
    counted += shares.length > 0 ? 1 : 0;
    const gap = Math.max(0, ...shares.map(share => Math.abs(share - quoted)));
    if (gap > 0.005) {
      apart.push([fact.iso3, quoted, ...shares]);
    }
    compare(
      fact,
      quoted,
      read.digits(quoted, 4),
      shares.length === 0
        ? 'We read the share again in the table. It has no amounts for that year to divide. What counts as small is up to each country'
        : gap > 0.005
          ? 'We read the share again in the table. The amounts of the same table would give ' + (100 * shares[0]).toFixed(1) + '%, and it doesn’t say why. What counts as small is up to each country'
          : 'We read the share again in the table, and its amounts of loans give the same within half a point. What counts as small is up to each country',
      { check: 'source_reread' },
    );
  }
  diagnostics.small = { counted, apart };
}
if (has('t720.csv') && has('gdp_cn.json')) {
  const rows = table(text('t720.csv')).filter(r => r.UNIT_MEASURE === 'XDC' && r.ACCOUNTING_ENTRY === 'A' && r.INSTR_ASSET === 'F2' && r.CURRENCY_DENOM === '_T');
  const gdp = new Map(json('gdp_cn.json')[1].map(r => [r.countryiso3code + r.date, r.value]));
  for (const fact of of('company_cash')) {
    // The correction in Colombia has a separate comparison against both currency series (#2677).
    if (fact.iso3 === 'COL') {continue;}
    const found = rows.filter(r => r.REF_AREA === fact.iso3 && r.TIME_PERIOD === fact.year && r.CONSOLIDATION === 'N' && r.COUNTERPART_SECTOR === 'S1');
    const second = found.length === 1 ? (Number(found[0].OBS_VALUE) * 10 ** Number(found[0].UNIT_MULT)) / gdp.get(fact.iso3 + fact.year) : undefined;
    compare(fact, second, second && read.fixed(second, 4), 'We divided the currency and deposits that companies hold, not those that they owe, by GDP of the same year in the same money');
  }
}

// ---- The Census tables that the importers took by size, branch and age
const csv = name => table(text(name));
const spread = codes => codes.trim().split(' ');
if (has('bds2023_vcn4.csv') && has('bds_fa.csv') && has('bds2023_ifz.csv') && has('bds2023_ifzc.csv')) {
  const branch = more.indexOf(csv('bds2023_vcn4.csv'), 'vcnaics4');
  const fine = more.indexOf(csv('bds2023_ifz.csv'), 'ifsize');
  const coarse = more.indexOf(csv('bds2023_ifzc.csv'), 'ifsizecoarse');
  const ages = has('bds2023_vcn4_fa.csv') ? more.indexOf(csv('bds2023_vcn4_fa.csv'), 'vcnaics4', 'fage') : undefined;
  const WHAT = {
    employers_closing: [{ there: 'firms', gone: 'firmdeath_firms' }, 'companies with staff that closed by those still there in March and those that closed'],
    places_closing: [{ there: 'estabs', gone: 'estabs_exit' }, 'places that shut by those still there in March and those that shut'],
    places_opening: [{ there: 'estabs', gone: 'estabs_exit', top: 'estabs_entry' }, 'places that opened by those still there in March and those that shut'],
  };
  for (const fact of open.filter(f => f.source_id === 'census_bds' && f.iso3 === 'USA')) {
    const codes = /NAICS ([\d ]+)$/.exec(fact.locator)?.[1];
    if (WHAT[fact.indicator]) {
      const [columns, words] = WHAT[fact.indicator];
      const second = more.turnover(branch, spread(codes), columns);
      compare(fact, second, second && read.digits(second, 4), 'We divided ' + words + ', added up over the branches first, and took the mean of the five years');
    } else if (ages && /^employers_(opening|alive)/.test(fact.indicator)) {
      const age = Number(/after_(\d)$/.exec(fact.indicator)?.[1]);
      const newborn = (year, code) => ages(year, code, '0');
      const second = age ? more.aliveAfter(ages, spread(codes), 2014, age) : more.turnover(branch, spread(codes), { there: 'firms', gone: 'firmdeath_firms', top: 'firms', topOf: newborn });
      compare(fact, second, second && read.digits(second, 4), age ? 'We followed the companies with no age yet in 2014 to the row of their age ' + age + ' in ' + (2014 + age) + ', added up over the branches' : 'We divided companies with no age yet by all that were there in the year, and took the mean of the five years');
    } else if (/closing_by_size$/.test(fact.indicator)) {
      const parts = {
        '1_4': year => [{ row: fine(year, '1 to 4') }],
        '5_9': year => [{ row: fine(year, '5 to 9') }],
        '500_plus': year => [{ row: coarse(year, '500+') }],
        under_500: year => ['1 to 19', '20 to 499'].map(s => ({ row: coarse(year, s) })),
        all: year => ['1 to 19', '20 to 499', '500+'].map(s => ({ row: coarse(year, s) })),
        '10_plus': year => [...['1 to 19', '20 to 499', '500+'].map(s => ({ row: coarse(year, s) })), ...['1 to 4', '5 to 9'].map(s => ({ row: fine(year, s), sign: -1 }))],
      };
      const found = more.closingBySize(parts[fact.category]);
      const staff = fact.indicator.startsWith('staff');
      const second = staff ? found.staff : found.companies;
      compare(fact, second, read.digits(second, 4), staff ? 'We divided the staff of companies that closed by all staff of that size, mean of the five years. It counts people, not companies' : 'We divided companies that closed by all of that size, mean of the five years. It counts companies, not people');
    }
  }
  const large = more.closingBySize(year => [{ row: coarse(year, '500+') }]);
  for (const fact of of('employers_closing_by_size', 'staff_in_closing_by_size').filter(f => f.method_id === 'm_large_closing_elsewhere')) {
    const own = edition.known(fact.iso3, fact.indicator, '10_plus');
    const american = read.digits(fact.indicator.startsWith('staff') ? large.staff : large.companies, 4);
    const second = own ? Math.min(american, Number(own.value)) : american;
    compare(fact, second, second, own ? 'We worked the American rate out again and set it against the rate of companies with 10 people or more in this country. That the lower one holds here is a guess' : 'We worked the American rate out again. That it holds here is a guess that nothing tests');
  }
}
if (has('bds2023_sec_ifzc.csv') && has('bds2023_vcn3_ifzc.csv') && has('bds2023_vcn4_ifzc.csv')) {
  const levels = { 2: ['sec', 'sector'], 3: ['vcn3', 'vcnaics3'], 4: ['vcn4', 'vcnaics4'] };
  const tables = Object.fromEntries(Object.entries(levels).map(([digits, [name, column]]) => [digits, more.indexOf(csv('bds2023_' + name + '_ifzc.csv'), column, 'ifsizecoarse')]));
  const WHOLE = { 44: '44-45', 48: '48-49' };
  for (const fact of of('staff_in_large_companies', 'large_company_places_closing', 'staff_in_closing_large_places')) {
    const [, codes, years] = /NAICS ([\d ]+), 500\+, \w+, ([\d, ]+)$/.exec(fact.locator);
    // One row holds 44 and 45 together, and one 48 and 49.
    const at = (year, size) => [...new Set(spread(codes).map(code => ({ 45: '44', 49: '48' })[code] ?? code))].map(code => tables[code.length](year, WHOLE[code] ?? code, size));
    const shares = years.split(', ').map(year => {
      const large = more.startOfYear(at(year, '500+'));
      const all = more.startOfYear(['1 to 19', '20 to 499', '500+'].flatMap(size => at(year, size)));
      return { staff_in_large_companies: large && all && large.staff / all.staff, large_company_places_closing: large && large.went / large.places, staff_in_closing_large_places: large && large.hit / large.staff }[fact.indicator];
    });
    const second = shares.includes(undefined) ? undefined : read.digits(shares.reduce((a, b) => a + b, 0) / shares.length, 4);
    compare(
      fact,
      second,
      second,
      {
        staff_in_large_companies: 'We divided staff of companies with 500 people or more by the staff of all sizes, at the start of each year. In Europe the line is 250, so the two can’t be held against each other',
        large_company_places_closing: 'We divided places that shut by all places of companies with 500 people or more at the start of each year. It counts places, not companies',
        staff_in_closing_large_places: 'We divided people in places that shut by all staff of companies with 500 people or more at the start of each year. It counts people, not places',
      }[fact.indicator],
    );
  }
}
if (has('susb.txt')) {
  const rows = execFileSync('sh', ['-c', 'head -1 "$1"; LC_ALL=C grep -E "^00,--," "$1"', 'sh', RAW + 'susb.txt'], { encoding: 'latin1' });
  const classes = table(rows).map(r => [/^\d+: ?(.+)$/.exec(r.ENTRSIZEDSCR)[1].replaceAll(',', ''), Number(r.EMPL)]);
  const all = classes.find(([name]) => name === 'Total')[1];
  const upTo = top => classes.filter(([name]) => /^(<5|\d+-\d+)$/.test(name) && (name === '<5' ? 5 : Number(name.split('-')[1])) <= top);
  diagnostics.susb = classes.map(([name]) => name);
  const sumTo = top => upTo(top).filter(([name]) => name !== '<20' && name !== '<500').reduce((sum, [, n]) => sum + n, 0);
  const shares = { small: sumTo(9) / all, middle: (sumTo(49) - sumTo(9)) / all, large: 1 - sumTo(49) / all };
  for (const fact of of('people_by_workplace_size').filter(f => f.source_id === 'census_susb')) {
    compare(fact, shares[fact.category], read.digits(shares[fact.category], 4), 'We added the staff of companies by size again. The largest get what the smaller ones leave of the published total. The size is that of the whole company');
  }
}

// ---- Cash, start money and the reasons for closing
const WEEKS = [64, 65, 66, 67, 68, 69, 70, 71, 72];
const american = new Map();
if (WEEKS.every(w => has('naics3_' + w + '.xlsx')) && has('bds2023_vcn4.csv')) {
  const weeks = WEEKS.map(w => more.cashWeek(readXlsx(RAW + 'naics3_' + w + '.xlsx')));
  const companies = new Map();
  for (const r of csv('bds2023_vcn4.csv').filter(x => x.year === '2022' && Number(x.firms) > 0)) {
    const code = r.vcnaics4.slice(0, 3);
    companies.set(code, (companies.get(code) ?? 0) + Number(r.firms));
  }
  for (const fact of open.filter(f => f.source_id === 'census_sbps')) {
    const found = more.cashShares(weeks, spread(/NAICS ([\d ]+)$/.exec(fact.locator)[1]), code => companies.get(code));
    const second = found && { cash_under_month: found.short, cash_over_quarter: found.long, cash_months: more.monthsOfCash(found) }[fact.indicator];
    if (fact.indicator === 'cash_months') {
      american.set(fact.category, second);
    }
    compare(
      fact,
      second,
      second && read.digits(second, 3),
      fact.indicator === 'cash_months'
        ? 'We took the two shares from the nine weekly tables again and read the middle off the line between four weeks and two and a half months. So it fits the two shares of this record'
        : 'We took those who knew in the nine weekly tables again, each branch by its number of companies. Less than a month is what the two longer steps leave',
    );
  }
}
if (has('33100235.zip')) {
  const rows = table(zipped('33100235.zip', '33100235.csv').replace(/^[^"]*/, ''));
  const PHRASE = 'Able to continue to operate without a source of revenue for ';
  const canadian = new Map();
  for (const fact of of('cash_months').filter(f => f.source_id === 'statcan_days_without_sales')) {
    const code = /NAICS ([\d-]+)$/.exec(fact.locator)[1];
    const mine = rows.filter(r => r['Business characteristics'].endsWith(' [' + (code === '42' ? '41' : code) + ']'));
    const classes = Object.entries(more.DAY_CLASSES).map(([name, [from, to]]) => ({ from, to, n: Number(mine.find(r => Object.values(r).includes(PHRASE + name))?.VALUE || NaN) }));
    const second = classes.some(c => !Number.isFinite(c.n)) ? undefined : (more.middleOfClasses(classes) * 12) / 365.25;
    canadian.set(fact.category, second);
    compare(fact, second, second && read.digits(second, 3), 'We left out those who did not know and looked for the step that holds the middle company, in days, then turned days into months. Where it lies inside the step is a guess');
  }
  for (const fact of of('cash_months').filter(f => f.source_id === 'ours_lent')) {
    const both = [american.get(fact.category), canadian.get(fact.category)].filter(Number.isFinite).map(v => read.digits(v, 3));
    const second = both.length ? read.median(both) : undefined;
    compare(fact, second, second && read.digits(second, 3), 'We worked the numbers of the United States and Canada out again and took their middle. That it holds elsewhere is a guess');
  }
}
const member = (name, pattern) =>
  execFileSync('sh', ['-c', 'unzip -p "$1" "*.dat" | LC_ALL=C grep -E "$2"', 'sh', RAW + name, pattern], { encoding: 'latin1', maxBuffer: 1e9 });
const barred = content => {
  const [head, ...lines] = content.trim().split(/\r?\n/);
  const names = head.replace(/^#/, '').split('|');
  return lines.map(line => Object.fromEntries(line.split('|').map((v, i) => [names[i], v])));
};
if (has('SB1200CSCB16.zip')) {
  const rows = barred(member('SB1200CSCB16.zip', '^(#?GEOTYPE|01[|])')).filter(r => r.CBGROUP === '9996');
  const straight = [];
  for (const fact of of('employer_start_money', 'own_business_start_money')) {
    const [, column, sector] = /(FIRM\w+), CBGROUP 9996, NAICS ([\d-]+)$/.exec(fact.locator);
    const classes = Object.entries(more.START_CLASSES).map(([id, [from, to]]) => ({ from, to, n: Number(rows.find(r => r.NAICS2012 === sector && r.ACQBUSCAP === id)?.[column] ?? 0) }));
    const second = more.middleOfClasses(classes);
    if (second < 5000) {
      straight.push(fact.indicator + '/' + fact.category);
    }
    compare(
      fact,
      second,
      read.digits(second, 3),
      second < 5000
        ? 'We looked for the class that holds the middle owner. It is the lowest, under 5,000 dollars, where a scale of ratios has no beginning, so the line is straight there. Where it lies inside the class is a guess'
        : 'We looked for the class that holds the middle owner, among those who named an amount, and placed it there on a scale of ratios. Where it lies inside the class is a guess',
    );
  }
  diagnostics.startMoneyLowestClass = straight;
}
if (has('AB1700CSCB01.zip') && has('SB1200CSCB64.zip')) {
  const counter = (rows, sector, answer) => {
    const cells = new Map(rows.filter(r => !/[A-Z]/.test(r.FIRMPDEMP_F)).map(r => [r[sector] + '|' + r[answer], Number(r.FIRMPDEMP)]));
    return (s, a) => cells.get(s + '|' + a);
  };
  const late = barred(member('AB1700CSCB01.zip', '^(#?GEO_ID|0100000US.*CEASEOPS)')).filter(r => r.QDESC_TTL === 'CEASEOPS' && r.SEX === '001' && r.ETH_GROUP === '001' && r.RACE_GROUP === '00' && r.VET_GROUP === '001');
  const early = barred(member('SB1200CSCB64.zip', '^(#?GEOTYPE|01[|])')).filter(r => r.CBGROUP === '0000');
  const [now, before] = [counter(late, 'NAICS2017', 'BUSCHAR'), counter(early, 'NAICS2012', 'CEASEOPS')];
  const money = new Map();
  const halted = [];
  for (const fact of open.filter(f => f.source_id === 'census_abs_2017' && f.iso3 === 'USA')) {
    const sector = /FIRMPDEMP, NAICS ([\d-]+)/.exec(fact.locator)[1];
    const reasons = more.reasonsOf(now, sector);
    if (fact.indicator === 'closings_for_money') {
      const second = more.forMoney(reasons, more.reasonsOf(before, sector));
      money.set(fact.category, read.digits(second, 2));
      compare(fact, second, read.digits(second, 2), 'We put the two surveys together again: closings for want of cash or sales, over those and the ones for a reason of the owner. How those who said only “another reason” split is a guess');
      continue;
    }
    const second = reasons.share(/CEASEOPS (L[A-Z]) /.exec(fact.locator)[1]);
    halted.push(Math.abs(now(sector, 'LI00') / reasons.stopped - 1));
    compare(fact, second, second && read.digits(second, 3), 'We divided companies whose owner named this reason by all that had stopped. Owners could name several, so the reasons add up to more than one and can’t be added');
  }
  diagnostics.stopped = { compared: halted.length, furthest: Math.max(...halted) };
  const middleKind = money.size ? read.digits(read.median([...money.values()]), 2) : undefined;
  for (const fact of of('closings_for_money').filter(f => f.iso3 === 'WLD')) {
    const second = fact.locator.startsWith('The kind in the middle') ? middleKind : money.get(fact.category);
    compare(fact, second, second, 'We worked the American numbers out again from the two surveys. That they hold elsewhere is a guess that nothing here tests');
  }
}

// ---- Loans of banks
const series = new Map(['bsi.csv', 'bsi_own.csv', 'bsi_uk.csv', 'loans.csv'].filter(has).flatMap(name => csv(name).map(r => [r.KEY + '|' + r.TIME_PERIOD, Number(r.OBS_VALUE)])));
for (const fact of of('loans_in_foreign_currency_by_borrower').filter(f => f.source_id === 'ecb_bsi_loans')) {
  const found = /^(BSI\.\S+) \/ (BSI\.\S+), (\d{4}-\d{2})$/.exec(fact.locator);
  const [top, bottom] = found ? [series.get(found[1] + '|' + found[3]), series.get(found[2] + '|' + found[3])] : [];
  const sector = found && /\.(22[45]0)\./.exec(found[1])[1];
  const same = found && sector === /\.(22[45]0)\./.exec(found[2])[1] && (sector === '2240') === (fact.category === 'companies');
  const second = same ? top / bottom : undefined;
  compare(fact, second, second && read.digits(second, 4), 'We divided loans in other money by all loans to the same borrowers, in the same month. Both are loans to borrowers in the country, and companies and people stand apart');
}
if (has('gdp_eur.json') && has('gdp_nac.json')) {
  const [euro, own] = ['gdp_eur.json', 'gdp_nac.json'].map(statReader);
  const year = '2025';
  for (const fact of of('bank_loans_companies')) {
    const id = /(BSI\.M\.(\w\w)\.\S+?),/.exec(fact.locator);
    let second;
    if (fact.source_id === 'ecb_bsi_companies' && fact.iso3 !== 'GBR') {
      second = series.get(id[1] + '|' + year + '-12') / euro({ geo: id[2] === 'GR' ? 'EL' : id[2], time: year });
    } else if (fact.iso3 === 'GBR' && has('gbp.json') && has('wb_gbr.json')) {
      second = (series.get(id[1] + '|2021-12') * 1e6 * statReader('gbp.json')({})) / json('wb_gbr.json')[1][0].value;
    } else if (fact.source_id === 'ssb_loans' && has('ssb8101.json')) {
      second = json('ssb8101.json').value.reduce((a, b) => a + b, 0) / own({ geo: 'NO', time: year });
    } else {
      continue;
    }
    compare(fact, second, read.fixed(second, 4), 'We divided the loans at the end of the year, all maturities, by GDP of that year in the same money. They are what companies owe, not what they keep in the bank');
  }
}
if (has('rai_new.csv')) {
  // A month that the bank withholds stands as nought. Bulgaria changed its money within the year, and so its series.
  const series = key => key.replace(/\.(EUR|U1)\./, '.');
  const months = new Map(csv('rai_new.csv').map(r => [series(r.KEY) + '|' + r.TIME_PERIOD, Number(r.OBS_VALUE)]));
  for (const fact of of('home_loans_moving_rate')) {
    const [, id, from, to] = /^(RAI\.\S+), mean of (\S+) to (\S+)$/.exec(fact.locator);
    const stem = series(id);
    const mine = [...months].filter(([name, v]) => name.startsWith(stem + '|') && name.slice(-7) >= from && name.slice(-7) <= to && v > 0).map(([, v]) => v);
    const second = mine.length ? mine.reduce((a, b) => a + b, 0) / mine.length / 100 : undefined;
    compare(fact, second, second && read.digits(second, 4), 'We took the mean of the months named again, without those that are withheld. They are new loans, not all that people still pay off');
  }
}
if (has('fsi.xml')) {
  const shares = new Map();
  for (const [, attributes, body] of text('fsi.xml').matchAll(/<Series ([^>]*)>([\s\S]*?)<\/Series>/g)) {
    const name = word => new RegExp(word + '="([^"]*)"').exec(attributes)[1];
    if (name('INDICATOR') === 'FSI131_AFSI_PT' && name('FREQUENCY') === 'A') {
      for (const [, year, value] of body.matchAll(/TIME_PERIOD="(\d{4})" OBS_VALUE="([^"]*)"/g)) {
        shares.set(name('COUNTRY') + year, Number(value) / 100);
      }
    }
  }
  for (const fact of of('loans_in_foreign_currency_by_borrower').filter(f => f.source_id === 'imf_fsi_loans')) {
    const second = shares.get((fact.iso3 === 'XKX' ? 'KOS' : fact.iso3) + fact.year);
    compare(fact, second, second && read.digits(second, 4), 'We read the share in all loans of the banks again. That it holds for companies alone is a guess, and the table has no number that could test it', { check: 'source_reread' });
  }
}
if (has('lbs_q4.csv')) {
  const claims = more.claimsOf(text('lbs_q4.csv').trim().split(/\r?\n/).slice(1).map(parseLine));
  diagnostics.secretLenders = claims.secret;
  const TWO = { DEU: 'DE', JPN: 'JP', SAU: 'SA' };
  const pairs = new Map();
  const mine = of('bank_loans_to').toSorted((a, b) => (a.category === 'other') - (b.category === 'other'));
  for (const fact of mine) {
    const lender = TWO[fact.iso3];
    if (fact.category === 'other') {
      const second = claims.loans(lender) - (pairs.get(lender) ?? []).reduce((a, b) => a + b, 0);
      compare(fact, second, read.digits(second, 4), 'We took the loans to all countries, published or worked out as the method says, and took off those to each country shown');
      continue;
    }
    const borrower = /counterparty (\w\w),/.exec(fact.locator)[1];
    const second = claims.at('A', lender, borrower) * claims.share(lender);
    pairs.set(lender, [...(pairs.get(lender) ?? []), second]);
    compare(fact, second, read.digits(second, 4), 'We took the claims on this country, bonds too, times the part of loans in all claims of the lender. That the part is the same for each country is a guess');
  }
}

const count = list => Object.fromEntries([...Map.groupBy(list, x => x)].map(([name, all]) => [name, all.length]).toSorted());
const reviewed = new Set(edition.checks.map(key));
for (const [ticket, names] of Object.entries(TICKETS)) {
  const mine = open.filter(f => names.includes(f.indicator));
  console.log(ticket, 'open', mine.length, 'checked', mine.filter(f => reviewed.has(key(f))).length);
  console.log('  left', JSON.stringify(count(mine.filter(f => !reviewed.has(key(f))).map(f => f.indicator + ' ' + f.source_id + (f.quality === 'estimated' ? ' (estimated)' : '')))));
}
console.log(JSON.stringify(diagnostics));
console.log('Not the same', findings.length);
for (const f of process.argv.includes('--detail') ? findings : findings.slice(0, 40)) {
  console.log(' ', JSON.stringify(f));
}
if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
await edition.save();
