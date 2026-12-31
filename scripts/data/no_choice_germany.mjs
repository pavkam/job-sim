// Who would have nothing to live on when a job goes, in Germany. No survey that we may read asks the same people about savings and about who
// else earns at home, so the American count (no_choice.mjs) is moved by what Germany has: fewer short of money, and its own homes.
//   D=node scripts/data/lib/download.mjs
//   $D 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfst_hhindws?lang=EN&geo=DE&time=2025&sex=T&age=Y_GE18&wstatus=EMP' DIR/people.json
//   $D 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfst_hhwhnpt?lang=EN&geo=DE&time=2025' DIR/homes.json
//   $D 'https://sdmx.oecd.org/public/rest/data/OECD.WISE.INE,DSD_WEALTH@DF_WEALTH,/all?startPeriod=2009&dimensionAtObservation=AllDimensions&format=csvfile' DIR/oecd_wealth.csv
//   node scripts/data/no_choice_germany.mjs DIR
import { readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';

const [, , dir] = process.argv;
const today = '2026-12-31';
/** A table of Eurostat as one number for each of the categories asked for. */
const table = name => {
  const { id, size, dimension, value } = JSON.parse(readFileSync(dir + '/' + name, 'utf8'));
  return wanted => {
    const place = id.reduce((sum, key, i) => {
      const { index } = dimension[key].category;
      if (!(key in wanted) && size[i] !== 1) {throw new Error(name + ': say which ' + key);}
      return sum * size[i] + (key in wanted ? index[wanted[key]] : 0);
    }, 0);
    const found = value[place];
    if (!Number.isFinite(found)) {throw new Error(name + ' has nothing for ' + JSON.stringify(wanted));}
    return found;
  };
};

// 1. Who lives where nobody else earns. Whoever lives alone, and one of each couple of which only one works. In homes of other adults the table
// doesn't say how many earn: nobody is the only one at the least, one for each who doesn't work at the most, and between them homes of three.
const people = table('people.json');
const homes = table('homes.json');
const working = kind => people({ phhcomp: kind });
const inHomes = (who, kind) => homes({ hhwkstat: who, phhcomp: kind });
const all = working('TOTAL');
const couples = inHomes('GE1_WRK_A1_NWRK', 'A_CPL') / 2;
const paired = inHomes('WRK', 'A_CPL') + couples;
if (Math.abs(paired / working('A_CPL') - 1) > 0.005) {throw new Error('Couples do not add up: ' + paired + ' and ' + working('A_CPL'));}
const earners = working('A_OTH') - inHomes('WRK', 'A_OTH');
const others = inHomes('GE1_WRK_A1_NWRK', 'A_OTH') - earners;
const surely = working('A1') + couples;
const alone = {
  low: surely / all,
  value: (surely + Math.max(0, (2 * others - earners) / 3)) / all,
  high: (surely + Math.min(others, earners)) / all,
};

// 2. How much less often people are short of money than in the United States, as a step on the normal curve.
const wealth = {};
for (const line of readFileSync(dir + '/oecd_wealth.csv', 'utf8').trim().split('\n').slice(1)) {
  const [, place, , measure, , , threshold, year, value] = line.split(',');
  if (measure === 'SH_LFA_B' && value !== '') {((wealth[place] ??= {})[year] ??= {})[threshold] = Number(value) / 100;}
}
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
const THREE = 'PL_25';
const SIX = 'PL_50';
const newest = place => Object.keys(wealth[place]).sort().at(-1);
const america = wealth.USA[newest('USA')];
const step = (shares, line) => at(shares[line]) - at(america[line]);
const germany = wealth.DEU[newest('DEU')];
const years = Object.values(wealth.DEU);
const stepOf = months => {
  const line = months <= 3 ? THREE : SIX;
  const seen = years.map(shares => step(shares, line));
  return { value: step(germany, line), low: Math.min(...seen), high: Math.max(...seen) };
};
// Does a step hold from one number of months to another? Each country's 6 months, guessed from its 3.
const misses = Object.keys(wealth).filter(place => place !== 'USA').map(place => wealth[place][newest(place)]).filter(shares => shares[THREE] && shares[SIX])
  .map(shares => Math.abs(below(at(america[SIX]) + step(shares, THREE)) - shares[SIX])).sort((a, b) => a - b);

// 3. The American count, moved.
const facts = await records('facts');
const ranges = await records('errors');
const NOBODY = 'nobody_else_earns';
const MONTHS = [1, 3, 6, 12, 24];
const LEVELS = [1, 2, 3, 4];
const afterOf = months => 'no_choice_after_' + months + (months === 1 ? '_month' : '_months');
const cell = (rows, indicator, category) => {
  const row = rows.find(r => r.iso3 === 'USA' && r.indicator === indicator && r.category === category);
  if (!row) {throw new Error('No American ' + indicator + ' for ' + category);}
  return row;
};
const percent = (share, digits = 1) => (100 * share).toFixed(digits) + '%';
const round = share => String(Number(share.toPrecision(3)));
const AMERICA = 0.319; // of all with a job, no_choice.mjs prints it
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
  const usAlone = Number(cell(facts, NOBODY, category).value);
  const here = Object.fromEntries(Object.entries(alone).map(([end, share]) => [end, (share * usAlone) / AMERICA]));
  put(NOBODY, category, here, 2025, 'eurostat_lfst_homes', 'm_nobody_else_earns_germany', 'lfst_hhindws and lfst_hhwhnpt, DE, 2025', percent(alone.value) + ' of all who work. By level as in the United States, where the four hardly differ',
    'Low: in homes of several adults who are no couple, at least two earn. High: only one does wherever somebody there does not work', 'Couples of which one or both work add up to all people in couples who work');
  for (const months of MONTHS) {
    const usa = cell(facts, afterOf(months), category);
    const ends = cell(ranges, afterOf(months), category);
    const steps = stepOf(months);
    const moved = (share, move) => below(at(Number(share) / usAlone) + move);
    const result = { value: here.value * moved(usa.value, steps.value), low: here.low * moved(ends.low, steps.low), high: here.high * moved(ends.high, steps.high) };
    put(afterOf(months), category, result, 2021, 'oecd_wealth', 'm_no_choice_after_germany', 'SH_LFA_B, PL_25 and PL_50, DEU 2021 and USA 2022',
      'From ' + percent(Number(usa.value)) + ' in the United States', 'Both ends of the American number, of who else earns here, and of the four years of savings that the OECD has for Germany, all at once',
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
The OECD counts in both countries who has less within reach than three or six months at the line of poverty: ${percent(germany[THREE])} and ${percent(germany[SIX])} here, ${percent(america[THREE])} and ${percent(america[SIX])} in the United States. We move the American shares by this step on a bell curve, so that no share goes below 0 or above all. One month takes the step of three, one and two years that of six.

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
console.log('nobody else earns', Object.entries(alone).map(([end, v]) => end + ' ' + percent(v)).join(', '), '| step', MONTHS.map(m => m + ': ' + stepOf(m).value.toFixed(3)).join(' '));
for (const f of out.facts) {
  const e = out.errors.find(r => r.indicator === f.indicator && r.category === f.category);
  console.log(f.indicator, f.category, percent(f.value), '(' + percent(e.low) + ' to ' + percent(e.high) + ')');
}
