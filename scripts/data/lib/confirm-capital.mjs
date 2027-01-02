import assert from 'node:assert/strict';
import { donors } from './fill.mjs';
import { middle } from './review-edition.mjs';
import { readTable } from './csv.mjs';
import { readFileSync } from 'node:fs';
import { holds, html, pdf, raw, json, observation } from './finance-data.mjs';

export function borrowedFraction(loans, bonds, equity) {
  assert([loans, bonds, equity].every(n => Number.isFinite(n) && n >= 0));
  assert(loans + bonds + equity > 0);
  return (loans + bonds) / (equity + bonds + loans);
}

const root = 'data/raw/capital_cost/';
const amounts = name => readTable(root + name + '.csv').filter(o => o.OBS_VALUE.trim() !== '');
function balanceSheets() {
  const choices = new Map();
  for (const table of ['DF_T710R_A', 'DF_T710R_Q', 'DF_T720R_A', 'DF_T720R_Q']) {
    const consolidated = table.includes('710');
    const periods = new Map();
    for (const row of amounts(table)) {
      const { REF_AREA: country, TIME_PERIOD: date, INSTR_ASSET: item, OBS_VALUE: v } = row;
      if (
        row.UNIT_MEASURE !== 'XDC' ||
        row.CURRENCY_DENOM !== '_T' ||
        row.MATURITY !== (item === 'F5' ? '_Z' : 'T')
      ) {
        continue;
      }
      if (row.FREQ === 'Q' && date !== '2025-Q4') {
        continue;
      }
      assert(
        row.CONSOLIDATION === (consolidated ? 'C' : 'N') &&
          row.ACCOUNTING_ENTRY === 'L' &&
          row.SECTOR === 'S11' &&
          row.TRANSACTION === 'LE' &&
          row.PRICE_BASE === 'V' &&
          row.COUNTERPART_AREA === 'W',
      );
      const key = country + '/' + date;
      if (!periods.has(key)) {
        periods.set(key, { country, date, table, consolidated });
      }
      const p = periods.get(key);
      assert(!Object.hasOwn(p, item), key);
      p[item] = Number(v) * 10 ** Number(row.UNIT_MULT);
    }
    for (const p of periods.values()) {
      if (![p.F3, p.F4, p.F5].every(Number.isFinite)) {
        continue;
      }
      const existing = choices.get(p.country);
      if (!existing || (existing.table === table && existing.date < p.date)) {
        choices.set(p.country, p);
      }
    }
  }
  return choices;
}

function latest(rows, iso) {
  const ordered = rows
    .filter(o => o.REF_AREA === iso)
    .sort((a, b) => b.TIME_PERIOD.localeCompare(a.TIME_PERIOD));
  assert(ordered[0] && ordered[0].TIME_PERIOD !== ordered[1]?.TIME_PERIOD, iso);
  return ordered[0];
}
export function confirm(r) {
  const capital = balanceSheets();
  const schedule = amounts('law').filter(
    o =>
      o.MEASURE === 'CIT_C' &&
      o.TARGETING === 'ST' &&
      o.SECTOR === 'S13' &&
      o.UNIT_MEASURE === 'PT_INC_TAX',
  );
  const fixed = amounts('effective').filter(
    o =>
      o.ETR_SCENARIO === 'FIXED' &&
      o.ETR_TAX_TYPE === 'COMPOSITE' &&
      o.ETR_TAX_BASIS === 'BASELINE',
  );
  const rates = fixed.filter(o => o.MEASURE === 'EMTR');
  const before = new Map(
    fixed.filter(o => o.MEASURE === 'PBAR').map(o => [o.REF_AREA + o.TIME_PERIOD, +o.OBS_VALUE]),
  );
  const values = new Map();
  for (const f of r.facts.filter(
    f => r.state(f) !== 'current' || f.method_id === 'm_capital_borrowed',
  )) {
    const iso = f.iso3;
    if (f.indicator === 'company_capital_borrowed' && f.method_id === 'm_capital_borrowed') {
      const p = capital.get(iso);
      assert(
        p && p.date.startsWith(f.year) && f.locator.includes(p.table) && f.locator.endsWith(p.date),
        iso,
      );
      const ratio = borrowedFraction(p.F4, p.F3, p.F5);
      const value = +ratio.toPrecision(3);
      values.set(iso, value);
      const replacement = ['COL', 'HUN'].includes(iso)
        ? { value, locator: f.locator, note: f.note }
        : undefined;
      r.add(
        f,
        ratio,
        'Nonfinancial corporations, liabilities at the end of ' +
          p.date +
          '. Bonds plus loans as a fraction of those instruments and equity. ' +
          (p.consolidated
            ? 'Intragroup claims are consolidated.'
            : 'The nonconsolidated balance sheet includes claims within the sector.'),
        { rounded: value, replacement },
      );
    } else if (f.indicator === 'profit_tax_rate' && f.source_id === 'oecd_profit_tax_law') {
      const obs = latest(schedule, iso);
      assert.equal(obs.TIME_PERIOD, f.year, iso);
      const rate = Number(obs.OBS_VALUE) / 100;
      r.add(
        f,
        rate,
        'OECD combined standard corporate income tax across levels of government, latest reported year. Targeted rates and marginal investment measures are excluded.',
        { rounded: +rate.toFixed(5) },
      );
    } else if (f.indicator === 'new_capital_tax' && f.source_id === 'oecd_effective_tax') {
      if (iso === 'WLD') {
        const legal = new Map(
          r.facts
            .filter(p => p.indicator === 'profit_tax_rate' && p.quality === 'measured')
            .map(p => [p.iso3, +p.value]),
        );
        const usable = r.facts.filter(
          p =>
            p.indicator === 'new_capital_tax' && p.quality === 'modelled' && legal.get(p.iso3) > 0,
        );
        const ratesAtHome = usable.map(p => +p.value * (1 / legal.get(p.iso3) - 1));
        const central = middle([...legal.values()]);
        assert.equal(usable.length, 93);
        const world = (middle(ratesAtHome) * central) / (1 - central);
        r.add(
          f,
          +world.toPrecision(3),
          'Recomputed the median ratio of marginal tax to the no-deduction rate in 93 places with positive statutory rates. Applied it to the median statutory rate across 145 places.',
        );
        continue;
      }
      const obs = latest(rates, iso);
      assert.equal(obs.TIME_PERIOD, f.year, iso);
      const quoted = Number(obs.OBS_VALUE) / 100;
      const required = before.get(iso + f.year);
      assert(Math.abs(3 * (1 + quoted) - required) <= 0.003, iso);
      r.add(
        f,
        quoted,
        'OECD composite marginal rate, baseline with fixed interest and inflation. Checked that the cost before tax equals three percent times one plus the rate within the precision of PBAR.',
        { rounded: +quoted.toFixed(5) },
      );
    }
  }
  const profiles = new Map(
    readTable('data/taxonomy/countries.csv').map(p => [
      p.iso3,
      { region: p.region, income: p.income_level },
    ]),
  );
  for (const f of r.facts.filter(
    f => f.indicator === 'company_capital_borrowed' && f.method_id === 'm_fill_median',
  )) {
    const { d } = donors(f.iso3, values, profiles);
    const cited = f.locator.split('). ')[1].split(', ');
    assert.deepEqual(d.map(x => x.c).sort(), cited.toSorted(), f.iso3);
    const value = +middle(d.map(x => x.v)).toPrecision(3);
    const old = +middle(d.map(x => ({ COL: 0.22, HUN: 0.175 })[x.c] ?? x.v)).toPrecision(3);
    if (value === old) {
      assert.equal(+f.value, value, f.iso3);
      continue;
    }
    assert([old, value].includes(+f.value));
    r.add(
      f,
      value,
      'Renewed the median after separating reporting unit from currency of denomination. All ' +
        d.length +
        ' donor names were verified.',
      { replacement: { value, note: f.note, locator: f.locator } },
    );
  }
}

function original(code) {
  const file = 'company_losses/' + code;
  if (['BRA', 'ROU', 'ZAF', 'TUR'].includes(code)) {
    return pdf(file);
  }
  return html(readFileSync('data/raw/' + file, code === 'DEU' ? 'latin1' : 'utf8'));
}

// An unspecified limit is a modelling choice. Distinguish it from a stated
// allowance and from a limit expressed as a share of the loss itself.
export function losses(r) {
  function record(iso, year, years, fraction, explanation, excerpts, estimated = '') {
    if (excerpts) {
      holds(original(iso), ...excerpts);
    }
    const fields = [
      ['ends', years ? 'yes' : 'no', 1],
      ['share', '', fraction],
    ];
    if (years) {
      fields.push(['years', '', years]);
    }
    for (const [field, cat, number] of fields) {
      const f = r.known(iso, 'company_loss_' + field, cat);
      assert(f && +f.year === year && f.source_id === 'company_losses_' + iso.toLowerCase(), iso);
      assert.equal(f.quality, estimated === field ? 'estimated' : 'measured', iso + ' ' + field);
      r.audit(
        f,
        number,
        explanation +
          (estimated === field
            ? ' Checked as an assumption where the cited text sets no explicit limit of this kind.'
            : ''),
      );
    }
  }
  record(
    'USA',
    2026,
    0,
    0.8,
    'Section 172. Later indefinite carryovers use the 80 percent ceiling on the relevant excess. Earlier losses are treated separately.',
    ['each taxable year following the taxable year of the loss', '80 percent of the excess'],
  );
  record(
    'DEU',
    2026,
    0,
    0.7,
    'Section 10d. The rate applies above the million euro allowance for this edition.',
    ['in den folgenden Veranlagungszeiträumen', 'bis zu 70 Prozent des 1 Million Euro'],
    'ends',
  );
  record(
    'GBR',
    2026,
    0,
    0.5,
    'The remaining trading profit is limited after deducting the allowance.',
    [
      'set off against the profit for future periods',
      '50% of remaining trading profits after deduction of the allowance',
    ],
    'ends',
  );
  record(
    'FRA',
    2026,
    0,
    0.5,
    'The ordinary offset has a fixed amount followed by half of the excess. The duration is unlimited.',
    ['sans limitation de durée', '50 % du bénéfice imposable'],
  );
  record(
    'ESP',
    2026,
    0,
    0.7,
    'The ordinary taxable base limit is separate from exceptions for large corporations.',
    ['Unlimited compensation over time', 'limit of 70 per cent of the taxable base'],
  );
  record(
    'NLD',
    2026,
    0,
    0.5,
    'Half of residual profit is usable after the first million. Future use is unlimited for qualifying losses.',
    ['onbeperkt voorwaarts verrekenbaar', 'resterende winst mag u 50% gebruiken'],
  );
  record(
    'POL',
    2026,
    5,
    1,
    'Article 7. The 50 percent condition limits yearly use of a given loss. It does not specify a share of future profit.',
    ['pięciu latach podatkowych', '50% wysokości tej straty'],
    'share',
  );
  record(
    'ROU',
    2024,
    5,
    0.7,
    'Article 31. Five consecutive years and 70 percent apply to the new cohort of losses.',
    ['în următorii 5 ani consecutivi', 'în limita a 70% inclusiv'],
  );
  record('SWE', 2026, 0, 1, 'Ordinary losses move forward in full while the corporation exists.', [
    'så länge aktiebolaget finns kvar',
    'i sin helhet dras av följande år',
  ]);
  record(
    'TUR',
    2026,
    5,
    1,
    'Article 9 limits the duration of prior losses, without a stated ordinary profit percentage.',
    ['Beş yıldan fazla nakledilmemek şartıyla geçmiş yılların'],
    'share',
  );
  record(
    'CHN',
    2018,
    5,
    1,
    'Article 18. Five years for ordinary enterprises. Separate treatment may apply to qualifying enterprises.',
    ['carry-forward period shall not exceed a maximum of five years'],
    'share',
  );
  record(
    'JPN',
    2026,
    10,
    0.5,
    'Tax answer 5762. Ten-year window and half of income for ordinary companies for the dates covered.',
    ['各事業年度開始の日前10年', '平成30年4月1日から開始事業年度：100分の50'],
  );
  record(
    'KOR',
    2025,
    15,
    0.8,
    'The fiscal period begins within fifteen years. The general ceiling is eight tenths of income.',
    ['within 15 years before the start date', '80/100 of the income for each business year'],
  );
  record(
    'BRA',
    2020,
    0,
    0.3,
    'The 2020 tax questions distinguish an unlimited period from the 30 percent limit on adjusted income.',
    ['independentemente de qualquer prazo', '30% (trinta por cento) do lucro líquido ajustado'],
  );
  record(
    'ZAF',
    2024,
    0,
    0.8,
    'Ruling 73. The fixed allowance can exceed the 80 percent ceiling on taxable income.',
    ['carried forward to a subsequent year of assessment', 'higher of R1 million and 80%'],
    'ends',
  );
  record(
    'PHL',
    2021,
    3,
    1,
    'Three consecutive taxable years is the standard window. Separate temporary pandemic provisions do not set a permanent profit share.',
    ['deduction from gross income for the next three (3) consecutive taxable years'],
    'share',
  );
  holds(
    html(raw('dated_sources/ita-law.html')),
    'ottanta per cento del reddito imponibile',
    'primi tre periodi',
  );
  holds(
    html(readFileSync('data/raw/dated_sources/ita.html', 'latin1')),
    'riportabili senza limite di tempo',
    'ottanta per cento del reddito per ciascun anno',
  );
  record(
    'ITA',
    2011,
    0,
    0.8,
    'Article 84 and the parliamentary account of the 2011 amendment. Removed the time limit. The full deduction for the first three periods of new activity is separate.',
  );
}

export function cash(r) {
  const bank = readTable('data/raw/banks/oecd.csv').filter(
    p =>
      p.UNIT_MEASURE === 'XDC' &&
      p.CURRENCY_DENOM === '_T' &&
      p.CONSOLIDATION === 'N' &&
      p.OBS_VALUE !== '' &&
      p.MATURITY === 'T' &&
      p.SECTOR === 'S11',
  );
  const wb = json('banks/gdp_lcu.json')[1];
  const balance = (iso, date, side, item) => {
    const rows = bank.filter(
      p =>
        p.REF_AREA === iso &&
        p.TIME_PERIOD === date &&
        p.ACCOUNTING_ENTRY === side &&
        p.INSTR_ASSET === item,
    );
    const gdp = wb.find(q => q.countryiso3code === iso && q.date === date);
    assert(rows.length === 1 && gdp?.value > 0, iso + ' ' + date + ' ' + item);
    return (Number(rows[0].OBS_VALUE) * 10 ** Number(rows[0].UNIT_MULT)) / gdp.value;
  };
  const countries = new Map(json('debt_holders/wb_countries.json')[1].map(c => [c.id, c.iso2Code]));
  countries.set('GRC', 'EL');
  const gdp = json('banks/gdp.json');
  const stock = json('banks/fbs.json');
  const shares = (geo, time, finpos, na_item) =>
    observation(stock, { geo, time, finpos, na_item }) /
    observation(gdp, { geo, time, unit: 'CP_MNAC' });
  const ratios = [];
  for (const file of ['bsi', 'bsi_own']) {
    for (const row of readTable('data/raw/banks/' + file + '.csv')) {
      const geo = row.REF_AREA === 'GR' ? 'EL' : row.REF_AREA;
      if (!Object.hasOwn(stock.dimension.geo.category.index, geo)) {
        continue;
      }
      const all = ['2024', '2023', '2022', '2021', '2020']
        .map(y => shares(geo, y, 'LIAB', 'F4'))
        .find(Number.isFinite);
      if (!(all > 0)) {
        continue;
      }
      assert(
        row.TIME_PERIOD === '2025-12' && row.BS_ITEM === 'A20' && row.BS_COUNT_SECTOR === '2240',
      );
      const denominator =
        observation(gdp, { geo, time: '2025', unit: 'CP_MEUR' }) ??
        observation(gdp, { geo, time: '2024', unit: 'CP_MEUR' });
      if (denominator > 0) {
        ratios.push(Number(row.OBS_VALUE) / denominator / all);
      }
    }
  }
  const fraction = middle(ratios);
  const round = v => Math.round(1e4 * v) / 1e4;
  assert.equal(round(fraction), 0.3732);
  const canada = r.known('CAN', 'bank_loans_companies');
  const loan = balance('CAN', canada.year, 'L', 'F4') * fraction;
  r.add(
    canada,
    loan,
    'Canadian nonfinancial corporate loan liabilities in all currencies over national GDP. Recomputed the bank fraction from December 2025 ECB stocks and the Eurostat balance sheets, retaining the difference in years.',
    { rounded: round(loan) },
  );
  const income = new Map(
    readTable('data/taxonomy/countries.csv').map(p => [p.iso3, p.income_level]),
  );
  const holdings = new Map();
  const facts = r.facts.filter(f => f.indicator === 'company_cash');
  for (const f of facts.filter(f => f.quality === 'measured')) {
    const oecd = f.source_id === 'oecd_fin_bs';
    const amount = oecd
      ? balance(f.iso3, f.year, 'A', 'F2')
      : shares(countries.get(f.iso3), f.year, 'ASS', 'F2');
    holdings.set(f.iso3, amount);
    const value = round(amount);
    if (f.iso3 === 'COL') {
      r.add(
        f,
        amount,
        'Recomputed all-currency cash over GDP. The national-currency-only component was smaller.',
        { rounded: value, replacement: { value, locator: f.locator, note: f.note } },
      );
    } else {
      assert.equal(value, +f.value, f.iso3);
    }
  }
  assert.equal(holdings.size, 43);
  for (const f of facts.filter(f => f.quality === 'estimated')) {
    const near = [...holdings].filter(([iso]) => income.get(iso) === income.get(f.iso3));
    const pool = near.length >= 3 ? near : [...holdings];
    assert.equal(+f.value, round(middle(pool.map(([, v]) => v))), f.iso3);
  }
}
