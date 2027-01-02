// The second half of a second reader's calculations on businesses: American and Canadian surveys, and statistics on loans.
import assert from 'node:assert/strict';
import { total } from './review-edition.mjs';

const known = cell => (cell === undefined || cell === '' || !/^-?[\d.]+$/.test(cell) ? undefined : Number(cell));
const mean = list => total(list) / list.length;
/** Years without a slump, to March of each. */
export const QUIET = [2017, 2018, 2019, 2022, 2023];
const LEAST = 0.95;

// ---- Openings and closings in the United States. A table is a list of rows with year, branch and counts.
/** Rows by branch, size or age, and year. */
export function indexOf(rows, ...columns) {
  const index = new Map(rows.map(r => [[r.year, ...columns.map(c => r[c].replace(/^[a-z]\) /, ''))].join('|'), r]));
  assert.equal(index.size, rows.length);
  return (...keys) => index.get(keys.join('|'));
}
/** Those who went, or came, over those still there in March and those who went before it. Mean of the quiet years. */
export function turnover(row, codes, { there, gone, top = gone, topOf = row }) {
  const shares = QUIET.map(year => {
    const all = codes.map(code => {
      const r = row(year, code);
      return { size: known(r?.firms) ?? 0, cells: [known(r?.[there]), known(r?.[gone]), known(topOf(year, code)?.[top])] };
    });
    const full = all.filter(({ cells }) => !cells.includes(undefined));
    if (total(full.map(b => b.size)) < LEAST * total(all.map(b => b.size))) {
      return undefined;
    }
    const [n, d, t] = [0, 1, 2].map(i => total(full.map(b => b.cells[i])));
    return t / (n + d);
  });
  return shares.includes(undefined) ? undefined : mean(shares);
}
/** Of companies with no age yet in one year, the part that stands in the row of their age some years later. */
export function aliveAfter(row, codes, born, age) {
  const pairs = codes
    .map(code => [known(row(born, code, '0')?.firms), known(row(born + age, code, String(age))?.firms)])
    .filter(([b]) => b > 0);
  const full = pairs.filter(([, l]) => l !== undefined);
  const [all, counted] = [pairs, full].map(list => total(list.map(([b]) => b)));
  return counted >= LEAST * all && counted > 0 ? total(full.map(([, l]) => l)) / counted : undefined;
}
/** What companies of one size lose in a year, as companies and as staff. */
export function closingBySize(rowsOfYear) {
  const years = QUIET.map(year => {
    const sums = ['firms', 'firmdeath_firms', 'emp', 'firmdeath_emp'].map(name => total(rowsOfYear(year).map(({ row, sign = 1 }) => sign * Number(row[name]))));
    return { companies: sums[1] / (sums[0] + sums[1]), staff: sums[3] / (sums[2] + sums[3]) };
  });
  return { companies: mean(years.map(y => y.companies)), staff: mean(years.map(y => y.staff)) };
}
/** Places and staff at the start of the year: those of March less what came and plus what went. */
export function startOfYear(rows) {
  const need = ['estabs', 'estabs_entry', 'estabs_exit', 'emp', 'net_job_creation', 'job_destruction_deaths'];
  const cells = rows.map(r => need.map(name => known(r?.[name])));
  if (cells.flat().includes(undefined)) {
    return undefined;
  }
  const [places, came, went, staff, net, hit] = need.map((_, i) => total(cells.map(c => c[i])));
  return { places: places - came + went, went, staff: staff - net, hit };
}

// ---- Classes of an answer, and the one in the middle on a scale of ratios
/** In the lowest class, which begins at nothing, no ratio exists, and the line is straight. */
export function middleOfClasses(classes) {
  const half = total(classes.map(c => c.n)) / 2;
  let below = 0;
  for (const { from, to, n } of classes) {
    if (below + n >= half) {
      assert(Number.isFinite(to), 'The middle lies in the open class');
      const part = (half - below) / n;
      return from > 0 ? from * (to / from) ** part : to * part;
    }
    below += n;
  }
  return undefined;
}
export const START_CLASSES = { GM: [0, 5e3], GN: [5e3, 1e4], GO: [1e4, 25e3], GP: [25e3, 5e4], GQ: [5e4, 1e5], GR: [1e5, 25e4], GS: [25e4, 1e6], GS01: [1e6, 3e6], GS02: [3e6, Infinity] };
export const DAY_CLASSES = { '0 days': [0, 0], '1 day to 15 days': [0, 15], '16 days to 30 days': [15, 30], '31 days to 60 days': [30, 60], '61 days to 90 days': [60, 90], '91 days to 180 days': [90, 180], 'more than 180 days': [180, Infinity] };

// ---- Cash of small companies in the United States
const plain = text => String(text ?? '').replace(/\s+/g, ' ').trim();
/** One week: by branch, the part that did not know, has one or two months, and has three or more. */
export function cashWeek(sheet) {
  const branches = new Map();
  for (const [branch, , question, , answer, percent] of sheet.slice(1)) {
    const share = /^(\d+(?:\.\d+)?)%$/.exec(plain(percent));
    if (!/cash on hand/i.test(plain(question)) || !share) {
      continue;
    }
    const step = [
      [/know/i, 'unsure'],
      [/^1-2 months/i, 'middle'],
      [/^3 or more/i, 'long'],
    ].find(([pattern]) => pattern.test(plain(answer)))?.[1];
    if (step) {
      const row = branches.get(String(branch)) ?? {};
      row[step] = Number(share[1]) / 100;
      branches.set(String(branch), row);
    }
  }
  return branches;
}
/** Parts of those who knew over all weeks in which a branch shows each of the three, then over branches by their number of companies. */
export function cashShares(weeks, codes, companies) {
  const found = codes.map(code => {
    const full = weeks.map(week => week.get(code)).filter(r => r && [r.unsure, r.middle, r.long].every(Number.isFinite));
    const knew = total(full.map(r => 1 - r.unsure));
    return { weeks: full.length, weight: companies(code), long: total(full.map(r => r.long)) / knew, middle: total(full.map(r => r.middle)) / knew };
  });
  if (found.some(f => f.weeks < 3 || !(f.weight > 0))) {
    return undefined;
  }
  const all = total(found.map(f => f.weight));
  const over = name => total(found.map(f => f[name] * f.weight)) / all;
  const [long, between] = [over('long'), over('middle')];
  return { short: 1 - long - between, long };
}
const FOUR_WEEKS = (28 * 12) / 365.25;
export const monthsOfCash = ({ short, long }) => FOUR_WEEKS * (2.5 / FOUR_WEEKS) ** ((0.5 - short) / (1 - long - short));

// ---- Why companies stopped
/** Companies that stopped, and the part of them whose owner named a reason. Several could be named. */
export function reasonsOf(count, sector) {
  const stopped = count(sector, 'LS') - count(sector, 'LI');
  return { stopped, share: answer => (count(sector, answer) === undefined ? undefined : count(sector, answer) / stopped) };
}
const OWNERS = ['LI01', 'LI02', 'LJ', 'LK', 'LL', 'LP'];
/** Closings about money over those and the ones about the owner, two surveys together. What the later one hides is taken from the earlier. */
export function forMoney(later, earlier) {
  const named = reasons => total(OWNERS.map(answer => reasons.share(answer) ?? earlier.share(answer) ?? 0));
  const both = [later, earlier].map(r => ({ cash: r.share('LM') * r.stopped, own: named(r) * r.stopped }));
  return total(both.map(b => b.cash)) / total(both.map(b => b.cash + b.own));
}

// ---- Loans between countries
/** Claims of the banks of each lender on each borrower, in dollars: loans and deposits (G), and with bonds (A). */
export function claimsOf(lines) {
  const claims = new Map();
  for (const cells of lines) {
    const [instrument, currency, type, parent, bank, lender, sector, borrower, position] = [6, 7, 8, 9, 10, 11, 12, 13, 14].map(i => cells[i].split(':')[0]);
    if (currency === 'TO1' && type === 'A' && parent === '5J' && bank === 'A' && sector === 'A' && position === 'N' && known(cells[16]) !== undefined) {
      const id = [instrument, lender, borrower].join('|');
      assert(!claims.has(id), id);
      claims.set(id, Number(cells[16]) * 1e6);
    }
  }
  const at = (instrument, lender, borrower) => claims.get([instrument, lender, borrower].join('|'));
  const lenders = [...new Set([...claims.keys()].map(id => id.split('|')[1]))].filter(l => /^[A-Z]{2}$/.test(l));
  const secret = lenders.filter(l => at('G', l, '5J') === undefined && at('A', l, '5J') !== undefined);
  const rest = at('G', '5A', '5J') - total(lenders.map(l => at('G', l, '5J') ?? 0));
  const part = rest / total(secret.map(l => at('A', l, '5J')));
  return {
    at,
    secret,
    /** Loans in all claims of a lender: its own where published, else what the published ones leave, over those who keep it back. */
    share: lender => (at('G', lender, '5J') ?? part * at('A', lender, '5J')) / at('A', lender, '5J'),
    loans: lender => at('G', lender, '5J') ?? part * at('A', lender, '5J'),
  };
}
