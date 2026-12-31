// Who would have nothing to live on when a job goes, in Brazil and India. The World Bank asked how long a home could get by without its main
// income (Findex, 2024), and the ILO counts in which kind of home people live and work (other_earner_share).
//   for each of fin24ba fin24bb fin24bc fin24bd: node scripts/data/lib/download.mjs 'https://api.worldbank.org/v2/country/all/indicator/ID.12?source=28&format=json&per_page=20000&mrnev=1' DIR/ID.12.json
//   node scripts/data/no_choice_findex.mjs DIR
import { readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';

const [, , dir] = process.argv;
const today = '2026-12-31';
const PLACES = ['BRA', 'IND'];
const LEVELS = [1, 2, 3, 4];
const NOBODY = 'nobody_else_earns';
const afterOf = months => 'no_choice_after_' + months + (months === 1 ? '_month' : '_months');
const MONTHS = [1, 3]; // the answers end at "more than two months"
const COUNTED = { nobody: 0.319, 1: 0.099, 3: 0.145, short: { 1: 0.219, 3: 0.364 } }; // all Americans with a job, no_choice.mjs prints them
const facts = await records('facts');
const number = (iso3, indicator, category) => {
  const row = facts.find(r => r.iso3 === iso3 && r.indicator === indicator && r.category === category);
  if (!row) {throw new Error('No ' + [iso3, indicator, category].join(' '));}
  return Number(row.value);
};
/** The part of a normal curve below x (Zelen and Severo), and the way back. */
const below = x => {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const tail = (Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI)) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return x > 0 ? 1 - tail : tail;
};
const at = share => {
  let [low, high] = [-8, 8];
  for (let i = 0; i < 60; i++) {
    const middle = (low + high) / 2;
    if (below(middle) < share) {low = middle;} else {high = middle;}
  }
  return (low + high) / 2;
};

// 1. Who has nobody else who earns. The guess from the kinds of homes is too high where we can count: by so much in the two countries that we have.
const germany = LEVELS.map(level => number('DEU', NOBODY, 'level' + level) / number('USA', NOBODY, 'level' + level) * COUNTED.nobody);
const found = { USA: COUNTED.nobody, DEU: germany[0] };
const tooHigh = Object.entries(found).map(([iso3, share]) => share / (1 - number(iso3, 'other_earner_share', '')));
const mend = tooHigh.reduce((a, b) => a + b, 0) / tooHigh.length;
const KINDS = ['alone', 'couple', 'couple_children', 'parent_alone', 'wider'];
const aloneIn = iso3 => {
  const guess = 1 - number(iso3, 'other_earner_share', '');
  const work = kind => (number(iso3, 'at_work_by_household_kind', 'women|' + kind) + number(iso3, 'at_work_by_household_kind', 'men|' + kind)) / 2;
  const people = KINDS.map(kind => number(iso3, 'household_kind', kind) * work(kind));
  const all = people.reduce((a, b) => a + b, 0);
  // A couple of which the other one doesn't work. Homes with more grown-ups count for nothing here: that is the low end.
  const sole = kind => 1 - (2 * number(iso3, 'at_work_by_household_kind', 'women|' + kind) * number(iso3, 'at_work_by_household_kind', 'men|' + kind)) / (2 * work(kind));
  const low = (people[0] + people[3] + people[1] * sole('couple') + people[2] * sole('couple_children')) / all;
  return { low: Math.min(low * mend, guess * mend), value: guess * mend, high: guess };
};

// 2. Who is short of money after one month and after three, by what people in the labour force said.
const answer = (id, iso3) => {
  const row = JSON.parse(readFileSync(dir + '/' + id + '.12.json', 'utf8'))[1].find(o => o.countryiso3code === iso3 && o.value !== null);
  if (!row || row.date !== '2024') {throw new Error(id + ' has no answer of 2024 for ' + iso3);}
  return row.value;
};
const shortIn = iso3 => {
  const said = ['fin24ba', 'fin24bb', 'fin24bc', 'fin24bd'].map(id => answer(id, iso3));
  const all = said.reduce((a, b) => a + b, 0);
  const [weeks, one, two, more] = said.map(v => v / all);
  return { 1: { low: weeks, value: weeks + one / 2, high: weeks + one }, 3: { low: weeks + one + two, value: weeks + one + two, high: weeks + one + two + more / 2 }, said };
};

// 3. Both at once. Who is alone is short more often. How much more, and how far the levels of work are apart, comes from the United States.
const percent = share => (100 * share).toFixed(1) + '%';
const round = share => String(Number(share.toPrecision(3)));
const out = { facts: [], errors: [], checks: [] };
const put = (iso3, indicator, category, { value, low, high }, source_id, method_id, locator, note, why, look) => {
  if (!(low <= value && value <= high && high < 1)) {throw new Error([iso3, indicator, category, low, value, high].join(' '));}
  const same = { iso3, indicator, category };
  out.facts.push({ ...same, value: round(value), unit: 'share', year: 2024, source_id, locator, quality: 'estimated', method_id, note });
  out.errors.push({ ...same, low: round(low), high: round(high), covers: '', source_id: '', locator: why });
  out.checks.push({ ...same, check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: 'researcher-2', checked_on: today, note: look });
};
for (const iso3 of PLACES) {
  const alone = aloneIn(iso3);
  const short = shortIn(iso3);
  console.log(iso3, 'nobody else earns', Object.values(alone).map(percent).join(' '), '| short after 1', Object.values(short[1]).map(percent).join(' '), 'after 3', Object.values(short[3]).map(percent).join(' '));
  for (const level of LEVELS) {
    const category = 'level' + level;
    const there = number('USA', NOBODY, category);
    const here = Object.fromEntries(Object.entries(alone).map(([end, share]) => [end, (share * there) / COUNTED.nobody]));
    put(iso3, NOBODY, category, here, 'ilo_household_work', 'm_nobody_else_earns_ilo', 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, by way of other_earner_share', percent(alone.value) + ' of all who work. By level as in the United States',
      'Low: in homes of more than two grown-ups somebody else always earns. High: the guess before we mend it', 'The same guess comes to ' + percent(1 - number('USA', 'other_earner_share', '')) + ' in the United States, where the count gives ' + percent(COUNTED.nobody));
    for (const months of MONTHS) {
      const step = at(number('USA', afterOf(months), category) / there) - at(COUNTED.short[months]);
      const both = end => here[end] * below(at(short[months][end]) + step);
      put(iso3, afterOf(months), category, { low: both('low'), value: both('value'), high: both('high') }, 'wb_findex', 'm_no_choice_after_findex', 'fin24ba.12, fin24bb.12, fin24bc.12 and fin24bd.12, 2024: ' + short.said.map(v => v.toFixed(1) + '%').join(', '),
        'People’s own word. It counts loans and help from family too, so money at the bank alone would last less', 'Both ends of who else earns and of what people said: for one month, whether "about one month" is over by then. For three, whether half of those with "more than two months" are',
        'No survey asks the same people both. The answers were not given in rich countries, so the step from the United States could not be tried here');
    }
  }
}
await keep({
  by: 'researcher-2',
  mine: r => PLACES.includes(r.iso3) && [NOBODY, ...MONTHS.map(afterOf)].includes(r.indicator),
  ...out,
  methods: [
    { method_id: 'm_nobody_else_earns_ilo', title: 'Who lives where nobody else earns, from the kinds of homes', explanation: `The ILO counts how many people of 25 to 54 live alone, as a couple, with children or in a wider home, and how many women and men in each of these work. From this we guess how many live with somebody else who works.

The guess takes it that one has nothing to do with the other. But those who work often live with others who work. Where we can count, in the United States and roughly in Germany, too many come out as the only one who earns. So we take off as much as there, about a twelfth.

By the schooling that the work asks for there is no such table. In the United States the four levels hardly differ, so we take that small difference from there.`, formula: 'share = (1 - other earner) x mended by the United States and Germany', inputs: 'other_earner_share;nobody_else_earns' },
    { method_id: 'm_no_choice_after_findex', title: 'Who would have nothing to live on after a job goes, from what people say', explanation: `The World Bank asked people how long their home could pay its expenses if its main income went: less than two weeks, about one month, about two, or more. We take the answers of those who work or look for work. After one month those with less than two weeks have nothing left, and half of those with about one month. After three months all have nothing left who said two months or less.

Then we count only those with nobody else who earns. They are short of money more often than others. How much more, and how far simple work and work with a degree are apart, we take from the American count, as a step on a bell curve.

What to keep in mind
People counted loans, things to sell and help from family as well. In the American and German numbers only their own money counts. So these numbers can't be laid beside those. After more than three months we have nothing, since nobody was asked.`, formula: 'share = nobody else earns x N(N^-1(part short of money) + step)', inputs: [NOBODY, ...MONTHS.map(afterOf)].join(';') },
  ],
  formulas: [
    { method_id: 'm_nobody_else_earns_ilo', formula_tex: String.raw`q = (1 - o)\,k\,\frac{q_{US,l}}{q_{US}}`, where: 'q: live where nobody else earns [nobody_else_earns] | o: live with somebody else who works [other_earner_share] | k: the count over the guess, average of the United States and Germany | q_{US,l}: the same in the United States, at this level of work | q_{US}: the same in the United States, all levels', numbers_tex: '', values: '' },
    { method_id: 'm_no_choice_after_findex', formula_tex: String.raw`p = q\,\Phi\!\left(\Phi^{-1}(m) + s\right)`, where: 'p: have nothing to live on after so many months [no_choice_after_1_month] | q: live where nobody else earns [nobody_else_earns] | m: part of the people whose money is gone by then, by their own word | s: how much more often people of this level of work with nobody else who earns are short, from the United States', numbers_tex: '', values: '' },
  ],
});
console.log('mended by', mend.toFixed(3), tooHigh.map(v => v.toFixed(3)).join(' '));
for (const f of out.facts) {
  const e = out.errors.find(r => r.iso3 === f.iso3 && r.indicator === f.indicator && r.category === f.category);
  console.log(f.iso3, f.indicator, f.category, percent(f.value), '(' + percent(e.low) + ' to ' + percent(e.high) + ')');
}
