// What was expected of the central bank's rate in Japan and the euro area, and what came. Test data only: nothing in the engine reads it.
//
//   node scripts/data/rate_expected.mjs
//
// Rules, set before the first look at the result:
// - Japan: the finance ministry's yields of state bonds, by maturity, for each trading day. From these par yields (paid twice a year) we work out
//   the rate for one year that begins 1, 2, 5 or 9 years later. It is held against the yield of one-year bonds when that year began.
// - Euro area: the ECB's curve of the safest state bonds. Its forward rates 1, 2, 5 and 10 years ahead are held against its rate for three months then.
// - Euro area, forecasters: the rate that the ECB's survey expected three quarters after the round, held against the mean rate of that quarter.
// - Years are means of all days. Bonds pay something for the risk that rates change. So a forward rate isn't a pure forecast, the survey is.
import { existsSync, readFileSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { parseLine } from './lib/csv.mjs';

const RAW = 'data/raw/rate_expected/';
const ECB = 'https://data-api.ecb.europa.eu/service/data/';
const FILES = {
  jgb: 'https://www.mof.go.jp/english/policy/jgbs/reference/interest_rate/historical/jgbcme_all.csv',
  ecbyc: `${ECB}YC/B.U2.EUR.4F.G_N_A.SV_C_YM.IF_1Y+IF_2Y+IF_5Y+IF_10Y+SR_1Y+SR_3M?format=csvdata&startPeriod=2004-09-01`,
  ecbspf: `${ECB}SPF/Q.U2.ASSU.IR..Q.AVG?format=csvdata`,
  mro: `${ECB}FM/B.U2.EUR.4F.KR.MRR_FR.LEV?format=csvdata`,
  // From June 2000 to October 2008 banks bid for the money, and this is the least that they could bid.
  mbr: `${ECB}FM/B.U2.EUR.4F.KR.MRR_MBR.LEV?format=csvdata`,
};
const linesOf = name => {
  const path = `${RAW}${name}.csv`;
  if (!existsSync(path)) {
    curl([FILES[name], '-o', path]);
  }
  return readFileSync(path, 'utf8').split(/\r?\n/).filter(Boolean);
};
const mean = all => all.reduce((sum, one) => sum + one, 0) / all.length;
/** Rows of days as means of a year: year -> name -> value. */
const byYear = days => {
  const all = new Map();
  for (const [day, name, value] of days) {
    const year = Number(day.slice(0, 4));
    const names = all.get(year) ?? new Map();
    all.set(year, names.set(name, [...(names.get(name) ?? []), value]));
  }
  return new Map([...all].map(([year, names]) => [year, new Map([...names].map(([name, values]) => [name, mean(values)]))]));
};

/** Worth today of one yen after each half year, from the yields of bonds that cost what they pay back. */
function worths(yields) {
  const known = [...yields].sort(([a], [b]) => a - b);
  const at = years => {
    const above = known.findIndex(([one]) => one >= years);
    if (above <= 0) {
      return known[0][1];
    }
    const [[x0, y0], [x1, y1]] = [known[above - 1], known[above]];
    return y0 + ((y1 - y0) * (years - x0)) / (x1 - x0);
  };
  const found = [];
  for (let half = 1; half <= 20; half++) {
    const pays = at(half / 2) / 200;
    found.push((1 - pays * found.reduce((sum, one) => sum + one, 0)) / (1 + pays));
  }
  return years => (years === 0 ? 1 : found[years * 2 - 1]);
}
const japan = [];
{
  const [, head, ...days] = linesOf('jgb').map(parseLine);
  for (const cells of days) {
    const [year, month, day] = cells[0].split('/');
    const date = `${year}-${month?.padStart(2, '0')}-${day?.padStart(2, '0')}`;
    const yields = new Map(head.slice(1).map((name, i) => [Number.parseInt(name, 10), cells[i + 1]]).filter(([years, value]) => years <= 10 && value !== '-' && value !== '').map(([years, value]) => [years, Number(value)]));
    if (!yields.has(1) || !yields.has(10)) {
      continue;
    }
    const worth = worths(yields);
    japan.push([date, 'now', yields.get(1)]);
    for (const ahead of [1, 2, 5, 9]) {
      japan.push([date, ahead, 200 * (Math.sqrt(worth(ahead) / worth(ahead + 1)) - 1)]);
    }
  }
}
const table = name => {
  const [head, ...rows] = linesOf(name).map(parseLine);
  return rows.map(cells => Object.fromEntries(head.map((key, i) => [key, cells[i]])));
};
const euro = table('ecbyc').filter(row => row.OBS_VALUE !== '' && row.DATA_TYPE_FM !== 'SR_1Y').map(row => [row.TIME_PERIOD, row.DATA_TYPE_FM === 'SR_3M' ? 'now' : Number(/\d+/.exec(row.DATA_TYPE_FM)[0]), Number(row.OBS_VALUE)]);

function show(title, days, aheads) {
  const years = byYear(days);
  console.log(`\n${title}\nyear | rate then | ${aheads.map(one => `${one}y ahead: expected, came, too high by`).join(' | ')}`);
  for (const [year, names] of [...years].sort(([a], [b]) => a - b)) {
    console.log(year, '|', names.get('now').toFixed(2), '|', aheads.map(ahead => {
      const [expected, came] = [names.get(ahead), years.get(year + ahead)?.get('now')];
      return expected === undefined ? '-' : `${expected.toFixed(2)}, ${came === undefined ? '-' : `${came.toFixed(2)}, ${(expected - came).toFixed(2)}`}`;
    }).join(' | '));
  }
}
show('Japan, state bonds: the rate for one year', japan, [1, 2, 5, 9]);
show('Euro area, safest state bonds: the rate for three months', euro, [1, 2, 5, 10]);

// The survey. A date of the series with P12M is the quarter that was forecast, three after the round.
const bank = [...table('mro'), ...table('mbr')]
  .filter(row => row.OBS_VALUE !== '')
  .map(row => [row.TIME_PERIOD, Number(row.OBS_VALUE)])
  .sort(([a], [b]) => (a < b ? -1 : 1));
const quarterMean = quarter => {
  const [year, part] = [Number(quarter.slice(0, 4)), Number(quarter.at(-1))];
  const rates = [];
  for (let day = Date.UTC(year, part * 3 - 3, 1); day < Date.UTC(year, part * 3, 1); day += 864e5) {
    const date = new Date(day).toISOString().slice(0, 10);
    if (date > '2026-12-30') {
      return undefined;
    }
    rates.push(bank.findLast(([from]) => from <= date)?.[1]);
  }
  return mean(rates);
};
const later = (quarter, by) => {
  const count = Number(quarter.slice(0, 4)) * 4 + Number(quarter.at(-1)) - 1 + by;
  return `${Math.floor(count / 4)}-Q${(count % 4) + 1}`;
};
const spf = table('ecbspf');
console.log("\nEuro area, forecasters: the ECB's rate three quarters after the round\nyear of the round | rate then | expected | came | too high by");
const rounds = spf.filter(row => row.FCT_HORIZON === 'P12M').map(row => [later(row.TIME_PERIOD, -3), Number(row.OBS_VALUE), quarterMean(later(row.TIME_PERIOD, -3)), quarterMean(row.TIME_PERIOD)]);
for (const [year, all] of Map.groupBy(rounds.filter(([, , , came]) => came !== undefined), ([round]) => round.slice(0, 4))) {
  console.log(year, '|', [2, 1, 3].map(i => mean(all.map(one => one[i])).toFixed(2)).join(' | '), '|', mean(all.map(one => one[1] - one[3])).toFixed(2));
}
console.log("\nEuro area, forecasters: the mean rate of a whole year, from the first round of the year before\nyear | expected | came | too high by");
for (const row of spf.filter(one => /^20\d\d$/.test(one.FCT_HORIZON) && one.TIME_PERIOD === `${one.FCT_HORIZON - 1}-Q1`)) {
  const quarters = [1, 2, 3, 4].map(part => quarterMean(`${row.FCT_HORIZON}-Q${part}`));
  if (!quarters.includes(undefined)) {
    console.log(row.FCT_HORIZON, '|', Number(row.OBS_VALUE).toFixed(2), '|', mean(quarters).toFixed(2), '|', (row.OBS_VALUE - mean(quarters)).toFixed(2));
  }
}
