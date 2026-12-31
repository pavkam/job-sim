// What people who came from abroad would have at home: average pay and the chance of a job in the countries they come from,
// weighted by how many come from each. Only from facts that we already have.
// Run: node scripts/data/migrants_home.mjs
import { quote } from './lib/csv.mjs';
import { readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const OUT = 'labour_migrants_home.csv';
const records = readdirSync('data/facts').filter((f) => f.endsWith('.csv') && f !== OUT).flatMap((f) => readTable('data/facts/' + f));
const plain = (indicator) => new Map(records.filter((r) => r.indicator === indicator && r.category === '').map((r) => [r.iso3, Number(r.value)]));
const pay = plain('average_pay');
const jobless = plain('unemployment_rate');
const gdp = plain('gdp');
const ppp = plain('gdp_ppp');
const people = plain('population');
const taxonomy = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, c]));
const round = (x) => Number(x.toPrecision(4));
const median = (list) => [...list].sort((a, b) => a - b)[Math.floor((list.length - 1) / 2)];

// ---- countries of origin without a number of their own: pay from what the country makes a head, the rest from the countries like it
const level = (iso) => taxonomy.get(iso)?.income_level;
const like = (iso, table) => [...table].filter(([other]) => level(other) === level(iso)).map(([, value]) => value);
const perHead = (iso) => gdp.get(iso) / people.get(iso);
const payPerHead = new Map([...pay].filter(([iso]) => perHead(iso) > 0).map(([iso, value]) => [iso, value / perHead(iso)]));
const cheap = new Map([...ppp].filter(([iso, value]) => gdp.get(iso) > 0 && value > 0).map(([iso, value]) => [iso, value / gdp.get(iso)]));
const known = (iso) => pay.has(iso) && jobless.has(iso) && cheap.has(iso);
const middle = (list) => (list.length >= 5 ? median(list) : undefined);
const home = (iso) => {
  const ratio = middle(like(iso, payPerHead));
  const money = pay.get(iso) ?? (perHead(iso) > 0 && ratio ? ratio * perHead(iso) : middle(like(iso, pay)));
  const factor = cheap.get(iso) ?? middle(like(iso, cheap));
  const out = jobless.get(iso) ?? middle(like(iso, jobless));
  return money && factor && out !== undefined ? { money, buys: money * factor, job: 1 - out } : undefined;
};

const from = {};
records.filter((r) => r.indicator === 'migrant_origin').forEach((r) => (from[r.iso3] ??= []).push([r.category, Number(r.value), r.year]));
const facts = [];
const checks = [];
const weak = [];
for (const [iso, list] of Object.entries(from)) {
  const used = list.map(([origin, share]) => ({ origin, share, at: home(origin) })).filter((x) => x.at);
  const named = used.reduce((a, x) => a + x.share, 0);
  if (named < 0.25) {
    weak.push(iso);
    continue;
  }
  const mean = (key) => used.reduce((a, x) => a + x.share * x.at[key], 0) / named;
  const filled = used.filter((x) => !known(x.origin)).reduce((a, x) => a + x.share, 0) / named;
  const top = used.sort((a, b) => b.share - a.share)[0];
  const note = 'Known by country of birth: ' + Math.round(100 * named) + '%. Most come from ' + (taxonomy.get(top.origin)?.name_en ?? taxonomy.get(top.origin)?.name ?? top.origin) + ', ' + Math.round((100 * top.share) / named) + '%.' + (filled >= 0.005 ? ' For ' + Math.round(100 * filled) + '% we filled the numbers of the country of birth.' : '');
  const year = list[0][2];
  const put = (indicator, category, value, unit) => {
    facts.push([iso, indicator, category, round(value), unit, year, 'undesa_ims_2024', 'Weighted by migrant_origin, ' + used.length + ' countries of birth', 'estimated', 'm_migrants_home', note]);
    const spread = used.map((x) => (indicator === 'origin_job_chance' ? x.at.job : x.at[category]));
    checks.push([iso, indicator, category, 'range', '', '', '', 'no_second_source', WHO, READ, 'Between the lowest and the highest of the countries of birth, ' + round(Math.min(...spread)) + ' and ' + round(Math.max(...spread)) + '. Nobody publishes it']);
  };
  put('origin_pay', 'money', mean('money'), 'usd_per_year');
  put('origin_pay', 'buys', mean('buys'), 'usd_per_year');
  put('origin_job_chance', '', mean('job'), 'share');
}
const csv = (list) => list.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
writeFileSync('data/facts/' + OUT, csv([['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], ...facts]));
writeFileSync('data/checks/' + OUT, csv([['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], ...checks]));
writeFileSync('data/methods/migrants_home.csv', csv([['method_id', 'title', 'explanation', 'formula', 'inputs'], ['m_migrants_home', 'What people from abroad would have at home', 'When people who came from abroad lose their job, they can stay and look for another or go home. For that we need to know what waits for them there.\n\nWe take the average pay and the share without a job in each country they were born in, and weigh them by how many come from there. Pay is counted twice: in dollars, and by what it buys at the prices there, in dollars as they buy in the USA. For the choice to go home the second one counts.\n\nWhat we fill\nFor about 45 countries, among them Syria, Eritrea and South Sudan, we have no pay or no share without a job. Their pay is what the country makes a head, times the middle ratio of pay to that in the countries of the same income level. The share without a job is the middle one of the same level.\n\nWhat it can not say\nMany did not come for the pay. In Turkey, Lebanon, Jordan and Uganda most people from abroad fled a war, and do not go back because a job is lost.\n\nBorn abroad is not the same as foreign. In Romania many of them are children of Romanians who came back from Italy or Spain, so the number there is high.\n\nIn poor countries few are counted as without a job, since nobody can afford it. The chance of a job looks better there than it is.', 'sum over the countries of birth of (share of those born there x number of that country) / sum of the shares', 'migrant_origin; average_pay; unemployment_rate; gdp; gdp_ppp; population']]));
const FORMULAS = 'data/formulas/methods.csv';
const have = readFileSync(FORMULAS, 'utf8');
if (!have.includes('\nm_migrants_home,')) {
  writeFileSync(FORMULAS, have + csv([['m_migrants_home', '\\bar{x} = \\dfrac{\\sum_o s_o x_o}{\\sum_o s_o}', 'x: pay or the chance of a job, on average over the countries of birth [origin_pay] [origin_job_chance] | s_o: share of the people from abroad who were born in country o [migrant_origin] | x_o: the same number in country o [average_pay] [unemployment_rate]', '', '']]));
}
const show = (iso) => iso + ' ' + ['money', 'buys'].map((k) => Math.round(facts.find((f) => f[0] === iso && f[2] === k)?.[3])).join('/') + ' own ' + Math.round(pay.get(iso)) + '/' + Math.round(pay.get(iso) * cheap.get(iso)) + ' job ' + facts.find((f) => f[0] === iso && f[1] === 'origin_job_chance')?.[3];
console.log(facts.length, 'records,', facts.length / 3, 'places; too little known:', weak.join(' '));
console.log(['QAT', 'SGP', 'SAU', 'USA', 'DEU', 'ROU', 'PHL', 'TUR', 'GBR', 'CHE', 'IND', 'ZAF'].map(show).join('\n'));
await save();
