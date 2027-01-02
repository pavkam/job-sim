// A second reading of records on what the state gets from mines and wells, and on what it owns abroad and in its funds.
// node scripts/data/review_mining_funds.mjs [--write] [--verify] [--detail]
// The tables and pages lie in data/raw/g9, see docs/research/review_money.md for where each comes from. Without one its records stay open.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { key, review } from './lib/review-edition.mjs';
import { readAma } from './lib/ama.mjs';
import { parseLine } from './lib/csv.mjs';
import { readXlsx } from './lib/office.mjs';
import * as money from './lib/money-review.mjs';
import { readTable } from './lib/tables.mjs';
import { readAccounts } from './lib/undata.mjs';
import { FUND_NOTES, FUND_RULES, FUND_SUMS, NO_FUND, SIZES, SIZE_NOTES, SLUGS } from './lib/fund-passages.mjs';

process.env.RESUME = '1';
const RAW = 'data/raw/g9/';
const TICKETS = {
  2328: ['mining_fuel_share', 'mining_state_share'],
  2336: ['state_foreign_assets_share_gdp', 'swf_assets_share_gdp', 'swf_in_rule', 'swf_out_rule', 'swf_abroad_share', 'swf_equity_share', 'swf_withdrawal_rate', 'swf_out_per_in', 'swf_loan_limit', 'swf_return_share'],
};
/** Shares of fuel worked out from rents and the middle of other countries are drafts that another task holds. */
const ELSEWHERE = f =>
  (f.indicator === 'mining_fuel_share' && !(f.source_id === 'oecd_tiva_2026_mining' || (f.source_id === 'ours_fill' && f.method_id === 'm_mining_fuel_share_rents'))) ||
  (f.indicator === 'mining_state_share' && f.source_id === 'ours_fill');
const edition = await review(Object.values(TICKETS).flat(), 'dev-2', '2027-01-02');
const sectors = await review(['sector_value_added'], 'dev-2', '2027-01-02');
const open = edition.facts.filter(f => !ELSEWHERE(f) && edition.state(f) !== 'current');
const findings = [];
const leave = (fact, why) => findings.push({ id: key(fact), why });
function compare(fact, second, rounded, note, options = {}) {
  if (second === undefined || !Number.isFinite(second)) {
    leave(fact, 'not in the table, or kept back there');
  } else if (!options.result && Math.abs(rounded - Number(fact.value)) > 1e-12) {
    findings.push({ id: key(fact), why: 'differs', ours: Number(fact.value), second: rounded });
  } else {
    edition.add(fact, second, note, { rounded, ...options });
  }
}
const of = (...names) => open.filter(f => names.includes(f.indicator));
const reread = { check: 'source_reread' };
const run = (program, ...rest) => execFileSync(program, rest, { encoding: 'utf8', maxBuffer: 1e9, stdio: ['ignore', 'pipe', 'ignore'] });
const has = name => existsSync(RAW + name);
const csv = name => {
  const [head, ...lines] = readFileSync(RAW + name, 'utf8').trim().split(/\r?\n/);
  const names = parseLine(head);
  return lines.map(line => Object.fromEntries(parseLine(line).map((v, i) => [names[i], v])));
};
const LETTERS = { amp: '&', nbsp: ' ', quot: '"', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', ndash: '-', eacute: 'é' };
const pages = new Map();
/** The words of a page or a PDF. Some pages of the funds' forum keep their text inside a script, so scripts stay. */
function words(name) {
  if (!pages.has(name)) {
    const pdf = has(name) && readFileSync(RAW + name).subarray(0, 4).toString() === '%PDF';
    pages.set(
      name,
      pdf
        ? run('pdftotext', '-layout', RAW + name, '-') + '\n' + run('pdftotext', RAW + name, '-')
        : has(name)
          ? readFileSync(RAW + name, 'utf8')
              .replace(/<style[^>]*>[^]*?<\/style>/g, ' ')
              .replace(/<[^>]+>/g, ' ')
              .replace(/\\n/g, ' ')
              .replace(/\\"/g, '"')
              .replace(/&([a-z]+);/g, (whole, letter) => LETTERS[letter] ?? whole)
              .replace(/&#(x?)([\da-f]+);/gi, (_, hex, code) => String.fromCodePoint(Number.parseInt(code, hex ? 16 : 10)))
          : '',
    );
  }
  return pages.get(name);
}
const oneLine = name => words(name).replace(/\s+/g, ' ');
const tight = text => text.replace(/\s+/g, '').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').toLowerCase();
const number = (text, decimal = '.') => Number(decimal === ',' ? text.replace(/[. ]/g, '').replace(',', '.') : text.replace(/[, ]/g, ''));

// ---- 2328, how much of mining is fuel
if (has('own/valu.csv')) {
  const parts = new Map();
  for (const r of csv('own/valu.csv')) {
    if (r.MEASURE === 'VALU' && r.COUNTERPART_AREA === 'W' && ['B05_06', 'B07_08'].includes(r.ACTIVITY) && r.OBS_VALUE !== '') {
      const at = [r.REF_AREA, r.TIME_PERIOD].join('/');
      parts.set(at, { ...parts.get(at), [r.ACTIVITY]: Number(r.OBS_VALUE) });
    }
  }
  for (const fact of of('mining_fuel_share').filter(f => f.source_id === 'oecd_tiva_2026_mining')) {
    const both = parts.get([fact.iso3 === 'WLD' ? 'W' : fact.iso3, fact.year].join('/'));
    const second = both && both.B05_06 / (both.B05_06 + both.B07_08);
    compare(fact, second, second && money.fixed(second, 3), 'We divided the two groups of mines of the OECD again. The table is a model that fits all countries together, not a count');
  }
}
const rents = new Map();
for (const name of ['PETR', 'NGAS', 'COAL', 'MINR']) {
  for (const r of has('own/wdi_' + name + '.json') ? JSON.parse(readFileSync(RAW + 'own/wdi_' + name + '.json', 'utf8'))[1] : []) {
    if (r.value !== null) {
      const at = r.countryiso3code;
      rents.set(at, [...(rents.get(at) ?? []), { name, year: r.date, value: r.value }]);
    }
  }
}
for (const fact of of('mining_fuel_share').filter(f => f.source_id === 'ours_fill')) {
  const found = rents.get(fact.iso3) ?? [];
  const named = new Set(found.map(r => r.name)).size;
  if (named < 4) {
    leave(fact, 'the World Bank gives no figure for some of oil, gas, coal and ores, which is not the same as none');
  } else {
    const newest = found.filter(r => Number(r.year) >= 2015);
    const most = Math.max(...newest.map(r => r.value));
    if (most === 0) {
      compare(fact, 0, 0, 'We read the World Bank’s figures for oil, gas, coal and ores again. All are zero from 2015 on. That mines there dig stone or sand is our guess', { source: 'wb_wdi_rents', check: 'range' });
    } else {
      leave(fact, 'the World Bank gives some earnings of oil, gas, coal or ores');
    }
  }
}

// ---- 2328, what the state gets of mining
const ama = existsSync('data/raw/economy_ama') ? readAma() : new Map();
const accounts = existsSync('data/raw/undata') ? readAccounts(readTable('data/taxonomy/countries.csv').map(r => [r.name, r.iso3])).accounts : new Map();
const today = (iso3, sector) => Number(sectors.known(iso3, 'sector_value_added', sector)?.value ?? Number.NaN);
function miningIn(iso3, year) {
  const own = accounts.get(iso3)?.find(e => e.year === year && e.is.B > 0 && e.is['B.1*g'] > 0);
  if (own) {
    return own.is.B / own.is['B.1*g'];
  }
  const un = ama.get(iso3)?.years.get(year);
  const mines = today(iso3, 'mining');
  const power = today(iso3, 'utilities');
  return un?.gdp > 0 && mines > 0 ? ((un.va_mining_mfg_utilities - un.va_manufacturing) / un.gdp) * (mines / (mines + (Number.isFinite(power) ? power : 0))) : undefined;
}
const lcu = new Map();
if (has('own/wdi_gdp_lcu.json')) {
  for (const r of JSON.parse(readFileSync(RAW + 'own/wdi_gdp_lcu.json', 'utf8'))[1]) {
    lcu.set(r.countryiso3code + r.date, r.value);
  }
}
const gdpOf = (iso3, year) => accounts.get(iso3)?.find(e => e.year === year)?.is['B.1*g'] ?? lcu.get(iso3 + year) ?? Number.NaN;
/** The middle of the newest five years, without years in which the state got over half as much again as mining made, if others are there. */
function middleOf(years) {
  const sound = years.filter(y => y.revenue / y.mining <= 1.5);
  const used = (sound.length ? sound : years).toSorted((a, b) => b.year - a.year).slice(0, 5);
  return used.length ? { share: money.median(used.map(y => y.revenue / y.mining)), used } : undefined;
}
const taken = new Map();
const eiti = has('own/eiti1.json') ? readdirSync(RAW + 'own').filter(f => /^eiti\d+\.json$/.test(f)) : [];
for (const r of eiti.toSorted((a, b) => Number(/\d+/.exec(a)[0]) - Number(/\d+/.exec(b)[0])).flatMap(f => JSON.parse(readFileSync(RAW + 'own/' + f, 'utf8')).data)) {
  const iso3 = r['country.iso3'] ?? r.country?.iso3;
  const year = Number(r.year_end.slice(0, 4));
  const gdp = ama.get(iso3)?.years.get(year)?.gdp;
  const mining = miningIn(iso3, year);
  const paid = Number(r.revenue_government_sum);
  if (year >= 2014 && gdp > 0 && paid > 0 && mining > 0.005) {
    taken.set(iso3, [...(taken.get(iso3) ?? []), { year, revenue: paid / gdp, mining }]);
  }
}
for (const fact of of('mining_state_share').filter(f => f.source_id === 'eiti_summary')) {
  const found = middleOf(taken.get(fact.iso3) ?? []);
  const share = found && Math.min(1, found.share);
  compare(fact, share, share && money.fixed(share, 3), 'We divided what companies paid by what mining made for ' + (found?.used.map(y => y.year).join(', ') ?? '') + ' again and took the middle. Reports cover the companies that take part, and the year of a report may not be the year of the accounts');
}
const balances = new Map();
if (has('lead/resource_revenue/mcdreo.csv')) {
  for (const r of csv('lead/resource_revenue/mcdreo.csv')) {
    if (r.FREQUENCY === 'A' && ['GGXOFB_GDP', 'GGXOFBXO_GDPXO'].includes(r.INDICATOR) && r.OBS_VALUE !== '') {
      balances.set([r.COUNTRY, r.INDICATOR, r.TIME_PERIOD].join('/'), Number(r.OBS_VALUE) / 100);
    }
  }
}
for (const fact of of('mining_state_share').filter(f => f.source_id === 'imf_mcdreo')) {
  const years = [2021, 2022, 2023, 2024, 2025].flatMap(year => {
    const all = balances.get([fact.iso3, 'GGXOFB_GDP', year].join('/'));
    const without = balances.get([fact.iso3, 'GGXOFBXO_GDPXO', year].join('/'));
    const mining = miningIn(fact.iso3, year);
    return all === undefined || without === undefined || !(mining > 0) ? [] : [{ year, revenue: all - without * (1 - mining), mining }];
  });
  const found = middleOf(years);
  const share = found && Math.min(1, found.share);
  const note = 'We took the balance of the state with and without oil again, over mining, for ' + (found?.used.map(y => y.year).join(', ') ?? '') + '. ';
  if (found?.share > 1.15 && money.fixed(share, 3) === Number(fact.value)) {
    compare(fact, share, share, note + 'It gives ' + money.fixed(found.share, 1) + ' times what mining makes, which can’t be, and is cut to all of it. Either the accounts make mining too small, or income from savings abroad is in the balance', { result: 'differs_open' });
  } else {
    compare(fact, share, share && money.fixed(share, 3), note + 'A balance also moves with spending on oil, so it is not the same as what the state was paid');
  }
}
const says = (name, ...passages) => passages.every(p => tight(words(name)).includes(tight(p)));
const SINGLE = {
  NOR: () => {
    const shares = has('own/nor_macro.xlsx') ? readXlsx(RAW + 'own/nor_macro.xlsx') : [];
    const makes = Number(shares.find(r => String(r[1]) === '2025')?.[3]) / 100;
    return says('own/nor_page.html', 'NOK 113 billion higher compared to the net cash flow in 2025') ? ((776.8 - 113) * 1e9) / gdpOf('NOR', 2025) / makes : undefined;
  },
  CHL: () => (says('own/chl_360447.pdf', '3.447.179', '1.345.085', '67.283.221') ? (((3447179 + 1345085) / 67283221) * 0.219) / miningIn('CHL', 2024) : undefined),
  RUS: () => (says('own/rus_tass.html', '8,477 bln rubles', '23.8% annually') ? 8477e9 / (1 - 0.238) / gdpOf('RUS', 2024) / miningIn('RUS', 2024) : undefined),
  CAN: () => {
    const made = [2019, 2020, 2021, 2022, 2023].map(y => gdpOf('CAN', y) * miningIn('CAN', y));
    return says('own/can_factbook.pdf', '$20 billion from upstream oil and gas extraction') ? 20e9 / (made.reduce((a, b) => a + b, 0) / 5) : undefined;
  },
  AUS: () => (says('own/aus_ey.pdf', '$26.9 billion in FY24', '$36.9 billion in FY24') ? 63.8e9 / gdpOf('AUS', 2024) / miningIn('AUS', 2024) : undefined),
  USA: () => {
    const rows = has('lead/resource_revenue/usa_stc2024.xlsx') ? readXlsx(RAW + 'lead/resource_revenue/usa_stc2024.xlsx') : [];
    const states = Number(rows.find(r => r[1] === 'T53')?.[2]) * 1000;
    return says('own/usa_onrr2024.html', '$14.61 billion in revenues generated in fiscal year 2025') ? (14.61e9 + states) / gdpOf('USA', 2024) / miningIn('USA', 2024) : undefined;
  },
};
const GAPS = {
  NOR: 'It counts the state’s own share of the fields and dividends',
  CHL: 'Taxes of smaller mines are not in it',
  RUS: 'A news agency quotes the ministry. What regions get is not in it',
  CAN: 'What ores and coal pay is not in it',
  AUS: 'Oil and gas are not in it, but they are in what mining makes, so it is too low',
  USA: 'It sets a fiscal year of the federal state against the year before in the states, and company taxes are not in it',
};
for (const fact of of('mining_state_share').filter(f => SINGLE[f.iso3] && !['eiti_summary', 'imf_mcdreo'].includes(f.source_id))) {
  const second = SINGLE[fact.iso3]();
  compare(fact, second, second && money.fixed(second, 3), 'We read the amounts again and divided them by what mining makes in the UN’s accounts. ' + GAPS[fact.iso3]);
}

// ---- 2336, what the state owns abroad
const gdp = Object.fromEntries(['NGDP', 'NGDPD'].map(name => [name, new Map((has('funds/weo_all_' + name + '.csv') ? csv('funds/weo_all_' + name + '.csv') : []).filter(r => r.INDICATOR === name && r.OBS_VALUE !== '').map(r => [(r.COUNTRY === 'KOS' ? 'XKX' : r.COUNTRY) + r.TIME_PERIOD, Number(r.OBS_VALUE)]))]));
const abroad = new Map();
if (has('funds/iip_slim.csv')) {
  for (const r of csv('funds/iip_slim.csv')) {
    if (r.BOP_ACCOUNTING_ENTRY === 'A_P' && /^(P_F3_S13_MV|P_F5_S13_MV|O_FL1_S13)$/.test(r.INDICATOR) && r.OBS_VALUE !== '') {
      const at = (r.COUNTRY === 'KOS' ? 'XKX' : r.COUNTRY) + r.TIME_PERIOD;
      abroad.set(at, { ...abroad.get(at), [r.INDICATOR]: Number(r.OBS_VALUE) });
    }
  }
}
for (const fact of of('state_foreign_assets_share_gdp')) {
  const parts = abroad.get(fact.iso3 + fact.year) ?? {};
  const names = Object.keys(parts);
  const said = [...fact.locator.matchAll(/[OP]_F\w+/g)].map(m => m[0]);
  if (names.toSorted().join() !== said.toSorted().join()) {
    leave(fact, 'other parts reported than the record names');
    continue;
  }
  const second = names.reduce((a, n) => a + parts[n], 0) / gdp.NGDPD.get(fact.iso3 + fact.year);
  const note = 'We added up what the state holds abroad again: ' + names.length + ' of three parts are reported. The reserves of the central bank are not in it, and a fund outside the budget may be missing';
  compare(fact, second, money.digits(second, 4), note);
}

// ---- 2336, the funds
for (const fact of of('swf_assets_share_gdp')) {
  if (Number(fact.value) === 0) {
    const name = readTable('data/taxonomy/countries.csv').find(r => r.iso3 === fact.iso3)?.name ?? '';
    const slug = SLUGS[fact.iso3] ?? name.toLowerCase().normalize('NFD').replace(/[^a-z ]/g, '').trim().replace(/ +/g, '-');
    const text = oneLine('funds/ics/2025_' + slug + '.html');
    const last = [...text.matchAll(/Sovereign Wealth Funds /g)].map(m => text.slice(m.index + m[0].length, m.index + 700).split(/State-Owned/i)[0]).find(t => NO_FUND.test(t));
    if (last) {
      compare(fact, 0, 0, 'We read the report again: “' + NO_FUND.exec(last)[0].trim() + '”. It speaks of a fund by that name. Pension reserves and other savings of the state are not looked at', reread);
    } else {
      leave(fact, text ? 'the report doesn’t say so in words we know' : 'no report under ' + slug);
    }
    continue;
  }
  const [file, pattern, unit, currency, how] = SIZES[fact.iso3] ?? [];
  const sheet = fact.iso3 === 'RUS' && has('funds/rus_nwf.xlsx') ? readXlsx(RAW + 'funds/rus_nwf.xlsx').find(r => r[0] === '2.' || r[1] === 'Объем на конец периода') : undefined;
  const text = file ? (file.endsWith('.pdf') ? words(file) : oneLine(file)) : '';
  const found = file && (pattern.exec(text) ?? pattern.exec(oneLine(file)));
  let size;
  if (fact.iso3 === 'RUS') {
    size = sheet && Number(sheet.filter(c => c !== '').at(-1)) * 1e9;
  } else if (how === 'middle') {
    size = found && ((number(found[1]) + number(found[2])) / 2) * unit;
  } else if (how === 'both') {
    size = found && (1000 * number(found[1]) + number(found[2])) * unit;
  } else {
    size = found && number(found[1], how) * unit;
  }
  if (!size) {
    leave(fact, 'not found in ' + (file ?? 'any file'));
    continue;
  }
  const over = fact.iso3 === 'RUS' || currency === 'own' ? gdp.NGDP : gdp.NGDPD;
  const second = size / over.get(fact.iso3 + fact.year);
  const note = 'We read the amount again and divided it by the IMF’s GDP of ' + fact.year + '. ' + (fact.quality === 'estimated' ? 'Others guess this size, as the fund doesn’t publish it' : (SIZE_NOTES[fact.iso3] ?? 'It is what the fund is worth, which moves with markets'));
  compare(fact, second, money.digits(second, 4), note);
}
for (const fact of of(...Object.keys(FUND_RULES), ...Object.keys(FUND_SUMS)).filter((f, i, all) => all.indexOf(f) === i)) {
  const rule = FUND_RULES[fact.indicator]?.[fact.iso3];
  const sum = FUND_SUMS[fact.indicator]?.[fact.iso3];
  if (sum) {
    const [file, pattern, work, note, other, decimal] = sum;
    const found = pattern.exec(oneLine(file));
    const more = other && number(other[1].exec(oneLine(other[0]))?.[1] ?? 'none');
    const second = found && work(found.slice(1).map(t => number(t, decimal)), more);
    compare(fact, second ?? undefined, second && money.digits(second, 4), 'We read the amounts again and worked it out. ' + note);
  } else if (rule) {
    const [answer, file, passage] = rule;
    const number_ = typeof answer === 'number';
    if (!tight(words(file)).includes(tight(passage))) {
      leave(fact, 'not found in ' + file + ': ' + passage);
    } else if (!number_ && answer !== fact.category) {
      findings.push({ id: key(fact), why: 'differs', second: answer });
    } else {
      const more = FUND_NOTES[fact.iso3 + '/' + fact.indicator];
      compare(fact, number_ ? answer : 1, number_ ? answer : 1, 'We read the text again. These words decide it: “' + passage + '”.' + (more ? ' ' + more : ''), reread);
    }
  } else {
    leave(fact, 'no passage read for ' + fact.source_id);
  }
}
const count = list => Object.fromEntries([...Map.groupBy(list, x => x)].map(([name, all]) => [name, all.length]).toSorted());
const reviewed = new Set(edition.checks.map(key));
for (const ticket of Object.keys(TICKETS)) {
  const held = open.filter(f => TICKETS[ticket].includes(f.indicator));
  const left = held.filter(f => !reviewed.has(key(f)));
  console.log(ticket, 'open', held.length, 'checked', held.length - left.length);
  console.log('  left', JSON.stringify(count(left.map(f => f.indicator + ' ' + f.source_id))));
}
console.log('Left, by reason', JSON.stringify(count(findings.map(f => f.why)), null, 1));
for (const f of process.argv.includes('--detail') ? findings : findings.filter(f => f.why === 'differs')) {
  console.log(' ', JSON.stringify(f));
}
if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
await edition.save();
