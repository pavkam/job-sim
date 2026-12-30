// Central bank holdings of government debt as a share of that debt, latest figure.
// Japan: Ministry of Finance, breakdown of JGB and T-bill holders (from the Bank of Japan flow of funds).
// United States: Federal Reserve H.4.1 (Treasury securities held outright) over Treasury debt held by the public.
// Euro area: ECB PSPP and PEPP public sector cumulative net purchases, national governments only, over
// Eurostat general government gross debt (gov_10q_ggdebt, EA20). United Kingdom: Bank of England APF
// quarterly report (stock of gilts held for monetary policy) over gilts in issue (DMO quarterly review).
// Writes data/build/central_bank_holdings.csv. RESUME=1 reuses data/raw/cbholdings.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { curl } from './lib/download.mjs';

const RAW = 'data/raw/cbholdings';
const OUT = 'data/build/central_bank_holdings.csv';
const UA = 'Mozilla/5.0 (data research)';
mkdirSync(RAW, { recursive: true });
mkdirSync('data/build', { recursive: true });

const get = (name, url) => {
  const path = RAW + '/' + name;
  if (!(process.env.RESUME && existsSync(path))) {
    curl(['-sS', '-g', '-L', '--max-time', '180', '-A', UA, '-o', path, url]);
  }
  return path;
};
const text = path =>
  (path.endsWith('.pdf') ? execFileSync('pdftotext', ['-q', path, '-']).toString() : readFileSync(path, 'utf8').replace(/<[^>]+>/g, ' ').replace(/&#xa0;|&nbsp;/g, ' '))
    .replace(/\s+/g, ' ');
const num = s => Number(String(s).replace(/,/g, ''));
const must = (m, what) => {
  if (!m) {
    throw new Error('not found: ' + what);
  }
  return m;
};
const csvLine = l => {
  const out = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < l.length; i++) {
    const c = l[i];
    if (c === '"') {
      if (inQ && l[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQ = !inQ;
      }
    } else if (c === ',' && !inQ) {
      out.push(cur);
      cur = '';
    } else {
      cur += c;
    }
  }
  out.push(cur);
  return out;
};
const rows = [];
const round = v => Math.round(v * 1000) / 1000;
const put = (iso, value, year, source, locator, note) => rows.push([iso, 'central_bank_share_of_government_debt', '', round(value), 'share', year, source, locator, 'measured', 'm_central_bank_share', note]);

// Japan
const jp = text(get('mof_holdings01.pdf', 'https://www.mof.go.jp/english/policy/jgbs/reference/Others/holdings01.pdf'));
const jpTotal = num(must(jp.match(/JGB and T-Bill Holders Total ([\d,.]+) trillion yen/), 'JGB and T-bill total')[1]);
const jpBoj = [...jp.matchAll(/Bank of Japan ?\(BOJ\) ([\d,.]+)/g)].map(m => num(m[1]));
const jpWhen = must(jp.match(/\((\w+)\. (\d{4}), Preliminary/), 'date');
put('JPN', jpBoj[0] / jpTotal, Number(jpWhen[2]), 'mof_jgb_holders', 'Breakdown by JGB and T-Bill Holders (' + jpWhen[1] + '. ' + jpWhen[2] + ', preliminary): Bank of Japan ' + jpBoj[0] + ' of ' + jpTotal + ' trillion yen', 'Bonds and bills together; of bonds alone the bank holds a larger share');

// United States
const h41 = text(get('h41_current.htm', 'https://www.federalreserve.gov/releases/h41/current/'));
const week = must(h41.match(/Week ended (\w+ \d+, \d{4})/), 'H.4.1 week')[1];
const ust = num(must(h41.match(/U\.S\. Treasury securities\s+([\d,]+)/), 'Treasury securities held outright')[1]);
const dtp = JSON.parse(readFileSync(get('ust_dtp.json', 'https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/debt_to_penny?filter=record_date:gte:2025-12-01&sort=-record_date&page[size]=40'), 'utf8')).data[0];
const held = num(dtp.debt_held_public_amt) / 1e6;
put('USA', ust / held, Number(week.slice(-4)), 'fed_h41', 'H.4.1 table 1, U.S. Treasury securities held outright, average of week ended ' + week + ': ' + ust + ' million dollars, over debt held by the public on ' + dtp.record_date + ' (Debt to the Penny): ' + Math.round(held) + ' million', 'Debt held by the public leaves out what government trust funds hold');

// Euro area
const eaRows = path => readFileSync(path, 'utf8').split('\n');
const pspp = eaRows(get('pspp_hist.csv', 'https://www.ecb.europa.eu/mopo/pdf/PSPP_breakdown_history.csv'));
const pepp = eaRows(get('pepp_pub_hist.csv', 'https://www.ecb.europa.eu/mopo/pdf/PEPP_public_sector_securities_breakdown_history.csv'));
const last = (lines, label) => {
  const head = csvLine(lines[2]);
  const r = csvLine(must(lines.find((l, i) => i < 26 && l.startsWith(label)), label));
  return { v: num(r[r.length - 1]), month: head[head.length - 2] };
};
const psT = last(pspp, 'Total');
const psS = last(pspp, 'Supranationals');
const peT = last(pepp, 'Total');
const peS = last(pepp, 'Supranationals');
const debt = JSON.parse(readFileSync(get('ea_debt.json', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10q_ggdebt?geo=EA20&sector=S13&na_item=GD&unit=MIO_EUR&sinceTimePeriod=2025-Q1'), 'utf8'));
const qs = Object.entries(debt.dimension.time.category.index).sort((a, b) => a[1] - b[1]);
const [quarter, qi] = qs[qs.length - 1];
const eaDebt = debt.value[qi];
const national = psT.v - psS.v + (peT.v - peS.v);
put('EMU', national / eaDebt, Number(psT.month.slice(-4)), 'ecb_pspp_pepp', 'ECB PSPP breakdown, cumulative net purchases to ' + psT.month + ' (' + psT.v + ' less supranationals ' + psS.v + ') plus PEPP public sector securities, cumulative (' + peT.v + ' less supranationals ' + peS.v + '), million euro, over Eurostat gov_10q_ggdebt EA20 S13 GD ' + quarter + ': ' + eaDebt, 'Net purchases, not holdings at amortised cost; other holdings of the national central banks are not counted, so a floor');

// United Kingdom
const apf = text(get('apf_2026q3.html', 'https://www.bankofengland.co.uk/asset-purchase-facility/2026/2026-q3'));
const apfM = must(apf.match(/As of (\d+ \w+ (\d{4})), the stock of gilts held for monetary policy purposes stood at £([\d.]+) billion/), 'APF stock');
const dmo = text(get('dmo_qr_jul_sep26.pdf', 'https://www.dmo.gov.uk/media/rtfb2i0z/jul-sep26.pdf'));
const dm = must(dmo.match(/Uplifted nominal value of the debt portfolio £[\d,.]+bn £[\d,.]+bn £[\d,.]+bn £([\d,.]+)bn • Conventional gilts • Index-linked gilts • Treasury bills\d? £[\d,.]+bn £[\d,.]+bn £[\d,.]+bn £([\d,.]+)bn £[\d,.]+bn £[\d,.]+bn £[\d,.]+bn £([\d,.]+)bn/), 'DMO portfolio');
const gilts = num(dm[2]) + num(dm[3]);
put('GBR', num(apfM[3]) / gilts, Number(apfM[2]), 'boe_apf_2026q3', 'APF quarterly report 2026 Q3: stock of gilts held for monetary policy purposes £' + apfM[3] + ' billion on ' + apfM[1] + ', over gilts in issue (DMO quarterly review July-September 2026, conventional ' + dm[2] + ' plus index-linked ' + dm[3] + ' billion, uplifted nominal)', 'The stock is counted at what the bank paid, gilts at nominal value; the two can differ by some percent');

const q = v => (/[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v));
writeFileSync(OUT, ['iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', ...rows.map(r => r.map(q).join(','))].join('\n') + '\n');
console.log(rows.map(r => r[0] + ' ' + r[3]).join(', '));
