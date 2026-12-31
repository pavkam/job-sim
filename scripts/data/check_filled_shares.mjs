// A second look at three sets of estimates that changed after their first one: where the income of each tenth of households comes from
// (income_source_by_band), who pays the income tax (tax_share_by_band) and what part of its sales a kind of business sells to households
// (sector_household_share), in the countries that publish none of it. Every number is worked out again from the words of its method and
// from the numbers of the other countries as they stand today. It shares no code with the scripts that made them. Writes checks, no facts.
// The rule was fixed before anything was compared: a number agrees within half a percent of itself, or 0.0001.
// Run: node scripts/data/check_filled_shares.mjs (DRY=1 writes nothing)
import { keep, records } from '../world/records.mjs';
import { readTable } from './lib/csv.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const FILL = 'm_fill_median';
const TAX = 'm_tax_progressivity';
const LEVELS = ['Low income', 'Lower-middle income', 'Upper-middle income', 'High income'];
const LEAST = 4;
const TENTHS = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10'];
const SOURCES = ['wages', 'self_employment', 'capital', 'benefits'];

const places = new Map(readTable('data/taxonomy/countries.csv').map((place) => [place.iso3, { region: place.region, level: LEVELS.indexOf(place.income_level) }]));
const table = new Map();
for (const fact of await records('facts')) {
  if (['income_source_by_band', 'tax_share_by_band', 'sector_household_share', 'income_share_by_band'].includes(fact.indicator)) {
    table.set([fact.indicator, fact.category, fact.iso3].join('/'), fact);
  }
}
const rowOf = (indicator, category, iso3) => table.get([indicator, category, iso3].join('/'));
const numberOf = (...where) => Number(rowOf(...where)?.value);

/** The middle of what similar countries have. `lends`: a country's own number, or undefined where it has none of its own. */
function middleOfSimilar(iso3, lends) {
  const here = places.get(iso3);
  const all = [...places].filter(([other]) => other !== iso3 && other !== 'WLD').map(([other, where]) => ({ ...where, lent: lends(other) })).filter(({ lent }) => Number.isFinite(lent));
  const alike = here.level < 0 ? [] : all.filter(({ level }) => level === here.level);
  const near = here.level < 0 ? [] : all.filter(({ level }) => level >= 0 && Math.abs(level - here.level) < 2);
  const chosen = [alike.filter(({ region }) => region === here.region), alike, near].find((some) => some.length >= LEAST) ?? all;
  const list = chosen.map(({ lent }) => lent).sort((a, b) => a - b);
  const half = list.length / 2;
  return { value: list.length % 2 ? list[Math.floor(half)] : (list[half - 1] + list[half]) / 2, from: list.length };
}
const toOne = (list) => {
  const whole = list.reduce((sum, { value }) => sum + value, 0);
  return list.map((one) => ({ ...one, value: one.value / whole }));
};

const again = [];
const put = (indicator, categories, iso3, list) => categories.forEach((category, k) => again.push({ iso3, indicator, category, ...list[k] }));
const lacking = (indicator, method) => [...new Set([...table.values()].filter((fact) => fact.indicator === indicator && fact.method_id === method).map(({ iso3 }) => iso3))].sort();

for (const iso3 of lacking('income_source_by_band', FILL)) {
  for (const tenth of TENTHS) {
    // Only a country that tells all four apart, in every tenth, lends any.
    const lends = (source) => (other) =>
      TENTHS.every((one) => SOURCES.every((kind) => { const row = rowOf('income_source_by_band', one + '|' + kind, other); return row && row.method_id !== FILL; })) ? numberOf('income_source_by_band', tenth + '|' + source, other) : undefined;
    put('income_source_by_band', SOURCES.map((source) => tenth + '|' + source), iso3, toOne(SOURCES.map((source) => middleOfSimilar(iso3, lends(source)))));
  }
}
for (const iso3 of lacking('tax_share_by_band', TAX)) {
  put('tax_share_by_band', TENTHS, iso3, toOne(TENTHS.map((tenth) => {
    const { value, from } = middleOfSimilar(iso3, (other) => (rowOf('tax_share_by_band', tenth, other)?.method_id === TAX ? undefined : numberOf('tax_share_by_band', tenth, other) / numberOf('income_share_by_band', tenth, other)));
    return { value: value * numberOf('income_share_by_band', tenth, iso3), from };
  })));
}
for (const fact of [...table.values()].filter(({ indicator, method_id: method }) => indicator === 'sector_household_share' && method === FILL)) {
  const lends = (other) => { const row = rowOf('sector_household_share', fact.category, other); return row && row.method_id !== FILL ? Number(row.value) : undefined; };
  put('sector_household_share', [fact.category], fact.iso3, [middleOfSimilar(fact.iso3, lends)]);
}

// A look of somebody else that still holds needs no other one. Who entered these numbers is researcher-2.
const held = new Set();
for (const look of await records('checks')) {
  if (['recalculated', 'second_source', 'source_reread'].includes(look.check) && look.result !== 'no_second_source' && !look.seen_value && look.checked_by !== 'researcher-2') {
    held.add([look.indicator, look.category, look.iso3].join('/'));
  }
}
const checks = [];
const seen = {};
for (const { iso3, indicator, category, value, from } of again) {
  const ours = numberOf(indicator, category, iso3);
  const agrees = Math.abs(value - ours) <= Math.max(0.005 * Math.abs(ours), 0.0001);
  const count = (seen[indicator] ??= { all: 0, agrees: 0, held: 0, off: [] });
  count.all += 1;
  count.agrees += agrees ? 1 : 0;
  if (!agrees) {
    count.off.push([iso3, category, ours, Number(value.toPrecision(5)), from, rowOf(indicator, category, iso3).locator].join(' '));
  }
  if (held.has([indicator, category, iso3].join('/'))) {
    count.held += 1;
    continue;
  }
  const second = Number(value.toPrecision(5));
  const same = second === ours;
  checks.push({
    iso3, indicator, category, check: 'recalculated', second_source_id: '', second_value: same ? '' : second, difference_pct: same || ours === 0 ? '' : ((100 * (value - ours)) / ours).toFixed(2),
    result: agrees ? 'agrees' : 'differs_open', checked_by: WHO, checked_on: READ, second_year: '', compared_value: '',
    note: same ? 'Worked out again from the words of the method, to the same number' : 'Worked out again from the words of the method',
  });
}
for (const [indicator, { off, ...count }] of Object.entries(seen)) {
  console.log(indicator, JSON.stringify(count), 'differ:', off.length, off.slice(0, 12).join(' ; '));
}
console.log('checks to enter:', checks.length);
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks });
}
