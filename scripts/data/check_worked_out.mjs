// Numbers that we worked out from other numbers here, worked out again by somebody who had not made them: what each kind of worker adds, earns, spends
// and lives from, what people short of money own and owe, the money that trade is billed in, and a few more. Each follows the words of its method in the
// app and shares no code with the script that made it. So it finds slips, methods that say something else than what was done, and numbers that stayed
// behind when others under them changed. It can't say whether a rule is a good one.
// Run: node scripts/data/check_worked_out.mjs (DRY=1 writes nothing)
import { keep, records } from '../world/records.mjs';
import { readTable } from './lib/tables.mjs';

const WHO = 'researcher-2';
const READ = '2026-12-31';
const NOTE = 'Worked out again from the words of its method and the numbers of today, with other code. This says that the sum is right, not that the rule is';
const WORLD = 'WLD';
const HIGH = 'High income';
const LEVELS = ['Low income', 'Lower-middle income', 'Upper-middle income', HIGH];
const places = new Map(readTable('data/taxonomy/countries.csv').map((row) => [row.iso3, { region: row.region, level: LEVELS.indexOf(row.income_level) }]));

const facts = await records('facts');
const at = new Map(facts.map((f) => [[f.iso3, f.indicator, f.category].join('/'), f]));
const row = (iso3, indicator, category = '') => at.get([iso3, indicator, category].join('/'));
const read = (...where) => (row(...where) ? Number(row(...where).value) : undefined);
const byTable = Map.groupBy(facts, (f) => f.indicator);
const categories = (indicator) => [...new Set(byTable.get(indicator).map((f) => f.category))];
const sum = (values) => values.reduce((all, one) => all + one, 0);
const mean = (values) => sum(values) / values.length;
const middle = (values) => {
  const sorted = values.toSorted((a, b) => a - b);
  return (sorted[Math.floor((sorted.length - 1) / 2)] + sorted[Math.ceil((sorted.length - 1) / 2)]) / 2;
};
/** Parts scaled so that they add up to 1. */
const whole = (parts) => {
  const all = sum(Object.values(parts));
  return Object.fromEntries(Object.entries(parts).map(([name, value]) => [name, value / all]));
};
const each = (names, value) => Object.fromEntries(names.map((name) => [name, value(name)]));
/** The same country is asked for many times. */
const once = (work) => {
  const known = new Map();
  return (iso3) => known.get(iso3) ?? known.set(iso3, work(iso3)).get(iso3);
};

const WORKERS = categories('pay_share_by_group');
const KINDS = categories('sector_value_added');
const TENTHS = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10'];
const FARMING = 'farming';
/** One part is held at a value, and the others share the rest as they did. */
const held = (parts, name, value) => Object.fromEntries(Object.entries(parts).map(([other, part]) => [other, other === name ? value : (part * (1 - value)) / (1 - parts[name])]));

/** All pay by kind of worker. A farmer can't earn more than farming adds for each of its workers. */
const payShares = once((iso3) => {
  const adds = read(iso3, 'sector_value_added', 'agri') / read(iso3, 'employment_by_sector', 'agri');
  const pay = (group) => (group === FARMING && adds > 0 ? Math.min(read(iso3, 'pay_by_group', group), adds) : read(iso3, 'pay_by_group', group));
  return whole(each(WORKERS, (group) => read(iso3, 'employment_by_group', group) * pay(group)));
});

/** Who works in which kind of business, fitted in turn to the people of each kind of worker and of each kind of business. */
function workersOf(iso3) {
  const people = each(WORKERS, (group) => read(iso3, 'employment_by_group', group) ?? 0);
  const staff = each(KINDS, (kind) => read(iso3, 'employment_by_sector', kind) ?? 0);
  const table = each(KINDS, (kind) => {
    const known = each(WORKERS, (group) => read(iso3, 'group_by_sector', kind + '|' + group) ?? 0);
    return { ...(sum(Object.values(known)) > 0 ? known : people) };
  });
  KINDS.forEach((kind) => WORKERS.forEach((group) => (table[kind][group] *= staff[kind])));
  for (let round = 0; round < 40; round += 1) {
    for (const group of WORKERS) {
      const all = sum(KINDS.map((kind) => table[kind][group]));
      KINDS.forEach((kind) => (table[kind][group] *= all > 0 ? people[group] / all : 1));
    }
    for (const kind of KINDS) {
      const all = sum(Object.values(table[kind]));
      WORKERS.forEach((group) => (table[kind][group] *= all > 0 ? staff[kind] / all : 1));
    }
  }
  return table;
}
const addedShares = once((iso3) => {
  const table = workersOf(iso3);
  const adds = each(KINDS, (kind) => read(iso3, 'sector_value_added', kind) ?? 0);
  const total = each(WORKERS, () => 0);
  for (const kind of KINDS) {
    const pay = each(WORKERS, (group) => table[kind][group] * read(iso3, 'pay_by_group', group));
    const all = sum(Object.values(pay));
    WORKERS.forEach((group) => (total[group] += all > 0 ? (adds[kind] * pay[group]) / all : 0));
  }
  const shares = whole(total);
  const farms = whole(adds).agri;
  return shares[FARMING] > farms ? held(shares, FARMING, farms) : shares;
});

/** Between the tenths of households by income, read at an income in the logarithm. */
function alongTenths(iso3, income, value) {
  const steps = TENTHS.map((tenth) => ({ tenth, income: 10 * read(iso3, 'income_share_by_band', tenth) })).sort((a, b) => a.income - b.income);
  const next = steps.findIndex((step) => step.income >= income);
  if (next <= 0) {
    return value(steps.at(next).tenth);
  }
  const [from, to] = [steps[next - 1], steps[next]];
  const part = Math.log(income / from.income) / Math.log(to.income / from.income);
  return value(from.tenth) * (1 - part) + value(to.tenth) * part;
}
const spendingShares = once((iso3) => {
  const spends = (tenth) => read(iso3, 'consumption_share_by_band', tenth) / read(iso3, 'income_share_by_band', tenth);
  const shares = whole(each(WORKERS, (group) => read(iso3, 'pay_share_by_group', group) * alongTenths(iso3, read(iso3, 'pay_by_group', group), spends)));
  if (!row(iso3, 'consumption_share_by_band', 'd1').locator.includes('welfare_type=consumption')) {
    return shares;
  }
  // Farm families spend at least what as many of the poorest people do
  const farmers = 10 * read(iso3, 'employment_by_group', FARMING);
  const poorest = sum(TENTHS.map((tenth, before) => Math.min(1, Math.max(0, farmers - before)) * read(iso3, 'consumption_share_by_band', tenth)));
  return shares[FARMING] < poorest ? held(shares, FARMING, poorest) : shares;
});
const LIVES_FROM = [...new Set(categories('income_source_by_band').map((name) => name.split('|')[1]))];
const sourcesOf = once((iso3) => each(WORKERS, (group) => whole(each(LIVES_FROM, (source) => alongTenths(iso3, read(iso3, 'pay_by_group', group), (tenth) => read(iso3, 'income_source_by_band', tenth + '|' + source) ?? 0)))));

/** The part of a normal curve that lies left of a point, and the point for a part. */
function leftOf(point) {
  // Simpson's rule from the middle of the curve
  const steps = 200;
  const step = point / steps;
  const curve = (x) => Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI);
  return 0.5 + (step / 3) * sum(Array.from({ length: steps + 1 }, (_, i) => curve(i * step) * (i === 0 || i === steps ? 1 : i % 2 === 1 ? 4 : 2)));
}
function pointOf(part) {
  let [low, high] = [-8, 8];
  for (let i = 0; i < 60; i += 1) {
    const half = (low + high) / 2;
    [low, high] = leftOf(half) < part ? [half, high] : [low, half];
  }
  return (low + high) / 2;
}
const SHORT = 'households_short_of_money';
const asked = ['USA', 'MEX'];
const distance = once((indicator) => mean(asked.map((iso3) => pointOf(read(iso3, SHORT)) - pointOf(read(iso3, indicator)))));

const taxPart = (rate) => rate / (1 - rate);
const [TAX, NEW] = ['profit_tax_rate', 'new_capital_tax'];
const remains = middle(byTable.get(NEW).filter((f) => f.method_id !== 'm_new_capital_tax_fill' && f.iso3 !== WORLD && read(f.iso3, TAX) > 0 && row(f.iso3, TAX).quality !== 'estimated').map((f) => Number(f.value) / taxPart(read(f.iso3, TAX))));

/** What similar countries bill in. Only those that report the part of their own money count, so not those whose own money is the dollar or the euro. */
function billed({ iso3, indicator, category }) {
  const others = byTable.get(indicator).filter((f) => f.category === 'own' && f.quality !== 'estimated' && f.iso3 !== iso3 && f.iso3 !== WORLD).map((f) => f.iso3);
  const here = places.get(iso3);
  const steps = [(there) => there.level === here.level && there.region === here.region, (there) => there.level === here.level, (there) => Math.abs(there.level - here.level) <= 1];
  const near = steps.map((isNear) => others.filter((other) => isNear(places.get(other)))).find((list) => list.length >= 4) ?? others;
  const parts = whole(each(['USD', 'EUR', 'own', 'other'], (money) => middle(near.map((other) => read(other, indicator, money) ?? 0))));
  return category === 'USD' && !row(iso3, indicator, 'own') ? parts.USD + parts.own : parts[category];
}

/** Pay of an occupation: the pay of its group in the country, spread as the occupations of the group are spread in the USA, with the country's own jobs. */
const occupations = readTable('data/taxonomy/occupations.csv');
function occupationPay({ iso3, category }) {
  const { group } = occupations.find(({ id }) => id === category) ?? {};
  if (!group) {
    return undefined;
  }
  const american = (id) => read('USA', 'pay_by_occupation', id);
  // The finer ones, such as cashiers, are parts of others and would count twice in the mean
  const near = occupations.filter((job) => !job.parent && job.group === group && american(job.id) !== undefined).map(({ id }) => ({ id, people: read(iso3, 'employment_by_occupation', id) ?? 0 }));
  return (read(iso3, 'pay_by_group', group) * american(category) * sum(near.map(({ people }) => people))) / sum(near.map(({ id, people }) => people * american(id)));
}

const RULES = {
  m_pay_by_occupation_us_spread: occupationPay,
  // Where Eurostat asked who can't pay a month of basics: that, and the usual distance to who is short of money. The other two ways need tables from outside
  m_short_of_money_link: ({ iso3, source_id: source }) => {
    const bill = 'cannot_pay_a_month_of_basics';
    const both = byTable.get(SHORT).filter((f) => f.source_id === 'oecd_wealth' && row(f.iso3, bill)).map((f) => pointOf(Number(f.value)) - pointOf(read(f.iso3, bill)));
    return source === 'eurostat_silc_bill' ? leftOf(pointOf(read(iso3, bill)) + middle(both)) : undefined;
  },
  m_pay_share_by_group: ({ iso3, category }) => payShares(iso3)[category],
  m_gdp_share_by_group: ({ iso3, category }) => addedShares(iso3)[category],
  m_consumption_share_by_group: ({ iso3, category }) => spendingShares(iso3)[category],
  m_income_source_by_group: ({ iso3, category }) => sourcesOf(iso3)[category.split('|')[0]][category.split('|')[1]],
  m_short_of_money_loans: ({ iso3, indicator }) => {
    // The survey of Mexico has no spending: the middle between their part of income and of households
    if (iso3 === 'MEX') {
      return mean([read(iso3, SHORT), read(iso3, 'short_of_money_part_of_income')]);
    }
    return row(iso3, SHORT) ? leftOf(pointOf(read(iso3, SHORT)) - distance(indicator)) : undefined;
  },
  m_becomes_short_elsewhere: ({ indicator }) => read('USA', indicator),
  m_machine_import_fill: (fact) => {
    const isRich = (iso3) => places.get(iso3).level === LEVELS.indexOf(HIGH);
    return middle(byTable.get(fact.indicator).filter((f) => f.method_id !== fact.method_id && f.iso3 !== WORLD && isRich(f.iso3) === isRich(fact.iso3)).map((f) => Number(f.value)));
  },
  m_new_capital_tax_fill: ({ iso3 }) => (row(iso3, TAX) ? remains * taxPart(read(iso3, TAX)) : undefined),
  m_billed_fill: billed,
  // Kinds of business that the OECD keeps together, split by the people who work there
  m_tiva_split: (fact) => {
    const together = byTable.get(fact.indicator).filter((f) => f.iso3 === fact.iso3 && f.method_id === fact.method_id && f.locator === fact.locator);
    return (sum(together.map((f) => Number(f.value))) * read(fact.iso3, 'employment_by_sector', fact.category)) / sum(together.map((f) => read(f.iso3, 'employment_by_sector', f.category)));
  },
  m_kind_pay_world: ({ indicator, category }) => {
    const weight = indicator === 'sector_pay_share' ? (iso3) => read(iso3, 'sector_value_added', category) * read(iso3, 'gdp') : (iso3) => read(iso3, 'employment_by_sector', category) * read(iso3, 'workforce');
    const all = byTable.get(indicator).filter((f) => f.category === category && f.iso3 !== WORLD && Number.isFinite(weight(f.iso3)));
    return sum(all.map((f) => weight(f.iso3) * Number(f.value))) / sum(all.map((f) => weight(f.iso3)));
  },
};

/** Who works in a kind of business where no survey says so: the middle of similar countries whose survey found people in it. */
const SURVEYED = new Map();
for (const f of byTable.get('group_by_sector').filter(({ iso3, method_id: method }) => iso3 !== WORLD && method !== 'm_group_by_sector_cluster')) {
  const kind = f.category.split('|')[0];
  const known = SURVEYED.get(kind) ?? SURVEYED.set(kind, new Map()).get(kind);
  known.set(f.iso3, { ...known.get(f.iso3), [f.category.split('|')[1]]: Number(f.value) });
}
RULES.m_group_by_sector_cluster = ({ iso3, category }) => {
  const [kind, group] = category.split('|');
  const here = places.get(iso3);
  const known = [...(SURVEYED.get(kind) ?? [])].filter(([other, shares]) => other !== iso3 && places.has(other) && sum(Object.values(shares)) > 0);
  const circles = [({ region, level }) => region === here.region && level === here.level, ({ level }) => level === here.level, () => true];
  const donors = circles.map((isNear) => known.filter(([other]) => isNear(places.get(other)))).find(({ length }) => length >= 3);
  return donors && whole(each(WORKERS, (one) => middle(donors.map(([, shares]) => shares[one] ?? 0))))[group];
};

/** What a kind of business buys from another: the middle of all countries that have a table of their own. */
const BOUGHT = Map.groupBy(byTable.get('sector_inputs').filter(({ iso3, method_id: method }) => iso3 !== WORLD && method !== 'm_input_median'), ({ category }) => category);
RULES.m_input_median = ({ category }) => middle((BOUGHT.get(category) ?? []).map(({ value }) => Number(value)));

const idOf = (cells) => [cells.iso3, cells.indicator, cells.category].join('/');
const isOurs = (check) => check.checked_by === WHO && [NOTE, 'Its method gives'].some((start) => check.note.startsWith(start.slice(0, 16)));
/** What somebody else has compared already, also as a whole table, or we have looked at for another reason. */
const done = new Set((await records('checks')).filter((c) => !isOurs(c) && (c.checked_by === WHO || (c.own !== 'yes' && c.result !== 'no_second_source' && !c.seen_value))).map(idOf));
const checks = [];
const tally = {};
for (const fact of facts) {
  const rule = RULES[fact.method_id];
  if (!rule || done.has(idOf(fact)) || done.has(idOf({ ...fact, category: '' })) || (fact.iso3 === WORLD && !['m_kind_pay_world', 'm_input_median'].includes(fact.method_id))) {
    continue;
  }
  const again = rule(fact);
  const name = fact.method_id + ' ' + fact.indicator;
  const count = (tally[name] ??= { all: 0, without: [], apart: [] });
  count.all += 1;
  if (again === undefined) {
    count.without.push(fact.iso3);
    continue;
  }
  const value = Number(fact.value);
  // Room for the rounding of the numbers that it was made from
  const agrees = Math.abs(again - value) <= Math.max(0.0011, 0.006 * Math.abs(value));
  if (!agrees) {
    count.apart.push([fact.iso3, fact.category, value, 'again', Number(again.toPrecision(4))].join(' '));
  }
  checks.push({
    iso3: fact.iso3, indicator: fact.indicator, category: fact.category, check: 'recalculated', second_source_id: '', second_value: String(Number(again.toPrecision(4))), second_year: '', compared_value: '',
    difference_pct: value === 0 ? '' : ((100 * (again - value)) / value).toFixed(1), result: agrees ? 'agrees' : 'differs_open', checked_by: WHO, checked_on: READ, note: agrees ? NOTE : 'Its method gives another number from the numbers of today',
  });
}
for (const [name, { all, without, apart }] of Object.entries(tally)) {
  console.log(name + ': ' + (all - without.length - apart.length) + ' of ' + all + ' the same' + (without.length > 0 ? '; no number here to start from: ' + without.join(' ') : '') + (apart.length > 0 ? '\n  ' + apart.slice(0, 8).join('\n  ') : ''));
}
console.log(checks.length + ' numbers, ' + checks.filter(({ result }) => result === 'agrees').length + ' come out the same');
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks });
}
