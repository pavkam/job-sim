/**
 * The numbers of docs/model/pay-by-kind.md: people and pay by occupation of the United States from the model, everything else invented.
 * It prints the tables of that page. No engine code stands behind it yet. Run: node scripts/docs/pay_by_kind_trial.mjs
 */
import { records } from '../world/records.mjs';

/** Kinds of work: a group of the engine, cut where it holds more than one level of schooling (ISCO-08). Care is four kinds. */
const KINDS = [
  { name: 'carers', level: 2, of: ['care_personal'] },
  { name: 'nurses, teachers', level: 4, closed: true, of: ['nurses', 'health_assoc', 'teachers'] },
  { name: 'doctors', level: 4, closed: true, of: ['doctors'] },
  { name: 'police', level: 3, closed: true, of: ['protect'] },
  { name: 'services 1', level: 1, of: ['fast_food', 'cleaners'] },
  { name: 'services 2', level: 2, of: ['sales', 'personal_serv'] },
  { name: 'trades 1', level: 1, of: ['labourers', 'refuse_other', 'farm_labour'] },
  { name: 'trades 2', level: 2, of: ['build_trades', 'elec_trades', 'drivers', 'farm_market', 'forest_fish'] },
  { name: 'factory', level: 2, of: ['metal_mach', 'craft_print', 'food_garment', 'plant_ops', 'assemblers'] },
  { name: 'office', level: 2, of: ['clerks_gen', 'clerks_cust', 'clerks_num', 'clerks_other'] },
  { name: 'knowledge 3', level: 3, of: ['tech_sci', 'bus_assoc', 'ict_tech', 'mgr_hosp'] },
  {
    name: 'knowledge 4',
    level: 4,
    of: ['sci_eng', 'ict_pro', 'bus_pro', 'legal_culture', 'mgr_top', 'mgr_admin', 'mgr_prod'],
  },
];
const CARE = new Set(['carers', 'nurses, teachers', 'doctors', 'police']);
/** A month: chance to find a job, chance that a job ends, the return people ask for. Shares of pay: benefits, the worth of free time. */
const USUAL = {
  find: 0.3,
  ends: 0.02,
  asked: 0.004,
  benefits: 0.4,
  freeTime: 0.2,
  /** What a filled place earns above pay, as a part of pay. */
  above: 0.15,
  /** Of people without work, how many look in other kinds in a normal year, and how strongly they turn to what is worth more. */
  elsewhere: 0.44,
  sharp: 5,
  /** Part of those at work whose pay is agreed anew each month. */
  renewed: 0,
};
const MONTHS = 120;
const sum = parts => parts.reduce((all, one) => all + one, 0);

const people = {};
for (const { iso3, indicator, category, value } of await records('facts')) {
  if (iso3 === 'USA' && indicator === 'employment_by_occupation') {
    people[category] = Number(value);
  }
}
const size = KINDS.map(({ of }) => sum(of.map(id => people[id] ?? 0)));
const jobs0 = size.map(one => (100 * one) / sum(size));
const canDo = (from, to) =>
  from === to || (!KINDS[to].closed && KINDS[to].level <= KINDS[from].level);

/** `lost`: the part of the jobs of each kind that goes over two years. */
function trial(lost, given = {}) {
  const { find, ends, asked, benefits, freeTime, above, elsewhere, sharp, renewed } = {
    ...USUAL,
    ...given,
  };
  const without = benefits + freeTime;
  const earns = 1 + above;
  const worthOf = (chance, pay) =>
    (without * (asked + ends) + chance * pay) / (asked + ends + chance);
  const worth0 = worthOf(find, 1);
  const gets = (1 - worth0) / (earns - worth0);
  // In a normal year as many go from one kind to another as come back.
  const usual = KINDS.map((_, k) => {
    const alike = KINDS.map((_, h) => (canDo(k, h) && canDo(h, k) ? jobs0[h] : 0));
    const row = alike.map((one, h) => (h === k ? 0 : (elsewhere * one) / sum(alike)));
    row[k] = 1 - sum(row);
    return row;
  });
  // Work below their schooling draws people only once it is worth more, by how many work there.
  const lower = KINDS.map((_, k) => {
    const all = sum(jobs0.filter((_one, h) => canDo(k, h)));
    return jobs0.map((one, h) => (canDo(k, h) && !canDo(h, k) ? (elsewhere * one) / all : 0));
  });
  const jobs = [...jobs0];
  const looking = jobs.map(one => (ends * one) / find);
  const chance = jobs.map(() => find);
  const offered = jobs.map(() => 1);
  const paid = jobs.map(() => 1);
  const months = [];
  for (let m = 1; m <= MONTHS; m++) {
    const wanted = jobs0.map((one, k) => one * (1 - lost[k] * Math.min(1, m / 24)));
    const worth = KINDS.map((_, k) => worthOf(chance[k], offered[k]) / worth0);
    const looks = KINDS.map((_, k) => {
      const row = KINDS.map((_, h) => {
        const pull = Math.exp(sharp * (worth[h] - worth[k]));
        return usual[k][h] * pull + lower[k][h] * Math.max(0, pull - 1);
      });
      return row.map(one => one / sum(row));
    });
    const open = wanted.map((one, h) => Math.max(0, one - jobs[h] * (1 - ends)));
    const seek = KINDS.map((_, h) => sum(looking.map((one, k) => one * looks[k][h])));
    open.forEach((one, h) => (chance[h] = Math.min(1, one / Math.max(1e-9, seek[h]))));
    const found = looks.map(row => sum(row.map((one, h) => one * chance[h])));
    // Pay in one kind hangs on pay in the others, so all are worked out together.
    for (let round = 0; round < 400; round++) {
      looks.forEach((row, k) => {
        const pay = found[k] > 0 ? sum(row.map((one, h) => one * chance[h] * offered[h])) / found[k] : 1;
        offered[k] = (1 - gets) * worthOf(found[k], pay) + gets * earns;
      });
    }
    const gone = jobs.map((one, h) => Math.max(ends * one, one - wanted[h]));
    jobs.forEach((one, h) => {
      const come = chance[h] * seek[h];
      const stay = one - gone[h];
      const now = paid[h] + renewed * (offered[h] - paid[h]);
      paid[h] = (now * stay + offered[h] * come) / (stay + come);
      jobs[h] = stay + come;
    });
    looking.forEach((one, k) => (looking[k] = one + gone[k] - found[k] * one));
    months.push({
      offered: offered.map(pay => 100 * (pay - 1)),
      paid: paid.map(pay => 100 * (pay - 1)),
      jobs: jobs.map((one, k) => 100 * (one / jobs0[k] - 1)),
      out: sum(looking) / (sum(looking) + sum(jobs)),
      people: sum(looking) + sum(jobs),
    });
  }
  const out0 = ends / (ends + find);
  const u = (asked + ends) / (asked + ends + find);
  const slope = (-(1 - without) * (1 - gets) * u) / (gets + (1 - gets) * u);
  const { offered: last, out } = months.at(-1);
  const all = sum(last.map((pay, k) => (pay * jobs0[k]) / 100));
  const seen = Math.abs(out / out0 - 1) < 0.01 ? 0 : Math.log(1 + all / 100) / Math.log(out / out0);
  return { months, gets, slope, seen };
}

const show = (title, lost, given, at = [48]) => {
  const { months, gets, slope, seen } = trial(lost, given);
  console.log(
    `\n${title}: workers get ${(100 * gets).toFixed(0)}% of the gain, slope ${slope.toFixed(2)} by hand, ${seen.toFixed(2)} after ten years`,
  );
  for (const m of at) {
    const { offered, paid, jobs, out } = months[m - 1];
    const cells = KINDS.map(
      ({ name }, k) =>
        `${name} ${offered[k].toFixed(1)} / ${paid[k].toFixed(1)} / ${jobs[k].toFixed(1)}`,
    );
    console.log(`  month ${m}, ${(100 * out).toFixed(1)}% out of work: ${cells.join(', ')}`);
  }
};
const outsideCare = KINDS.map(({ name }) => (CARE.has(name) ? 0 : 0.07));
const only = (...names) => KINDS.map(({ name }) => (names.includes(name) ? 0.15 : 0));
const simple = only('services 2', 'office', 'factory', 'trades 2');

console.log('Of 100 people at work:', KINDS.map(({ name }, k) => `${name} ${jobs0[k].toFixed(1)}`).join(', '));
console.log('In each kind: pay of the newly hired / of all at work / jobs, % against the start');
show('no shock', outsideCare.map(() => 0));
for (const above of [0.05, 0.15, 0.4, 0.67]) {
  show(`7% outside care go, a place earns ${above} above pay`, outsideCare, { above }, [48, 120]);
  show('  the same, all pay agreed anew once a year', outsideCare, { above, renewed: 1 / 12 });
}
show('15% of simple work go', simple);
show('  the same, nobody looks elsewhere', simple, { elsewhere: 0 });
for (const sharp of [2, 10]) {
  show(`  the same, people turn by ${sharp}`, simple, { sharp });
}
for (const freeTime of [0, 0.4]) {
  show(`7% outside care go, free time is worth ${freeTime}`, outsideCare, { freeTime });
}
