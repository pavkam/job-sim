// Build the 2025 payroll from the source tables. Work with differences of accumulated bills,
// so the independent comparison does not call either the importer or the simulation.
import assert from 'node:assert/strict';
import { readTable } from './csv.mjs';
import { total, middle, key } from './review-edition.mjs';
import { json, raw, observation, pdf, holds } from './finance-data.mjs';

const year = '2025',
  root = 'state_budget/';
const payPoints = [67, 100, 133, 167];
const fractions = payPoints.map(x => x / 100);
const rounded = (x, d = 4) => Number(x.toFixed(d));
const fields = ['income_tax', 'worker_contribution', 'company_contribution'];
const byCountry = name =>
  Map.groupBy(
    readTable('data/raw/' + root + 'DF_' + name + '.csv').filter(
      p => p.TIME_PERIOD === year && p.OBS_VALUE !== '',
    ),
    x => x.REF_AREA,
  );
export function liability(steps, x) {
  // The extra rate at each edge, times the part of pay exceeding that edge.
  const result = total(
    steps.map(([start, rate], k) => (rate - (steps[k - 1]?.[1] ?? 0)) * Math.max(0, x - start)),
  );
  return result;
}
function simplify(rows) {
  const points = new Map(rows.map(([start, slope]) => [rounded(start), rounded(slope)]));
  const entries = [...points];
  return entries.filter(([, slope], i) => i === 0 || entries[i - 1][1] !== slope);
}
function schedule(iso, what, paid) {
  const charges = paid.filter(
    p => p.MEASURE === what && p.HOUSEHOLD_TYPE === 'S_C0' && p.UNIT_MEASURE === 'PT_WG_EARN_G',
  );
  return payPoints.map(k => {
    const cells = charges.filter(p => p.INCOME_PRINCIPAL === 'AW' + k);
    const whole = cells.find(c => c.SECTOR === 'S13');
    assert(cells.length > 0, iso + ' ' + what + ' AW' + k);
    return (whole ? +whole.OBS_VALUE : total(cells.map(p => +p.OBS_VALUE))) / 100;
  });
}
function distance(steps, target) {
  return Math.max(...fractions.map((x, k) => Math.abs(liability(steps, x) / x - target[k])));
}
function fromBills(bills, initial, tail) {
  const free = initial < fractions[0] ? initial : 0;
  const edges = [free, ...fractions];
  const money = [0, ...bills.map((v, k) => fractions[k] * v)];
  const inferred = bills.map((_, k) => [
    edges[k],
    Math.max(0, (money[k + 1] - money[k]) / (edges[k + 1] - edges[k])),
  ]);
  const end = fractions.at(-1);
  const delta = inferred.at(-1)[1] - (tail.findLast(([x]) => x <= end)?.[1] ?? 0);
  return simplify([
    [0, 0],
    ...inferred,
    ...tail.filter(([x]) => x > end).map(([x, m]) => [x, Math.max(0, m + delta)]),
  ]);
}

function personal(iso, average, local, original, payments) {
  const localRate =
    total(
      local.filter(x => x.TRANSACTION === 'REP_R' && x.TAX_BASE !== 'CT').map(x => +x.OBS_VALUE),
    ) / 100;
  const pick = (what, level = '_Z', when = year) => {
    const p = original.find(
      x => x.LEVEL === level && x.TIME_PERIOD === when && x.TRANSACTION === what,
    );
    return p && +p.OBS_VALUE;
  };
  const multiplier = 1 + (pick('SRT') ?? 0) / 100;
  const count = Math.max(
    ...original
      .filter(x => x.TIME_PERIOD === year && x.LEVEL !== '_Z')
      .map(x => Number(x.LEVEL.slice(1))),
  );
  const line = [];
  let complete = true,
    exemption;
  for (let i = 1; i <= count; i++) {
    const band = 'L' + i;
    const lower = i === 1 ? 0 : pick('TH', 'L' + (i - 1)) / average;
    let rate = pick('MR_R', band);
    const previous = pick('MR_R', band, '2024');
    // The archived rates have a decimal-place exception. Check the corresponding band in the preceding year.
    if (previous > 0 && rate > 0 && Math.max(rate / previous, previous / rate) > 5) {
      const old = rate;
      rate = [0.01, 0.1, 10, 100]
        .map(k => k * old)
        .sort((a, b) => Math.abs(a - previous) - Math.abs(b - previous))[0];
      console.log('Rate unit', iso, band, old, 'vs', previous, 'gives', rate);
    }
    if (rate === undefined) {
      complete = false;
    }
    if (rate !== 0 && exemption === undefined) {
      exemption = lower;
    }
    line.push([lower, localRate + (multiplier * (rate ?? 0)) / 100]);
  }
  const shifted = offset => [[0, 0], ...line.map(([x, m]) => [Math.max(x + offset, 0), m])];
  let offset = 0;
  if (payments[1] > 0) {
    // Find the exempt amount by the single-person bill at one full average wage.
    let lo = -1,
      hi = 2;
    for (let j = 0; j < 62; j++) {
      const x = (lo + hi) / 2;
      if (liability(shifted(x), 1) > payments[1]) {
        lo = x;
      } else {
        hi = x;
      }
    }
    offset = hi;
  }
  const estimated = simplify(shifted(offset));
  if (complete && distance(estimated, payments) <= 0.015) {
    return [estimated, 'm_tax_steps_law'];
  }
  const allowance = (pick('PA') ?? 0) / average;
  const credit = (pick('TC') ?? 0) / average / line.find(([, m]) => m > 0)[1];
  const free = (localRate > 0 ? 0 : exemption) + allowance + credit;
  return [fromBills(payments, free, simplify(shifted(allowance))), 'm_tax_steps_paid'];
}

function contributions(rows, average, payments) {
  const lines = [];
  for (const items of Map.groupBy(rows, p => p.SCHEDULE).values()) {
    const bands = [...Map.groupBy(items, p => p.LEVEL)]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([level, records]) => ({
        level,
        ...Object.fromEntries(records.map(x => [x.TRANSACTION, +x.OBS_VALUE])),
      }));
    const active = bands.filter(b => b.MR_R !== undefined && b.level !== '_Z');
    const max = bands.find(b => b.level === '_Z')?.MAX_C;
    for (const [j, b] of active.entries()) {
      const isFloor =
        active.length === 1 && max && b.U_TH && Math.abs((100 * max) / b.U_TH / b.MR_R - 1) < 0.001;
      lines.push([
        isFloor ? 0 : (b.L_TH ?? active[j - 1]?.U_TH ?? 0),
        b.U_TH ?? Infinity,
        b.MR_R / 100,
      ]);
    }
  }
  const candidates = [];
  if (rows.length) {
    // Sweep changes in the combined marginal rate. Compare annual, monthly and other pay periods.
    const change = new Map([[0, 0]]);
    for (const [start, end, rate] of lines) {
      change.set(start, (change.get(start) ?? 0) + rate);
      if (Number.isFinite(end)) {
        change.set(end, (change.get(end) ?? 0) - rate);
      }
    }
    const edges = [...change].sort(([x], [y]) => x - y);
    for (const times of [1, 12, 13, 14, 52]) {
      let m = 0;
      const base = simplify(edges.map(([x, jump]) => [(x * times) / average, (m += jump)]));
      const ratio = payments[1] / liability(base, 1);
      for (const scale of ratio > 0.9 && ratio < 1.1 ? [1, ratio] : [1]) {
        const steps = scale === 1 ? base : simplify(base.map(([x, k]) => [x, k * scale]));
        candidates.push({ steps, scale, error: distance(steps, payments), times });
      }
    }
  }
  const best = candidates.sort((a, b) =>
    Math.abs(a.error - b.error) < 0.0005
      ? Math.abs(1 - a.scale) - Math.abs(1 - b.scale)
      : a.error - b.error,
  )[0];
  if (best?.error <= 0.003) {
    return [best.steps, 'm_contribution_steps', best];
  }
  if (payments.every(p => p === 0)) {
    return [[[0, 0]], 'm_contribution_steps'];
  }
  return [fromBills(payments, 0, best?.steps ?? []), 'm_tax_steps_paid'];
}

export function sides(steps) {
  assert(steps.length && steps[0][0] === 0);
  for (const [k, [x, m]] of steps.entries()) {
    assert(Number.isFinite(x) && Number.isFinite(m) && x >= 0 && m >= 0);
    const delta = 0.00001;
    const centre = liability(steps, x);
    assert(Math.abs((liability(steps, x + delta) - centre) / delta - m) < 1e-6);
    if (k) {
      assert(x > steps[k - 1][0]);
      assert(Math.abs((centre - liability(steps, x - delta)) / delta - steps[k - 1][1]) < 1e-6);
    }
  }
}
function sign(r, iso, field, [steps, method, fit], extra = '') {
  sides(steps);
  const text =
    extra ||
    'OECD 2025. Checked each side of the bracket and the bills at 67, 100, 133 and 167% of the average single worker’s pay. ' +
      (method === 'm_tax_steps_paid'
        ? 'Slopes from the four reported bills, with the marginal change above the last point.'
        : fit
          ? 'Combined contribution schedules, ' +
            fit.times +
            ' periods. Scale on rates ' +
            fit.scale.toFixed(5) +
            '.'
          : field === 'income_tax'
            ? 'Central, local and surtax slopes with an offset for the reported bill at average pay.'
            : 'Zero at all four points.');
  for (const [k, pair] of steps.entries()) {
    for (const [part, suffix] of ['_from', '_rate'].entries()) {
      const f = r.known(iso, field + suffix, 's' + (k + 1));
      assert(
        f && f.method_id === method && f.year === year,
        iso + ' ' + field + ' ' + method + ' ' + k + ' ' + f?.method_id,
      );
      r.add(f, pair[part], text);
    }
  }
  assert(!r.known(iso, field + '_rate', 's' + (steps.length + 1)), iso + ' extra bracket ' + field);
}
function romania(r) {
  const laws = file => pdf('tax_laws/tax_law_rou' + file);
  holds(
    laws(''),
    '25% datorată de către persoanele fizice',
    'asigurări sociale de sănătate este de 10%',
    'contribuției asiguratorii pentru muncă este de 2,25%',
    'locul unde se află funcția de bază, prin aplicarea cotei de 10%',
  );
  holds(
    laws('_free'),
    'venit lunar brut de până la 2.000 de lei peste nivelul',
    'salariul | 20,00% | 25,00% | 30,00%',
  );
  holds(laws('_minimum'), '1 ianuarie 2025, la nivelul de 4.050 lei lunar');
  const annual = observation(json('tax_laws/RO_worker.json'), {
    geo: 'RO',
    time: year,
    currency: 'NAC',
    estruct: 'GRS',
    ecase: 'P1_NCH_AW100',
  });
  const rate = json('tax_laws/ROU_rate.json')[1][0];
  assert(annual > 0 && rate.date === year && rate.countryiso3code === 'ROU');
  r.add(
    r.known('ROU', 'tax_average_pay'),
    Math.round(annual / rate.value),
    'Eurostat 2025. Annual wage for a single childless worker in lei, divided by the World Bank annual exchange rate.',
  );
  const keep = 1 - 0.25 - 0.1,
    minimum = 4050,
    deduction = 0.2 * minimum;
  const wage = x => rounded((12 * x) / annual);
  const tax = [
    [0, 0],
    [wage(deduction / keep), 0.065],
    [wage(minimum), rounded(0.1 * (keep + deduction / 2000))],
    [wage(minimum + 2000), 0.065],
  ];
  for (const [i, steps] of [tax, [[0, 0.35]], [[0, 0.0225]]].entries()) {
    sign(
      r,
      'ROU',
      fields[i],
      [steps, i ? 'm_contribution_steps' : 'm_tax_laws'],
      'Romanian code arts. 78, 138, 156 and 220³. Checked the 2025 minimum and each boundary of the continuous personal deduction. A linear taper approximates the published steps and excludes the special minimum-wage allowance.',
    );
  }
}

export function confirm(r) {
  const central = Map.groupBy(readTable('data/raw/' + root + 'DF_PIT_CENT.csv'), p => p.REF_AREA);
  const local = byCountry('PIT_SUB_NON_PROG'),
    avg = byCountry('PIT_AV');
  const worker = byCountry('SSC_EMPLOYEE'),
    firm = byCountry('SSC_EMPLOYER');
  const fx = json(root + 'exchange_rates.json')[1];
  const people = byCountry('PIT_TOP_EARN_THRESH');
  for (const [iso, rows] of people) {
    const f = r.known(iso, 'tax_average_pay');
    if (f?.source_id !== 'oecd_tax_steps') {
      continue;
    }
    const pay = +rows.find(p => p.MEASURE === 'WGE' && p.UNIT_MEASURE === 'XDC').OBS_VALUE;
    const rate = fx.find(p => p.date === year && p.countryiso3code === iso);
    assert(pay > 0 && rate?.value > 0 && f.year === year, key(f));
    r.add(
      f,
      Math.round(pay / rate.value),
      'OECD single average wage WGE in local money over the same year’s World Bank PA.NUS.FCRF.',
    );
    const due = name => schedule(iso, name, avg.get(iso));
    sign(r, iso, fields[0], personal(iso, pay, local.get(iso) ?? [], central.get(iso), due('PIT')));
    sign(r, iso, fields[1], contributions(worker.get(iso) ?? [], pay, due('EESSC')));
    sign(r, iso, fields[2], contributions(firm.get(iso) ?? [], pay, due('ERSSC')));
  }
  romania(r);
}
export function growth(r) {
  const file = raw(root + 'weo.xml'),
    observations = new Map();
  const attrs = text =>
    Object.fromEntries([...text.matchAll(/([A-Z_]+)="([^"]*)"/g)].map(m => m.slice(1)));
  for (const [, head, body] of file.matchAll(
    /<(?:\w+:)?Series\s([^>]+)>([\s\S]*?)<\/(?:\w+:)?Series>/g,
  )) {
    const { COUNTRY: iso, INDICATOR: field } = attrs(head);
    const series = new Map();
    for (const [, text] of body.matchAll(/<(?:\w+:)?Obs\s([^>]+)>/g)) {
      const { TIME_PERIOD: year, OBS_VALUE: v } = attrs(text);
      if (v !== undefined && v !== '') {
        series.set(+year, +v);
      }
    }
    observations.set(({ KOS: 'XKX', WBG: 'PSE' }[iso] ?? iso) + field, series);
  }
  for (const f of r.facts.filter(
    f => f.source_id === 'imf_weo_trend' && r.state(f) !== 'current',
  )) {
    const real = f.indicator === 'trend_growth_real';
    const series = observations.get(f.iso3 + (real ? 'NGDP_RPCH' : 'NGDP_D'));
    const years = [+f.year - 2, +f.year - 1, +f.year];
    assert(series && f.locator.includes(years.join(', ')), key(f));
    const changes = years.map(y =>
      real ? series.get(y) : 100 * (series.get(y) / series.get(y - 1) - 1),
    );
    const v = rounded(middle(changes) / 100, 5);
    r.add(
      f,
      v,
      (real
        ? 'Real GDP growth as published.'
        : 'GDP deflator growth from four successive annual index levels.') +
        ' WEO median for ' +
        years.join(', ') +
        ', percentage points divided by 100.',
    );
  }
}
