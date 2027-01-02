// Read only the saved bulletin. A page returned in its place cannot supply this observation.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dataRejection } from './access.mjs';

const citation = (source_id, title, url, accessed = '2026-12-30') => ({
  source_id,
  title,
  publisher: 'Reserve Bank of India',
  url,
  accessed,
  licence:
    'quoted for individual findings with attribution. Publication reference only. The bank retains rights. No modified table or third-party material is licensed here.',
});
export const rbi = {
  debt: citation(
    'rbi_holders',
    'Bulletin, 25 November 2026. Series 47, Ownership Pattern of Central and State Governments Securities',
    'https://rbi.org.in/Scripts/BS_ViewBulletin.aspx?Id=24642',
  ),
  agreement: citation(
    'aim_rbi',
    'Annual Report 2015–16, 29 August 2016. Chapter III, Monetary Policy Operations',
    'https://rbi.org.in/Scripts/AnnualReportPublications.aspx?Id=1176',
  ),
  target: citation(
    'cb_target_ind',
    'Inflation targeting in India, the past, the present and the future. Speech of 5 May 2026',
    'https://www.rbi.org.in/Scripts/BS_SpeechesView.aspx?Id=1557',
    '2026-12-29',
  ),
  remittances: citation(
    'rbi_remittances_2025',
    'Gajbhiye and colleagues, Changing Dynamics of India’s Remittances. Sixth survey, 2023–24. Bulletin of 19 March 2025',
    'https://www.rbi.org.in/scripts/BS_ViewBulletin.aspx?Id=23260',
    '2026-12-29',
  ),
};
export const referenceCells = ({ source_id, title, publisher, url, accessed, licence }) => [
  source_id,
  title,
  publisher,
  url,
  accessed,
  licence,
];
export const agreement = {
  locator:
    'Annual Report 2015–16, chapter III. Monetary Policy Framework Agreement of 20 February 2015.',
  note: 'The government and the Reserve Bank adopted the framework by agreement in 2015. The law followed in 2016.',
};
export const objective = {
  locator:
    'Speech of 5 May 2026 on inflation targeting in India. Government renewal of 25 March 2026.',
  note: 'From April 2026 through March 2031 the aim for annual consumer price inflation is 4%. The tolerance limits are 2% and 6%.',
};
const groups = {
  banks: ['Commercial Banks', 'Co-operative Banks', 'Non-Bank PDs'],
  funds: [
    'Insurance Companies',
    'Mutual Funds',
    'Provident Funds',
    'Pension Funds',
    'Financial Institutions',
  ],
  abroad: ['Foreign Portfolio Investors'],
  central_bank: ['RBI'],
  others: ['Corporates', 'Others'],
};
const labels = [
  'Central Government Dated Securities',
  'State Governments Securities',
  'Treasury Bills',
];
export function juneHoldings(html) {
  const rejected = dataRejection(200, html, 'text/html', rbi.debt.url, 'rbi_owner.html');
  if (rejected) {
    throw new Error(rejected);
  }
  const text = html
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/gu, ' ');
  const header =
    '47. Ownership Pattern of Central and State Governments Securities Date : Nov 25, 2026';
  const start = text.indexOf(header);
  assert(start >= 0, 'Expected series 47 in the 25 November 2026 bulletin');
  const end = text.indexOf('Notes:', start);
  assert(end > start, 'No closing notes in series 47');
  const blocks = text
    .slice(start + header.length, end)
    .split(
      /(?=Central Government Dated Securities Category|State Governments Securities Category|Treasury Bills Category)/,
    )
    .slice(1);
  assert.equal(blocks.length, 3, 'Expected central, state and bill blocks');
  const totals = [];
  const amounts = {};
  for (const [i, block] of blocks.entries()) {
    const label =
      labels[i] +
      ' Category 2025 2026 Jun. Sep. Dec. Mar. Jun. 1 2 3 4 5 (' +
      'ABC'[i] +
      ') Total (in ₹ Crore) ';
    assert(block.startsWith(label), 'Unexpected columns in block ' + labels[i]);
    const total = Number(block.slice(label.length).match(/^(?:\d+ ){4}(\d+) /)?.[1]);
    assert(total > 0, 'Missing June total');
    totals.push(total);
    // Only integer row identifiers. 12.1 is already included in row 12.
    const rows = new Map();
    for (const [, name, value] of block.matchAll(
      / (?:[1-9]|1[0-2])\. ([A-Za-z -]+?) (?:[\d.]+ ){4}([\d.]+)(?= |$)/g,
    )) {
      assert(!rows.has(name), 'Duplicate row ' + name);
      rows.set(name, Number(value));
    }
    for (const [holder, names] of Object.entries(groups)) {
      let percent = 0;
      for (const name of names) {
        const value = rows.get(name);
        assert(value >= 0 && value <= 100, 'Missing or invalid June row ' + name);
        percent += value;
      }
      amounts[holder] = (amounts[holder] ?? 0) + (total * percent) / 100;
    }
    const sum = [...rows.values()].reduce((a, b) => a + b, 0);
    assert(Math.abs(sum - 100) <= 0.061, 'Invalid June percentages');
  }
  return { totals, amounts };
}

export function indianDebt(html, external, debtPercent, gdp) {
  const { totals, amounts } = juneHoldings(html);
  const all = totals.reduce((a, b) => a + b, 0);
  const debt = (debtPercent / 100) * gdp;
  assert(
    debt > 0 && Number.isFinite(debt) && external > 0 && external < debt,
    'Invalid 2025 debt inputs',
  );
  const abroad = external / debt;
  const parts = { abroad };
  for (const h of ['central_bank', 'banks', 'funds', 'others']) {
    parts[h] = ((1 - abroad) * amounts[h]) / (all - amounts.abroad);
  }
  const portfolio = amounts.abroad / all;
  const rounded = Object.values(parts).reduce((a, b) => a + Number(b.toPrecision(4)), 0);
  const locator =
    'Reserve Bank of India, Bulletin of 25 November 2026, series 47. June 2026, column 5. A central dated securities, B state securities and C treasury bills, weighted by their totals in crore rupees. World Bank QEDS, DT.DOD.DECT.CD.GG.AR.US, 2025 Q4, $' +
    external.toLocaleString('en-US', { maximumFractionDigits: 3 }) +
    '. IMF WEO, 2025 general government debt (GGXWDG_NGDP) ' +
    debtPercent +
    '% of GDP (NGDPD) $' +
    gdp.toLocaleString('en-US') +
    '.';
  const note = {
    abroad:
      'We use external government debt over gross government debt at the end of 2025 in place of the portfolio investor share of ' +
      (100 * portfolio).toFixed(4) +
      '%. The five estimates sum to ' +
      rounded.toFixed(5) +
      ' after rounding in the source and in our estimates.',
    banks:
      'Commercial and cooperative banks plus non-bank primary dealers. We keep the domestic proportions after allowing for debt owed abroad.',
    central_bank: 'Holdings of the Reserve Bank of India, in the domestic proportions.',
    funds:
      'Insurers, mutual funds, provident funds, pension funds and other financial institutions.',
    others: 'Companies and other holders. The state governments in row 12.1 are already in row 12.',
  };
  return { parts, totals, debt, portfolio, rounded, locator, note };
}

export function readIndianDebt(folder) {
  const read = name => readFileSync(folder + '/' + name, 'utf8');
  const qeds = JSON.parse(read('qeds_state.json')).source.data.filter(d => {
    const key = Object.fromEntries(d.variable.map(x => [x.concept, x.id]));
    return (
      key.Country === 'IND' && key.Series === 'DT.DOD.DECT.CD.GG.AR.US' && key.Time === 'YR2025Q4'
    );
  });
  assert.equal(qeds.length, 1, 'Expected one Indian general government debt figure at 2025 Q4');
  const weo = new Map();
  for (const line of read('weo_debt.csv').split('\n')) {
    const [, country, series, frequency, year, amount] = line.split(',', 6);
    if (
      country === 'IND' &&
      year === '2025' &&
      frequency === 'A' &&
      ['GGXWDG_NGDP', 'NGDPD'].includes(series)
    ) {
      assert(!weo.has(series), 'Duplicate WEO figure for India');
      weo.set(series, Number(amount));
    }
  }
  return indianDebt(
    read('rbi_owner.html'),
    qeds[0].value,
    weo.get('GGXWDG_NGDP'),
    weo.get('NGDPD'),
  );
}
