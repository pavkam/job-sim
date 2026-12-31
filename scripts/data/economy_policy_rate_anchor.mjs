// The central bank's rate where the BIS and economy_policy_rate_more.mjs have none, and whose money the "other" pegs follow.
//   policy_rate: the bank's own rate (IMF MFS_IR, or the bank's own words); for places that use another country's money, the rate of
//   that money's bank; for pegs with no published rate, the rate of the anchor (estimated).
//   anchor_currency: the currency that a peg or a place without money of its own follows, where the IMF's table says "other",
//   shown by IMF exchange rates that stay in one proportion. RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { pdfText } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/rates';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64; rv:128.0) Gecko/20100101 Firefox/128.0';
const IMF = 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,';
mkdirSync(RAW, { recursive: true });
const get = (name, url) => {
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    const accept = url.startsWith(IMF) ? ['-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0'] : ['--compressed'];
    curl(['-s', '-f', '-L', '-m', '300', '-A', UA, ...accept, '-o', path, url]);
  }
  return path;
};
const squeeze = (t) => t.replace(/\s+/g, ' ');
const page = (path) => squeeze(readFileSync(path, 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' '));
const says = (text, who, words) => {
  if (!text.includes(words)) {
    throw new Error(who + ' does not say: ' + words);
  }
  return words;
};
const FILE = 'economy_policy_rate_anchor.csv';
const known = new Map();
const regime = new Map();
for (const f of readdirSync('data/facts').filter((x) => x.endsWith('.csv') && x !== FILE)) {
  for (const r of readTable('data/facts/' + f)) {
    if (r.indicator === 'policy_rate') {
      known.set(r.iso3, r);
    } else if (r.indicator === 'monetary_regime') {
      regime.set(r.iso3, r.category.split('|'));
    }
  }
}
const facts = [];
const checks = [];
const done = new Set(known.keys());
const put = (iso3, indicator, category, value, year, source_id, locator, quality, method_id, note, second = {}) => {
  facts.push({ iso3, indicator, category, value: Number(value.toPrecision(6)), unit: 'share', year, source_id, locator, quality, method_id, note });
  checks.push({ iso3, indicator, category, check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: 'researcher-3', checked_on: READ, note: 'No second source was read.', second_year: '', ...second });
};
const rate = (iso3, percent, ...rest) => {
  if (done.has(iso3)) {
    return;
  }
  done.add(iso3);
  put(iso3, 'policy_rate', '', percent / 100, ...rest);
};

// 1. The bank's own rate, from the IMF: the newest month. For unions and pegs also the discount or repo rate that the bank names its own.
const table = (path) => {
  const [head, ...lines] = readFileSync(path, 'utf8').trim().split('\n').map((l) => l.split(','));
  const at = (n) => head.indexOf(n);
  return lines.filter((c) => c[at('OBS_VALUE')]).map((c) => ({ iso3: c[at('COUNTRY')], code: c[at('INDICATOR')], period: c[at('TIME_PERIOD')], v: Number(c[at('OBS_VALUE')]) }));
};
const wanted = [...regime.keys()].filter((c) => !known.has(c)).sort();
const newest = new Map();
for (const r of table(get('mfs_ir_more.csv', IMF + 'MFS_IR/' + wanted.join('+') + '..M?startPeriod=2024'))) {
  const k = r.iso3 + '|' + r.code;
  if (!newest.has(k) || newest.get(k).period < r.period) {
    newest.set(k, r);
  }
}
const KIND = { MFS166_RT_PT_A_PT: 'monetary policy-related interest rate', DISR_RT_PT_A_PT: 'discount rate', MFS1903_RT_PT_A_PT: 'rate at which the central bank lends for a short time against securities' };
const fromImf = (iso3, code) => {
  const r = newest.get(iso3 + '|' + code);
  if (r) {
    rate(iso3, r.v, r.period.slice(0, 4), 'imf_mfs_ir_monthly', 'IMF MFS_IR, ' + code + ' (' + KIND[code] + '), monthly, ' + r.period, 'measured', '', r.period < '2025' ? 'Old: the newest month the IMF has.' : code === 'DISR_RT_PT_A_PT' ? 'The rate at which the central bank lends to banks. The IMF has no other rate of this bank.' : '');
  }
};
for (const iso3 of wanted) {
  fromImf(iso3, 'MFS166_RT_PT_A_PT');
}
for (const iso3 of ['ATG', 'DMA', 'GRD', 'KNA', 'LCA', 'VCT', 'MDV', 'SWZ']) {
  fromImf(iso3, 'DISR_RT_PT_A_PT');
}
fromImf('NAM', 'MFS1903_RT_PT_A_PT');

// 2. The bank's own words
const bceao = says(squeeze(pdfText(get('bceao.pdf', 'https://www.bceao.int/sites/default/files/2026-12/Communiqu%C3%A9%20de%20Presse%20du%20CPM%20du%202%20d%C3%A9cembre%202026.pdf'))), 'BCEAO', 'le principal taux auquel la Banque Centrale prête ses ressources aux banques demeure fixé à 3,00%');
const cemac = page(get('beac_fa.html', 'https://www.financialafrik.com/2026/12/15/cemac-la-beac-maintient-son-taux-directeur-a-45/'));
says(cemac, 'Financial Afrik', 'la BEAC maintient son taux directeur à 4,5%');
const uae = says(squeeze(pdfText(get('uae.pdf', 'https://centralbank.ae/media/nkrfmpuc/cbuae-raises-the-base-rate-by-25-basis-points-en.pdf'))), 'Central Bank of the UAE', 'from 3.9% to 4.15%, effective from Thursday, 10 December');
says(page(get('cbb_z.html', 'https://www.zawya.com/en/press-release/cbb-raises-overnight-deposit-interest-rate-by-25-basis-points-2901019')), 'Central Bank of Bahrain', '4.75%');
for (const [iso3, r] of regime) {
  if (r[2] === 'WAEMU') {
    rate(iso3, 3, '2026', 'bceao_rate_2026', 'Press release of 2 December 2026, point 1', 'measured', '', 'One central bank sets it for the eight countries of the union: "' + bceao + '".');
  } else if (r[2] === 'CEMAC') {
    rate(iso3, 4.5, '2026', 'financial_afrik_beac', 'Article of 15 December 2026, title', 'measured', '', 'One central bank sets it for the six countries of the union. Read in the press, as the site of the bank could not be reached.');
  }
}
rate('ARE', 4.15, '2026', 'cbuae_rate_2026', 'Press release of 9 December 2026', 'measured', '', 'The base rate, "' + uae + '".');
rate('BHR', 4.75, '2026', 'cbb_rate_2026', 'Press release of 9 December 2026', 'measured', '', 'What the central bank pays banks on money left overnight.');

// 3. Whose money it is, where the IMF's table says "other"
const ANCHOR = { SWZ: ['ZAR', 'ZAF'], LSO: ['ZAR', 'ZAF'], NAM: ['ZAR', 'ZAF'], BTN: ['INR', 'IND'], NPL: ['INR', 'IND'], BRN: ['SGD', 'SGP'], MAC: ['HKD', 'HKG'], KIR: ['AUD', 'AUS'], NRU: ['AUD', 'AUS'], TUV: ['AUD', 'AUS'], LIE: ['CHF', 'CHE'] };
const usd = new Map(table(get('er.csv', IMF + 'ER/' + [...new Set(Object.entries(ANCHOR).flatMap(([k, v]) => [k, v[1]]))].sort().join('+') + '..PA_RT.M?startPeriod=2024')).filter((r) => r.code === 'XDC_USD').map((r) => [r.iso3 + '|' + r.period, r.v]));
for (const [iso3, [money, home]] of Object.entries(ANCHOR)) {
  if (regime.get(iso3)?.[1] !== 'other' && regime.get(iso3)?.[1] !== money) {
    throw new Error(iso3 + ' has another anchor now');
  }
  const months = [...usd.keys()].filter((k) => k.startsWith(iso3) && usd.has(home + k.slice(3))).sort();
  const ratio = months.map((k) => usd.get(k) / usd.get(home + k.slice(3)));
  const mean = ratio.reduce((a, b) => a + b, 0) / ratio.length;
  const off = Math.max(...ratio.map((r) => Math.abs(r / mean - 1)));
  if (months.length < 12 || off > 0.02) {
    throw new Error(iso3 + ' does not follow ' + money + ': ' + months.length + ' months, off by ' + off);
  }
  put(iso3, 'anchor_currency', money, 1, '2026', 'imf_er_anchor', 'IMF ER, XDC_USD, PA_RT, monthly, ' + iso3 + ' over ' + home + ', ' + months[0].slice(4) + ' to ' + months.at(-1).slice(4), 'measured', 'm_anchor_currency', 'In ' + months.length + ' months one unit of the anchor cost ' + Number(mean.toPrecision(4)) + ' of its own money, never more than ' + (100 * off).toFixed(2) + '% away from that.');
}

// 4. Places without money of their own, and pegs with no rate published
const HOME = { USD: 'USA', EUR: 'DEU', ...Object.fromEntries(Object.values(ANCHOR)) };
const NAME = { USD: 'the US dollar', EUR: 'the euro', ZAR: 'the South African rand', INR: 'the Indian rupee', SGD: 'the Singapore dollar', HKD: 'the Hong Kong dollar', AUD: 'the Australian dollar', CHF: 'the Swiss franc' };
// Iran and Lebanon hold their rate to the dollar on paper only: prices there rise so fast that the anchor's rate would be far too low.
const PAPER = new Set(['IRN', 'LBN']);
const left = [];
for (const iso3 of wanted) {
  const [kind, anchor] = regime.get(iso3);
  if (done.has(iso3) || !['dollarised', 'peg'].includes(kind)) {
    continue;
  }
  const money = ANCHOR[iso3]?.[0] ?? anchor;
  const from = known.get(HOME[money]);
  if (!from || PAPER.has(iso3)) {
    left.push(iso3 + ' ' + kind + ' ' + money);
    continue;
  }
  if (kind === 'dollarised') {
    rate(iso3, 100 * Number(from.value), from.year, from.source_id, from.locator, 'measured', 'm_policy_rate_currency', 'People here pay with ' + NAME[money] + ', so this is the rate of the bank that issues it.');
  } else {
    rate(iso3, 100 * Number(from.value), from.year, from.source_id, from.locator, 'estimated', 'm_policy_rate_anchor', 'The money is held to ' + NAME[money] + ' and we found no published rate of its own bank, so we took the rate of the anchor.');
  }
}

const out = (kind, head, rows) => writeFileSync('data/' + kind + '/' + FILE, toCsv(head, rows));
out('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
out('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'], checks);
const S = (source_id, title, publisher, url, licence) => ({ source_id, title, publisher, url, accessed: READ, licence });
out('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  S('bceao_rate_2026', 'Monetary policy committee, press release of 2 December 2026 (in French)', 'Central Bank of West African States', 'https://www.bceao.int/sites/default/files/2026-12/Communiqu%C3%A9%20de%20Presse%20du%20CPM%20du%202%20d%C3%A9cembre%202026.pdf', 'quoted for a single figure; the publisher keeps all rights'),
  S('financial_afrik_beac', 'The central bank of Central African states keeps its main rate at 4.5% (in French)', 'Financial Afrik', 'https://www.financialafrik.com/2026/12/15/cemac-la-beac-maintient-son-taux-directeur-a-45/', 'quoted for a single figure; the publisher keeps all rights'),
  S('cbuae_rate_2026', 'The central bank raises the base rate by a quarter point, 9 December 2026', 'Central Bank of the United Arab Emirates', 'https://centralbank.ae/media/nkrfmpuc/cbuae-raises-the-base-rate-by-25-basis-points-en.pdf', 'quoted for a single figure; the publisher keeps all rights'),
  S('cbb_rate_2026', 'The central bank raises the overnight deposit rate by a quarter point (press release)', 'Central Bank of Bahrain, through Zawya', 'https://www.zawya.com/en/press-release/cbb-raises-overnight-deposit-interest-rate-by-25-basis-points-2901019', 'quoted for a single figure; the publisher keeps all rights'),
  S('imf_er_anchor', 'Exchange rates against the US dollar, monthly averages', 'International Monetary Fund', 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,ER/', 'IMF data terms: free to use with attribution'),
]);
out('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_policy_rate_currency', title: "The rate where people use another country's money", explanation: 'Some places have no money of their own and use the dollar, the euro or another currency. Their interest rate is set by the central bank that issues that money. So we give them the same rate, from the same source. It is not a guess.', formula: 'policy rate here = policy rate of the bank that issues the money used here', inputs: 'policy_rate|monetary_regime' },
  { method_id: 'm_policy_rate_anchor', title: 'The rate where the money is held to another one', explanation: "A bank that holds its money to another at a fixed price has to pay about the interest that the other pays. Else people would move their money out. Where we found no published rate of the bank itself, we took the rate of the money it follows. The true rate is often somewhat higher, as lenders want to be paid for the risk that the fixed price ends.", formula: 'policy rate here = policy rate of the anchor currency', inputs: 'policy_rate|monetary_regime' },
  { method_id: 'm_anchor_currency', title: 'Whose money it follows', explanation: "The International Monetary Fund's table says that the money of some places is held to another currency, but not to which one. We divided the price of a dollar in the one money by its price in the other, month by month. Where this number stays the same, the one follows the other.", formula: 'units per dollar here / units per dollar of the anchor = the same number every month (within 2%)', inputs: 'monetary_regime' },
]);
console.log(facts.filter((f) => f.indicator === 'policy_rate').length, 'rates:', facts.filter((f) => f.indicator === 'policy_rate').map((f) => f.iso3 + ' ' + (100 * f.value).toFixed(2) + (f.quality === 'estimated' ? '*' : '')).join(', '));
console.log(facts.filter((f) => f.indicator === 'anchor_currency').map((f) => f.iso3 + ' ' + f.category + ' ' + f.note).join('\n'));
console.log('pegs left out:', left.join(', '), '| others without a rate:', wanted.filter((c) => !done.has(c) && !['dollarised', 'peg'].includes(regime.get(c)[0])).map((c) => c + ' ' + regime.get(c).join('/')).join(', '));
await save();
