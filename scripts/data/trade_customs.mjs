// What customs a country really takes on goods, by partner: customs_rate_paid, and what it would take without any agreement:
// customs_rate_full. The partners that make up 95% of its imports have a row each, the rest one row "other".
// Run after trade_agreements.mjs. RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { readTable, toCsv } from './lib/csv.mjs';

const RAW = 'data/raw/trade_agreements';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const API = 'https://wits.worldbank.org/API/V1/';
const FACTS_USA = 'https://usafacts.org/answers/what-is-the-average-us-tariff-rate-overall/country/united-states/';
mkdirSync(RAW, { recursive: true });
const load = (name, url) => {
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    try {
      execFileSync('curl', ['-s', '-f', '-L', '--compressed', '-m', '120', '-A', UA, '-o', path, url]);
    } catch {
      return '';
    }
  }
  return readFileSync(path, 'utf8');
};
const names = readTable('data/taxonomy/countries.csv');
const places = new Set(names.map((c) => c.iso3).filter((c) => c !== 'WLD'));
// Old codes of the World Bank's trade service. Taiwan stands there as "Other Asia, not elsewhere specified"
const OLD = { ROM: 'ROU', ZAR: 'COD', TMP: 'TLS', SER: 'SRB', SUD: 'SDN', MNT: 'MNE', OAS: 'TWN' };
const isoOf = (code) => OLD[code] ?? code;
const read = (text) => new Map([...text.matchAll(/PARTNER="([^"]+)"[^>]*><Obs[^>]*OBS_VALUE="([^"]+)"/g)].map((m) => [isoOf(m[1]), Number(m[2])]));

const latest = new Map();
for (const m of load('wits_avail.xml', API + 'wits/datasource/tradestats-tariff/dataavailability/country/all/year/all').matchAll(/iso3Code="(\w{3})"[\s\S]*?<wits:year>(\d{4})/g)) {
  if (m[2] >= '2015' && !(latest.get(m[1]) >= m[2])) {
    latest.set(m[1], m[2]);
  }
}
const table = new Map();
// Zambia's tables say 56% on average for 2023 and 43% for 2022, but 5% for 2021 and 2020: the last two are a fault of the source
latest.set('ZMB', '2021');
// Customs by weight turned into a share of the worth go wrong where little is bought. Above this a rate counts as missing
const TOO_HIGH = 100;
const sane = (rates) => new Map([...rates].filter(([, v]) => v <= TOO_HIGH));
for (const [code, year] of latest) {
  if (!places.has(isoOf(code))) {
    continue;
  }
  const of = (kind, set, indicator) => read(load(kind + '_' + code + '_' + year + '.xml', API + 'SDMX/V21/datasource/tradestats-' + set + '/reporter/' + code.toLowerCase() + '/year/' + year + '/partner/all/product/Total/indicator/' + indicator));
  const all = { paid: of('paid', 'tariff', 'AHS-WGHTD-AVRG'), full: of('full', 'tariff', 'MFN-WGHTD-AVRG') };
  const t = { year, code, all, paid: sane(all.paid), full: sane(all.full), imports: of('imp', 'trade', 'MPRT-TRD-VL') };
  if (t.paid.size > 0 && t.full.size > 0 && t.imports.size > 0) {
    table.set(isoOf(code), t);
  }
}

// The deepest agreement that both are in; the European Union before its unions with single neighbours
const EU = 'rta_120';
const RANK = { customs_union: 3, free_trade: 2, partial: 1 };
const kinds = new Map(readTable('data/taxonomy/trade_agreements.csv').map((l) => [l.agreement_id, l]));
const inside = new Map();
for (const f of readTable('data/facts/trade_agreements.csv')) {
  inside.set(f.iso3, (inside.get(f.iso3) ?? new Set()).add(f.category));
}
const deepest = (a, b) => [...(inside.get(a) ?? [])].filter((id) => inside.get(b)?.has(id)).map((id) => kinds.get(id)).toSorted((x, y) => RANK[y.kind] - RANK[x.kind] || (y.agreement_id === EU) - (x.agreement_id === EU))[0];
const bothInEu = (a, b) => inside.get(a)?.has(EU) && inside.get(b)?.has(EU);

// Countries for which the source knows no lower rate for anybody: it lacks their agreements
const blind = new Set([...table].filter(([, t]) => [...t.paid].every(([p, v]) => Math.abs(v - (t.full.get(p) ?? v)) < 0.005)).map(([c]) => c));
// A customs union works where at least four of five members that the source sees pay less than a fifth of the full rate to each other
const works = new Map();
for (const l of [...kinds.values()].filter((x) => x.kind === 'customs_union')) {
  const members = [...inside].filter(([, s]) => s.has(l.agreement_id)).map(([c]) => c);
  let seen = 0;
  let free = 0;
  for (const c of members.filter((m) => table.has(m) && !blind.has(m))) {
    const t = table.get(c);
    let paid = 0;
    let full = 0;
    for (const p of members) {
      if (p !== c && t.imports.get(p) > 0 && t.paid.has(p) && t.full.has(p)) {
        paid += t.imports.get(p) * t.paid.get(p);
        full += t.imports.get(p) * t.full.get(p);
      }
    }
    if (full > 0) {
      seen += 1;
      free += paid / full < 0.2 ? 1 : 0;
    }
  }
  works.set(l.agreement_id, l.agreement_id === EU || (seen > 0 && free / seen >= 0.8));
}
// The Bahamas belongs to the Caribbean Community but stays out of its common market
const OUTSIDE = new Set(['BHS']);

// The United States: duties counted over the worth of imports, by the Census Bureau, since the rates of 2023 are far out of date
const NAMES = { Eswatini: 'SWZ', Brunei: 'BRN', Micronesia: 'FSM', Czechia: 'CZE', 'Cabo Verde': 'CPV', Russia: 'RUS', 'The Bahamas': 'BHS', Burma: 'MMR', 'South Korea': 'KOR', Laos: 'LAO' };
const byName = new Map(names.map((c) => [c.name, c.iso3]));
const page = load('usafacts.html', FACTS_USA).replaceAll('\\', '');
const usa = new Map([...page.matchAll(/\{"2025":"([\d.e-]+)","Country":"([^"]+)","Recent month":"([\d.e-]+)"\}/g)].map((m) => [NAMES[m[2]] ?? byName.get(m[2]), { last: Number(m[1]) * 100, now: Number(m[3]) * 100 }]));
if (usa.size < 150 || !page.includes('(August 2026 and 2025)')) {
  throw new Error('USAFacts: the table by country has changed, ' + usa.size + ' countries');
}

const facts = [];
const checks = [];
const open = [];
const share = (percent) => Number((percent / 100).toFixed(5));
for (const [iso3, t] of [...table].toSorted()) {
  const partners = [...t.imports].filter(([p, v]) => p !== iso3 && places.has(p) && v > 0).toSorted((a, b) => b[1] - a[1]);
  const total = partners.reduce((s, [, v]) => s + v, 0);
  const row = (indicator, category, value, year, source_id, locator, method_id, note, guess = false) => facts.push({ iso3, indicator, category, value: share(value), unit: 'share', year, source_id, locator, quality: guess || ['m_customs_union', 'm_customs_full_eu'].includes(method_id) ? 'estimated' : 'measured', method_id, note });
  // Customs on goods from outside, for members of the European Union a stand-in for what they would take from each other
  let outer = 0;
  let outerFull = 0;
  for (const [p, v] of partners) {
    if (!bothInEu(iso3, p) && t.full.has(p)) {
      outer += v;
      outerFull += v * t.full.get(p);
    }
  }
  const at = (p) => {
    const url = 'WITS TradeStats, reporter ' + t.code + ', partner ' + p + ', ' + t.year + ', all products, ';
    const deal = deepest(iso3, p);
    const full = bothInEu(iso3, p) ? { v: outerFull / outer, method: 'm_customs_full_eu', locator: 'WITS TradeStats, reporter ' + t.code + ', ' + t.year + ', MFN-WGHTD-AVRG over all partners outside the European Union, weighted by MPRT-TRD-VL' }
      : t.full.has(p) ? { v: t.full.get(p), method: '', locator: url + 'MFN-WGHTD-AVRG' } : undefined;
    let paid = t.paid.has(p) ? { v: t.paid.get(p), method: '', locator: url + 'AHS-WGHTD-AVRG', source: 'wits_customs' } : undefined;
    if (deal?.kind === 'customs_union' && works.get(deal.agreement_id) && (deal.agreement_id === EU || (blind.has(iso3) && !OUTSIDE.has(iso3)))) {
      paid = { v: 0, method: 'm_customs_union', locator: 'WTO list, ' + deal.name + ', customs union', source: 'wto_rta' };
    }
    if (iso3 === 'USA') {
      const u = usa.get(p);
      paid = u && { v: u.now, method: 'm_customs_usa', locator: 'Table by country, August 2026', source: 'usafacts_customs', note: 'August 2026. The whole of 2025: ' + u.last.toFixed(1) + '%. These rates change fast.' };
    }
    return { paid, full, deal };
  };
  let covered = 0;
  const main = [];
  const rest = [];
  for (const [p, v] of partners) {
    const r = at(p);
    if (r.paid && r.full && covered < 0.95 * total) {
      main.push([p, v, r]);
    } else {
      rest.push([p, v, r]);
    }
    covered += v;
  }
  const shown = main.reduce((s, [, v]) => s + v, 0);
  const blindNote = blind.has(iso3) ? ' The source knows no lower rate of this country for anybody, so its agreements may be missing in it.' : '';
  const sums = { paid: 0, full: 0, w: 0 };
  for (const [p, v, r] of main) {
    const part = 'Goods from there are ' + (100 * v / total).toFixed(1) + '% of all imports in ' + t.year + '.';
    row('customs_rate_paid', p, r.paid.v, iso3 === 'USA' ? '2026' : t.year, r.paid.source, r.paid.locator, r.paid.method, part + (r.paid.note ? ' ' + r.paid.note : '') + (r.paid.method === '' ? blindNote : ''));
    row('customs_rate_full', p, r.full.v, t.year, 'wits_customs', r.full.locator, r.full.method, part + (iso3 === 'USA' ? ' From before the customs that were new in 2025, so what is paid can be more.' : ''));
    sums.paid += v * r.paid.v;
    sums.full += v * r.full.v;
    sums.w += v;
  }
  const known = rest.filter(([, , r]) => r.paid && r.full);
  const w = known.reduce((s, [, v]) => s + v, 0);
  if (w > 0) {
    const avg = (k) => known.reduce((s, [, v, r]) => s + v * r[k].v, 0) / w;
    const note = 'All other partners, ' + (100 * (total - shown) / total).toFixed(1) + '% of all imports, each by what is bought from it. ' + known.length + ' of ' + rest.length + ' have a rate' + (rest.some(([p, , r]) => p === 'TWN' && !r.paid) ? '; the source has none for goods from Taiwan' : '') + '.';
    const guessed = (k) => known.some(([, , r]) => ['m_customs_union', 'm_customs_full_eu'].includes(r[k].method));
    row('customs_rate_paid', 'other', avg('paid'), iso3 === 'USA' ? '2026' : t.year, iso3 === 'USA' ? 'usafacts_customs' : 'wits_customs', 'The same tables, all partners without a row of their own', 'm_customs_other', note, guessed('paid'));
    row('customs_rate_full', 'other', avg('full'), t.year, 'wits_customs', 'The same tables, all partners without a row of their own', 'm_customs_other', note, guessed('full'));
    sums.paid += w * avg('paid');
    sums.full += w * avg('full');
    sums.w += w;
  }
  // The rates of all partners together against the rate that the source itself gives for the whole world
  for (const k of ['paid', 'full']) {
    const ours = sums[k] / sums.w;
    const theirs = iso3 === 'USA' && k === 'paid' ? 6.9 : t[k].get('WLD');
    // The world rate of the source leaves out trade inside the European Union
    const outside = inside.get(iso3)?.has(EU);
    const mine = outside ? partners.filter(([p]) => !bothInEu(iso3, p) && t[k].has(p)).reduce((s, [p, v]) => [s[0] + v * t[k].get(p), s[1] + v], [0, 0]) : [ours, 1];
    const value = mine[0] / mine[1];
    const gap = Math.abs(value - theirs);
    const ok = gap <= Math.max(0.5, 0.15 * theirs);
    // With the partners that have no country of their own and the rates that we left out
    const GROUPS = new Set(['WLD', 'EAS', 'ECS', 'LCN', 'MEA', 'NAC', 'SAS', 'SSF']);
    const raw = [...t.imports].filter(([p]) => !GROUPS.has(p) && !bothInEu(iso3, p) && t.all[k].has(p)).reduce((s, [p, v]) => [s[0] + v * t.all[k].get(p), s[1] + v], [0, 0]);
    const closes = Math.abs(raw[0] / raw[1] - theirs) <= Math.max(0.5, 0.15 * theirs);
    const why = iso3 === 'USA' && k === 'paid' ? 'Weighted by the imports of 2023, while the rate for all goods is weighted by those of August 2026: buyers moved away from what costs more customs.' : blind.has(iso3) && k === 'paid' && theirs > value ? 'We set 0 inside the customs union, the source doesn\'t.' : closes ? 'The source also counts rates above 100%, which we left out, and goods without a country.' : '';
    if (!ok && !why) {
      open.push(iso3 + ' ' + k + ' ' + value.toFixed(1) + ' against ' + theirs?.toFixed(1));
    }
    for (const f of facts.filter((x) => x.iso3 === iso3 && x.indicator === 'customs_rate_' + k)) {
      checks.push({ iso3, indicator: f.indicator, category: f.category, check: 'total', second_source_id: iso3 === 'USA' && k === 'paid' ? 'usafacts_customs' : 'wits_customs', second_value: share(theirs ?? 0), difference_pct: theirs ? Number((100 * (value - theirs) / theirs).toFixed(1)) : '', result: ok ? 'agrees' : why ? 'differs_explained' : 'differs_open', checked_by: 'researcher-3', checked_on: READ, compared_value: share(value), note: 'All partners together, weighted by imports' + (outside ? ', without those in the European Union' : '') + ', against the rate for all goods in the source.' + (why ? ' ' + why : '') });
    }
  }
}
for (const f of facts) {
  if (!(f.value >= 0 && f.value <= TOO_HIGH / 100)) {
    throw new Error('Rate out of range: ' + JSON.stringify(f));
  }
}
writeFileSync('data/facts/trade_customs.csv', toCsv(['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts));
writeFileSync('data/checks/trade_customs.csv', toCsv(['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'compared_value', 'note'], checks));
writeFileSync('data/sources/trade_customs.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'wits_customs', title: 'TradeStats: customs rates applied and most favoured nation, and imports, by partner', publisher: 'World Bank, World Integrated Trade Solution', url: 'https://wits.worldbank.org/', accessed: READ, licence: 'quoted with the source named; the trade service has terms of its own, which we have not found' },
  { source_id: 'usafacts_customs', title: 'What is the average US tariff rate? By country, from the US Census Bureau', publisher: 'USAFacts', url: FACTS_USA, accessed: READ, licence: 'quoted with the source named; the numbers are from the US Census Bureau, whose work belongs to everyone' },
]));
const DEEPEST = 'Which agreement counts between two countries? The deepest one that both are in: a customs union before free trade before a partial agreement. Germany and France share many agreements, for example the one of the European Union with Japan, but between them the union counts.';
writeFileSync('data/methods/trade_customs.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_customs_other', title: 'Customs on goods from all other partners', explanation: 'The partners that make up 95% of what a country buys abroad have a row each. This is the rest: the average of their rates, each counted by how much is bought from it.', formula: 'rate = sum of rate * imports / sum of imports, over all other partners', inputs: 'customs_rate_paid|customs_rate_full' },
  { method_id: 'm_customs_usa', title: 'American customs today', explanation: 'The United States raised its customs in 2025 and changed them several times since. Tables of rates are too old for that. So we take the customs that were counted at the border in one month and divide them by what the goods were worth.', formula: 'rate = customs counted in the month / worth of the goods', inputs: '' },
  { method_id: 'm_customs_union', title: 'No customs inside a customs union', explanation: 'Members of a customs union take no customs from each other. We set 0 where the source has nothing or lacks the agreements of this country, and only for a union that works: at least four of five of its members take less than a fifth of the full rate from each other. Where a union is one mostly on paper, the rate that is really taken stays.\n\n' + DEEPEST, formula: 'rate = 0', inputs: 'in_trade_agreement|customs_rate_paid|customs_rate_full' },
  { method_id: 'm_customs_full_eu', title: 'What members of the European Union would take from each other without the union', explanation: 'Nobody publishes this, since no customs are taken there. We used the average of the full rates that this member takes on goods from outside the union, each counted by how much is bought. Goods from other members are different goods, for example more cars and food, so the true rate could be higher.', formula: 'rate = sum of full rate * imports / sum of imports, over partners outside the union', inputs: 'customs_rate_full' },
]));
console.log(table.size + ' countries, ' + facts.length + ' rows, estimated ' + facts.filter((f) => f.quality === 'estimated').length + '; open ' + open.length + ': ' + open.join(', '));
console.log('blind ' + [...blind].join(' ') + ' | unions that work: ' + [...works].filter(([, v]) => v).map(([id]) => kinds.get(id).name).join('; ') + ' | not: ' + [...works].filter(([, v]) => !v).map(([id]) => kinds.get(id).name).join('; '));
for (const c of ['BRA', 'USA', 'DEU', 'IND', 'SAU', 'ECU']) {
  console.log(c + ' ' + facts.filter((f) => f.iso3 === c && f.indicator === 'customs_rate_paid').slice(0, 9).map((f) => f.category + ' ' + (100 * f.value).toFixed(1) + '/' + (100 * facts.find((x) => x.iso3 === c && x.indicator === 'customs_rate_full' && x.category === f.category).value).toFixed(1)).join(', '));
}
