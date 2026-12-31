/**
 * By how much fewer places in child care are wanted when 1% of all people at work lose their job, by the rule of docs/model/need.md: a
 * child needs a place while all its parents work. Only facts go in, by country. Run: node scripts/docs/child_care_trial.mjs
 */
import { records } from '../world/records.mjs';

const of = {};
for (const { iso3, indicator, category, value } of await records('facts')) {
  if (indicator === 'household_kind' || indicator === 'at_work_by_household_kind') {
    (of[iso3] ??= {})[category] = Number(value);
  }
}
/** Each parent is as likely as anybody else to lose the job. Whether the other one works doesn't hang on it. */
function fewerPlaces(fact) {
  const couples =
    (fact.couple_children / 2) * fact['men|couple_children'] * fact['women|couple_children'];
  const alone = fact.parent_alone * fact['women|parent_alone'];
  return { times: (2 * couples + alone) / (couples + alone), alone: alone / (couples + alone) };
}
const NEEDED = ['couple_children', 'parent_alone', 'men|couple_children', 'women|couple_children', 'women|parent_alone'];
const rows = Object.entries(of)
  .filter(([, fact]) => NEEDED.every(name => fact[name] !== undefined))
  .map(([iso3, fact]) => ({ iso3, ...fewerPlaces(fact) }))
  .sort((a, b) => a.times - b.times);
const told = ({ iso3, times, alone }) =>
  `${iso3} ${times.toFixed(2)}% (${(100 * alone).toFixed(0)}% of these families have one parent)`;
console.log(`${rows.length} countries. Lowest: ${told(rows[0])}. Middle: ${told(rows[Math.floor(rows.length / 2)])}. Highest: ${told(rows.at(-1))}`);
for (const iso3 of ['USA', 'DEU', 'BRA', 'IND', 'JPN', 'ZAF']) {
  const row = rows.find(one => one.iso3 === iso3);
  console.log(row ? told(row) : `${iso3}: no facts`);
}
