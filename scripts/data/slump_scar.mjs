// What a long slump leaves behind: fewer machines when investment falls, and what studies say about the rest.
// (1) Capital: for each country the net capital stock over GDP (rnna / rgdpna, both in 2021 national prices) and the share of the stock that
//     wears out each year (delta), Penn World Table 11.0, newest year. Second source for EU countries: Eurostat net fixed assets (nama_10_nfa_st,
//     N11N, all industries, current replacement cost) over GDP (nama_10_gdp, B1GQ, current prices).
// (2) Studies, quoted from their text: Ball (2014), Blanchard, Cerutti and Summers (2015), Furlanetto et al. (2021), Yagan (2019).
// Usage: node scripts/data/slump_scar.mjs. RESUME=1 reuses the downloads in data/raw/scar.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { localFile } from './lib/releases.mjs';
import { quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-29';
const WHO = 'researcher-2';
const UA = 'Mozilla/5.0 (data research)';
const RAW = 'data/raw/scar/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '600', '-A', UA, '-o', RAW + file, url]);
  }
  return RAW + file;
};
const pdf = (url, file) => execFileSync('pdftotext', ['-q', fetchTo(url, file), '-']).toString().replace(/\s+/g, ' ');
const must = (t, who, s) => {
  if (!t.includes(s)) {
    throw new Error(who + ' does not say: ' + s);
  }
  return s;
};
const r4 = (x) => Number(x.toFixed(4));

// ---- Penn World Table, read from the xlsx as XML (no code in it runs)
// https://dataverse.nl/api/access/datafile/554105
const XLSX = localFile('pwt11');
const unzip = (part) => execFileSync('unzip', ['-p', XLSX, part], { maxBuffer: 1 << 30 }).toString();
const strings = [...unzip('xl/sharedStrings.xml').matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => [...m[1].matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map((t) => t[1]).join(''));
const rid = /<sheet name="Data"[^>]*r:id="([^"]+)"/.exec(unzip('xl/workbook.xml'))[1];
const target = /Target="([^"]+)"/.exec(new RegExp('<Relationship [^>]*Id="' + rid + '"[^>]*>').exec(unzip('xl/_rels/workbook.xml.rels'))[0])[1].replace(/^\/?xl\//, '');
const rows = {};
for (const c of unzip('xl/' + target).matchAll(/<c r="([A-Z]+)(\d+)"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
  const v = /<v>([^<]*)<\/v>/.exec(c[4] ?? '')?.[1];
  if (v !== undefined) {
    (rows[c[2]] ??= {})[c[1]] = /t="s"/.test(c[3]) ? strings[Number(v)] : v;
  }
}
const head = Object.fromEntries(Object.entries(rows[1]).map(([col, name]) => [name, col]));
for (const k of ['countrycode', 'year', 'rnna', 'rgdpna', 'delta']) {
  if (!head[k]) {
    throw new Error('PWT has no column ' + k);
  }
}
const pwt = {};
for (const [n, r] of Object.entries(rows)) {
  if (n === '1') {
    continue;
  }
  const iso = r[head.countrycode];
  const y = Number(r[head.year]);
  const k = Number(r[head.rnna]);
  const yy = Number(r[head.rgdpna]);
  const d = Number(r[head.delta]);
  if (k > 0 && yy > 0 && d > 0 && !(pwt[iso]?.year > y)) {
    pwt[iso] = { year: y, ky: k / yy, delta: d };
  }
}

// ---- Eurostat, the second source
const es = (code, q, file) => JSON.parse(readFileSync(fetchTo('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/' + code + '?format=JSON&lang=EN&' + q, file), 'utf8'));
const flat = (j) => {
  const ids = j.id;
  const out = {};
  const sizes = ids.map((d) => j.size[ids.indexOf(d)]);
  const geoPos = ids.indexOf('geo');
  const timePos = ids.indexOf('time');
  const geoOf = Object.fromEntries(Object.entries(j.dimension.geo.category.index).map(([k, i]) => [i, k]));
  const timeOf = Object.fromEntries(Object.entries(j.dimension.time.category.index).map(([k, i]) => [i, k]));
  for (const [flatIdx, v] of Object.entries(j.value)) {
    let rest = Number(flatIdx);
    const pos = [];
    for (let i = ids.length - 1; i >= 0; i--) {
      pos[i] = rest % sizes[i];
      rest = Math.floor(rest / sizes[i]);
    }
    ((out[geoOf[pos[geoPos]]] ??= {})[timeOf[pos[timePos]]] = v);
  }
  return out;
};
const nfa = flat(es('nama_10_nfa_st', 'asset10=N11N&unit=CRC_MNAC&nace_r2=TOTAL&sinceTimePeriod=2015', 'eurostat_nama_10_nfa_st.json'));
const gdp = flat(es('nama_10_gdp', 'na_item=B1GQ&unit=CP_MNAC&sinceTimePeriod=2015', 'eurostat_nama_10_gdp.json'));
const EU2 = { AT: 'AUT', BE: 'BEL', BG: 'BGR', CY: 'CYP', CZ: 'CZE', DE: 'DEU', DK: 'DNK', EE: 'EST', EL: 'GRC', ES: 'ESP', FI: 'FIN', FR: 'FRA', HR: 'HRV', HU: 'HUN', IE: 'IRL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', MT: 'MLT', NL: 'NLD', PL: 'POL', PT: 'PRT', RO: 'ROU', SE: 'SWE', SI: 'SVN', SK: 'SVK', NO: 'NOR', CH: 'CHE', IS: 'ISL' };

const facts = [];
const checks = [];
for (const [iso, p] of Object.entries(pwt).sort()) {
  facts.push([iso, 'capital_output_ratio', '', r4(p.ky), 'ratio', p.year, 'pwt_110', 'Penn World Table 11.0, rnna / rgdpna, ' + p.year, 'modelled', 'm_capital_output_ratio', 'Machines, buildings and roads, net of wear, as years of GDP']);
  facts.push([iso, 'depreciation_rate', '', r4(p.delta), 'share', p.year, 'pwt_110', 'Penn World Table 11.0, delta, ' + p.year, 'modelled', '', 'Share of the capital stock that wears out in a year, from the mix of assets']);
  checks.push([iso, 'depreciation_rate', '', 'range', '', '', '', p.delta > 0.01 && p.delta < 0.15 ? 'agrees' : 'differs_open', WHO, READ, 'Between 1% and 15% a year. No second source: PWT derives it from the asset mix']);
  const e2 = Object.keys(EU2).find((k) => EU2[k] === iso);
  const years = e2 ? Object.keys(nfa[e2] ?? {}).filter((y) => gdp[e2]?.[y]).sort() : [];
  if (years.length) {
    const y = years.at(-1);
    const v = nfa[e2][y] / gdp[e2][y];
    const diff = ((v - p.ky) / p.ky) * 100;
    checks.push([iso, 'capital_output_ratio', '', 'second_source', 'eurostat_nfa', r4(v), diff.toFixed(1), Math.abs(diff) <= 20 ? 'agrees' : 'differs_explained', WHO, READ,
      'Eurostat net fixed assets of the whole economy (N11N, current replacement cost) over GDP at current prices, ' + y + '. ' + (Math.abs(diff) <= 20 ? 'Within 20%.' : 'More than 20% apart. PWT builds every stock the same way, from investment since 1950 with its own wear rates by asset; national accounts use their own service lives and benchmarks and give smaller stocks in most of Europe. A smaller stock means a slump shrinks it by a larger part. We keep PWT, so that countries are measured alike.'), y]);
  } else {
    const inRange = p.ky > 0.5 && p.ky < 10;
    const collapsed = ['UKR', 'VEN', 'YEM'].includes(iso);
    checks.push([iso, 'capital_output_ratio', '', 'range', '', '', '', inRange ? 'agrees' : collapsed ? 'differs_explained' : 'differs_open', WHO, READ,
      (inRange ? 'Between 0.5 and 10 years of GDP.' : collapsed ? 'Outside 0.5 to 10 years of GDP: output collapsed after war or crisis, and PWT does not write off what was destroyed. Use with care.' : 'Outside 0.5 to 10 years of GDP, and we do not know why. Use with care.') + ' No second source outside Europe that we may read without a key']);
  }
}

// ---- studies
const ball = pdf('https://www.nber.org/papers/w20185.pdf', 'ball_2014.pdf');
const B1 = must(ball, 'Ball 2014', 'shortfalls of actual output from pre-recession trends have reduced potential output almost one-for-one');
const B2 = must(ball, 'Ball 2014', 'the average loss, weighted by economy size, is 8.4%');
const bcs = pdf('https://www.piie.com/sites/default/files/documents/wp15-19.pdf', 'bcs_2015.pdf');
const C1 = must(bcs, 'Blanchard, Cerutti and Summers', 'a high proportion of recessions, about two-thirds, are followed by lower output relative to the pre-recession trend even after the economy has recovered');
const C2 = must(bcs, 'Blanchard, Cerutti and Summers', 'It is likely that, in many cases, the correlation between recessions and subsequent poor economic performance reflects reverse causality');
const fur = pdf('https://www.federalreserve.gov/econres/feds/files/2021059pap.pdf', 'furlanetto_2021.pdf');
const F1 = must(fur, 'Furlanetto et al.', 'Recessions driven by permanent demand shocks lead to a permanent decline in employment and investment, while output per worker is largely unaffected');
const yag = pdf('https://eml.berkeley.edu/~yagan/Hysteresis.pdf', 'yagan_2019.pdf');
const Y1 = must(yag, 'Yagan', 'a 1 percentage point higher Great Recession local shock caused the average working-age American to be 0.39 percentage points less likely to be employed in 2015');
const Y2 = must(yag, 'Yagan', 'typically involved a layoff');

const effects = [
  ['output_scar_share', 'output_gap', 'lasting_output_loss', 'share', 0.5, 0, 1, 'share of the output a slump costs that is still missing six or more years later, all ways together', 72, 'HIC', 'ball_2014|bcs_2015', 'Ball 2014 abstract; Blanchard, Cerutti and Summers 2015, introduction', 'low',
    'For checking a run, not a rule: capital, early exits and lost pay should add up to it. Studies disagree. Ball: "' + B1 + '"; "' + B2 + '". Blanchard, Cerutti and Summers: "' + C1 + '", but "' + C2 + '": growth that was already slowing causes both. 1 is Ball; 0 is reverse causality only.'],
  ['productivity_scar', 'output_gap', 'output_per_worker', 'share', 0, 0, 0.3, 'share of the output a slump costs that is lost for good as lower output per worker, beyond fewer machines and fewer workers', 72, 'WLD', 'furlanetto_2021|bcs_2015', 'Furlanetto, Lepetit, Robstad, Rubio-Ramirez and Ulvedal, FEDS 2021-059, abstract', 'low',
    'Furlanetto et al.: "' + F1 + '". So the lasting loss goes through work and investment, which the model already has. The high is our judgement for those who find lower productivity growth after crises (Blanchard, Cerutti and Summers: in about half of the cases growth itself is lower).'],
  ['employment_scar', 'local_unemployment_shock', 'employment_rate', 'points', -0.39, -0.3, -0.59, 'points less of the working-age population at work six years later, per point of extra unemployment in the slump', 72, 'USA', 'yagan_2019', 'Yagan, JPE 2019, abstract and section on the main estimate', 'medium',
    'Yagan: "' + Y1 + '" (one standard error 0.1, so 0.59 is two above; 0.30 his lower reading). It "' + Y2 + '": these are the people early_retirement, disabled_after_job_loss, exit_workforce and long unemployment already move, so it checks the run and is not added.'],
];
const METHOD = [
  ['m_capital_output_ratio', 'How many years of output the capital stock is worth', 'The Penn World Table values each country\'s machines, buildings, roads and other equipment, net of wear, and its GDP at the same prices. We divide one by the other.', 'capital_output_ratio = rnna / rgdpna', 'rnna|rgdpna'],
  ['m_capital_scar', 'Fewer machines after a slump',
    'Each year a share of the capital stock wears out (depreciation_rate) and investment adds to it. When companies invest less in a slump, the stock ends up smaller and stays smaller for years after investment comes back. Output then falls by the stock\'s shortfall times the part of income that goes to capital, one minus labour_share.\n\nWhat else is already counted\nPeople who leave work for good (early_retirement and disabled_after_job_loss) and pay lost after a layoff (lasting_pay_loss) are the other lasting losses. Nothing is added for lower output per worker (productivity_scar is 0), because the best study we found sees none.',
    'capital_next = (1 - depreciation_rate) x capital + investment; capital_start = capital_output_ratio x gdp_start; output_scar = (1 - labour_share) x (capital / capital_path - 1)',
    'capital_output_ratio|depreciation_rate|labour_share|investment|productivity_scar'],
];
const TEX = [
  ['m_capital_output_ratio', '\\text{capital output ratio} = \\frac{\\text{rnna}}{\\text{rgdpna}}', 'rnna: capital stock at constant 2021 national prices; rgdpna: real GDP at constant 2021 national prices (Penn World Table)'],
  ['m_capital_scar', '\\text{capital next} = (1 - \\text{depreciation rate}) \\times \\text{capital} + \\text{investment}; \\quad \\text{capital start} = \\text{capital output ratio} \\times \\text{gdp start}; \\quad \\text{output scar} = (1 - \\text{labour share}) \\left(\\frac{\\text{capital}}{\\text{capital path}} - 1\\right)', 'capital path: the stock without the slump'],
];
const SOURCES = [
  ['pwt_110', 'Penn World Table version 11.0 (Feenstra, Inklaar and Timmer)', 'Groningen Growth and Development Centre, University of Groningen', 'https://doi.org/10.34894/FABVLR', 'CC BY 4.0'],
  ['eurostat_nfa', 'Fixed assets by industry and by asset, stocks, and GDP and its main parts', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_nfa_st/default/table', 'CC BY 4.0'],
  ['ball_2014', 'Long-term damage from the Great Recession in OECD countries. L. Ball, NBER Working Paper 20185 (2014)', 'National Bureau of Economic Research', 'https://www.nber.org/papers/w20185', 'quoted for findings; the author keeps all rights'],
  ['bcs_2015', 'Inflation and activity: two explorations and their monetary policy implications. O. Blanchard, E. Cerutti and L. Summers, PIIE Working Paper 15-19 (2015)', 'Peterson Institute for International Economics', 'https://www.piie.com/publications/working-papers/inflation-and-activity-two-explorations-and-their-monetary-policy', 'quoted for findings; the authors keep all rights'],
  ['furlanetto_2021', 'Estimating hysteresis effects. F. Furlanetto, A. Lepetit, Ø. Robstad, J. Rubio-Ramírez and P. Ulvedal, FEDS 2021-059; AEJ: Macroeconomics 17 (2025)', 'Board of Governors of the Federal Reserve System', 'https://www.federalreserve.gov/econres/feds/estimating-hysteresis-effects.htm', 'public domain (US government work)'],
  ['yagan_2019', 'Employment hysteresis from the Great Recession. D. Yagan, Journal of Political Economy 127 (2019)', 'University of Chicago Press; author copy', 'https://eml.berkeley.edu/~yagan/Hysteresis.pdf', 'quoted for findings; the author keeps all rights'],
];
const csv = (h, list) => h + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/effects/slump_scar.csv', csv('effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note', effects));
writeFileSync('data/facts/economy_slump_scar.csv', csv('iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts));
writeFileSync('data/checks/economy_slump_scar.csv', csv('iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year', checks.map((c) => (c.length === 11 ? [...c, ''] : c))));
writeFileSync('data/methods/slump_scar.csv', csv('method_id,title,explanation,formula,inputs', METHOD));
writeFileSync('data/sources/slump_scar.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
// A formula that someone has since written in symbols stays as it is: only a missing one is added.
const formulas = readFileSync('data/formulas/methods.csv', 'utf8').split('\n').filter(Boolean);
const have = new Set(formulas.map((l) => l.split(',')[0]));
writeFileSync('data/formulas/methods.csv', [...formulas, ...TEX.filter((t) => !have.has(t[0])).map((t) => t.map(quote).join(','))].join('\n') + '\n');
console.log(JSON.stringify({ countries: Object.keys(pwt).length, sample: ['USA', 'DEU', 'JPN', 'IND', 'NGA', 'GRC'].map((i) => [i, pwt[i]]) }));
await save();
