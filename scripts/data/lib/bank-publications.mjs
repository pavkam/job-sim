// Frozen edition. A missing page cannot date a new observation. The source
// checker reports it separately, leaving the last supported reading in place.
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { curl } from './download.mjs';
import { pdfText } from './pdf.mjs';
const catalog = [
  {
    source_id: 'cb_target_isl',
    title: 'Inflation target and the declaration of 27 March 2001',
    publisher: 'Central Bank of Iceland',
    url: 'https://cb.is/monetary-policy/inflation-target/',
    file: 'isl.html',
    accessed: '2027-01-02',
    licence:
      'quoted for the CPI objective. Redistribution with credit and faithful reproduction under the bank’s copyright and disclaimer.',
  },
  {
    source_id: 'cb_target_kaz',
    title: 'Monetary policy framework and medium-term price objective',
    publisher: 'National Bank of Kazakhstan',
    url: 'https://nationalbank.kz/en/page/policy_framework',
    file: 'kaz.html',
    accessed: '2027-01-02',
    licence: 'quoted for an individual finding. No table reproduced.',
  },
  {
    source_id: 'cbb_rate_2026',
    title: 'Standing facility rates, one-week deposit rate on 9 December 2026',
    publisher: 'Central Bank of Bahrain',
    url: 'https://www.cbb.gov.bh/facilities-interest-rates/',
    file: 'bhr-rates.html',
    accessed: '2027-01-02',
    licence: 'quoted for an individual finding. No table reproduced.',
  },
  {
    source_id: 'bhr_overnight_2026',
    title: 'Overnight deposit rate effective 10 December 2026',
    publisher: 'The Daily Tribune, Bahrain',
    url: 'https://app.newsofbahrain.com/en/article/bahrain-raises-interest-rates-to-475',
    file: 'bhr-date.html',
    accessed: '2027-01-02',
    licence: 'quoted for an individual finding. No table reproduced.',
  },
  {
    source_id: 'bhr_key_facility',
    title: 'Monetary policy and the choice of key policy rate',
    publisher: 'Central Bank of Bahrain',
    url: 'https://www.cbb.gov.bh/monetary-policy/',
    file: 'bhr-key.html',
    accessed: '2027-01-02',
    licence: 'quoted for an individual finding. No table reproduced.',
  },
  {
    source_id: 'eccb_2026',
    title: 'Medium-Term Debt Management Strategy FY2023/24 to FY2025/26, p. 9',
    publisher: 'Ministry of Finance, Saint Lucia',
    url: 'https://www.finance.gov.lc/resources/download/2193#page=9',
    file: 'lca.pdf',
    accessed: '2027-01-02',
    licence: 'quoted for the regional goal. Reproduction with acknowledgement, title page.',
  },
  {
    source_id: 'atg_budget_2023',
    title: '2023 Budget Statement, 2 March 2023, published 6 March',
    publisher: 'Government of Antigua and Barbuda, Embassy in Madrid',
    url: 'https://embassy.ag/news/2023-budget-statement-by-prime-minister-the-hon-gaston-browne/',
    file: 'atg.html',
    accessed: '2027-01-02',
    licence: 'quoted for an individual finding. No table reproduced.',
  },
  {
    source_id: 'lca_strategy_dates',
    title: 'Reports register. Release 2193 of 7 July 2023',
    publisher: 'Ministry of Finance, Saint Lucia',
    url: 'https://finance.gov.lc/resources/index/page%3A12',
    file: 'lca-date.html',
    accessed: '2027-01-02',
    licence: 'quoted for an individual finding. No table reproduced.',
  },
  {
    source_id: 'cb_rate_pak',
    title: 'State Bank of Pakistan decision of 14 December 2026',
    publisher: 'Dawn',
    url: 'https://www.dawn.com/news/2051174',
    file: 'pak.html',
    accessed: '2027-01-02',
    licence: 'quoted for an individual finding. No table reproduced.',
  },
  {
    source_id: 'cb_rate_tun',
    title: 'Central bank decision reported 31 December 2026',
    publisher: 'Webmanagercenter with Tunis Afrique Presse',
    url: 'https://www.webmanagercenter.com/2026/12/31/580253/bct-le-taux-directeur-maintenu-a-7-la-reserve-obligatoire-relevee-a-10/',
    file: 'tun.html',
    accessed: '2027-01-02',
    licence: 'quoted for an individual finding. No table reproduced.',
  },
  {
    source_id: 'cb_rate_mmr',
    title: 'Central Bank of Myanmar rate effective 1 September 2024, August 2024 digest, p. 8',
    publisher: 'VDB Loi',
    url: 'https://vdb-loi.com/wp-content/uploads/2024/10/August-2024-VDB-Loi-Regional-Legal-Developments-Digest.pdf#page=8',
    file: 'mmr.pdf',
    accessed: '2027-01-02',
    licence: 'quoted for an individual finding. No table reproduced.',
  },
  {
    source_id: 'mmr_last_confirmation',
    title: 'Myanmar economy, central bank rate checked 15 October 2026',
    publisher: 'State Integrity',
    url: 'https://stateintegrity.org.uk/world/myanmar/economy',
    file: 'mmr-date.html',
    accessed: '2027-01-02',
    licence: 'quoted for an individual finding. No table reproduced.',
  },
  {
    source_id: 'cb_target_can',
    title: 'Bank of Canada governor on the inflation target, 24 November 2026',
    publisher: 'Global News',
    url: 'https://globalnews.ca/news/12164321/bank-of-canada-tiff-macklem-economic-shocks/',
    file: 'can.html',
    accessed: '2027-01-02',
    licence: 'quoted for an individual finding. No table reproduced.',
  },
  {
    source_id: 'cb_target_dom',
    title: 'December 2026 monetary policy decision. Inflation target and tolerance band',
    publisher: 'Central Bank of the Dominican Republic',
    url: 'https://www.bancentral.gov.do/a/d/6754',
    file: 'dom.html',
    accessed: '2027-01-02',
    licence: 'quoted for an individual finding. No table reproduced.',
  },
];
export const publications = catalog.map(
  ({ source_id, title, publisher, url, accessed, licence }) => ({
    source_id,
    title,
    publisher,
    url,
    accessed,
    licence,
  }),
);
export function sourceCells(id) {
  const { source_id, title, publisher, url, accessed, licence } = publications.find(
    s => s.source_id === id,
  );
  return [source_id, title, publisher, url, accessed, licence];
}
export const targets = {
  CAN: [
    0.02,
    'Global News, 24 November 2026, updated 25 November. The governor reaffirmed the 2% target.',
    'The midpoint for prices, distinct from the policy interest rate.',
  ],
  DOM: [
    0.04,
    'December 2026 decision, domestic prices. The target is 4% with one percentage point of tolerance either way.',
    'The bank’s article is rendered by JavaScript. Retain the dated reading if its text is unavailable.',
  ],
  ISL: [
    0.025,
    'Inflation target, opening paragraph and point 7 of the declaration signed 27 March 2001.',
    'The average aim is a 2.5% increase in the CPI over twelve months. The original implementation deadline in 2003 is separate. The static page may require JavaScript.',
  ],
  KAZ: [
    0.05,
    'Policy framework. Inflation targeting since 2015, objective near 5% since 2023.',
    'The medium-term aim is an annual change in prices. The date the bank adopted this approach predates the 5% aim.',
  ],
};
export const rates = {
  BHR: [
    0.05,
    'cbb_rate_2026',
    'Standing facilities, 9 December 2026. One-week deposits rose from 4.75% to 5.00%.',
    'The bank identifies one week as its key rate. Overnight deposits rose from 4.50% to 4.75%. The report dates the overnight change to 10 December.',
  ],
  PAK: [
    0.12,
    'cb_rate_pak',
    'Dawn, 14 December 2026. Monetary policy decision to retain 12%.',
    'Policy interest rate, distinct from a rate on a company loan.',
  ],
  TUN: [
    0.07,
    'cb_rate_tun',
    'WMC with TAP, 31 December 2026. Policy rate maintained at 7%.',
    'The 10% reserve requirement is a separate instrument.',
  ],
  MMR: [
    0.09,
    'cb_rate_mmr',
    'VDB Loi, August 2024 digest, p. 8. The rate rose to 9% on 1 September 2024. State Integrity reported the same rate on 15 October 2026.',
    'Last confirmed in October 2026. We have no December reading. The confirmation page was unavailable on refresh.',
  ],
};
export const countries = 'ATG DMA GRD KNA LCA VCT'.split(' ');
export const debt = {
  source: 'eccb_2026',
  locator:
    'Saint Lucia’s debt strategy, 7 July 2023, p. 9, and Antigua and Barbuda’s 2 March 2023 budget, published 6 March. ECCU public debt goal of 60% of GDP by 2035.',
  note: 'A regional target for the stock of public debt. It puts no annual ceiling on national borrowing. Domestic rules apply separately.',
};
export const conditions = {
  cb_target_isl: [/27 March 2001/, /CPI/, /2(?:1⁄2|½|\.5)/],
  cb_target_kaz: [/Since 2015/, /Starting from 2023/, /annual inflation near 5%/],
  cb_target_can: [/Posted November 24, 2026/, /two per cent inflation target/],
  cb_target_dom: [/rango meta de 4\.0\s*%/i, /1\.0\s*%/],
  cb_rate_tun: [/31 décembre 2026/, /taux directeur maintenu à 7%/i],
  cb_rate_pak: [/December 14, 2026/, /unchanged at 12 per cent/],
  cb_rate_mmr: [/1 September 2024/, /bank rate from 7% to 9%/],
  mmr_last_confirmation: [/15 October 2026/, /Central Bank Rate is 9%/],
  bhr_key_facility: [/1-week deposit rate is the CBB Key Policy Rate/i],
  bhr_overnight_2026: [/4\.50% to 4\.75%/, /effective December 10, 2026/],
  eccb_2026: [/FY2023\/24/, /across the region to 60 percent by 2035/],
  atg_budget_2023: [/6 March 2023/, /debt to GDP target of 60 per cent by 2035/i],
  lca_strategy_dates: [/FY2023\/24.{0,45}2023-07-07/],
};
export function bahrain(raw) {
  const headings = [...raw.matchAll(/data\.addColumn\('number', '([^']+)'\)/g)].map(m => m[1]);
  assert.deepEqual(headings.slice(0, 2), ['O/N Deposit Rate', 'One Week Deposit Rate']);
  // Parse the dated literals, never execute a script from the source. Months
  // in the chart begin at zero. September is 8 and December is 11.
  const rates = (month, day) => {
    const pair = raw.match(
      new RegExp(
        'data\\.addRow\\(\\[new Date\\(2026, ' + month + ', ' + day + '\\), ([\\d.]+), ([\\d.]+),',
      ),
    );
    assert(pair, 'Bahrain facility row not found');
    return pair.slice(1).map(Number);
  };
  const previous = rates(8, 16);
  const [overnight, key] = rates(11, 9);
  assert.deepEqual(previous, [4.5, 4.75]);
  assert.equal(overnight, 4.75);
  assert.equal(key, 5);
  return { overnight: overnight / 100, key: key / 100 };
}
export function readPublication(id, { refresh = false } = {}) {
  const row = catalog.find(s => s.source_id === id);
  const folder = 'data/raw/bank_rules';
  const path = folder + '/' + row.file;
  if (refresh) {
    mkdirSync(folder, { recursive: true });
    try {
      curl(['-fsSL', '--max-time', '120', '-o', path, row.url.split('#')[0]]);
    } catch {
      return 'unavailable';
    }
  }
  if (!existsSync(path)) {
    return 'unavailable';
  }
  const raw = path.endsWith('.pdf') ? pdfText(path) : readFileSync(path, 'utf8');
  if (id === 'cbb_rate_2026') {
    assert.equal(bahrain(raw).key, rates.BHR[0]);
    return 'matched';
  }
  const text = raw
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&\w+;/g, ' ')
    .normalize('NFKC')
    .replace(/\s+/gu, ' ');
  if (conditions[id].every(re => re.test(text))) {
    return 'matched';
  }
  if (
    ['cb_target_dom', 'cb_target_isl'].includes(id) &&
    !/(?:27 March 2001|rango meta)/i.test(text) &&
    /<script\b/i.test(raw)
  ) {
    return 'needs JavaScript or a manual reading';
  }
  return 'changed';
}
export const peerDetails = (iso, share, gap, count) => {
  const printed = amount => Number((amount * 100).toFixed(4));
  const dating = {
    MMR: 'Last confirmed 15 October 2026.',
    TUN: 'Reported 31 December 2026.',
    PAK: 'Decision of 14 December 2026.',
    BHR: 'One-week facility dated 9 December 2026.',
  };
  return (
    (dating[iso] ? dating[iso] + ' ' : '') +
    'Policy rate ' +
    printed(share) +
    '% plus a median gap of ' +
    printed(gap) +
    ' percentage points from ' +
    count +
    ' economies in the same income group.'
  );
};
