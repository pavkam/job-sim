// Compare at the exact observation year. Keep returns and price/earnings multiples distinct from stocks.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { readTable } from './csv.mjs';
import { average, key } from './review-edition.mjs';
import { pdf, raw, json, observation, html, holds } from './finance-data.mjs';

export function quotations(text) {
  holds(text, 'Data used is as of January 2026');
  const list = text
    .split(/<tr\b/i)
    .slice(1)
    .map(row => Array.from(row.matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi), m => html(m[1])));
  const header = list.find(line => line[0] === 'Country');
  const at = header.findIndex(name => name.replaceAll(' ', '').includes('median(TrailingPE)'));
  const count = header.indexOf('count');
  assert(at > 0 && count > 0);
  const prices = new Map();
  for (const line of list) {
    const n = Number(line[count]?.replaceAll(',', ''));
    const v = Number(line[at]);
    if (n >= 10 && v > 0) {
      assert(!prices.has(line[0]));
      prices.set(line[0], { n, v });
    }
  }
  return prices;
}

function multiples(r) {
  const prices = quotations(raw('markets/damodaran_countrystats.html'));
  const known = readTable('data/taxonomy/countries.csv');
  const aliases = {
    KOR: 'South Korea|Korea',
    TWN: 'Taiwan',
    RUS: 'Russia',
    EGY: 'Egypt',
    TUR: 'Turkey|Türkiye',
    VNM: 'Vietnam',
    HKG: 'Hong Kong',
    MAC: 'Macau',
    SVK: 'Slovakia',
    CZE: 'Czech Republic',
    IRN: 'Iran',
    CIV: "Ivory Coast|Cote d'Ivoire",
    TTO: 'Trinidad & Tobago',
    MKD: 'Macedonia',
    PSE: 'Palestinian Authority',
  };
  const tidy = s =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{Diacritic}|\W/gu, '');
  for (const f of r.facts.filter(
    p => p.source_id === 'damodaran_country_averages' && !p.method_id && r.state(p) !== 'current',
  )) {
    const row = f.locator.split(', row ').at(-1);
    const names = [known.find(k => k.iso3 === f.iso3).name, ...(aliases[f.iso3] ?? '').split('|')];
    assert(names.map(tidy).includes(tidy(row)), f.iso3 + ' ' + names.join('/') + ' ' + row);
    const quote = prices.get(row);
    assert(quote && f.year === '2026', key(f) + ' ' + row);
    r.add(
      f,
      quote.v,
      'January 2026, ' +
        row +
        '. Median trailing P/E among ' +
        quote.n +
        ' listed companies in the country table. Matched the sample count and price column separately.',
      { check: 'source_reread' },
    );
  }
}
export function annualRate(entries, quarterly) {
  assert(entries.length >= (quarterly ? 3 : 1) && entries.length <= (quarterly ? 4 : 1));
  assert.equal(new Set(entries.map(row => row.TIME_PERIOD)).size, entries.length);
  assert.equal(new Set(entries.map(row => row.TIME_PERIOD.slice(0, 4))).size, 1);
  const points = entries.map(x => {
    assert((quarterly ? /^\d{4}-Q[1-4]$/ : /^\d{4}$/).test(x.TIME_PERIOD));
    assert(x.OBS_VALUE.trim() !== '' && Number.isFinite(+x.OBS_VALUE));
    assert(
      x.MEASURE === 'IRLT' &&
        x.UNIT_MEASURE === 'PA' &&
        x.OBS_VALUE !== '' &&
        x.FREQ === (quarterly ? 'Q' : 'A') &&
        x.UNIT_MULT === '0',
    );
    return Number(x.OBS_VALUE);
  });
  return Number((average(points) / 100).toPrecision(6));
}
function yields(r) {
  const rates = ['', '_q'].map(s => readTable('data/raw/markets/oecd_irlt' + s + '.csv'));
  const eu = json('markets/eurostat_irt_lt_mcby_a.json');
  for (const f of r.facts.filter(
    p => p.indicator === 'government_bond_yield_10y' && r.state(p) !== 'current',
  )) {
    if (f.source_id === 'oecd_finmark') {
      const quarter = f.method_id === 'm_yield_from_quarters';
      const points = rates[+quarter].filter(
        x => x.REF_AREA === f.iso3 && x.TIME_PERIOD.slice(0, 4) === f.year,
      );
      assert(points.every(x => f.locator.includes(x.TIME_PERIOD)));
      r.add(
        f,
        annualRate(points, quarter),
        'OECD IRLT, annual percent. ' +
          (quarter
            ? 'Averaged only the available quarters ' +
              points.map(x => x.TIME_PERIOD).join(', ') +
              '.'
            : 'Read the annual observation in the cited year.') +
          ' Converted to a fraction once.',
      );
    } else if (f.source_id === 'eurostat_irt_lt_mcby_a') {
      const v = observation(eu, { time: f.year, geo: { MLT: 'MT', CYP: 'CY' }[f.iso3] });
      r.add(
        f,
        Number((v / 100).toPrecision(6)),
        'Eurostat annual euro convergence bond rate, divided by 100. Same year and country.',
      );
    } else {
      assert(f.iso3 === 'TUR' && f.year === '2025');
      const text = pdf('markets/tur.pdf');
      holds(
        text,
        'Ocak - Ekim döneminde',
        'nakit iç borçlanmanın ortalama maliyeti ise yüzde 39,0',
      );
      r.add(
        f,
        0.39,
        'Finance programme 2026, page 2. January–October 2025 cash domestic borrowing cost. This proxy includes maturities other than ten years. Excluded the fixed-rate lira figure.',
        { check: 'source_reread' },
      );
    }
  }
}
function india(r) {
  const text = pdf('markets/nse.pdf');
  holds(
    text,
    'Table 1.2',
    'Dec 31st, 2025',
    'Market cap to GDP ratio (%) * 138% 135%',
    'three-month average market cap and nominal GDP for the last four quarters',
  );
  const f = r.known('IND', 'stock_market_cap_share_gdp');
  assert(f.year === '2025' && f.source_id === 'nse_market_pulse');
  r.add(
    f,
    1.35,
    'NSE table 1.2. End of 2025, 135% of four quarters of nominal GDP, using a three-month average of capitalisation. The 138% column is a year earlier.',
    { check: 'source_reread' },
  );
}
export function confirm(r) {
  multiples(r);
  yields(r);
  india(r);
}

export function floating(r) {
  const add = (iso, value, text) => {
    const f = r.known(iso, 'state_debt_floating');
    assert(f.year === '2026');
    r.add(f, +value.toFixed(3), text);
  };
  const rows = json('second/mspd.json').data.filter(p => p.record_date === '2026-11-30');
  const held = what => {
    const match = rows.filter(p => p.security_class_desc === what || p.security_type_desc === what);
    assert.equal(match.length, 1);
    return +match[0].debt_held_public_mil_amt;
  };
  add(
    'USA',
    held('Floating Rate Notes') / held('Total Public Debt Outstanding'),
    'November MSPD. Floating rate notes over total public debt in the column held by the public. Neither agency holdings nor inflation-linked securities enter the numerator.',
  );
  holds(
    pdf('second/pl_debt_2026_09.pdf'),
    'State Treasury Debt September 2026',
    'floating rate instruments amounted to 27.2%, of which instruments with inflation-linked coupons amounted to 3.6%',
  );
  add(
    'POL',
    (27.2 - 3.6) / 100,
    'September State Treasury report, page 9. Removed the 3.6 percentage points of inflation-linked debt from 27.2%.',
  );
  const turkey = pdf('second/tr_debt_2026_06.pdf');
  holds(
    turkey,
    'Central Government',
    '2026 May',
    'Floating 1,452,015 2,290,679 4,049,424 4,395,431',
    '21.6 24.7 29.6 29.3',
    '6.8 6.3 5.1 5.0',
  );
  add(
    'TUR',
    4395431 / 14989141,
    'June public debt report, table on page 14, May 2026. Recalculated the share of floating central government debt in lira. The separate CPI line is excluded.',
  );
  const file = 'second/br_fiscal_2026_11.pdf';
  // The elasticities are an image. Pin the page that was read instead of accepting arbitrary numbers from regenerated text.
  assert.equal(
    createHash('sha256')
      .update(readFileSync('data/raw/' + file))
      .digest('hex'),
    'ed36fb0d032b38c7574d6c4fbc630da98612f35664223892855541e1b70a9312',
  );
  holds(pdf(file), '30.11.2026', 'atingiu 83,7%', 'Elasticidades da DLSP e da DBGG');
  add(
    'BRA',
    0.49 / 0.837,
    'Read page 3 of the 30 November release. DBGG, October 2026. A one-point Selic cut for twelve months gives −0.49 GDP points against gross debt of 83.7%. DLSP has a different response.',
  );
}
