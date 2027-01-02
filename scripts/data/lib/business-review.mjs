// A second reader's calculations for records on the size, costs, life and money of businesses, each from the publisher's own table.
// Nothing here comes from the scripts that entered the numbers. What a record is made of is read from its locator.
import assert from 'node:assert/strict';
import { middle, total } from './review-edition.mjs';

export const digits = (value, places) => Number(value.toPrecision(places));
export const fixed = (value, places) => Number(value.toFixed(places));
const numeric = text => (text === undefined || text === null || String(text).trim() === '' ? undefined : Number(text));

// ---- People by the size of their workplace, ILO
const ACTIVITIES = ['MAN', 'CON', 'MEL', 'MKT'];
const DETAIL = { small: ['S1', 'S2-4', 'S5-9'], middle: ['S10-19', 'S20-49'], large: ['SGE50'] };
/** The counts of each survey: country, survey and year, then activity, then size. Blank cells and missing rows stay undefined. */
export function surveysOf(rows) {
  const surveys = new Map();
  for (const row of rows) {
    const activity = /^ECO_AGGREGATE_(\w+)$/.exec(row.classif1)?.[1];
    const size = /^EST_(DETAILS|AGGREGATE)_(.+)$/.exec(row.classif2);
    if (row.sex !== 'SEX_T' || !ACTIVITIES.includes(activity) || !size) {
      continue;
    }
    const place = row.ref_area === 'KOS' ? 'XKX' : row.ref_area;
    const id = [place, row.source, row.time].join('|');
    const survey = surveys.get(id) ?? { place, source: row.source, year: Number(row.time), DETAILS: {}, AGGREGATE: {} };
    (survey[size[1]][activity] ??= {})[size[2]] = numeric(row.obs_value);
    surveys.set(id, survey);
  }
  return surveys;
}
const across = (table, sizes) => total(ACTIVITIES.flatMap(a => sizes.map(s => table[a]?.[s] ?? 0)));
const given = (table, size) => ACTIVITIES.some(a => table[a]?.[size] !== undefined);
/** Shares of the bands, if each has people in it and at most one person is of unknown size for three of known size. */
function sharesOf(people, unknown) {
  const known = total(Object.values(people));
  const clear = Object.values(people).every(n => n > 0) && unknown <= known / 3;
  return clear ? Object.fromEntries(Object.entries(people).map(([band, n]) => [band, n / known])) : undefined;
}
/** From the detailed sizes. A survey may leave out 10–19 or 20–49, but 5–9 has to be there: it parts the first two bands. */
export function detailedShares({ DETAILS }) {
  if (!given(DETAILS, 'S5-9')) {
    return undefined;
  }
  const people = Object.entries(DETAIL).map(([band, sizes]) => [band, across(DETAILS, sizes)]);
  return sharesOf(Object.fromEntries(people), across(DETAILS, ['X']));
}
/** The part of people in places of 5 to 49 who are in places of 5 to 9. */
export function partOfFive({ DETAILS }) {
  const five = across(DETAILS, ['S5-9']);
  const rest = across(DETAILS, DETAIL.middle);
  return five > 0 && rest > 0 ? five / (five + rest) : undefined;
}
export function broadShares({ AGGREGATE }, part) {
  const [small, between, large] = ['S1-4', 'S5-49', 'SGE50'].map(size => across(AGGREGATE, [size]));
  const shares = sharesOf({ small, middle: between, large }, across(AGGREGATE, ['X']));
  return shares && { small: shares.small + part * shares.middle, middle: (1 - part) * shares.middle, large: shares.large };
}
/** How far the publisher's broad bands are from the sums of its detailed ones, as a part of everybody in the survey. Tests what the bands mean. */
export function bandGap({ DETAILS, AGGREGATE }) {
  const pairs = [
    ['S1-4', ['S1', 'S2-4']],
    ['S5-49', ['S5-9', 'S10-19', 'S20-49']],
    ['SGE50', ['SGE50']],
  ].filter(([wide]) => given(AGGREGATE, wide));
  const all = across(AGGREGATE, ['S1-4', 'S5-49', 'SGE50']);
  return all > 0 ? Math.max(...pairs.map(([wide, parts]) => Math.abs(across(AGGREGATE, [wide]) - across(DETAILS, parts)))) / all : undefined;
}
/** The newest survey of each place, the lowest number of a source first where two are of one year. */
export function newest(surveys) {
  const best = new Map();
  for (const s of surveys) {
    const now = best.get(s.place);
    if (!now || s.year > now.year) {
      best.set(s.place, s);
    }
  }
  return best;
}

// ---- Companies by size, Eurostat and OECD: everybody in three bands that don't overlap
export function bandShares(count, bands) {
  const people = Object.entries(bands).map(([band, sizes]) => [band, sizes.map(count)]);
  if (people.some(([, cells]) => cells.some(n => !Number.isFinite(n)))) {
    return undefined;
  }
  const sums = people.map(([band, cells]) => [band, total(cells)]);
  const known = total(sums.map(([, n]) => n));
  return { ...Object.fromEntries(sums.map(([band, n]) => [band, n / known])), known };
}

// ---- Places of work in the United States
/** A code of the register of places is filled up with dashes or slashes to six signs. */
export const naicsOf = code => code.replace(/[-/]+$/, '');
const UNDER_TWENTY = ['e<5', 'e5_9', 'e10_19'];
const TWENTY_ON = ['e20_49', 'e50_99', 'e100_249', 'e250_499', 'e500_999', 'e1000'];
export function placesOf(rows, codes) {
  const lines = codes.map(code => {
    const found = rows.filter(r => r.lfo === '-' && naicsOf(r.naics) === code);
    assert.equal(found.length, 1, 'One line for ' + code);
    return found[0];
  });
  const add = columns => total(lines.flatMap(line => columns.map(c => Number(line[c] || 0))));
  const people = add(['emp']);
  const small = add(UNDER_TWENTY);
  return { perPlace: people / add(['est']), small: small / people, bands: (small + add(TWENTY_ON)) / people };
}

// ---- Businesses without employees in the United States
const CLASSES = [
  ['111', 0, 5000],
  ['118', 5000, 10000],
  ['119', 10000, 25000],
  ['121', 25000, 50000],
  ['122', 50000, 100000],
  ['123', 100000, 250000],
  ['125', 250000, 500000],
  ['131', 500000, 1000000],
  ['133', 1000000, 2500000],
  ['137', 2500000, 5000000],
  ['145', 5000000, Infinity],
];
/** The share under 25,000 dollars and the middle one, placed inside its class on a scale of ratios. */
export function takingsOf(count) {
  const classes = CLASSES.map(([id, from, to]) => ({ from, to, n: count(id) ?? 0 }));
  const all = count('001');
  let below = 0;
  for (const { from, to, n } of classes) {
    if (from > 0 && below + n >= all / 2) {
      return {
        small: total(classes.slice(0, 3).map(c => c.n)) / all,
        median: from * (to / from) ** ((all / 2 - below) / n),
        classes: total(classes.map(c => c.n)) / all,
      };
    }
    below += n;
  }
  return undefined;
}

// ---- Tax returns of American companies
const plain = cell => String(cell ?? '').replace(/\s+/g, ' ').trim();
const amount = cell => {
  const text = plain(cell).replace(/,|\*|\[\d+\]/g, '').trim();
  return /^-?\d+(\.\d+)?$/.test(text) ? Number(text) : undefined;
};
const spelled = name => name.replace('Sounds recording', 'Sound recording').replace('Boradcasting', 'Broadcasting');
/** A table by kind of business: its columns with section and name, and a reader of one line in one column. */
export function returnsOf(sheet) {
  let section = '';
  const columns = sheet[4]
    .map((cell, at) => {
      section = plain(cell) || section;
      return { at, section, name: spelled(plain(sheet[5][at])) };
    })
    .slice(1);
  const line = words => {
    const found = sheet.filter(row => plain(row[0]).replace(/ \[\d+\]$/, '') === words);
    assert.equal(found.length, 1, 'One line called ' + words);
    return column => amount(found[0][column.at]);
  };
  return { columns, line };
}
/** The columns that a locator names: "Mining, total", "Motor to Other", or one name. Parts stand between semicolons. */
export function columnsOf(columns, words) {
  return words.split('; ').flatMap(part => {
    if (part.endsWith(', total')) {
      const found = columns.filter(c => c.section.startsWith(part.slice(0, -7)) && ['Total', ''].includes(c.name));
      assert.equal(found.length, 1, part);
      return found;
    }
    const spots = name => {
      const at = columns.findIndex(c => c.name.startsWith(name));
      assert(at >= 0, 'No column ' + name);
      return at;
    };
    const cut = part.indexOf(' to ');
    if (cut < 0) {
      return [columns[spots(part)]];
    }
    const from = spots(part.slice(0, cut));
    const to = columns.findIndex((c, i) => i >= from && c.name.startsWith(part.slice(cut + 4)));
    assert(to >= from, part);
    return columns.slice(from, to + 1);
  });
}
/** A cost over sales. A cell that is kept back leaves the whole share unknown. */
export function overSales(table, columns, words) {
  const cells = words.flatMap(name => columns.map(table.line(name)));
  const sales = columns.map(table.line('Business receipts'));
  return [...cells, ...sales].includes(undefined) ? undefined : total(cells) / total(sales);
}
/** Returns without a profit, among the columns where both counts are shown. */
export function withoutProfit(all, winners, columns) {
  const pairs = columns.map(c => {
    const same = winners.columns[all.columns.indexOf(c)];
    assert.equal(same.name.slice(0, 12), c.name.slice(0, 12));
    return [all.line('Number of returns')(c), winners.line('Number of returns')(same)];
  });
  const shown = pairs.filter(([a, b]) => a !== undefined && b !== undefined);
  return {
    share: 1 - total(shown.map(([, b]) => b)) / total(shown.map(([a]) => a)),
    hidden: total(pairs.filter(([, b]) => b === undefined).map(([a]) => a ?? 0)),
  };
}

// ---- Openings, closings and survival, OECD
/** What is left of sales after all costs, where the line itself is kept back: between two ends, from every line of income and cost. */
export function leftAfterCosts(sheet, columns) {
  const names = sheet.map(row => plain(row[0]));
  const [first, last] = ['Total deductions', 'Total receipts less total deductions'].map(name => names.indexOf(name));
  const { columns: every } = returnsOf(sheet);
  const cell = (at, column) => amount(sheet[at][column.at]);
  // A hidden amount is not below nothing, and not above what the other kinds of its section leave.
  const ends = (at, column) => {
    const shown = cell(at, column);
    if (shown !== undefined) {
      return [shown, shown];
    }
    const section = every.filter(c => c.section === column.section && c !== column);
    const whole = section.find(c => c.name === 'Total');
    const top = whole && cell(at, whole);
    const others = section.filter(c => c !== whole).map(c => cell(at, c) ?? 0);
    return [0, top === undefined ? (cell(at, every[0]) ?? Infinity) : Math.max(0, top - total(others))];
  };
  const at = name => names.indexOf(name);
  const each = columns.map(column => {
    const shown = cell(last, column);
    if (shown !== undefined) {
      return [shown, shown];
    }
    const costs = names.slice(first + 1, last).map((_, i) => ends(first + 1 + i, column));
    const income = cell(at('Total receipts'), column);
    const [net, abroad, untaxed] = ['Net income (less deficit)', 'Foreign deemed income', 'Tax-exempt interest'].map(name => ends(at(name), column));
    const byCosts = [income - total(costs.map(c => c[1])), income - total(costs.map(c => c[0]))];
    const byIncome = [net[0] - abroad[1] + untaxed[0], net[1] - abroad[0] + untaxed[1]];
    // Two lines that are both shown leave no doubt, and the sum of rounded costs adds none.
    return byIncome[0] === byIncome[1] ? byIncome : [Math.max(byCosts[0], byIncome[0]), Math.min(byCosts[1], byIncome[1])];
  });
  const sales = total(columns.map(c => cell(at('Business receipts'), c)));
  const [low, high] = [0, 1].map(i => total(each.map(e => e[i])) / sales);
  return { low, high, middle: (low + high) / 2 };
}

/** What a locator says: one or more branches, and the years. */
export function livesOf(locator) {
  const turnover = /^([A-Z]{3}), ([^,]+), (B|D|D_EMPL) over ENTR, ([\d, ]+)$/.exec(locator);
  if (turnover) {
    const [, place, branches, event, years] = turnover;
    return { place, branches: branches.split('+'), event, years: years.split(', ').map(Number) };
  }
  const rate = /^([A-Z]{3}), ([^,]+), YS([135])_R of (\d{4}) for entrants of (\d{4})$/.exec(locator);
  if(rate) {
    const [,place,branch,age,year,born]=rate;
    assert.equal(Number(year)-Number(born),Number(age),locator);
    return {place,branches:[branch],age:Number(age),year:Number(year),born:Number(born),reported:true};
  }
  const survival = /^([A-Z]{3}), ([^,]+), YS(\d) of (\d{4}) over B of (\d{4})$/.exec(locator);
  if (!survival) {
    return undefined;
  }
  const [, place, branches, age, year, born] = survival;
  assert.equal(Number(year) - Number(born), Number(age), locator);
  return { place, branches: branches.split('+'), age: Number(age), year: Number(year), born: Number(born) };
}
/** A table of counts and rates by branch, variable, population and year. */
export function demographyOf(rows) {
  const cells = new Map();
  for (const r of rows) {
    const id = [r.ACTIVITY, r.VAR.split(' : ')[0], r.ENT_TYPE, r.TIME_PERIOD].join('|');
    assert(!cells.has(id), 'Two rows for ' + id);
    cells.set(id, numeric(r.OBS_VALUE));
  }
  return (branch, name, type, year) => cells.get([branch, name, type, year].join('|'));
}
/** Branches that a country may show only in their parts. */
const PARTS = { C13_14: ['C13', 'C14'], C17_18: ['C17', 'C18'], C24_25: ['C24', 'C25'], C29_30: ['C29', 'C30'], C31_32: ['C31', 'C32'], Q87_88: ['Q87', 'Q88'] };
/** The share, and how far the publisher's own rate is from it where there is one branch. Undefined where a count is missing. */
export function lifeShare(cell, asked, type) {
  const sumOf = (name, year) => {
    // Of energy and water, a country may show the two together and only one apart: what is missing is then left out of the sum.
    const pair = asked.branches.includes('D') && cell('D', name, type, year) === undefined && asked.branches.includes('E');
    const branches = pair && cell('D_E', name, type, year) !== undefined ? ['D_E', ...asked.branches.filter(b => b !== 'D' && b !== 'E')] : asked.branches;
    const counts = branches.flatMap(b => cell(b, name, type, year) ?? (PARTS[b] ?? [b]).map(p => cell(p, name, type, year)));
    return counts.includes(undefined) ? undefined : total(counts);
  };
  const ratio = (top, year, bottom, base) => {
    const [a, b] = [sumOf(top, year), sumOf(bottom, base)];
    return a === undefined || !(b > 0) ? undefined : a / b;
  };
  const shares = asked.age
    ? [ratio('YS' + asked.age, asked.year, 'B', asked.born)]
    : asked.years.map(year => ratio(asked.event, year, 'ENTR', year));
  if (shares.includes(undefined)) {
    return undefined;
  }
  const rate = asked.age ? 'YS' + asked.age + '_R' : asked.event[0] + '_R';
  const published = (asked.age ? [asked.year] : asked.years).map(year =>
    asked.branches.length === 1 ? cell(asked.branches[0], rate, type, year) : undefined,
  );
  const gaps = published.flatMap((p, i) => (p === undefined ? [] : [Math.abs(p / 100 - shares[i])]));
  return { value: total(shares) / shares.length, gap: gaps.length ? Math.max(...gaps) : undefined };
}

// ---- What a kind of business pays for land, energy and other scarce things, EU input-output table
export const SCARCE = ['CPA_A01', 'CPA_A02', 'CPA_A03', 'CPA_B', 'CPA_C19', 'CPA_D', 'CPA_E36', 'CPA_L68A', 'CPA_L68B'];
export function scarceShare(cell, locator) {
  const found = /into CPA ([^,]+?)(, plus its own B2A3G)?, over P1$/.exec(locator);
  assert(found, locator);
  const uses = found[1].split('+').map(code => 'CPA_' + code);
  const sum = rows => total(uses.flatMap(use => rows.map(row => cell(use, row) ?? 0)));
  const sold = sum(['P1']);
  const inputs = sum(SCARCE) / sold;
  const surplus = found[2] ? sum(['B2A3G']) / sold : 0;
  return { inputs, surplus, value: inputs + surplus, pay: sum(['D1']) / sold };
}
/** Pay in sales, times the part of the work that AI or robots could do: each occupation by its workers, a task that both could do counted once. */
export function automatableShare(pay, workers, exposure) {
  const all = total(Object.values(workers));
  const [ai, robots] = ['ai', 'robots'].map(name => total(Object.entries(workers).map(([group, n]) => (n / all) * exposure[group][name])));
  return { ai, robots, either: ai + robots - ai * robots, value: pay * (ai + robots - ai * robots) };
}
/** Exposure of the ten large groups of occupations: the mean of the finer ones in each, by how many people do them. */
export function exposureOf(occupations) {
  const groups = Object.groupBy(occupations, o => o.group);
  return Object.fromEntries(
    Object.entries(groups).map(([group, list]) => [group, Object.fromEntries(['ai', 'robots'].map(name => [name, total(list.map(o => o.people * o[name])) / total(list.map(o => o.people))]))]),
  );
}
export const median = middle;
