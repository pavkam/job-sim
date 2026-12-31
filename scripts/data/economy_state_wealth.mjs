// What the state holds abroad in every country, funds that the first script lacks, and countries without a fund.
// state_foreign_assets_share_gdp: bonds, shares, loans and deposits abroad of the general government, over GDP, from the
//   IMF's International Investment Position, as economy_state_funds.mjs saves it: run that one first. Reserves of the
//   central bank are not in it.
// swf_assets_share_gdp: more funds (economy_state_funds.mjs has the first six). Sizes come from the fund itself, or as the
//   US State Department's Investment Climate Statements report them. Where a fund publishes no size, the estimate that the
//   statement quotes is taken and marked estimated. 0 stands only where the statement says flatly that there is no fund.
// Every figure and every "no fund" is found again in the saved page. RESUME=1 uses the saved pages, which are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { readXlsx } from './lib/office.mjs';
import { pdfText } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/funds';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const CSV = ['-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0'];
mkdirSync(RAW + '/ics', { recursive: true });
const get = (name, url, extra = []) => {
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-s', '-f', '-L', '--compressed', '-m', '300', '-A', UA, ...extra, '-o', path, url]);
  }
  return path;
};
const words = (path) => {
  const t = path.endsWith('.pdf') ? pdfText(path) : readFileSync(path, 'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ');
  return t.replace(/&nbsp;|&#160;|&ensp;/g, ' ').replace(/&#8217;|&rsquo;|’/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ');
};
const weo = (code) => {
  const out = new Map();
  for (const l of readFileSync(get('weo_all_' + code + '.csv', 'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/*.' + code + '.A?startPeriod=2022&endPeriod=2026', CSV), 'utf8').split('\n')) {
    const [flow, iso, , , year, value] = l.split(',');
    if (flow?.startsWith('IMF.RES:WEO') && Number(value) > 0) {
      out.set(iso + '|' + year, Number(value));
    }
  }
  return out;
};
const gdp = { usd: weo('NGDPD'), own: weo('NGDP') };

const facts = [];
const checks = [];
const CHK = { checked_by: 'researcher-3', checked_on: READ };
const sig = (x) => Number(x.toPrecision(4));
const pct = (x) => (100 * x).toFixed(x < 0.1 ? 1 : 0) + '%';
const fact = (iso3, indicator, o) => facts.push({ iso3, indicator, category: '', unit: 'share_of_gdp', quality: 'measured', method_id: '', ...o });
const check = (iso3, indicator, o) => checks.push({ iso3, indicator, category: '', second_source_id: '', second_value: '', difference_pct: '', ...CHK, ...o });
const countries = readTable('data/taxonomy/countries.csv');
const known = new Set(countries.map((c) => c.iso3));

// 1. The state's holdings abroad
const PARTS = { P_F3_S13_MV: 'bonds', P_F5_S13_MV: 'shares', O_FL1_S13: 'loans and deposits' };
const held = new Map();
for (const l of readFileSync(RAW + '/iip_slim.csv', 'utf8').trim().split('\n').slice(1)) {
  const [c, entry, i, year, v] = l.split(',');
  if (entry === 'A_P' && v !== '' && PARTS[i] && known.has(c)) {
    const years = held.get(c) ?? new Map();
    years.set(year, { ...years.get(year), [i]: Number(v) });
    held.set(c, years);
  }
}
const abroad = new Map();
for (const [iso3, years] of [...held].sort()) {
  const year = [...years.keys()].sort().reverse().find((y) => Object.keys(years.get(y)).length >= 2 && gdp.usd.has(iso3 + '|' + y));
  if (!year) {
    continue;
  }
  const q = years.get(year);
  const sum = Object.values(q).reduce((a, b) => a + b, 0);
  const v = sum / gdp.usd.get(iso3 + '|' + year);
  const missing = Object.keys(PARTS).filter((k) => q[k] === undefined).map((k) => PARTS[k]);
  abroad.set(iso3, { v, year });
  fact(iso3, 'state_foreign_assets_share_gdp', { value: sig(v), year, source_id: 'imf_iip', locator: 'IMF IIP, assets, ' + iso3 + ', ' + year + ': ' + Object.keys(q).join(' + '), method_id: 'm_state_abroad',
    note: 'End of ' + year + '. ' + Object.entries(q).map(([k, x]) => PARTS[k] + ' ' + (x / 1e9).toFixed(1)).join(', ') + ' billion dollars. ' + (missing.length ? 'Not reported: ' + missing.join(', ') + ', so the whole may be larger. ' : '') + 'A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.' });
  check(iso3, 'state_foreign_assets_share_gdp', { check: 'range', result: v >= 0 && v < 20 ? 'agrees' : 'differs_open', note: 'Between 0 and 20 times GDP.' });
  check(iso3, 'state_foreign_assets_share_gdp', { check: 'second_source', result: 'no_second_source', note: 'Only the country itself reports this, to the IMF. Where it has a fund, the two are compared at the size of the fund.' });
}

// 2. Country statements of the US State Department
const INDEX = 'https://www.state.gov/reports/';
const CODES = { burma: 'MMR', eswatini: 'SWZ', 'cabo-verde': 'CPV', 'cote-divoire': 'CIV', czechia: 'CZE', 'democratic-republic-of-the-congo': 'COD', 'republic-of-the-congo': 'COG', 'federated-states-of-micronesia': 'FSM', 'france-and-monaco': 'FRA', 'the-gambia': 'GMB', 'the-bahamas': 'BHS', 'hong-kong': 'HKG', 'kyrgyz-republic': 'KGZ', laos: 'LAO', macau: 'MAC', moldova: 'MDA', 'north-macedonia': 'MKD', 'south-korea': 'KOR', taiwan: 'TWN', tanzania: 'TZA', turkey: 'TUR', vietnam: 'VNM', 'west-bank-and-gaza': 'PSE', brunei: 'BRN', kosovo: 'XKX', bolivia: 'BOL', venezuela: 'VEN', iran: 'IRN', russia: 'RUS', slovakia: 'SVK' };
const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, 'and').replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
const codes = new Map(countries.map((c) => [plain(c.name), c.iso3]));
const codeOf = (slug) => CODES[slug] ?? codes.get(slug) ?? codes.get(slug.replace(/^the-/, ''));
const index = readFileSync(get('ics_index.html', INDEX + '2025-investment-climate-statements/'), 'utf8');
const slugs = [...new Set([...index.matchAll(/reports\/2025-investment-climate-statements\/([a-z0-9-]+)\//g)].map((m) => m[1]))];
const statement = new Map();
const lost = [];
for (const slug of slugs) {
  const name = 'ics/2025_' + slug + '.html';
  if (!existsSync(RAW + '/' + name)) {
    try {
      get(name, INDEX + '2025-investment-climate-statements/' + slug + '/');
    } catch {
      lost.push(slug); // listed, but the page is gone
      continue;
    }
  }
  const iso3 = codeOf(slug);
  if (!iso3) {
    throw new Error('No country for ' + slug);
  }
  const t = words(RAW + '/' + name);
  // The heading stands in the table of contents first, followed by the next title.
  const at = [...t.matchAll(/Sovereign Wealth Funds? /g)].map((m) => t.slice(m.index + m[0].length, m.index + 1500)).find((s) => !/^(?:Section )?7\b/.test(s));
  statement.set(iso3, { slug, all: t, section: (at ?? '').split(/(?:Section )?7\. State-[Oo]wned/)[0].trim() });
}
const first = readTable('data/facts/economy_state_funds.csv');
const has = new Set(first.filter((r) => r.indicator === 'swf_assets_share_gdp').map((r) => r.iso3));

// 3. Funds with a size. `say` has to stand in the page word for word, and holds the value.
const page = (iso3) => ({ source: 'us_ics_2025', text: statement.get(iso3).all, place: 'section 6, Sovereign Wealth Funds, ' + iso3 });
const OWN = {
  AUS: { source: 'aus_future_fund', text: words(get('ff_sep2026.pdf', 'https://content.futurefund.gov.au/Portfolio-update-period-ending-30-September-2026_05112026.pdf')), place: 'portfolio update at 30 September 2026' },
  KOR: { source: 'kic_assets', text: words(get('kic.html', 'https://www.kic.kr/en/')), place: 'front page' },
  CHN: { source: 'cic_ar_2025', text: words(get('cic_ar2025.html', 'http://www.china-inv.cn/chinainven/Media/2026-12/1003040.shtml')), place: 'release of 14 December 2026' },
  USA: { source: 'apfc_fy26', text: words(get('apfc_fy26.html', 'https://apfc.org/fund-news/fy26-audit-and-budget-proposal/')), place: 'audited statements, 30 June 2026' },
  CAN: { source: 'alberta_heritage', text: words(get('alberta.html', 'https://www.alberta.ca/heritage-savings-trust-fund')), place: 'annual report update' },
  RUS: russia(),
};
// The ministry's table has a column for each month. The last one is November 2026.
function russia() {
  const rows = readXlsx(get('rus_nwf.xlsx', 'https://minfin.gov.ru/common/upload/library/2026/12/main/Dannye_20261201.xlsx'));
  const end = rows.find((r) => r[1] === 'Объем на конец периода');
  const months = rows.find((r) => r[1] === 'Показатель');
  const last = end.findLastIndex((x) => Number(x) > 0);
  const month = new Date(Date.UTC(1899, 11, 30) + Number(months[last]) * 864e5).toISOString().slice(0, 7);
  return { source: 'rus_nwf', text: month + ' ' + Number(end[last]).toFixed(2), place: 'row 2, volume at the end of the period, last month and billion roubles' };
}
const GUESS = 'The fund does not publish its size: this is an estimate of others. The true size may well be half as large or half as large again, which is our own judgement.';
const FUNDS = [
  { iso3: 'AUS', fund: 'Future Fund', say: 'to grow the fund to $289.9 billion', value: 289.9, money: 'own', year: 2026, note: 'Australian dollars, end of September 2026, over the GDP that the IMF expects for 2026.' },
  { iso3: 'KOR', fund: 'Korea Investment Corporation', say: 'KIC manages assets of approximately USD 232.0 billion', value: 232, year: 2025, note: 'It invests for the state and for the central bank, so a part may stand in the reserves too.' },
  { iso3: 'CHN', fund: 'China Investment Corporation', say: 'with net assets of USD 1.56 trillion', value: 1560, year: 2025, note: "Net assets. They also hold the state's stakes in China's own banks and insurers, so much of it is not abroad." },
  { iso3: 'USA', fund: 'Alaska Permanent Fund', say: 'had an audited total Fund balance of $91.9 billion', value: 91.9, year: 2026, note: 'The fund of one state of the USA, set against the GDP of the whole country. Funds of other states are not counted.' },
  { iso3: 'CAN', fund: 'Alberta Heritage Savings Trust Fund', say: 'the fair value of Heritage Fund net assets was $32.0 billion', value: 32, money: 'own', year: 2026, note: 'The fund of one province, in Canadian dollars, set against the GDP of the whole country. The federal state has no fund, says the US State Department, and other provinces have some.' },
  { iso3: 'RUS', fund: 'National Wealth Fund', say: '2026-11 12889.05', value: 12889.05, money: 'own', year: 2026, note: 'Roubles, end of November 2026, over the GDP that the IMF expects for 2026. Of it 9,405 billion is lent or invested, most of it in roubles, and the rest is yuan and gold at the central bank.' },
  { iso3: 'TLS', fund: 'Petroleum Fund', say: 'the value of the fund stood at $18.27 billion', value: 18.27, year: 2024 },
  { iso3: 'TTO', fund: 'Heritage and Stabilisation Fund', say: 'reported a total net asset value of $6.08 billion', value: 6.08, year: 2024 },
  { iso3: 'NZL', fund: 'New Zealand Superannuation Fund', say: 'Worth NZ$77 billion', value: 77, money: 'own', year: 2024, note: 'New Zealand dollars. It saves for the pensions of the state.' },
  { iso3: 'ISR', fund: "Israel Citizens' Fund", say: 'The fund held $2.05 billion as of January 2025', value: 2.05, year: 2025, abroad: 'By law, the funds can only be invested in assets outside Israel' },
  { iso3: 'PAN', fund: 'Panama Savings Fund', say: 'net assets of $1.54 billion', value: 1.54, year: 2024 },
  { iso3: 'PER', fund: 'Fiscal Stabilization Fund', say: 'partially recovered to $3.2 billion as of June 2024', value: 3.2, year: 2024 },
  { iso3: 'OMN', fund: 'Oman Investment Authority', say: 'OIA held combined assets totaling $51 billion', value: 51, year: 2023 },
  { iso3: 'RWA', fund: 'Agaciro Development Fund', say: 'the fund managed assets worth $331.5 million', value: 0.3315, year: 2023, note: 'It invests mainly in Rwanda.' },
  { iso3: 'MRT', fund: 'National Hydrocarbon Revenue Fund', say: 'the FNRH held approximately $220 million in assets', value: 0.22, year: 2024 },
  { iso3: 'UGA', fund: 'Petroleum Fund', say: 'the PF had a balance of $67 million', value: 0.067, year: 2023 },
  { iso3: 'AGO', fund: 'Angolan Sovereign Wealth Fund', say: 'the FSDEA reported total assets of $2.8 billion', value: 2.8, year: 2022 },
  { iso3: 'KWT', fund: 'Kuwait Investment Authority', say: 'with assets estimated at more than $1 trillion as of February 2025', value: 1000, year: 2025, guess: 'By law the fund may not say how much it has.' },
  { iso3: 'QAT', fund: 'Qatar Investment Authority', say: 'estimates their assets under management to be $526 billion', value: 526, year: 2025, guess: '' },
  { iso3: 'ARE', fund: 'Abu Dhabi Investment Authority and Mubadala', say: 'is the largest with assets of approximately $1.1 trillion', also: 'has an estimated $302 billion in total assets', value: 1402, year: 2025, guess: 'Two funds of Abu Dhabi together, 1,100 and 302 billion dollars; a third one is left out.' },
  { iso3: 'SGP', fund: 'GIC', say: 'some industry observers estimate its managed assets may exceed $700 billion', value: 700, year: 2025, guess: "Only GIC, which invests the state's money abroad. Temasek, the state's holding company, and the central bank come on top.", abroad: 'GIC does not invest domestically' },
  { iso3: 'BRN', fund: 'Brunei Investment Agency', say: 'are estimated to range between $35 billion and $75 billion', value: 55, year: 2025, guess: 'The middle of the range from 35 to 75 billion dollars.' },
  { iso3: 'LBY', fund: 'Libya Investment Authority', say: 'estimated LIA assets to total $71.5 billion', value: 71.5, year: 2024, guess: 'By the UN Panel of Experts. Much of it is frozen under UN sanctions.' },
];
for (const f of FUNDS) {
  const p = OWN[f.iso3] ?? page(f.iso3);
  for (const quote of [f.say, f.also, f.abroad]) {
    if (quote && !p.text.includes(quote)) {
      throw new Error(f.iso3 + ': the page no longer says: ' + quote);
    }
  }
  const g = gdp[f.money ?? 'usd'].get(f.iso3 + '|' + f.year);
  if (!g || has.has(f.iso3)) {
    throw new Error(f.iso3 + ': no GDP, or a fund already');
  }
  const v = (f.value * 1e9) / g;
  has.add(f.iso3);
  const guess = f.guess !== undefined;
  fact(f.iso3, 'swf_assets_share_gdp', { value: sig(v), year: f.year, source_id: p.source, locator: p.place + ': "' + f.say + '"' + (f.also ? ' and "' + f.also + '"' : ''), quality: guess ? 'estimated' : 'measured', method_id: guess ? 'm_swf_outside_estimate' : 'm_swf_share_gdp',
    note: [f.fund + '.', f.note, f.guess, guess ? GUESS : '', !guess && p.source === 'us_ics_2025' ? 'As the US State Department reports it.' : ''].filter(Boolean).join(' ') });
  if (f.abroad) {
    fact(f.iso3, 'swf_abroad_share', { value: 1, unit: 'share', year: f.year, source_id: p.source, locator: p.place + ': "' + f.abroad + '"', note: f.fund + '.' });
    check(f.iso3, 'swf_abroad_share', { check: 'source_reread', result: 'no_second_source', note: 'Found again word for word in the saved page.' });
  }
  const s = abroad.get(f.iso3);
  if (s) {
    const d = (s.v / v - 1) * 100;
    check(f.iso3, 'swf_assets_share_gdp', { check: 'second_source', second_source_id: 'imf_iip', second_value: sig(s.v), second_year: s.year, difference_pct: +d.toFixed(1), result: Math.abs(d) <= 15 ? 'agrees' : 'differs_explained', note: 'The IMF has the state holding ' + pct(s.v) + ' of GDP abroad. ' + (Math.abs(d) <= 15 ? 'Close to the fund.' : s.v < v ? 'Less than the fund: money invested at home is not in it, nor is a fund that the country counts outside the state.' : 'More than the fund: the state holds more abroad than this fund.') });
  } else {
    check(f.iso3, 'swf_assets_share_gdp', { check: 'second_source', result: 'no_second_source', note: 'The country does not tell the IMF what its state holds abroad.' });
  }
}

// 4. No fund, said flatly: the first sentence denies it, and nothing after it takes it back.
const NO = /^(?:[^.]{0,60}\b(?:does not|do not) (?:currently )?(?:have|maintain|operate)|[^.]{0,60}\b(?:has|maintains) no(?: official)?|There (?:is|are) no|Neither [^.]{0,80} maintains) (?:an? )?sovereign wealth funds?(?: \(SWFs?\))?(?: or (?:an )?asset management bureau| or similar entity)?(?: in [A-Z][a-z]+)?\.\s*/i;
const DOUBT = /\b(?:but|however|although|fund|funds|trust|reserve|holding|corporation)\b/i;
const none = [];
const doubtful = [];
for (const [iso3, s] of [...statement].sort()) {
  const m = s.section.match(NO);
  if (!m || has.has(iso3)) {
    continue;
  }
  if (DOUBT.test(s.section.slice(m[0].length))) {
    doubtful.push(iso3);
    continue;
  }
  none.push(iso3);
  fact(iso3, 'swf_assets_share_gdp', { value: 0, year: 2025, source_id: 'us_ics_2025', locator: 'section 6, Sovereign Wealth Funds, ' + iso3 + ': "' + m[0].trim() + '"', note: 'The state has no such fund. It can hold money abroad in other ways, for pensions for example.' });
  const a = abroad.get(iso3);
  check(iso3, 'swf_assets_share_gdp', a ? { check: 'second_source', second_source_id: 'imf_iip', second_value: sig(a.v), second_year: a.year, result: a.v < 0.05 ? 'agrees' : 'differs_explained', note: 'The IMF has the state holding ' + pct(a.v) + ' of GDP abroad' + (a.v < 0.05 ? ', which fits.' : ': money that it holds in another form, such as pension reserves, loans or deposits. The figure does not say which.') } : { check: 'second_source', result: 'no_second_source', note: 'The country does not tell the IMF what its state holds abroad.' });
}

const out = (kind, head, rows) => writeFileSync('data/' + kind + '/economy_state_wealth.csv', toCsv(head, rows));
out('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
out('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'], checks);
const src = (source_id, title, publisher, url, licence) => ({ source_id, title, publisher, url, accessed: READ, licence });
out('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  src('us_ics_2025', 'Investment Climate Statements 2025, section on sovereign wealth funds of each country', 'U.S. Department of State', INDEX + '2025-investment-climate-statements/', 'Public domain (work of the US government)'),
  src('aus_future_fund', 'Portfolio update at 30 September 2026', 'Future Fund, Australia', 'https://content.futurefund.gov.au/Portfolio-update-period-ending-30-September-2026_05112026.pdf', 'quoted for a single figure; its site allows copies in unaltered form, but not passing them on'),
  src('kic_assets', 'Assets under management at the end of 2025', 'Korea Investment Corporation', 'https://www.kic.kr/en/', 'quoted for a single figure; the fund keeps the copyright'),
  src('cic_ar_2025', 'Release on the Annual Report 2025', 'China Investment Corporation', 'http://www.china-inv.cn/chinainven/Media/2026-12/1003040.shtml', 'quoted for a single figure; the fund keeps the copyright'),
  src('apfc_fy26', 'Audit of the financial year 2026', 'Alaska Permanent Fund Corporation', 'https://apfc.org/fund-news/fy26-audit-and-budget-proposal/', 'quoted for a single figure; no terms found on its site'),
  src('alberta_heritage', 'Heritage Savings Trust Fund', 'Government of Alberta', 'https://www.alberta.ca/heritage-savings-trust-fund', 'quoted for a single figure; its site allows copies for non-commercial use with the source named'),
  src('rus_nwf', 'National Wealth Fund, flows and results by month, to November 2026 (in Russian)', 'Ministry of Finance of the Russian Federation', 'https://minfin.gov.ru/ru/perfomance/nationalwealthfund/statistics', 'quoted for a single figure; the ministry puts its site under CC BY 4.0'),
]);
out('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_state_abroad', title: 'What the state owns abroad', explanation: 'Each country tells the IMF once a year what its residents own abroad and who among them owns it. We add up what belongs to the state: bonds, shares, and loans and deposits in other countries, at their value at the end of the year, and divide by GDP. It shows how far a state can live on savings abroad. Where the state has a fund abroad, the fund is in this number too, so the two must not be added: for Norway the fund alone is 386% of GDP and this number 423%.\n\nThe reserves of the central bank are counted apart. Some countries count their fund outside the state, as China does with its investment company, so a small number here does not prove that there is no fund.', formula: '(bonds + shares + loans and deposits abroad of the general government) / GDP', inputs: 'state_foreign_assets_share_gdp' },
  { method_id: 'm_swf_outside_estimate', title: 'The size of a fund that keeps it secret', explanation: "Some states do not say how large their fund is. We take the estimate that the US State Department quotes in its yearly report on the country, mostly from institutes that follow such funds, and divide it by GDP.\n\nNobody outside can check these figures. We take the true size to lie between half and one and a half times the estimate, which is our own judgement.", formula: 'estimated fund value / GDP', inputs: 'swf_assets_share_gdp' },
]);
console.log('abroad', abroad.size, '| funds', FUNDS.map((f) => f.iso3 + ' ' + facts.find((x) => x.iso3 === f.iso3 && x.indicator === 'swf_assets_share_gdp').value).join(', '), '\nnone', none.length, none.join(' '), '\nsaid with a but', doubtful.join(' '), '\npages gone', lost.join(' '));
await save();
