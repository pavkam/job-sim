// Who would have nothing to live on when a job goes, in Germany. No survey that we may read asks the same people about savings and about who
// else earns at home, so the American count (no_choice.mjs) is moved by what Germany has: fewer short of money, and its own homes.
//   D=node scripts/data/lib/download.mjs
//   $D 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfst_hhindws?lang=EN&geo=DE&time=2025&sex=T&age=Y_GE18&wstatus=EMP' DIR/people.json
//   $D 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfst_hhwhnpt?lang=EN&geo=DE&time=2025' DIR/homes.json
//   $D 'https://sdmx.oecd.org/public/rest/data/OECD.WISE.INE,DSD_WEALTH@DF_WEALTH,/all?startPeriod=2009&dimensionAtObservation=AllDimensions&format=csvfile' DIR/oecd_wealth.csv
//   node scripts/data/no_choice_germany.mjs DIR
import { keep, records } from '../world/records.mjs';
import { aloneAt, missOf, MONTHS, newest, shortAfter, soleEarners, stepOf } from './lib/households/soleEarners.ts';
import { americanLevels, homesOf, savingsIn, table } from './lib/households/sole_tables.mjs';

const [, , dir] = process.argv;
const today = '2026-12-31';
// 1. Who lives where nobody else earns, and 2. how much less often people are short of money than in the United States, as a step on the normal
// curve. lib/households/soleEarners.ts has both, also for other countries (sole_earners_europe.mjs).
const alone = soleEarners(homesOf(table(dir + '/people.json'), table(dir + '/homes.json'), {}));
const savings = savingsIn(dir + '/oecd_wealth.csv');
const america = newest(savings.USA);
const germany = newest(savings.DEU);
const stepHere = months => stepOf(savings.DEU, savings.USA, months);
// Does a step hold from one number of months to another? Each country's 6 months, guessed from its 3.
const misses = Object.entries(savings).filter(([place, years]) => place !== 'USA' && newest(years)).map(([, years]) => Math.abs(missOf(years, savings.USA))).sort((a, b) => a - b);

// 3. The American count, moved.
const facts = await records('facts');
const ranges = await records('errors');
const NOBODY = 'nobody_else_earns';
const LEVELS = [1, 2, 3, 4];
const afterOf = months => 'no_choice_after_' + months + (months === 1 ? '_month' : '_months');
const american = americanLevels(facts, ranges);
const percent = (share, digits = 1) => (100 * share).toFixed(digits) + '%';
const round = share => String(Number(share.toPrecision(3)));
const out = { facts: [], errors: [], checks: [] };
const put = (indicator, category, { value, low, high }, year, source_id, method_id, locator, note, why, look) => {
  if (!(low <= value && value <= high)) {throw new Error([indicator, category, low, value, high].join(' '));}
  const same = { iso3: 'DEU', indicator, category };
  out.facts.push({ ...same, value: round(value), unit: 'share', year, source_id, locator, quality: 'estimated', method_id, note });
  out.errors.push({ ...same, low: round(low), high: round(high), covers: '', source_id: '', locator: why });
  out.checks.push({ ...same, check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: 'researcher-2', checked_on: today, note: look });
};
for (const level of LEVELS) {
  const category = 'level' + level;
  const us = american[level - 1];
  const here = aloneAt(alone, us);
  put(NOBODY, category, here, 2025, 'eurostat_lfst_homes', 'm_nobody_else_earns_germany', 'lfst_hhindws and lfst_hhwhnpt, DE, 2025', percent(alone.value) + ' of all who work. By level as in the United States, where the four hardly differ',
    'Low: in homes of several adults who are no couple, at least two earn. High: only one does wherever somebody there does not work', 'Couples of which one or both work add up to all people in couples who work');
  for (const months of MONTHS) {
    const result = shortAfter(alone, us, stepHere(months), months);
    put(afterOf(months), category, result, 2021, 'oecd_wealth', 'm_no_choice_after_germany', 'SH_LFA_B, PL_25 and PL_50, DEU 2021 and USA 2022',
      'From ' + percent(us.after[months].value) + ' in the United States', 'Both ends of the American number, of who else earns here, and of the four years of savings that the OECD has for Germany, all at once',
      'The same step guesses the 6 months of ' + misses.length + ' countries from their 3 months. Half are off by less than ' + (100 * misses[Math.floor(misses.length / 2)]).toFixed(1) + ' points, the worst by ' + (100 * misses.at(-1)).toFixed(1));
  }
}
await keep({
  by: 'researcher-2',
  mine: r => r.iso3 === 'DEU' && [NOBODY, ...MONTHS.map(afterOf)].includes(r.indicator),
  ...out,
  sources: [{ source_id: 'eurostat_lfst_homes', title: 'Persons by household composition and labour status (lfst_hhindws) and by labour status within households (lfst_hhwhnpt), EU labour force survey', publisher: 'Eurostat', url: 'https://ec.europa.eu/eurostat/databrowser/view/lfst_hhindws/default/table', accessed: today, licence: 'Eurostat reuse policy: free reuse with attribution' }],
  methods: [
    { method_id: 'm_nobody_else_earns_germany', title: 'Who lives where nobody else earns, from the homes of a country', explanation: `Eurostat counts who lives with whom and who of them works. Whoever lives alone has nobody else who earns. In couples of which only one works, that is one of the two.

For homes of several adults who are no couple, such as grown children with a parent, the table doesn't say how many earn. We take them as homes of three. The low end takes none of them as the only one who earns, the high end as many as possible.

By the schooling that the work asks for there is no such table. In the United States the four levels hardly differ, so we take that small difference from there.`, formula: 'share = (alone + couples with one who earns + part of other homes) / all who work', inputs: NOBODY },
    { method_id: 'm_no_choice_after_germany', title: 'Who would have nothing to live on after a job goes, moved from the United States', explanation: `An American survey asks the same people what they have at the bank and who else at home earns. We found none for this country that we may read. So we begin with the American count and change the two things that we know here.

Money
The OECD counts in both countries who has less within reach than three or six months at the line of poverty: ${percent(germany.three)} and ${percent(germany.six)} here, ${percent(america.three)} and ${percent(america.six)} in the United States. We move the American shares by this step on a bell curve, so that no share goes below 0 or above all. One month takes the step of three, one and two years that of six.

Homes
Then we count how many live where nobody else earns here, in place of there.

What it borrows
That the same people are alone and short of money as often as in the United States, and that the four levels of work are as far apart. Both may differ here. Benefits come on top: who gets them starts to count when they end.`, formula: 'share = nobody else earns here x N(N^-1(share there / nobody else earns there) + step)', inputs: [NOBODY, ...MONTHS.map(afterOf)].join(';') },
  ],
  formulas: [
    { method_id: 'm_nobody_else_earns_germany', formula_tex: String.raw`q = \frac{A + \tfrac{1}{2} C + H}{N} \cdot \frac{q_{US,l}}{q_{US}}`, where: 'q: live where nobody else earns [nobody_else_earns] | A: live alone | C: people in couples of which one works | H: the only one who earns in other homes | N: all who work | q_{US,l}: the same in the United States, at this level of work | q_{US}: the same in the United States, all levels', numbers_tex: '', values: '' },
    { method_id: 'm_no_choice_after_germany', formula_tex: String.raw`p = q\,\Phi\!\left(\Phi^{-1}\!\left(\frac{p_{US}}{q_{US}}\right) + s\right)`, where: 'p: have nothing to live on after so many months [no_choice_after_1_month] | q: live where nobody else earns [nobody_else_earns] | p_{US}: the same as p in the United States | q_{US}: the same as q in the United States | s: how much less often people here are short of money, a step on the bell curve', numbers_tex: '', values: '' },
  ],
});
console.log('nobody else earns', Object.entries(alone).map(([end, v]) => end + ' ' + percent(v)).join(', '), '| step', MONTHS.map(m => m + ': ' + stepHere(m).value.toFixed(3)).join(' '));
for (const f of out.facts) {
  const e = out.errors.find(r => r.indicator === f.indicator && r.category === f.category);
  console.log(f.indicator, f.category, percent(f.value), '(' + percent(e.low) + ' to ' + percent(e.high) + ')');
}
