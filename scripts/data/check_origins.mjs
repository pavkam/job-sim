// Reproduce the 31 December 2026 review in check_origins using the original local files.
// No network or edits. Run through verify_reviewed.mjs.
import { readFileSync } from 'node:fs';
import { records } from '../world/records.mjs';
import { readTable } from './lib/csv.mjs';
import { readXlsx } from './lib/office.mjs';
const WHO = 'researcher-1';
const READ = '2026-12-31';
const RAW = 'data/raw/check_origins/';
const facts = await records('facts');
const checks = [];
const seen = {};
function compare(fact, again, within, check, note) {
  const ours = Number(fact.value);
  const count = (seen[fact.indicator] ??= { all: 0, agree: 0, off: [], unread: [] });
  count.all += 1;
  if (!Number.isFinite(again)) {
    count.unread.push(`${fact.iso3} ${fact.category}`);
    return;
  }
  const agrees = Math.abs(again - ours) <= within;
  count.agree += agrees ? 1 : 0;
  if (!agrees) {
    count.off.push(`${fact.iso3} ${fact.category} ${ours} now ${again.toPrecision(5)}`);
  }
  checks.push({
    iso3: fact.iso3,
    indicator: fact.indicator,
    category: fact.category,
    check,
    second_source_id: 'undesa_ims_2024',
    second_value: Number(again.toPrecision(5)),
    second_year: '',
    compared_value: '',
    difference_pct: ours === 0 ? '' : ((100 * (again - ours)) / ours).toFixed(2),
    result: agrees ? 'agrees' : 'differs_open',
    checked_by: WHO,
    checked_on: READ,
    note,
  });
}

// ---- where they were born
/** The number of the United Nations for a place, and its three letters. Kosovo has none in their list of codes. */
const letters = new Map([[412, 'XKX']]);
for (const [, row] of readFileSync(RAW + 'm49.html', 'utf8').matchAll(
  /<tr[^>]*>([\s\S]*?)<\/tr>/g,
)) {
  const cells = Array.from(row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g), cell => cell[1].trim());
  const iso3 = cells.find(cell => /^[A-Z]{3}$/.test(cell));
  const number = cells.findLast(cell => /^\d{3}$/.test(cell));
  if (iso3 !== undefined && number !== undefined) {
    letters.set(Number(number), iso3);
  }
}
const rows = readXlsx(RAW + 'ims.xlsx', 'xl/worksheets/sheet2.xml');
const [MEN, WOMEN, DESTINATION, ORIGIN, WORLD] = [22, 30, 4, 6, 900];
const head = rows.findIndex(row => row[ORIGIN] === 'Location code of origin');
if (
  rows[head][MEN] !== '2024' ||
  rows[head][WOMEN] !== '2024' ||
  !rows[head - 1].includes('International migrant stock at mid-year, males')
) {
  throw new Error('The columns of men and women in 2024 are not where they were');
}
const stock = new Map();
for (const row of rows.slice(head + 1)) {
  const to = letters.get(Number(row[DESTINATION]));
  const from = Number(row[ORIGIN]) === WORLD ? 'all' : letters.get(Number(row[ORIGIN]));
  if (to !== undefined && from !== undefined) {
    stock.set(to + from, Number(row[MEN]) + Number(row[WOMEN]));
  }
}
for (const fact of facts.filter(({ indicator }) => indicator === 'migrant_origin')) {
  compare(
    fact,
    stock.get(fact.iso3 + fact.category) / stock.get(`${fact.iso3}all`),
    0.0002,
    'source_reread',
    'Read again at the United Nations: men and women added up',
  );
}

// ---- what would wait for them there
const table = indicator =>
  new Map(
    facts
      .filter(fact => fact.indicator === indicator && fact.category === '')
      .map(fact => [fact.iso3, Number(fact.value)]),
  );
const [pay, jobless, gdp, ppp, people] = [
  'average_pay',
  'unemployment_rate',
  'gdp',
  'gdp_ppp',
  'population',
].map(table);
const level = new Map(readTable('data/taxonomy/countries.csv').map(r => [r.iso3, r.income_level]));
const per = (a, b) =>
  new Map(
    [...a].filter(([iso3]) => b.get(iso3) > 0).map(([iso3, value]) => [iso3, value / b.get(iso3)]),
  );
const aHead = per(gdp, people);
const payToHead = per(pay, aHead);
const buysMore = per(ppp, gdp);
/** The middle one of the countries with the same income. Of an even number the lower of the two in the middle. */
function middle(map, iso3) {
  const like = [...map]
    .filter(([other]) => level.get(other) === level.get(iso3))
    .map(([, value]) => value)
    .sort((a, b) => a - b);
  return like.length < 5 ? undefined : like[Math.floor((like.length - 1) / 2)];
}
const money = iso3 =>
  pay.get(iso3) ??
  (aHead.has(iso3) ? aHead.get(iso3) * middle(payToHead, iso3) : middle(pay, iso3));
const WAITS = {
  money,
  buys: iso3 => money(iso3) * (buysMore.get(iso3) ?? middle(buysMore, iso3)),
  '': iso3 => 1 - (jobless.get(iso3) ?? middle(jobless, iso3)),
};
const born = Map.groupBy(
  facts.filter(({ indicator }) => indicator === 'migrant_origin'),
  ({ iso3 }) => iso3,
);
const allThree = iso3 => Object.values(WAITS).every(of => Number.isFinite(of(iso3)));
for (const fact of facts.filter(
  ({ indicator }) => indicator === 'origin_pay' || indicator === 'origin_job_chance',
)) {
  const from = born.get(fact.iso3).filter(({ category }) => allThree(category));
  const all = from.reduce((sum, { value }) => sum + Number(value), 0);
  const again =
    from.reduce(
      (sum, { value, category }) => sum + Number(value) * WAITS[fact.category](category),
      0,
    ) / all;
  compare(
    fact,
    again,
    0.005 * Number(fact.value),
    'recalculated',
    'Worked out again from the words of the method and the records of today',
  );
}

for (const [indicator, { all, agree, off, unread }] of Object.entries(seen)) {
  console.log(
    indicator,
    'of',
    all,
    'agree',
    agree,
    'differ',
    off.length,
    off.slice(0, 20).join('; '),
    'not found',
    unread.length,
    unread.slice(0, 20).join('; '),
  );
}
export { checks };
