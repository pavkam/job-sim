// What closing a business needs where a country has no number of its own: one row for each kind of business under the world, lent to all.
// And a second country for two of them, Canada: how long a lease runs, and how long companies last without sales.
// Run: node scripts/data/closing_everywhere.mjs (RESUME=1 reuses the downloads in data/raw/closing_everywhere)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { median } from './lib/fill.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/closing_everywhere/';
mkdirSync(RAW, { recursive: true });
const round = (x, n = 3) => Number(x.toPrecision(n));
const gap = (ours, other) => round((100 * (ours - other)) / other, 2);
const near = (ours, other) => (Math.abs(gap(ours, other)) <= 25 ? 'agrees' : 'differs_explained');

/** A table of Statistics Canada, for the whole country: name of the row -> name of the column -> cell. */
function canada(id) {
  const zip = RAW + id + '.zip';
  if (!(process.env.RESUME === '1' && existsSync(zip))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', '-o', zip, 'https://www150.statcan.gc.ca/n1/tbl/csv/' + id + '-eng.zip']);
  }
  const [head, ...lines] = execFileSync('unzip', ['-p', zip, id + '.csv'], { encoding: 'utf8', maxBuffer: 2 ** 26 }).replace(/^\uFEFF/, '').split(/\r?\n/).filter(Boolean).map((line) => parseLine(line));
  const at = Object.fromEntries(head.map((name, i) => [name, i]));
  const table = new Map();
  for (const line of lines.filter((l) => l[at.GEO] === 'Canada')) {
    const row = table.get(line[3]) ?? new Map();
    const key = line[4];
    // A yearly table keeps its last year.
    row.set(key, { value: line[at.VALUE] === '' ? undefined : Number(line[at.VALUE]), mark: line[at.STATUS], year: line[at.REF_DATE] });
    table.set(line[3], row);
  }
  return table;
}

/** The section of the Canadian surveys in which a kind stands. */
const SECTION = {
  agri: '11', mining: '21', utilities: '22', construction: '23',
  mfg_food: '31-33', mfg_light: '31-33', mfg_process: '31-33', mfg_metal: '31-33', mfg_elec_veh: '31-33',
  wholesale: '41', retail: '44-45', transport: '48-49', logistics: '48-49', hotels: '72', food_service: '72',
  info_comms: '51', banking: '52', insurance: '52', real_estate: '53', legal_account: '54', prof_other: '54',
  admin_support: '56', education: '61', health: '62', social_care: '62', arts_sport: '71', personal_household: '81',
};
const KINDS = Object.keys(SECTION);
const shared = (kind) => KINDS.filter((k) => SECTION[k] === SECTION[kind]).length > 1;
const SHARED = 'The survey has one number for the whole sector, which we use for each kind in it';
const rowOf = (table, code) => [...table].find(([name]) => name.endsWith('[' + code + ']'))?.[1];
const ALL = 'North American Industry Classification System (NAICS), all industries';

const facts = [];
const checks = [];
const own = (row) => facts.push({ iso3: 'CAN', unit: 'years', method_id: '', note: '', ...row });
const lent = (row) => facts.push({ iso3: 'WLD', quality: 'estimated', source_id: 'ours_lent', ...row });
const seen = (row) => checks.push({ second_source_id: '', second_value: '', difference_pct: '', second_year: '', compared_value: '', checked_by: WHO, checked_on: READ, ...row });
const alone = (iso3, indicator, category, note) => seen({ iso3, indicator, category, check: 'second_source', result: 'no_second_source', note });

// ---- Leases in Canada ----

const leases = canada('33100817');
const LENGTH = 'Average length of lease, in years';
const LEFT = 'Average length remaining on lease, in years';
const whole = leases.get(ALL);
const SPAN = ['less than 5 years', '5 years to less than 10 years', '10 years to less than 15 years', '15 years or more'].map((s) => 'Total lease length at time of signing, ' + s);
for (const kind of KINDS) {
  const row = rowOf(leases, SECTION[kind]);
  const section = row ? 'NAICS ' + SECTION[kind] : 'all industries';
  const from = row ?? whole;
  const [length, left] = [from.get(LENGTH), from.get(LEFT)];
  if (length?.value === undefined || left?.value === undefined) {
    throw new Error(kind + ': no length of a lease');
  }
  const short = from.get(SPAN[0]).value;
  const long = round(from.get(SPAN[2]).value + from.get(SPAN[3]).value);
  const spread = short + '% of leases were signed for less than five years and ' + long + '% for ten or more';
  for (const [indicator, cell, name] of [['business_lease_years', length, LENGTH], ['business_lease_left', left, LEFT]]) {
    const base = { indicator, category: kind, value: cell.value, unit: 'years', year: 2024 };
    if (row) {
      own({ ...base, source_id: 'statcan_leases', locator: 'Table 33-10-0817-01, ' + name + ', ' + section + ', letter of quality ' + cell.mark, quality: shared(kind) ? 'estimated' : 'measured', method_id: shared(kind) ? 'm_lease_of_sector' : '', note: spread + (shared(kind) ? '. ' + SHARED : '') });
    }
    lent({ ...base, source_id: 'statcan_leases', method_id: 'm_lent_lease', locator: 'Table 33-10-0817-01, ' + name + ', ' + section, note: 'Canada stands in. ' + (row ? '' : 'It has no number for this kind, so we take all kinds together. ') + 'In Canada itself ' + spread + '. For another country ' + (indicator === 'business_lease_left' ? 'half a year to five years is' : 'one to ten years at signing are') + ' possible, which is our own guess' });
    alone('WLD', indicator, kind, 'Lent from one country');
  }
  if (row) {
    // Leases that began at any time are half over on average, so what is left should be about half of the length.
    const half = length.value / 2;
    seen({ iso3: 'CAN', indicator: 'business_lease_years', category: kind, check: 'range', second_source_id: 'statcan_leases', second_value: round(2 * left.value), difference_pct: gap(length.value, 2 * left.value), result: near(length.value, 2 * left.value), second_year: 2024, note: 'Twice the years that are left. If leases begin at any time, they are half over on average. The same survey, so not an independent source' });
    seen({ iso3: 'CAN', indicator: 'business_lease_left', category: kind, check: 'range', second_source_id: 'statcan_leases', second_value: round(half), difference_pct: gap(left.value, half), result: near(left.value, half), second_year: 2024, note: 'Half of the length at signing. The same survey, so not an independent source' });
  }
}

// ---- Leases where the law says when a tenant may leave ----

const plain = (html) => html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/\s+/g, ' ');
/** A law or a page of a government, and the words that our number was read from. The script stops when they are gone. */
function says(name, encoding, url, words) {
  const path = RAW + name + '.html';
  if (!(process.env.RESUME === '1' && existsSync(path))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', '-o', path, url]);
  }
  const text = plain(readFileSync(path, encoding));
  for (const part of words) {
    if (!text.includes(part)) {
      throw new Error(name + ' no longer says: ' + part);
    }
  }
}
// Farms, mines and energy have rules or habits of their own. Doctors, lawyers and schools aren't trade in the law of France, and schools and care aren't named in this article of the law of Italy.
const TRADE = KINDS.filter((kind) => !['agri', 'mining', 'utilities'].includes(kind));
const FRENCH = TRADE.filter((kind) => !['legal_account', 'prof_other', 'education', 'health', 'social_care'].includes(kind));
const ITALIAN = TRADE.filter((kind) => !['education', 'health', 'social_care'].includes(kind));
const LAWS = [
  { iso3: 'FRA', kinds: FRENCH, years: () => 3, source_id: 'fra_lease_page', url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F31926', encoding: 'utf8', words: ["à l'expiration de chaque période de 3 ans"], locator: 'Locataire: the tenant may end the lease after 3, 6 or 9 years', note: 'A lease is signed for nine years, and the tenant may leave every three. Where both sides agree otherwise, as for some offices, it is longer' },
  { iso3: 'NLD', kinds: ['retail', 'hotels', 'food_service'], years: () => 5, source_id: 'nld_lease_page', url: 'https://ondernemersplein.overheid.nl/bedrijfsruimte-huren/', encoding: 'utf8', words: ['De eerste huurperiode voor een middenstandsbedrijfsruimte is 5 jaar'], locator: 'Middenstandsbedrijfsruimte: the first period is 5 years, and neither side may end it before', note: 'Shops, restaurants and hotels. They may also agree on two years or less' },
  { iso3: 'ITA', kinds: ITALIAN, years: (kind) => (kind === 'hotels' ? 9 : 6), source_id: 'ita_lease_law', url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1978-07-27;392~art27', encoding: 'utf8', words: ['essere inferiore a sei anni', 'essere inferiore a nove anni', 'qualora ricorrano gravi motivi'], locator: 'Law 392 of 1978, article 27', note: 'The shortest that the law allows. A tenant with serious reasons may leave at any time with six months of notice, and the contract may allow it without a reason' },
  { iso3: 'ARG', kinds: TRADE, years: () => 3, source_id: 'arg_civil_code', url: 'https://servicios.infoleg.gob.ar/infolegInternet/anexos/235000-239999/235975/texact.htm', encoding: 'latin1', words: ['para los restantes destinos será de tres (3) años', 'el equivalente al diez por ciento (10%) del saldo del canon locativo futuro'], locator: 'Civil and Commercial Code, articles 1198 and 1221', note: 'Holds where the contract names no other time. A tenant may leave at any time for a tenth of the rent that is still to come' },
];
for (const { iso3, kinds, years, source_id, url, encoding, words, locator, note } of LAWS) {
  says(source_id, encoding, url, words);
  for (const kind of kinds) {
    own({ iso3, indicator: 'business_lease_years', category: kind, value: years(kind), unit: 'years', year: 2026, source_id, locator, quality: 'estimated', method_id: 'm_lease_by_law', note });
    alone(iso3, 'business_lease_years', kind, 'Read in the law or on the page of the government. Nobody was found who counts leases there');
  }
}

// ---- How long companies last, Canada before the pandemic ----

const days = canada('33100235');
const MONTH = 365.25 / 12;
const STEPS = [[0, '0 days'], [15, '1 day to 15 days'], [30, '16 days to 30 days'], [60, '31 days to 60 days'], [90, '61 days to 90 days'], [180, '91 days to 180 days'], [Infinity, 'more than 180 days']];
/** The middle company among those who knew, on a line between two steps with days on a scale of ratios. */
function middleDays(row) {
  const shares = STEPS.map(([, name]) => row.get('Able to continue to operate without a source of revenue for ' + name)?.value);
  if (shares.includes(undefined)) {
    return undefined;
  }
  const known = shares.reduce((a, b) => a + b, 0);
  let before = 0;
  for (let i = 0; i < STEPS.length; i += 1) {
    const upTo = before + shares[i] / known;
    if (upTo >= 0.5) {
      const [from, to] = [STEPS[i - 1][0], STEPS[i][0]];
      if (!(from > 0) || to === Infinity) {
        throw new Error('The middle company lies in an open step');
      }
      return { days: from * (to / from) ** ((0.5 - before) / (upTo - before)), known };
    }
    before = upTo;
  }
  throw new Error('No middle company');
}

const model = await records('facts');
const looked = await records('checks');
const american = (indicator, kind) => model.find((f) => f.iso3 === 'USA' && f.indicator === indicator && f.category === kind);
const shown = [];
for (const kind of KINDS) {
  const row = rowOf(days, SECTION[kind]);
  const found = row && middleDays(row);
  if (!found) {
    throw new Error(kind + ': no days without sales');
  }
  const value = round(found.days / MONTH);
  own({ indicator: 'cash_months', category: kind, value, unit: 'months', year: 2020, source_id: 'statcan_days_without_sales', locator: 'Table 33-10-0235-01, NAICS ' + SECTION[kind], quality: 'estimated', method_id: 'm_cash_months_canada', note: 'Asked in the spring of 2020 about 1 February, before the pandemic. ' + round(100 - found.known, 2) + '% did not know' + (shared(kind) ? '. ' + SHARED : '') });
  const usa = american('cash_months', kind);
  const other = usa ? { second_source_id: usa.source_id, second_value: usa.value, difference_pct: gap(value, Number(usa.value)), result: near(value, Number(usa.value)), second_year: usa.year } : { result: 'no_second_source' };
  seen({ iso3: 'CAN', indicator: 'cash_months', category: kind, check: usa ? 'range' : 'second_source', ...other, note: usa ? 'The same kind in the United States, in 2022, where state aid was still in the bank. Another country, so not a proof' : 'No other survey found' });
  const values = [value, ...(usa ? [Number(usa.value)] : [])];
  lent({ indicator: 'cash_months', category: kind, value: round(median(values)), unit: 'months', year: 2022, method_id: 'm_lent_cash', locator: usa ? 'Middle of the United States (' + usa.value + ', 2022) and Canada (' + value + ', 2020)' : 'Canada (' + value + ', 2020), the only country with a number', note: 'Lent from ' + (usa ? 'two rich countries' : 'one rich country') + '. Where banks lend less, companies may need more cash or have less of it' });
  alone('WLD', 'cash_months', kind, usa ? 'Both countries that we know are in it' : 'Lent from one country');
  shown.push([kind, 'cash', value, usa?.value ?? '-', 'lease', rowOf(leases, SECTION[kind])?.get(LENGTH).value ?? '-', rowOf(leases, SECTION[kind])?.get(LEFT).value ?? '-'].join(' '));
}

// ---- Closing in a normal year: the country in the middle ----

for (const kind of KINDS) {
  const each = model.filter((f) => f.indicator === 'employers_closing' && f.category === kind && f.iso3 !== 'WLD').map((f) => ({ iso3: f.iso3, value: Number(f.value) })).sort((a, b) => a.value - b.value);
  if (each.length < 2) {
    throw new Error(kind + ': closing is known in ' + each.length + ' countries');
  }
  const [low, high] = [0.1, 0.9].map((p) => each[Math.round(p * (each.length - 1))]);
  const few = each.length < 10;
  lent({ indicator: 'employers_closing', category: kind, value: round(median(each.map((e) => e.value))), unit: 'share', year: 2023, method_id: 'm_lent_closing', locator: 'Middle of ' + each.length + ' countries: ' + each.map((e) => e.iso3).sort().join(' '), note: (few ? 'Only ' + each.map((e) => e.iso3 + ' ' + round(e.value)).join(' and ') + ', so it is very weak' : 'Eight in ten of these countries lie between ' + round(low.value) + ' and ' + round(high.value)) + (few ? '. Both are rich' : '. Nearly all of them are rich, and none is poor') });
  alone('WLD', 'employers_closing', kind, 'All countries that we know are in it');
}

// ---- Money as the reason, rent and interest: the United States ----

const REASON = 'closings_for_money';
const named = KINDS.map((kind) => american(REASON, kind)).filter(Boolean);
for (const kind of KINDS) {
  const usa = american(REASON, kind);
  const value = usa ? Number(usa.value) : round(median(named.map((f) => Number(f.value))));
  const range = usa && /anything from ([\d.]+) to ([\d.]+)/.exec(usa.note);
  lent({ indicator: REASON, category: kind, value, unit: 'share', year: 2017, source_id: named[0].source_id, method_id: 'm_lent_american', locator: usa ? 'The number of the United States' : 'The kind in the middle of ' + named.length + ' in the United States, which has no number for this one', note: (range ? 'In the United States it could be anything from ' + range[1] + ' to ' + range[2] + '. ' : '') + 'One country speaks for all. In poorer countries a loss was named for 41 of 100 closings' });
  alone('WLD', REASON, kind, 'Lent from one country');
}

/** What a kind buys from real estate in the national accounts, as a part of what it makes. */
const rooms = (kind) => Number(model.find((f) => f.iso3 === 'USA' && f.indicator === 'sector_inputs' && f.category === kind + '|real_estate').value);
const byOwners = (kind) => Number(looked.find((c) => c.iso3 === 'USA' && c.indicator === 'company_cost_rent' && c.category === kind && c.second_source_id === 'irs_sole_owners').second_value);
// A bank lives from interest, which is not in its sales, so its costs say nothing as a part of them.
const WITH_COSTS = KINDS.filter((kind) => kind !== 'banking');
const SPECIAL = {
  hotels: () => ({ value: median([Number(american('company_cost_rent', 'hotels').value), byOwners('hotels'), rooms('hotels')]), locator: 'Middle of three American numbers: companies ' + american('company_cost_rent', 'hotels').value + ', people who own a hotel alone ' + byOwners('hotels') + ', national accounts ' + rooms('hotels'), note: 'Not the number of American companies: many of them rent the building from a company of the same owner, to pay less tax' }),
  social_care: () => ({ value: rooms('social_care'), locator: 'National accounts of the United States: what the kind buys from real estate, as a part of what it makes', note: 'The tax table puts care homes together with hospitals. The national accounts count fees of agents too, so it may be too high. For clinics it is 0.0694 there and 0.026 in the tax table' }),
};
for (const kind of WITH_COSTS) {
  const usa = american('company_cost_rent', kind);
  const { value, locator, note } = SPECIAL[kind]?.() ?? { value: Number(usa.value), locator: 'The number of the United States', note: 'One country speaks for all. Large companies weigh more, and small ones pay more of their sales' };
  lent({ indicator: 'company_cost_rent', category: kind, value: round(value), unit: 'share', year: 2023, source_id: kind === 'social_care' ? 'oecd_nasu_use' : 'irs_corporations', method_id: 'm_lent_american', locator, note });
}
const EXPENSES = { hotels: ['33100103', 'Accommodation services [721]'], food_service: ['21100172', 'Food services and drinking places [722]'], legal_account: ['21100040', 'Accounting, tax preparation, bookkeeping and payroll services [54121]'] };
for (const kind of WITH_COSTS) {
  const known = EXPENSES[kind];
  if (!known) {
    alone('WLD', 'company_cost_rent', kind, 'Lent from one country');
    continue;
  }
  const cell = canada(known[0]).get(known[1]).get('Rental and leasing');
  const second = cell.value / 100;
  const ours = facts.find((f) => f.iso3 === 'WLD' && f.indicator === 'company_cost_rent' && f.category === kind).value;
  seen({ iso3: 'WLD', indicator: 'company_cost_rent', category: kind, check: 'second_source', second_source_id: 'statcan_service_costs', second_value: second, difference_pct: gap(ours, second), result: near(ours, second), second_year: cell.year, note: 'Canada: rent of rooms and machines as a part of all running costs, not of sales. ' + known[1].replace(/ \[.*/, '') });
}
for (const kind of WITH_COSTS) {
  const usa = american('company_cost_interest', kind);
  const from = usa ?? american('company_cost_interest', 'health');
  lent({ indicator: 'company_cost_interest', category: kind, value: Number(from.value), unit: 'share', year: 2023, source_id: from.source_id, method_id: 'm_lent_american', locator: usa ? 'The number of the United States' : 'The number of clinics and doctors in the United States', note: (usa ? '' : 'The tax table puts care homes together with hospitals. ') + 'One country speaks for all. Where loans cost more, companies pay more on each, but they also borrow less' });
  alone('WLD', 'company_cost_interest', kind, 'Lent from one country');
}

const OPEN = 'Statistics Canada Open Licence: free to use, adapt and pass on, source named';
const PAGE = 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=';
const sources = [
  { source_id: 'ours_lent', title: 'Numbers lent to countries that have none: the country in the middle of those that count', publisher: 'If AI Works research team', url: 'docs/research/closing_everywhere.md', accessed: READ, licence: 'Own work' },
  { source_id: 'statcan_leases', title: 'Total lease length at time of signing and length remaining on lease, second quarter of 2024', publisher: 'Statistics Canada', url: PAGE + '3310081701', accessed: READ, licence: OPEN },
  { source_id: 'statcan_days_without_sales', title: 'Length of time businesses expect to be able to continue to operate without a source of revenue as of February 1, 2020', publisher: 'Statistics Canada', url: PAGE + '3310023501', accessed: READ, licence: OPEN },
  { source_id: 'statcan_service_costs', title: 'Industry expenditures of accommodation, food and accounting services', publisher: 'Statistics Canada', url: PAGE + '2110017201', accessed: READ, licence: OPEN },
];
const LENT = 'It is lent to every country that has no number of its own, and it is a guess for all of them.';
const LEGAL = 'quoted for single figures from a law or an official page';
sources.push(
  { source_id: 'fra_lease_page', title: 'Ending a commercial lease', publisher: 'Government of France, Service Public Entreprendre', url: LAWS[0].url, accessed: READ, licence: LEGAL },
  { source_id: 'nld_lease_page', title: 'Renting rooms for a business', publisher: 'Government of the Netherlands, Ondernemersplein', url: LAWS[1].url, accessed: READ, licence: LEGAL },
  { source_id: 'ita_lease_law', title: 'Law 392 of 27 July 1978 on leases of buildings in towns', publisher: 'Republic of Italy, Normattiva', url: LAWS[2].url, accessed: READ, licence: LEGAL },
  { source_id: 'arg_civil_code', title: 'Civil and Commercial Code of Argentina', publisher: 'Government of Argentina, InfoLEG', url: LAWS[3].url, accessed: READ, licence: LEGAL },
);
const methods = [
  { method_id: 'm_lease_by_law', title: 'When a tenant may leave, from the law', explanation: 'Nobody was found who counts leases in this country, but its law says for how long a business is bound: the shortest lease it allows, the time that holds where the contract is silent, or the years after which a tenant may leave.\n\nThis is what the law asks for, not what is usual. Many leases will be longer, and in some countries a tenant may leave sooner at a price.', formula: 'years = the years that the law names', inputs: '' },
  { method_id: 'm_lease_of_sector', title: 'How long leases run in one kind of business, from the number of its sector', explanation: 'Statistics Canada asked businesses with staff for how many months their lease was signed and when it ends. It prints the mean for whole sectors, such as all factories or hotels and restaurants together. We use that number for each kind of business in the sector.', formula: 'years of the kind = years of its sector', inputs: '' },
  { method_id: 'm_cash_months_canada', title: 'How long the middle company in Canada lasts without sales', explanation: 'Companies were asked how many days they could have gone on if they had sold nothing from 1 February 2020. They picked a step, such as 31 to 60 days.\n\nWe leave out those who did not know, more than a third. Then we look for the step in which the middle company lies, and read its days off a line inside that step, with time on a scale of ratios.\n\nA company without sales can also cut some costs, so this is a little longer than the cash alone would last.', formula: 'line inside the step in which half of the companies that knew are reached', inputs: '' },
  { method_id: 'm_lent_lease', title: 'How long leases run where nobody counted', explanation: 'We found one statistics office that asks businesses how long their lease runs, the one of Canada. ' + LENT + '\n\nWhy it may stand for others: a lease has to be long enough for a tenant to earn back what a kitchen or a shop front costs, and that is much the same everywhere. Why it may not: laws differ. Some let a tenant leave after a few months or years, others bind both sides for longer.', formula: 'years = years in Canada', inputs: 'business_lease_years|business_lease_left' },
  { method_id: 'm_lent_closing', title: 'How many companies close in a normal year where nobody counted', explanation: 'We take the country in the middle of all that count how many companies with staff close in a year. ' + LENT + '\n\nHow often companies close differs by about three times between countries that count, as much as between kinds of business. So the middle is the best single number, and not a good one. Nearly all of these countries are rich. Where most businesses are not registered, many more open and close than anybody sees.', formula: 'share = median of the countries with a number', inputs: 'employers_closing' },
  { method_id: 'm_lent_cash', title: 'How long the cash of a company lasts where nobody asked', explanation: 'Two countries asked companies how long they could go on, the United States and Canada. We take the middle of the two. ' + LENT + '\n\nWhy it may stand for others: both asked in other words and in other years, and most answers lie between one month and two. Why it may not: both are rich and have banks that lend easily.', formula: 'months = middle of the countries with a number', inputs: 'cash_months' },
  { method_id: 'm_lent_american', title: 'The American number, lent to others', explanation: 'Only the United States publish this for each kind of business, as far as we found. ' + LENT + '\n\nWhy it may stand for others: what a kind of business needs, such as rooms, machines and staff, is much the same everywhere, so kinds differ from each other in a similar way. Why it may not: rents, loans, taxes and habits differ, and nobody has measured by how much.\n\nFor hotels we take the middle of three American numbers, because their companies often rent from their own owners. For care homes we take the national accounts for rent, and clinics for interest. Where the United States have no reasons for a kind, we take the kind in the middle.', formula: 'share = share in the United States', inputs: 'closings_for_money|company_cost_rent|company_cost_interest' },
];
const formulas = [
  { method_id: 'm_lease_by_law', formula_tex: 'T = T_{\\mathrm{law}}', where: 'T: years until a tenant may leave', numbers_tex: '', values: '' },
  { method_id: 'm_lease_of_sector', formula_tex: 'T_k = T_{s(k)}', where: 'T: years of a lease; k: kind of business; s(k): its sector', numbers_tex: '', values: '' },
  { method_id: 'm_cash_months_canada', formula_tex: 'M = \\frac{12}{365.25}\\, a \\left(\\frac{b}{a}\\right)^{\\frac{1/2 - F_a}{F_b - F_a}}', where: 'M: months of the middle company; a, b: first and last day of its step; F: share of companies that last no longer than that', numbers_tex: '', values: '' },
  { method_id: 'm_lent_lease', formula_tex: 'T_k = T_{k,\\mathrm{Canada}}', where: 'T: years of a lease; k: kind of business', numbers_tex: '', values: '' },
  { method_id: 'm_lent_closing', formula_tex: 'c_k = \\operatorname{median}_i\\, c_{k,i}', where: 'c: share of companies that close in a year; k: kind of business; i: each country with a number', numbers_tex: '', values: '' },
  { method_id: 'm_lent_cash', formula_tex: 'M_k = \\operatorname{median}_i\\, M_{k,i}', where: 'M: months that the cash lasts; k: kind of business; i: each country with a number', numbers_tex: '', values: '' },
  { method_id: 'm_lent_american', formula_tex: 'x_k = x_{k,\\mathrm{USA}}', where: 'x: the share; k: kind of business', numbers_tex: '', values: '' },
];
console.log(shown.join('\n'));
for (const id of ['employers_closing', 'closings_for_money', 'cash_months', 'company_cost_rent', 'company_cost_interest', 'business_lease_years', 'business_lease_left']) {
  const rows = facts.filter((f) => f.iso3 === 'WLD' && f.indicator === id);
  console.log('WLD', id, rows.length, rows.map((f) => f.category + ' ' + f.value).join(', '));
}
console.log(checks.reduce((all, c) => ({ ...all, [c.result]: (all[c.result] ?? 0) + 1 }), {}));
const LENT_IDS = new Set(['employers_closing', 'closings_for_money', 'cash_months', 'company_cost_rent', 'company_cost_interest']);
const mine = (row) => /^business_lease_/.test(row.indicator) || (row.iso3 === 'WLD' && LENT_IDS.has(row.indicator)) || (row.iso3 === 'CAN' && row.indicator === 'cash_months');
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine, facts, checks, sources, methods, formulas });
}
