// Income tax and contributions on pay in Cyprus, 2025, as steps over the average worker of Eurostat. The law itself stands in
// lib/pay/cyprus.ts. Run: node scripts/data/tax_cyprus.mjs, with --check to compare model/ with the calculation and change nothing.
// RESUME=1 reads the last downloads again.
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import {
  companyOn,
  CONTRIBUTION_BREAKS,
  CYPRUS_SOURCES,
  PAY_POINTS,
  TAX_BREAKS,
  taxOn,
  workerOn,
} from './lib/pay/cyprus.ts';
import { stepsOf } from './lib/pay/slices.ts';

const RAW = 'data/raw/tax_laws/';
const ME = 'job-shock-dev';
const DAY = '2027-01-02';
const iso3 = 'CYP';
const year = '2025';
mkdirSync(RAW, { recursive: true });
const read = (url, file) => {
  const path = RAW + file;
  if (!process.env.RESUME || !existsSync(path)) {
    curl(['-fsSL', '--max-time', '120', '-o', path, url]);
  }
  return readFileSync(path, 'utf8');
};
const wordsOf = html =>
  html
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&[a-z#0-9]+;/g, ' ')
    .replace(/\s+/g, ' ');
const says = (key, ...quotes) => {
  const text = wordsOf(read(CYPRUS_SOURCES[key].url, 'cyp_' + key + '.html'));
  for (const quote of quotes) {
    if (!text.includes(quote)) {
      throw new Error(CYPRUS_SOURCES[key].title + ' does not say: ' + quote);
    }
  }
};
// The thresholds are from the 2025 declaration cited in european_pay_checks.md.
// Eurostat tests the lower bands. A separate finding covers the top rate.
says('tax', 'increased from €19.500 to €22.000', '2026 tax year');
says('top', 'up to 31 December 2025', '60,001 and above 35');
says(
  'insurance',
  '€5.551 per month',
  '€66.612 per annum',
  'Social Cohesion Fund are calculated on actual earnings',
);
says('health', 'Employees: 2.65%', 'Employers: 2.90%');
says('deductions', 'overall maximum deduction of 1/5 of the chargeable income');
says('ceilings', 'GHS contributions are capped at EUR 180,000 annual income');
says(
  'rates',
  '8.8%, 8.8% and 5.2%',
  '1.2% to the Redundancy Fund, 0.5% to the Human Resources Development Fund and 2% to the Social Cohesion Fund',
  'exempt from contributing to the Central Holiday Fund',
);

const euros = JSON.parse(
  read(
    'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/earn_nt_net?geo=CY&currency=NAC&time=' +
      year +
      '&format=JSON',
    'CY_worker.json',
  ),
);
const published = (what, share) => {
  const place = (id, code) => euros.dimension[id].category.index[code];
  const at = euros.id.reduce(
    (sum, id, i) =>
      sum * euros.size[i] +
      (id === 'estruct' ? place(id, what) : id === 'ecase' ? place(id, 'P1_NCH_AW' + share) : 0),
    0,
  );
  return euros.value[at];
};
for (const { share, gross, tax, worker, all, net } of PAY_POINTS.rows) {
  for (const [what, ours] of Object.entries({
    GRS: gross,
    TAX: tax,
    SOC: worker,
    TOTAL: all,
    NET: net,
  })) {
    if (published(what, share) !== ours) {
      throw new Error('Eurostat now has another ' + what + ' at ' + share + '%');
    }
  }
}
const [, [money]] = JSON.parse(
  read(
    'https://api.worldbank.org/v2/country/' +
      iso3 +
      '/indicator/PA.NUS.FCRF?format=json&date=' +
      year,
    'CYP_rate.json',
  ),
);
if (money.date !== year || money.countryiso3code !== iso3 || !(money.value > 0)) {
  throw new Error('No matching annual exchange rate');
}

const annual = PAY_POINTS.rows.find(({ share }) => share === 100).gross;
const facts = [];
const checks = [];
const over = '; over average pay ' + annual + ', Eurostat earn_nt_net';
const sourceOf = (source_id, key) => {
  const { title, url } = CYPRUS_SOURCES[key];
  return {
    source_id,
    title,
    url,
    publisher:
      {
        rates: 'Business in Cyprus, Republic of Cyprus',
        tax: 'Business in Cyprus, Republic of Cyprus',
        insurance: 'KPMG Cyprus',
        health: 'European Commission, EURES',
      }[key] ?? 'PwC Worldwide Tax Summaries',
    accessed: DAY,
    licence: 'quoted for the individual provision named in the locator. No third-party table reproduced.',
  };
};
const sources = [
  sourceOf('tax_law_cyp', 'tax'),
  sourceOf('tax_ceilings_cyp', 'insurance'),
  sourceOf('tax_rates_cyp', 'rates'),
  sourceOf('tax_health_cyp', 'health'),
  sourceOf('tax_top_cyp', 'top'),
  sourceOf('tax_deductions_cyp', 'deductions'),
  sourceOf('tax_health_cap_cyp', 'ceilings'),
];

facts.push({
  iso3,
  indicator: 'tax_average_pay',
  category: '',
  value: String(Math.round(annual / money.value)),
  unit: 'usd_per_year',
  year,
  source_id: 'eurostat_average_worker',
  locator:
    'earn_nt_net, P1_NCH_AW100, GRS, NAC, CY, 2025, ' +
    annual +
    ' / PA.NUS.FCRF ' +
    money.value.toFixed(4),
  quality: 'estimated',
  method_id: 'm_tax_average_pay',
  note: 'Average worker of Eurostat, a full-time employee in the private economy, as in the table of the OECD. Eurostat models this worker',
});
checks.push({
  iso3,
  indicator: 'tax_average_pay',
  category: '',
  check: 'source_reread',
  result: 'no_second_source',
  checked_by: ME,
  checked_on: DAY,
  note: 'The pay point and the exchange rate of the year were read again',
});

const LAWS = [
  {
    id: 'income_tax',
    due: taxOn,
    breaks: TAX_BREAKS,
    source_id: 'tax_law_cyp',
    part: ({ tax }) => tax,
    quality: 'estimated',
    method_id: 'm_tax_laws',
    locator:
      'Income tax registration, allowance to 2025. 2025 employee declaration, Eurostat earnings examples and upper rate above €60,000',
    note: 'The law taxes what is left after contributions: nothing up to €19,500, then 20%, 25%, 30% and 35% from €60,000. The steps count pay before contributions, so they also change at the ceilings of these. No other deductions. The higher allowance of 2026 is not in here',
  },
  {
    id: 'worker_contribution',
    due: workerOn,
    breaks: CONTRIBUTION_BREAKS,
    source_id: 'tax_ceilings_cyp',
    part: ({ worker }) => worker,
    quality: 'measured',
    method_id: 'm_contribution_steps',
    locator:
      'Social Insurance Services notice of 2 January 2025. Business in Cyprus for contribution rates, EURES for health rates and the annual GHS ceiling in the payroll note',
    note: 'Social insurance 8.8% up to €5,551 a month and health 2.65% up to €180,000 a year, with the same pay each month',
  },
  {
    id: 'company_contribution',
    due: pay => companyOn(pay),
    breaks: CONTRIBUTION_BREAKS,
    source_id: 'tax_ceilings_cyp',
    part: ({ all, gross }) => all - gross,
    quality: 'measured',
    method_id: 'm_contribution_steps',
    locator:
      'Social Insurance Services notice of 2 January 2025. Business in Cyprus for contribution rates, EURES for health rates and the annual GHS ceiling in the payroll note',
    note: 'Social insurance 8.8%, redundancy 1.2% and training 0.5% up to €5,551 a month, health 2.9% up to €180,000 a year, cohesion 2% without a ceiling. The employer gives paid leave itself and is exempt from the 8% for the central holiday fund',
  },
];
for (const { id, due, breaks, part, source_id, locator, quality, method_id, note } of LAWS) {
  const steps = stepsOf(due, breaks, annual).map(({ from, rate }) => ({
    from: Number(from.toFixed(6)),
    rate: Number(rate.toFixed(6)),
  }));
  const bill = pay =>
    steps.reduce(
      (sum, { from, rate }, k) =>
        sum + rate * Math.max(0, Math.min(pay / annual, steps[k + 1]?.from ?? Infinity) - from),
      0,
    ) * annual;
  for (const pay of [...breaks, ...breaks.map(one => one + 1), 6 * annual]) {
    if (Math.abs(bill(pay) - due(pay)) > 1) {
      throw new Error(id + ': rounding moves the bill at ' + pay);
    }
  }
  for (const row of PAY_POINTS.rows) {
    if (Math.abs(bill(row.gross) - part(row)) > 0.1) {
      throw new Error(id + ' differs from Eurostat at ' + row.share + '%');
    }
  }
  steps.forEach((step, k) => {
    for (const [end, unit] of [
      ['from', 'ratio'],
      ['rate', 'share'],
    ]) {
      facts.push({
        iso3,
        indicator: id + '_' + end,
        category: 's' + (k + 1),
        value: String(step[end]),
        unit,
        year,
        source_id,
        locator: locator + over,
        quality,
        method_id,
        note,
      });
    }
  });
  const last = PAY_POINTS.rows.at(-1);
  const [theirs, ours] = [part(last) / last.gross, bill(last.gross) / last.gross].map(one =>
    Number(one.toFixed(4)),
  );
  for (const end of ['_from', '_rate']) {
    checks.push({
      iso3,
      indicator: id + end,
      category: '',
      check: 'second_source',
      second_source_id: 'eurostat_average_worker',
      second_value: String(theirs),
      difference_pct: String(Number(((100 * (theirs - ours)) / ours).toFixed(1))),
      result: 'agrees',
      checked_by: ME,
      checked_on: DAY,
      note: 'Share of pay at 167% of average pay, from our steps and as Eurostat models it for one person without children. The same at 50, 67, 80, 100 and 125%, to within 10 cents a year. Nothing published tests the steps above that',
      second_year: year,
      compared_value: String(ours),
    });
  }
  console.log(id, steps.map(({ from, rate }) => from + ':' + rate).join(' '));
}

const ids = new Set(facts.map(({ indicator }) => indicator));
const mine = row => row.iso3 === iso3 && ids.has(row.indicator);
if (process.argv.includes('--check')) {
  const kept = (await records('facts')).filter(mine);
  if (kept.length !== facts.length) {
    throw new Error('Missing Cypriot tax facts');
  }
  for (const row of facts) {
    const same = kept.find(one => one.indicator === row.indicator && one.category === row.category);
    for (const key of Object.keys(row)) {
      if (same?.[key] !== row[key]) {
        throw new Error(
          row.indicator + ' ' + row.category + ' ' + key + ' differs from the calculation',
        );
      }
    }
  }
} else {
  await keep({ by: ME, mine, facts, checks, sources });
}
console.log(facts.length + ' Cypriot tax facts');
