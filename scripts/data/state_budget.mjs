// What a single person without children pays on pay: income tax, and contributions of the worker and of the company, as steps.
// The law's steps where they give back the rates that the OECD publishes, else steps from those rates. Trend growth from the IMF's outlook.
// Run: node scripts/data/state_budget.mjs (RESUME=1 reuses the downloads in data/raw/state_budget)
import { mkdirSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const YEAR = '2025';
const RAW = 'data/raw/state_budget/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file, extra = []) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', ...extra, '-o', RAW + file, url]);
  }
  return readFileSync(RAW + file, 'utf8');
};
const round = (x, n = 4) => Number(x.toFixed(n));
const COUNTRIES = new Set(readTable('data/taxonomy/countries.csv').map((c) => c.iso3).filter((c) => c !== 'WLD'));
const facts = [];
const checks = [];

// ---- the OECD's tables
const oecd = (flow) => {
  const [head, ...rows] = fetchTo('https://sdmx.oecd.org/public/rest/data/OECD.CTP.TPS,' + flow + ',/all?startPeriod=2024&dimensionAtObservation=AllDimensions', flow.split('@')[1] + '.csv', ['-H', 'Accept: application/vnd.sdmx.data+csv; charset=utf-8']).split('\n').map((l) => l.trim()).filter(Boolean).map(parseLine);
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
};
const central = oecd('DSD_TAX_PIT@DF_PIT_CENT');
const flat = oecd('DSD_TAX_PIT@DF_PIT_SUB_NON_PROG').filter((r) => r.TIME_PERIOD === YEAR && r.TRANSACTION === 'REP_R' && r.TAX_BASE !== 'CT');
const paid = oecd('DSD_TAX_PIT@DF_PIT_AV').filter((r) => r.TIME_PERIOD === YEAR && r.UNIT_MEASURE === 'PT_WG_EARN_G' && r.HOUSEHOLD_TYPE === 'S_C0');
const pay = Object.fromEntries(oecd('DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH').filter((r) => r.MEASURE === 'WGE' && r.UNIT_MEASURE === 'XDC' && r.TIME_PERIOD === YEAR).map((r) => [r.REF_AREA, Number(r.OBS_VALUE)]));
const worker = oecd('DSD_TAX_SSC@DF_SSC_EMPLOYEE');
const company = oecd('DSD_TAX_SSC@DF_SSC_EMPLOYER');
const LEVELS = [['AW67', 0.67], ['AW100', 1], ['AW133', 1.33], ['AW167', 1.67]];
/** Share of pay that the OECD says is paid at a level of pay, all levels of the state together. */
const published = (iso, what, level) => {
  const rows = paid.filter((r) => r.REF_AREA === iso && r.MEASURE === what && r.INCOME_PRINCIPAL === level);
  const all = rows.find((r) => r.SECTOR === 'S13');
  return all ? Number(all.OBS_VALUE) / 100 : rows.reduce((sum, r) => sum + Number(r.OBS_VALUE), 0) / 100;
};

/** Steps are { from, rate }: from this multiple of average pay on, this share of each further unit of pay. */
const due = (steps, x) => steps.reduce((sum, s, i) => (x > s.from ? sum + (Math.min(x, steps[i + 1]?.from ?? Infinity) - s.from) * s.rate : sum), 0);
const misses = (iso, what, steps) => LEVELS.map(([level, x]) => due(steps, x) / x - published(iso, what, level));
const worst = (list) => Math.max(...list.map(Math.abs));
const tidy = (steps) => {
  const out = [];
  for (const s of steps.map((t) => ({ from: round(t.from), rate: round(t.rate) }))) {
    if (out.at(-1)?.from === s.from) {
      out.pop();
    }
    if (out.at(-1)?.rate !== s.rate) {
      out.push(s);
    }
  }
  return out;
};
/**
 * Steps that give exactly what is paid at the four levels of pay. Below the first, one rate from the amount that the law leaves free.
 * Above the last the steps of the law go on, higher or lower by what was paid beside them between the last two levels.
 */
const fromPaid = (iso, what, freeOfLaw, law) => {
  const total = LEVELS.map(([level, x]) => ({ x, t: published(iso, what, level) * x }));
  const free = freeOfLaw < total[0].x ? freeOfLaw : 0;
  const steps = [{ from: 0, rate: 0 }, { from: free, rate: total[0].t / (total[0].x - free) }];
  for (let i = 1; i < total.length; i += 1) {
    steps.push({ from: total[i - 1].x, rate: Math.max(0, (total[i].t - total[i - 1].t) / (total[i].x - total[i - 1].x)) });
  }
  const end = total.at(-1).x;
  const beside = steps.at(-1).rate - (law.filter((s) => s.from <= end).at(-1)?.rate ?? 0);
  return tidy([...steps, ...law.filter((s) => s.from > end).map((s) => ({ from: s.from, rate: Math.max(0, s.rate + beside) }))]);
};

// ---- income tax
const slips = [];
const lawTax = (iso) => {
  const of = (year) => central.filter((r) => r.REF_AREA === iso && r.TIME_PERIOD === year);
  const get = (rows, transaction, level) => {
    const row = rows.find((r) => r.TRANSACTION === transaction && r.LEVEL === level);
    return row ? Number(row.OBS_VALUE) : undefined;
  };
  const [now, before] = [of(YEAR), of('2024')];
  const count = Math.max(...now.filter((r) => r.LEVEL !== '_Z').map((r) => Number(r.LEVEL.slice(1))));
  const surtax = 1 + (get(now, 'SRT', '_Z') ?? 0) / 100;
  const local = flat.filter((r) => r.REF_AREA === iso).reduce((sum, r) => sum + Number(r.OBS_VALUE), 0);
  const steps = [];
  let from = 0;
  let known = true;
  let taxedFrom;
  for (let i = 1; i <= count; i += 1) {
    let rate = get(now, 'MR_R', 'L' + i);
    const old = get(before, 'MR_R', 'L' + i);
    // A digit that slipped in the table: ten times off against the year before.
    if (rate !== undefined && old > 0 && rate > 0 && (rate / old > 5 || rate / old < 0.2)) {
      const right = [rate * 10, rate / 10, rate * 100, rate / 100].reduce((a, b) => (Math.abs(b - old) < Math.abs(a - old) ? b : a));
      slips.push(iso + ' L' + i + ' ' + rate + ' read as ' + round(right));
      rate = right;
    }
    known &&= rate !== undefined;
    if (rate !== 0) {
      taxedFrom ??= from / pay[iso];
    }
    steps.push({ from: from / pay[iso], rate: ((rate ?? 0) * surtax + local) / 100 });
    from = get(now, 'TH', 'L' + i) ?? Infinity;
  }
  const allowance = (get(now, 'PA', '_Z') ?? 0) / pay[iso];
  const credit = (get(now, 'TC', '_Z') ?? 0) / pay[iso] / steps.find((s) => s.rate > 0).rate;
  return { steps, known, allowance, freeOfLaw: (local > 0 ? 0 : taxedFrom) + allowance + credit };
};
const shift = (steps, free) => [{ from: 0, rate: 0 }, ...steps.map((s, i) => ({ from: i === 0 ? Math.max(0, free) : Math.max(0, s.from + free), rate: s.rate }))];
const solveFree = (steps, x, target) => {
  let [lo, hi] = [-1, 2];
  for (let i = 0; i < 60; i += 1) {
    const mid = (lo + hi) / 2;
    if (due(shift(steps, mid), x) > target) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return (lo + hi) / 2;
};
const FAR = 0.015;
const result = {};
const put = (iso, name, steps, tier, source, note) => {
  steps.forEach((s, i) => {
    const place = source.place + ', ' + iso + ', ' + YEAR + ', over the average wage ' + round(pay[iso], 0);
    facts.push([iso, name + '_from', 's' + (i + 1), s.from, 'ratio', YEAR, source.id, place, tier === 'law' ? 'measured' : 'estimated', source.method, note]);
    facts.push([iso, name + '_rate', 's' + (i + 1), s.rate, 'share', YEAR, source.id, place, tier === 'law' ? 'measured' : 'estimated', source.method, note]);
  });
};
for (const iso of Object.keys(pay).filter((c) => COUNTRIES.has(c)).sort()) {
  const { steps, known, allowance, freeOfLaw } = lawTax(iso);
  const taxed = published(iso, 'PIT', 'AW100') > 0;
  const free = taxed ? solveFree(steps, 1, published(iso, 'PIT', 'AW100')) : 0;
  const law = tidy(shift(steps, free));
  const miss = misses(iso, 'PIT', law);
  const isLaw = known && worst(miss) <= FAR;
  const source = { id: 'oecd_tax_steps', place: 'DSD_TAX_PIT@DF_PIT_CENT and DF_PIT_SUB_NON_PROG' };
  let out = law;
  if (!isLaw) {
    out = fromPaid(iso, 'PIT', freeOfLaw, tidy(shift(steps, allowance)));
  }
  put(iso, 'income_tax', out, 'estimated', { id: source.id, place: source.place + ' with DF_PIT_AV', method: isLaw ? 'm_tax_steps_law' : 'm_tax_steps_paid' }, isLaw ? 'The steps of the law, moved by what stays free of tax' : 'Steps between the rates paid at 67, 100, 133 and 167% of average pay');
  result[iso] = { tax: isLaw ? 'law' : 'paid', miss: miss.map((m) => round(100 * m, 1)).join('/') };
  const [ours, theirs] = [due(out, 1.67) / 1.67, published(iso, 'PIT', 'AW167')];
  for (const part of ['_from', '_rate']) {
    checks.push(isLaw && theirs > 0
      ? [iso, 'income_tax' + part, '', 'second_source', 'oecd_tax_paid', round(theirs), round((100 * (theirs - ours)) / ours, 1), Math.abs(ours - theirs) <= 0.01 ? 'agrees' : 'differs_explained', WHO, READ, 'Share of pay that goes to income tax at 167% of average pay, from our steps and as the OECD publishes it. Credits that shrink with pay make the rest', YEAR, round(ours)]
      : [iso, 'income_tax' + part, '', 'range', '', '', '', 'no_second_source', WHO, READ, 'The steps give back what the OECD publishes at four levels of pay, because they are made from it', '', '']);
  }

  // ---- contributions
  for (const [name, table, what, flow] of [['worker_contribution', worker, 'EESSC', 'DF_SSC_EMPLOYEE'], ['company_contribution', company, 'ERSSC', 'DF_SSC_EMPLOYER']]) {
    const rows = table.filter((r) => r.REF_AREA === iso && r.TIME_PERIOD === YEAR);
    const schedules = {};
    for (const r of rows) {
      ((schedules[r.SCHEDULE] ??= {})[r.LEVEL] ??= {})[r.TRANSACTION] = Number(r.OBS_VALUE);
    }
    const build = (times) => {
      const edges = new Set([0]);
      const bands = [];
      for (const s of Object.values(schedules)) {
        const levels = Object.keys(s).filter((l) => l !== '_Z' && s[l].MR_R !== undefined).sort();
        levels.forEach((l, i) => {
          const { L_TH: low, U_TH: high, MR_R: rate } = s[l];
          let from = low ?? (i > 0 ? s[levels[i - 1]].U_TH ?? 0 : 0);
          // The highest amount is the rate on all pay up to the ceiling: then the lower limit is a least amount, not a free one.
          if (levels.length === 1 && high && s._Z?.MAX_C && Math.abs(s._Z.MAX_C / ((high * rate) / 100) - 1) < 0.001) {
            from = 0;
          }
          bands.push({ from: (from * times) / pay[iso], to: high === undefined ? Infinity : (high * times) / pay[iso], rate: rate / 100 });
        });
      }
      bands.forEach((b) => [b.from, b.to].filter(Number.isFinite).forEach((e) => edges.add(e)));
      return tidy([...edges].sort((a, b) => a - b).map((e) => ({ from: e, rate: bands.filter((b) => b.from <= e && e < b.to).reduce((sum, b) => sum + b.rate, 0) })));
    };
    const tries = Object.keys(schedules).length ? [1, 12, 13, 14, 52].map((times) => ({ scale: 1, steps: build(times) })).flatMap((t) => {
      // A small part that the table leaves out, such as Germany's extra for people without children: up to a tenth, the same at all levels of pay.
      const scale = published(iso, what, 'AW100') / due(t.steps, 1);
      return scale > 0.9 && scale < 1.1 ? [t, { scale, steps: tidy(t.steps.map((s) => ({ from: s.from, rate: s.rate * scale }))) }] : [t];
    }).map((t) => ({ ...t, miss: worst(misses(iso, what, t.steps)) })).sort((a, b) => (Math.abs(a.miss - b.miss) < 0.0005 ? Math.abs(a.scale - 1) - Math.abs(b.scale - 1) : a.miss - b.miss)) : [];
    const nothing = LEVELS.every(([level]) => published(iso, what, level) === 0);
    const good = tries[0]?.miss <= 0.003 && tries[0].steps.length > 0;
    const at = { id: 'oecd_tax_steps', place: 'DSD_TAX_SSC@' + flow };
    if (good) {
      put(iso, name, tries[0].steps, 'law', { ...at, method: 'm_contribution_steps' }, 'As the law writes it. A last step at 0 is a ceiling; without one there is none' + (Math.abs(tries[0].scale - 1) > 0.002 ? '. Rates times ' + tries[0].scale.toFixed(3) + ', so that they give what the OECD publishes at average pay' : ''));
    } else if (nothing) {
      put(iso, name, [{ from: 0, rate: 0 }], 'law', { ...at, place: at.place + ' has no rate, DF_PIT_AV has 0', method: 'm_contribution_steps' }, 'No contribution to the state. Payments that the law asks for into private funds are not counted by the OECD');
    } else {
      put(iso, name, fromPaid(iso, what, 0, tries[0]?.steps ?? []), 'paid', { ...at, place: at.place + ' and DF_PIT_AV', method: 'm_tax_steps_paid' }, 'Steps between the rates paid at 67, 100, 133 and 167% of average pay, above that as the law goes on');
    }
    result[iso][name] = good ? 'law' + (Math.abs(tries[0].scale - 1) > 0.002 ? ' x' + tries[0].scale.toFixed(3) : '') : nothing ? 'none' : 'paid ' + (tries[0] ? round(100 * tries[0].miss, 1) : '-');
    for (const part of ['_from', '_rate']) {
      checks.push(good
        ? [iso, name + part, '', 'second_source', 'oecd_tax_paid', round(published(iso, what, 'AW167')), round((100 * (published(iso, what, 'AW167') * 1.67 - due(tries[0].steps, 1.67))) / due(tries[0].steps, 1.67), 1), 'agrees', WHO, READ, 'Share of pay at 167% of average pay, from our steps and as the OECD publishes it', YEAR, round(due(tries[0].steps, 1.67) / 1.67)]
        : [iso, name + part, '', 'range', '', '', '', 'no_second_source', WHO, READ, nothing ? 'The OECD has 0 at all four levels of pay' : 'The steps give back what the OECD publishes at four levels of pay, because they are made from it', '', '']);
    }
  }
}

// ---- the average pay that the steps are measured in
const money = {};
for (const r of JSON.parse(fetchTo('https://api.worldbank.org/v2/country/all/indicator/PA.NUS.FCRF?format=json&per_page=20000&date=' + YEAR, 'exchange_rates.json'))[1]) {
  if (r.value) {
    money[r.countryiso3code] = r.value;
  }
}
const noRate = [];
for (const [iso, amount] of Object.entries(pay).filter(([c]) => COUNTRIES.has(c)).sort()) {
  if (!money[iso]) {
    noRate.push(iso);
    continue;
  }
  facts.push([iso, 'tax_average_pay', '', round(amount / money[iso], 0), 'usd_per_year', YEAR, 'oecd_tax_steps', 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE ' + round(amount, 0) + ' / PA.NUS.FCRF ' + round(money[iso]) + ', ' + YEAR, 'estimated', 'm_tax_average_pay', 'Full-time employees in the private economy']);
  checks.push([iso, 'tax_average_pay', '', 'range', '', '', '', 'no_second_source', WHO, READ, 'Average pay of all employees is another number (average_pay): it counts part-time work and the state', '', '']);
}

// ---- trend growth
const outlook = {};
const xml = fetchTo('https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/.NGDP_RPCH+NGDP_D.A?startPeriod=2025', 'weo.xml');
const attr = (text, name) => new RegExp('\\b' + name + '="([^"]*)"').exec(text)?.[1];
const RENAMED = { KOS: 'XKX', WBG: 'PSE' };
for (const [, head, body] of xml.matchAll(/<(?:\w+:)?Series ([^>]*)>([\s\S]*?)<\/(?:\w+:)?Series>/g)) {
  const code = attr(head, 'COUNTRY');
  const iso = RENAMED[code] ?? code;
  if (COUNTRIES.has(iso)) {
    (outlook[iso] ??= {})[attr(head, 'INDICATOR')] = Object.fromEntries([...body.matchAll(/<(?:\w+:)?Obs ([^>]*?)\/?>/g)].map(([, o]) => [attr(o, 'TIME_PERIOD'), Number(attr(o, 'OBS_VALUE'))]).filter(([, v]) => Number.isFinite(v)));
  }
}
const last = Math.max(...Object.values(outlook).flatMap((o) => Object.keys(o.NGDP_RPCH ?? {}).map(Number)));
const middle = (list) => [...list].sort((a, b) => a - b)[1];
let grown = 0;
for (const [iso, o] of Object.entries(outlook).sort()) {
  const years = [last - 2, last - 1, last];
  const real = years.map((y) => o.NGDP_RPCH?.[y]);
  const prices = years.map((y) => 100 * (o.NGDP_D?.[y] / o.NGDP_D?.[y - 1] - 1));
  for (const [name, list, code] of [['trend_growth_real', real, 'NGDP_RPCH'], ['trend_growth_prices', prices, 'NGDP_D']]) {
    if (list.every(Number.isFinite)) {
      grown += 1;
      facts.push([iso, name, '', round(middle(list) / 100, 5), 'share', last, 'imf_weo_trend', 'WEO, ' + code + ', ' + years.join(', '), 'modelled', 'm_trend_growth', 'Middle of the last three years of the forecast: ' + list.map((v) => v.toFixed(1)).join(', ') + '%']);
      checks.push([iso, name, '', 'range', '', '', '', 'no_second_source', WHO, READ, 'The three years lie ' + (Math.max(...list) - Math.min(...list)).toFixed(1) + ' points apart. No second source', '', '']);
    }
  }
}

const MIND = 'What to keep in mind\nThe steps hold for a person without a partner or children, who earns only pay. They are the rules of 2025. Average pay is the one of the OECD: full-time employees in the private economy.';
const METHODS = [
  ['m_tax_steps_law', 'The steps of income tax, as the law writes them', 'The law says from which income on which share is taxed. We divide those limits by average pay, so that countries can be compared, and add the usual local income tax where there is one.\n\nWhat stays free of tax depends on allowances and credits that every country writes in its own way. We put them into one amount, chosen so that a person with average pay pays exactly what the OECD publishes. As a test we compare the tax at 67, 133 and 167% of average pay: where one is more than 1.5% of pay off, we use another way.\n\n' + MIND, 'tax = rate of the step x pay within the step, summed; free amount: tax at average pay = OECD', 'income_tax_from|income_tax_rate'],
  ['m_tax_steps_paid', 'Steps from what people really pay', 'In some countries credits shrink as pay rises, or some pay is taxed at a lower rate. Then the bare steps of the law give a wrong tax.\n\nThe OECD publishes what is paid at 67, 100, 133 and 167% of average pay. Between two of these levels we take one rate: what is paid more, over what is earned more. Below the lowest level we take one rate, from the amount that the law leaves free. Nothing published tests that part. Above the highest level the steps of the law go on, moved by what was paid beside them, such as a regional tax.\n\n' + MIND, 'rate = (paid at the higher pay - paid at the lower pay) / (higher pay - lower pay)', 'income_tax_from|income_tax_rate|worker_contribution_from|worker_contribution_rate|company_contribution_from|company_contribution_rate'],
  ['m_contribution_steps', 'Social contributions and their ceiling', 'The law says which share of pay goes to pensions, health and unemployment insurance, and often up to which pay. We divide the limits by average pay. A last step with the rate 0 is the ceiling: no more is paid on pay above it.\n\nThe table gives some limits for a week, a month or a year without saying so. We take the one that gives back the rates that the OECD publishes at four levels of pay, to within 0.3% of pay. Where the table leaves out a small part, we raise or lower all rates by the same factor, by a tenth at most, and the record says so.\n\n' + MIND, 'contribution = rate of the step x pay within the step, summed', 'worker_contribution_from|worker_contribution_rate|company_contribution_from|company_contribution_rate'],
  ['m_tax_average_pay', 'The average pay behind the tax steps', 'To apply the tax brackets, divide annual pay by this reference wage. The OECD and Eurostat use a full-time employee in the private economy. South Africa uses a proxy from formal jobs outside farming, including part-time jobs, bonuses and overtime. Three months at each of the four reported pay levels give a year.\n\nWe use the annual average exchange rate to convert pay to dollars. The same wage scales both the brackets and the pay compared with them.', 'pay in local money / local money for a dollar', 'tax_average_pay'],
  ['m_trend_growth', 'How fast an economy grows in a normal year', 'The IMF forecasts each economy five years ahead. By then a slump or a boom of today has passed, so the last years show what it holds for normal. We take the middle one of the last three years, since a new gas field or mine can lift a single year.\n\nPrices are those of everything the country makes. Growth with prices is both together.\n\nWhat to keep in mind\nThis is a forecast of the IMF, made without a large shock from AI.', 'middle of the last three years; prices: index / index of the year before - 1', 'trend_growth_real|trend_growth_prices'],
];
const SOURCES = [
  ['oecd_tax_steps', 'Personal income tax and social security contributions: rates and thresholds', 'OECD', 'https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_TAX_PIT%40DF_PIT_CENT&df[ag]=OECD.CTP.TPS', 'OECD terms and conditions'],
  ['oecd_tax_paid', 'Personal income tax and social security contributions: average rates on gross wage earnings', 'OECD', 'https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_TAX_PIT%40DF_PIT_AV&df[ag]=OECD.CTP.TPS', 'OECD terms and conditions'],
  ['imf_weo_trend', 'World Economic Outlook, growth of real GDP and GDP deflator', 'International Monetary Fund', 'https://api.imf.org/external/sdmx/2.1/dataflow/IMF.RES/WEO', 'IMF data terms: free to use with attribution'],
];
const TEX = [
  ['m_tax_steps_law', 'T(x) = \\sum_i r_i\\, \\min(\\max(x - f - b_i, 0),\\, b_{i+1} - b_i), \\quad T(1) = T_{\\text{OECD}}', 'T: tax at pay x [tax] | r_i: rate of step i [income_tax_rate] | b_i: where step i begins [income_tax_from] | f: what stays free of tax [free_amount] | x: pay over average pay [pay]', '', ''],
  ['m_tax_steps_paid', 'r = \\dfrac{t_2 x_2 - t_1 x_1}{x_2 - x_1}', 'r: rate between two levels of pay [rate] | t_1, t_2: share of pay that is paid at each level [paid_share] | x_1, x_2: the two levels, over average pay [pay]', '', ''],
  ['m_contribution_steps', 'C(x) = \\sum_i r_i\\, \\min(\\max(x - b_i, 0),\\, b_{i+1} - b_i)', 'C: contribution at pay x [contribution] | r_i: rate of step i [rate] | b_i: where step i begins, over average pay [from]', '', ''],
  ['m_tax_average_pay', 'P = \\dfrac{W}{e}', 'P: average pay in dollars [tax_average_pay] | W: average pay in local money [average_wage] | e: local money for a dollar [exchange_rate]', '', ''],
  ['m_trend_growth', 'g = \\operatorname{median}(g_{T-2}, g_{T-1}, g_T), \\quad \\pi_t = \\dfrac{P_t}{P_{t-1}} - 1', 'g: growth in a normal year [trend_growth_real] | T: last year of the forecast | P_t: price level of all that is made in year t [gdp_deflator] | \\pi_t: rise of prices [trend_growth_prices]', '', ''],
];
const csv = (h, list) => h + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/facts/economy_state_budget.csv', csv('iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts));
writeFileSync('data/checks/economy_state_budget.csv', csv('iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year,compared_value', checks));
writeFileSync('data/methods/state_budget.csv', csv('method_id,title,explanation,formula,inputs', METHODS));
writeFileSync('data/sources/state_budget.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
const formulas = readFileSync('data/formulas/methods.csv', 'utf8').split('\n').filter(Boolean);
const have = new Set(formulas.map((l) => l.split(',')[0]));
writeFileSync('data/formulas/methods.csv', [...formulas, ...TEX.filter((t) => !have.has(t[0])).map((t) => t.map(quote).join(','))].join('\n') + '\n');
console.log(JSON.stringify({ facts: facts.length, grown, last, noRate, slips, most: Math.max(...facts.filter((f) => f[2]).map((f) => Number(f[2].slice(1)))) }));
for (const [iso, r] of Object.entries(result)) {
  console.log(iso, r.tax, r.miss, '| worker', r.worker_contribution, '| company', r.company_contribution);
}
await save();
