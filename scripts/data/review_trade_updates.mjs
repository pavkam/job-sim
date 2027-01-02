// A second reading of records on trade and spending that changed on 2 January 2027.
// node scripts/data/review_trade_updates.mjs [--write] [--verify] [--detail]
// The files lie in data/raw/g10 and data/raw/g9/own, see docs/research/review_trade_updates.md. Without one its records stay open.
import { execFileSync, spawn } from 'node:child_process';
import { createReadStream, existsSync, readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { key, review } from './lib/review-edition.mjs';
import { records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { readTable } from './lib/tables.mjs';
import * as trade from './lib/trade-updates.mjs';

const RAW = 'data/raw/g10/';
const OWN = 'data/raw/g9/own/';
const ACCOUNTS = RAW + 'economy_ama/undata_101_USD.zip';
const IMTS = RAW + 'economy/imts_all.csv';
const BACI = RAW + 'baci/BACI_HS22_V202601.zip';
const CUSTOMS = RAW + 'trade_customs/usafacts.html';
const SPENT = OWN + 'gugdp0424.pdf';
const SIGNED = OWN + 'eea_mvep.html';
const NAMES = { GUY: 'Guyana', TUV: 'Tuvalu', DZA: 'Algeria', AZE: 'Azerbaijan', OMN: 'Oman', ZWE: 'Zimbabwe' };
const MINERS = ['DZA', 'AZE', 'OMN', 'ZWE'];
const edition = await review(['exports_to', 'in_trade_agreement', 'customs_rate_paid', 'investment', 'government_consumption', 'sector_export_share'], 'dev-2', '2027-01-02');
const given = await review(['sector_inputs', 'sector_value_added', 'exports'], 'dev-2', '2027-01-02');
/** The partners that were added late: only the one who entered them has read them. */
const added = f => edition.history(f).every(c => c.cells.checked_by === 'lead' || c.cells.checked_by === 'dev-2');
const TICKETS = {
  2492: f => f.indicator === 'exports_to' && ['GUY', 'TUV'].includes(f.iso3),
  2499: f => f.indicator === 'in_trade_agreement' && f.iso3 === 'HRV' && f.category === 'european_economic_area',
  2501: f => f.indicator === 'customs_rate_paid' && added(f),
  2504: f => f.iso3 === 'GUM' && ['investment', 'government_consumption'].includes(f.indicator),
  2508: f => f.indicator === 'sector_export_share' && f.category === 'mining' && MINERS.includes(f.iso3),
};
const WANTED = { 2492: 30, 2499: 1, 2501: 27, 2504: 2, 2508: 4 };
const of = ticket => edition.facts.filter(TICKETS[ticket]);
const findings = [];
const leave = (fact, why) => findings.push({ id: key(fact), why });
function compare(fact, second, rounded, note, options = {}) {
  if (second === undefined || !Number.isFinite(second)) {
    leave(fact, 'not in the file, or the file is missing');
  } else if (Math.abs(rounded - Number(fact.value)) > 1e-12) {
    findings.push({ id: key(fact), why: 'differs', ours: Number(fact.value), second: rounded });
  } else {
    edition.add(fact, second, note, { rounded, ...options });
  }
}
const percent = (share, places = 4) => trade.digits(100 * share, places) + '%';
const reread = { check: 'source_reread' };

// The UN's GDP and exports of 2024, in dollars
const un = new Map();
if (existsSync(ACCOUNTS)) {
  for (const line of execFileSync('unzip', ['-p', ACCOUNTS], { encoding: 'utf8', maxBuffer: 1e9 }).split(/\r?\n/)) {
    const [name, year, item, amount] = line.includes('"2024"') ? parseLine(line) : [];
    const iso3 = year === '2024' && Object.keys(NAMES).find(c => NAMES[c] === name);
    if (iso3) {
      un.set(iso3, { ...un.get(iso3), [item]: Number(amount) });
    }
  }
}
const gdpOf = iso3 => un.get(iso3)?.['Gross Domestic Product (GDP)'];
const exportsOf = iso3 => un.get(iso3)?.['Exports of goods and services'];

// ---- 2492, who buys from Guyana and Tuvalu
const sales = { GUY: [], TUV: [] };
if (existsSync(IMTS)) {
  const ours = new Set([...JSON.parse(readFileSync(RAW + 'economy/countries_kept.json', 'utf8')), ...readTable('data/taxonomy/countries.csv').map(r => r.iso3)]);
  for await (const line of createInterface({ input: createReadStream(IMTS), crlfDelay: Infinity })) {
    if (/^[^,]+,(GUY|TUV),XG_FOB_USD,/.test(line)) {
      const [, from, , to, often, year, amount, , , , , , unit] = parseLine(line);
      if (often === 'A' && year === '2024' && unit === 'USD' && ours.has(to) && to !== 'WLD' && to !== from && amount !== '') {
        sales[from].push([to, Number(amount)]);
      }
    }
  }
}
const errors = (await records('errors')).filter(e => e.indicator === 'exports_to' && ['GUY', 'TUV'].includes(e.iso3));
const summary = {};
for (const iso3 of ['GUY', 'TUV']) {
  const held = of(2492).filter(f => f.iso3 === iso3);
  if (!sales[iso3].length || !gdpOf(iso3)) {
    held.forEach(f => leave(f, 'not in the file, or the file is missing'));
    continue;
  }
  const { shares, cut, together, next, last } = trade.buyers(sales[iso3], gdpOf(iso3), exportsOf(iso3));
  summary[iso3] = { cut, together, all: exportsOf(iso3) / gdpOf(iso3), partners: sales[iso3].length, last, next };
  for (const fact of held) {
    const found = shares.get(fact.category);
    const said = Number(/rank (\d+)/.exec(fact.locator)?.[1]);
    const ends = errors.find(e => e.iso3 === iso3 && e.category === fact.category);
    // The low end was made with our national total of six digits, so it may differ from the seventh on.
    const endsFit = cut < 1 ? ends && Math.abs(found?.share / Number(ends.low) - 1) < 1e-6 && Math.abs(found?.uncut / Number(ends.high) - 1) < 1e-9 : !ends;
    if (!found || found.rank !== said || !endsFit) {
      findings.push({ id: key(fact), why: 'differs', ours: { said, ends }, second: found });
      continue;
    }
    // The national total stands in our records with six digits, so a cut share can differ in the seventh.
    const limit = Number(given.known(iso3, 'exports').value);
    const second = cut < 1 ? (found.uncut * limit) / together : found.share;
    const same = Math.abs(second / Number(fact.value) - 1) < 1e-9;
    compare(
      fact,
      second,
      same ? Number(fact.value) : second,
      'We read the IMF’s exports of goods of 2024 again and ranked ' + sales[iso3].length + ' buyers. This one is number ' + found.rank + ', with ' + percent(found.uncut) + ' of the UN’s GDP. ' +
        (cut < 1
          ? 'The fifteen together pass all exports in the accounts, so each is cut to ' + percent(cut) + ' of that. Both ends of the range fit. Why the two sources disagree we don’t know'
          : 'The fifteen together stay below all exports in the accounts, so nothing is cut'),
      { year: 2024 },
    );
  }
}

// ---- 2499, Croatia in the European Economic Area
const wordsOf = path => readFileSync(path, 'utf8').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
for (const fact of of(2499)) {
  const text = existsSync(SIGNED) ? wordsOf(SIGNED) : '';
  const joins = existsSync(RAW + 'trade_agreements_eu/members.html') ? wordsOf(RAW + 'trade_agreements_eu/members.html') : '';
  const year = Number(/Published: 11\.04\.(\d{4})\./.exec(text)?.[1]);
  const passage = 'will be temporarily implemented as of 12 April';
  const apart = joins.includes('01-07-2013 Croatia joins the EU');
  compare(
    fact,
    text.includes(passage) && apart ? year : undefined,
    year,
    'The Croatian foreign ministry wrote on 11 April 2014 that the agreement “' + passage + '”, before all had ratified it. The European Union gives 1 July 2013 for the entry into the EU itself. The two dates are apart',
    { source: 'croatia_eea_2014', check: 'second_source', year: 2014 },
  );
}

// ---- 2501, American customs on the partners that were added late
const OTHER = { 'The Bahamas': 'BHS', "Cote d'Ivoire": 'CIV', 'Holy See': 'VAT', 'Sao Tome and Principe': 'STP' };
if (existsSync(CUSTOMS)) {
  const page = readFileSync(CUSTOMS, 'utf8');
  const rows = trade.ratesByPartner(page);
  const places = new Map([...readTable('data/taxonomy/countries.csv').map(r => [r.name, r.iso3]), ...Object.entries(OTHER)]);
  const rates = new Map([...rows].map(([name, row]) => [places.get(name), { name, ...row }]));
  const inAugust = page.includes('(August 2026 and 2025)');
  summary.customs = { rows: rows.size, withRate: [...rows.values()].filter(r => r.month !== undefined).length, empty: [...rows].filter(([, r]) => r.month === undefined).map(([name]) => name) };
  for (const fact of of(2501)) {
    const row = rates.get(fact.category);
    const second = inAugust ? row?.month : undefined;
    const places_ = second !== undefined && second > 0 && second < 0.00001 ? Number(second.toPrecision(5)) : second;
    const rounded = second === undefined ? undefined : [places_, trade.fixed(second, 5), trade.fixed(second, 4)].find(v => v === Number(fact.value)) ?? places_;
    const last = Number(/whole of 2025: ([\d.]+)%/.exec(fact.note)?.[1]);
    if (row?.year === undefined || trade.fixed(100 * row.year, 1) !== last) {
      findings.push({ id: key(fact), why: 'differs', ours: last, second: row?.year });
      continue;
    }
    const size = second === 0 ? 'The table reports a nought for August, which is not an empty cell' : second < 0.00001 ? 'The share is tiny, but it isn’t nought' : 'It is duty over all goods from there, also those free of duty';
    compare(fact, second, rounded, 'We read the row “' + row.name + '” again, for August 2026 alone. ' + size + '. All of 2025 was ' + percent(row.year, 3) + ', which the note gives apart', reread);
  }
} else {
  of(2501).forEach(f => leave(f, 'not in the file, or the file is missing'));
}

// ---- 2504, what Guam spent in 2022
if (existsSync(SPENT)) {
  const page = execFileSync('pdftotext', ['-layout', '-f', '6', '-l', '6', SPENT, '-'], { encoding: 'utf8' });
  const at = (line, label) => {
    const text = page.split('\n').find(l => new RegExp('^ *' + line + ' +' + label).test(l)) ?? '';
    return Number(text.trim().split(/\s+/).at(-1).replace(',', ''));
  };
  const lines = { gdp: at(1, 'Gross domestic product'), homes: at(2, 'Personal consumption'), invests: at(8, 'Private fixed investment'), abroad: at(9, 'Net exports') };
  const state = Number(/^ +and gross investment .* ([\d,]+)$/m.exec(page)?.[1].replace(',', ''));
  const layers = [at(17, 'Federal'), at(18, 'Territorial')];
  const sum = lines.homes + lines.invests + lines.abroad + state;
  const fits = / 2022\s*$/m.test(page) && Math.abs(sum - lines.gdp) <= 2 && layers[0] + layers[1] === state;
  summary.guam = { ...lines, state, layers, sum };
  for (const fact of of(2504)) {
    const second = fits ? (fact.indicator === 'investment' ? lines.invests : state) / lines.gdp : undefined;
    compare(
      fact,
      second,
      second && trade.digits(second, 5),
      (fact.indicator === 'investment'
        ? 'We read table 1.1 again: private investment of ' + lines.invests + ' million dollars over a GDP of ' + lines.gdp + '. What the state invests is not in it'
        : 'We read table 1.1 again: ' + state + ' million dollars for the state, of them ' + layers[0] + ' federal and ' + layers[1] + ' territorial, over a GDP of ' + lines.gdp + '. It includes what the state invests') +
        '. The parts add up to ' + sum + '. The figures of 2022 were preliminary when they came out in April 2024',
      // Nobody is named for the table that these came from, so no look at them counts as a second one yet.
      { ...reread, auditOnlyIfOwn: true },
    );
  }
} else {
  of(2504).forEach(f => leave(f, 'not in the file, or the file is missing'));
}

// ---- 2508, what mining sells abroad
const dug = new Map();
if (existsSync(BACI)) {
  const names = new Map(execFileSync('unzip', ['-p', BACI, 'country_codes_V202601.csv'], { encoding: 'utf8' }).split(/\r?\n/).slice(1).map(l => parseLine(l)).map(c => [c[0], c.at(-1)]));
  const sellers = new Map([...names].filter(([, iso3]) => MINERS.includes(iso3)));
  const { stdout } = spawn('unzip', ['-p', BACI, 'BACI_HS22_Y2024_V202601.csv']);
  for await (const line of createInterface({ input: stdout, crlfDelay: Infinity })) {
    const [, seller, , product, thousands] = line.split(',');
    const iso3 = sellers.get(seller);
    if (iso3) {
      const sum = dug.get(iso3) ?? dug.set(iso3, { ground: 0, all: 0 }).get(iso3);
      sum.all += 1000 * Number(thousands);
      sum.ground += trade.fromTheGround(product.trim()) ? 1000 * Number(thousands) : 0;
    }
  }
}
const adds = iso3 => Number(given.known(iso3, 'sector_value_added', 'mining')?.value ?? Number.NaN);
const buys = new Map();
for (const f of given.facts) {
  if (f.indicator === 'sector_inputs' && f.category.startsWith('mining|')) {
    buys.set(f.iso3, (buys.get(f.iso3) ?? 0) + Number(f.value));
  }
}
const alike = [...buys].filter(([iso3]) => iso3 !== 'WLD' && adds(iso3) > 0.03);
const usual = trade.median(alike.map(([, part]) => part));
for (const fact of of(2508)) {
  const { iso3 } = fact;
  const sum = dug.get(iso3);
  const part = buys.get(iso3) ?? usual;
  const second = sum && trade.soldAbroad(sum.ground, gdpOf(iso3), adds(iso3), part);
  const made = given.known(iso3, 'sector_value_added', 'mining');
  const said = /sold abroad, ([\d.]+)% of GDP; sales of mining: ([\d.]+)% of GDP/.exec(fact.locator)?.slice(1).map(Number) ?? [];
  const parts = sum && [(100 * sum.ground) / gdpOf(iso3), (100 * adds(iso3)) / (1 - part)];
  if (parts?.some((p, i) => trade.fixed(p, 1) !== said[i])) {
    findings.push({ id: key(fact), why: 'differs', ours: said, second: parts });
    continue;
  }
  summary[iso3] = { second, seen: sum && sum.all / exportsOf(iso3), buys: part, own: buys.has(iso3), year: made?.year };
  compare(
    fact,
    second,
    second && trade.digits(Math.min(0.95, second), 4),
    'We added up what left the ground and the country in 2024 from the trade records again: ' + percent(parts?.[0] / 100) + ' of GDP, over mining’s sales of ' + percent(parts?.[1] / 100) + '. ' +
      (buys.has(iso3) ? 'What mining buys is the country’s own share' : 'What mining buys is the middle of ' + alike.length + ' countries, so the sales are a guess') +
      (made?.year === '2024' ? '' : '. Mining’s size is that of ' + made?.year + ', a year after the exports'),
    { year: 2024 },
  );
}

const reviewed = new Set(edition.checks.map(key));
for (const ticket of Object.keys(TICKETS)) {
  const held = of(ticket);
  console.log(ticket, 'records', held.length, 'of', WANTED[ticket], 'checked', held.filter(f => reviewed.has(key(f))).length);
}
console.log(JSON.stringify(summary, null, 1));
for (const f of process.argv.includes('--detail') ? findings : findings.filter(f => f.why === 'differs')) {
  console.log(' ', JSON.stringify(f));
}
if (edition.checks.some(c => c.second_source_id === 'croatia_eea_2014')) {
  edition.sources.push({
    source_id: 'croatia_eea_2014',
    title: 'Croatia signs EEA Agreement, 11 April 2014',
    publisher: 'Ministry of Foreign and European Affairs of the Republic of Croatia',
    url: 'https://mvep.gov.hr/croatia-signs-eea-agreement/195123',
    accessed: '2027-01-02',
    licence: 'No licence stated; one date quoted, with attribution',
  });
}
if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
await edition.save();
