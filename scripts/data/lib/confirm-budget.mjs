// Check enacted thresholds against the actual edition. Presence in the historical
// inventory alone gives no authority to infer a numeric ceiling for a later year.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readStata } from './stata.mjs';
import { clean, holds, html, pdf, raw } from './finance-data.mjs';

const root = 'budget_rules/';
const regulation = name => html(raw(root + name + '.html'));
const report = name => pdf(root + name + '.pdf');
const latin = name => html(readFileSync('data/raw/' + root + name + '.html', 'latin1'));
const eu =
  'AUT BEL BGR CYP CZE DEU DNK ESP EST FIN FRA GRC HRV HUN IRL ITA LTU LUX LVA MLT NLD POL PRT ROU SVK SVN SWE'.split(
    ' ',
  );
const cemac = 'CAF CMR COG GAB GNQ TCD'.split(' ');
const eccu = 'ATG DMA GRD KNA LCA VCT'.split(' ');

function inventory(r) {
  const names = data => data.map(o => o.id);
  const wb = JSON.parse(raw('debt_holders/wb_countries.json'))[1];
  const byName = new Map(wb.map(o => [clean(o.name), o.id]));
  const exceptions = {
    congorepublicof: 'COG',
    cotedivoire: 'CIV',
    hongkongsar: 'HKG',
    iran: 'IRN',
    montenegrorepof: 'MNE',
    russia: 'RUS',
    kosovo: 'XKX',
  };
  const ids = names(wb);
  const { rows } = readStata('data/raw/' + root + 'LU_Fiscal_Rules_Thru_2022.dta');
  const kinds = {
    erexpenditurerule: 'spending',
    rrrevenuerule: 'revenue',
    bbrbudgetbalancerule: 'balance',
    drdebtrule: 'debt',
  };
  const present = new Map();
  for (const row of rows.filter(x => x.year === 2021)) {
    const code = exceptions[clean(row.country)] ?? byName.get(clean(row.country));
    if (!code) {
      continue;
    }
    assert(!present.has(code), code);
    present.set(code, row);
  }
  const requested = r.facts.filter(
    f => f.source_id === 'imf_fiscal_rules_wb' && f.indicator === 'budget_rule_state',
  );
  for (const f of requested) {
    const rec = present.get(f.iso3);
    assert(rec && ids.includes(f.iso3), f.iso3);
    const fields = Object.entries(kinds)
      .filter(([field]) => rec[field] === 1)
      .map(([, kind]) => kind);
    assert(
      fields.length > 0 &&
        rec.fiscal_rule_any === 1 &&
        f.category === 'unread' &&
        f.year === '2021',
      f.iso3,
    );
    holds(f.locator, rec.country);
    holds(f.note, 'rules on ' + fields.join(', ') + '. We have');
    r.audit(
      f,
      1,
      'World Bank replication file, 2021 inventory. Positive flags for ' +
        fields.join(', ') +
        '. The record establishes presence only. It gives no current threshold.',
    );
  }
}

export function confirm(r) {
  inventory(r);
  const check = (codes, series, category, year, number, note) => {
    for (const iso of codes) {
      const f = r.known(iso, series, category);
      assert(f && +f.year === year, [iso, series, category, year].join('/'));
      r.audit(f, number, note);
    }
  };
  const rule = (places, category, year, points, note) =>
    check(places, 'budget_rule_limit', category, year, points / 100, note);
  const state = (places, year, note, kind = 'number') =>
    check(places, 'budget_rule_state', kind, year, 1, note);
  holds(
    regulation('protocol12'),
    '3 % for the ratio of the planned or actual government deficit',
    '60 % for the ratio of government debt',
  );
  holds(
    regulation('eu1263'),
    'adjustment period of four years and its possible extension by up to three years',
    '1 percentage point of GDP as long as the general government debt-to-GDP ratio exceeds 90 %',
    '0,5 percentage points of GDP as long as the general government debt-to-GDP ratio remains between 60 % and 90 %',
  );
  holds(
    regulation('eu1264'),
    'minimum annual structural adjustment of at least 0,5 % of GDP as a benchmark',
  );
  const treaty =
    'Protocol 12 article 1. Reference ratios over GDP at market prices. A breach starts an assessment and does not immediately cancel spending.';
  state(eu, 2026, treaty);
  rule(eu, 'union|deficit', 2026, 3, treaty);
  rule(eu, 'union|debt', 2026, 60, treaty);
  rule(
    eu,
    'union|debt_fall',
    2026,
    0.5,
    'Regulation 1263 article 7. Average annual decline between the 60 and 90 percent debt thresholds.',
  );
  rule(
    eu,
    'union|debt_fall_high',
    2026,
    1,
    'Regulation 1263 article 7. The higher average decline applies above 90 percent.',
  );
  rule(
    eu,
    'union|deficit_cut',
    2026,
    0.5,
    'Regulation 1264. Structural adjustment benchmark in a deficit procedure, distinct from the debt safeguard.',
  );
  check(
    eu,
    'budget_rule_years',
    'union|plan',
    2026,
    4,
    'Article 5 of regulation 1263, ordinary adjustment period.',
  );
  check(
    eu,
    'budget_rule_years',
    'union|plan_longest',
    2026,
    4 + 3,
    'Article 5 of regulation 1263. The conditional extension adds at most three years.',
  );
  const law = regulation('rou');
  holds(
    law,
    'al administrației publice de -0,5% din produsul intern brut',
    'nu va depăși 60% din produsul intern brut',
    'depășește 50% din produsul intern brut, dar se situează sub 55%',
    'înghețarea cheltuielilor totale privind salariile',
    'depășește 55% din produsul intern brut, dar se situează sub 60%',
    'înghețarea cheltuielilor totale privind asistența socială',
  );
  for (const [key, pct] of Object.entries({
    structural_deficit: 0.5,
    debt: 60,
    freeze_pay: 50,
    freeze_social: 55,
  })) {
    rule(
      ['ROU'],
      'national|' + key,
      2015,
      pct,
      'Law 69, 2015 republication, articles 7, 9 and 13. Distinguished the structural balance floor from successive debt triggers for total payroll and social spending.',
    );
  }
  holds(
    latin('deu109'),
    'Die Gesamtheit der Länder',
    'durch sie erzielten Einnahmen aus Krediten 0,35 vom Hundert',
  );
  holds(latin('deu115'), 'wenn die Einnahmen aus Krediten 0,35 vom Hundert');
  rule(
    ['DEU'],
    'national|structural_deficit',
    2026,
    0.35,
    'Basic Law article 115. Federal borrowing over nominal GDP before exemptions.',
  );
  rule(
    ['DEU'],
    'national|structural_deficit_regions',
    2026,
    0.35,
    'Article 109 applies a separate borrowing limit to the Länder together.',
  );
  holds(
    report('swe'),
    'From 2027 onwards, the target is to achieve balance over a business cycle',
    'debt anchor of 35% of GDP is a benchmark',
  );
  rule(
    ['SWE'],
    'national|structural_deficit',
    2027,
    0,
    'Swedish framework summary. Balance over the cycle begins in 2027. The earlier surplus target has a different date.',
  );
  rule(
    ['SWE'],
    'national|debt',
    2026,
    35,
    'Swedish framework summary. Debt anchor used as a benchmark.',
  );
  holds(
    report('ind'),
    'limit the General Government Debt to 60 per cent of GDP and the Central Government Debt to 40 per cent of GDP, by 31st March, 2025',
    'limit the Fiscal Deficit upto three per cent of Gross Domestic Product by 31st March, 2021',
  );
  const india =
    'FRBM introduction. The debt target covers both levels of government, the deficit only the centre. The original deadlines were March 2025 and March 2021 respectively.';
  state(['IND'], 2026, india);
  rule(['IND'], 'national|debt', 2026, 60, india);
  rule(['IND'], 'national|deficit', 2026, 3, india);
  holds(report('ken'), 'threshold of 55%', 'threshold of 55 percent');
  const kenya =
    'Senate report. The benchmark concerns debt at present value and differs from the observed debt ratio.';
  state(['KEN'], 2025, kenya);
  rule(['KEN'], 'national|debt', 2025, 55, kenya);
  holds(
    report('nga'),
    '12. Aggregate expenditure ceiling',
    'deficit, not exceeding three per cent of the estimated Gross Domestic Product or any sustainable percentage',
  );
  const nigeria =
    'Fiscal Responsibility Act 2007, section 12. Ordinary deficit margin, subject to legislative discretion and the security exception.';
  state(['NGA'], 2007, nigeria);
  rule(['NGA'], 'national|deficit', 2007, 3, nigeria);
  holds(
    latin('bra'),
    'I - 70% (setenta por cento)',
    'II - 50% (cinquenta por cento)',
    '0,6% a.a.',
    '2,5% a.a.',
  );
  const brazil =
    'Complementary Law 200 article 5. Real spending growth is bounded above and below. Missing the primary target lowers the revenue multiplier to half.';
  state(['BRA'], 2023, brazil);
  for (const [label, pct] of Object.entries({ lowest: 0.6, highest: 2.5, of_revenue_growth: 70 })) {
    check(['BRA'], 'spending_growth_limit', label, 2023, pct / 100, brazil);
  }
  holds(
    report('cemac'),
    'plafond communautaire de 70% du PIB',
    'solde budgétaire de référence est supérieur ou égal à -1,5 % du PIB',
  );
  const regional =
    'CEMAC surveillance report. Separate ceiling on debt and floor for the reference balance. The latter is stored as a positive deficit limit.';
  state(cemac, 2025, regional);
  rule(cemac, 'union|debt', 2025, 70, regional);
  rule(cemac, 'union|deficit', 2025, 1.5, regional);
  holds(
    report('gbr'),
    'the current budget must be in surplus in 2029-30',
    'remain in balance or in surplus from the third year of the rolling forecast periods',
  );
  state(
    ['GBR'],
    2026,
    'Charter 3.6. The rolling third-year condition applies to the current budget after the 2029–30 transition. No constant gross deficit ratio.',
    'no_number',
  );
  holds(
    report('nor'),
    'Handlingsregelen knytter bruken av fondsmidler over tid til forventet realavkastning av SPU',
  );
  state(
    ['NOR'],
    2026,
    'The fiscal guideline is tied to expected real fund returns, without a fixed GDP threshold.',
    'no_number',
  );
  holds(pdf('bank_rules/lca.pdf'), 'across the region to 60 percent by 2035');
  holds(html(raw('bank_rules/atg.html')), 'debt to GDP target of 60 per cent by 2035');
  const islands =
    'Saint Lucia debt strategy and Antigua budget both identify a regional target for 2035. National limits are separate.';
  state(eccu, 2026, islands);
  rule(eccu, 'union|debt', 2026, 60, islands);
  holds(html(raw('residence/public-law.html')), 'SEC. 72001', 'increased by $5,000,000,000,000');
  holds(
    pdf('residence/treasury.pdf'),
    'July 4, 2025 the debt limit was increased to $41,103,995,660,231.06',
  );
  state(
    ['USA'],
    2026,
    'The July 2025 law and Treasury statement give an increase and a ceiling in dollars. They specify no debt to GDP threshold.',
    'no_number',
  );
}
