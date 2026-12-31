// Second sources for the real figures of the three crises (United States, Spain, Greece, 2007 to 2015).
// One summary row per country and indicator: every year compared, the worst difference named.
// Run: node tests/evidence/episodes_second.mjs data/raw/un_sna/f2.bin
import { readCsv, save, writeCsv, getText } from './lib.mjs';
import { loadUn } from './un_sna_lib.mjs';

const today = '2026-12-29';
const YEARS = [2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016];
const episodes = ['economy', 'labour'].flatMap(f => readCsv('data/episodes/' + f + '.csv'));
const ours = (iso, ind, cat = '') => {
  const m = {};
  for (const f of episodes) {
    if (f.iso3 === iso && f.indicator === ind && (f.category ?? '') === cat) {
      m[f.year] = Number(f.value);
    }
  }
  return m;
};

// IMF World Economic Outlook, read for the three countries.
const weo = {};
for (const code of ['NGDP_RPCH', 'LUR']) {
  const x = await getText(
    'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/USA+ESP+GRC.' +
      code +
      '.A?startPeriod=2006&endPeriod=2015&format=sdmx-json',
  );
  for (const m of (x ?? '').matchAll(/<Series COUNTRY="([A-Z]{3})"[^>]*>(.*?)<\/Series>/g)) {
    for (const o of m[2].matchAll(/<Obs TIME_PERIOD="(\d{4})" OBS_VALUE="([^"]+)"/g)) {
      weo[code + '|' + m[1] + '|' + o[1]] = Number(o[2]);
    }
  }
}

// Eurostat JSON-stat.
async function eurostat(dataset, query) {
  const url =
    'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/' +
    dataset +
    '?format=JSON&lang=EN&geo=ES&geo=EL&' +
    query +
    '&' +
    YEARS.map(y => 'time=' + y).join('&');
  const text = await getText(url);
  const out = {};
  if (!text) {
    return out;
  }
  const j = JSON.parse(text);
  const dims = j.id;
  const size = j.size;
  const pos = {};
  for (const d of dims) {
    pos[d] = Object.entries(j.dimension[d].category.index);
  }
  const strides = [];
  let s = 1;
  for (let i = dims.length - 1; i >= 0; i--) {
    strides[i] = s;
    s *= size[i];
  }
  for (const [geo, gi] of pos.geo) {
    for (const [time, ti] of pos.time) {
      let index = 0;
      dims.forEach((d, i) => {
        index += (d === 'geo' ? gi : d === 'time' ? ti : 0) * strides[i];
      });
      const v = j.value?.[index];
      if (v !== undefined && v !== null) {
        out[(geo === 'ES' ? 'ESP' : 'GRC') + '|' + time] = v;
      }
    }
  }
  return out;
}
// Long-term unemployed (12 months or more) as a share of all unemployed, from Eurostat's table by duration of unemployment.
async function longTermShare() {
  const out = {};
  const text = await getText(
    'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfsa_ugad?format=JSON&lang=EN&geo=ES&geo=EL&sex=T&age=Y15-74&unit=THS_PER&' +
      YEARS.map(y => 'time=' + y).join('&'),
  );
  if (!text) {
    return out;
  }
  const j = JSON.parse(text);
  const geos = Object.keys(j.dimension.geo.category.index);
  const durations = Object.keys(j.dimension.duration.category.index);
  const times = Object.keys(j.dimension.time.category.index);
  const at = (d, g, t) =>
    j.value[
      (durations.indexOf(d) * geos.length + geos.indexOf(g)) * times.length + times.indexOf(t)
    ];
  for (const g of geos) {
    for (const t of times) {
      const long = ['M12-17', 'M18-23', 'M24-47', 'M_GE48'].reduce(
        (a, d) => a + (at(d, g, t) ?? 0),
        0,
      );
      const total = at('TOTAL', g, t);
      if (total) {
        out[(g === 'ES' ? 'ESP' : 'GRC') + '|' + t] = (long / total) * 100;
      }
    }
  }
  return out;
}
const eu = {
  unemployment: await eurostat('une_rt_a', 'age=Y15-74&sex=T&unit=PC_ACT'),
  longTerm: await longTermShare(),
  debt: await eurostat('gov_10dd_edpt1', 'na_item=GD&sector=S13&unit=PC_GDP'),
  spending: await eurostat('gov_10a_main', 'na_item=TE&sector=S13&unit=PC_GDP'),
  gini: await eurostat('ilc_di12', 'age=TOTAL&statinfo=GINI_HND'),
  employed: await eurostat('lfsa_egan', 'age=Y15-74&sex=T&citizen=TOTAL&unit=THS_PER'),
  tax: await eurostat(
    'gov_10a_taxag',
    'na_item=D2_D5_D91_D61_M_D612_M_D614_M_D995&sector=S13_S212&unit=PC_GDP',
  ),
  capital: await eurostat('gov_10a_main', 'na_item=D9PAY&sector=S13&unit=PC_GDP'),
  gdpReal: await eurostat('nama_10_gdp', 'na_item=B1GQ&unit=CLV15_MEUR'),
};

// BLS Current Population Survey (United States), through the St. Louis Fed's public copy of series UNRATE: annual average of the monthly rate.
const bls = {};
{
  const text = await getText(
    'https://fred.stlouisfed.org/graph/fredgraph.csv?id=UNRATE&cosd=2006-01-01&coed=2015-12-31',
  );
  const byYear = {};
  for (const line of (text ?? '').split('\n').slice(1)) {
    const [date, value] = line.split(',');
    if (date && value && value !== '.') {
      (byYear[date.slice(0, 4)] ||= []).push(Number(value));
    }
  }
  for (const [y, v] of Object.entries(byYear)) {
    if (v.length === 12) {
      bls[y] = v.reduce((a, b) => a + b, 0) / 12;
    }
  }
}

// Civilian employment, United States (BLS household survey, annual average of the monthly levels in thousands).
const usJobs = {};
{
  const text = await getText(
    'https://fred.stlouisfed.org/graph/fredgraph.csv?id=CE16OV&cosd=2006-01-01&coed=2015-12-31',
  );
  const byYear = {};
  for (const line of (text ?? '').split('\n').slice(1)) {
    const [date, value] = line.split(',');
    if (date && value && value !== '.') {
      (byYear[date.slice(0, 4)] ||= []).push(Number(value));
    }
  }
  for (const [y, v] of Object.entries(byYear)) {
    if (v.length === 12) {
      usJobs[y] = v.reduce((a, b) => a + b, 0) / 12;
    }
  }
}

// UN national accounts: shares of GDP at current prices.
const { un, iso } = loadUn(process.argv[2]);
const unShare = (c, name, y) => {
  const u = un[iso[c]];
  const gdp = u?.['Gross Domestic Product (GDP)']?.[y];
  const part = u?.[name]?.[y];
  return gdp && part !== undefined ? part / gdp : undefined;
};

const rows = [];
// Another reviewer read the same Eurostat tables for some years: those years are theirs, one row is enough.
const covered = new Set(
  readCsv('data/episodes/checks/second.csv')
    .filter(r => r.check === 'second_source')
    .map(r => [r.iso3, r.indicator, r.year].join('|')),
);
/** One row for each year compared. Values are in percent or percentage points; second_value is written as a share.
 * GDP and employment are compared by their growth, but the record holds the size itself: there second_value stays empty, and
 * both growths stand in the note.
 */
const add = (iso3, indicator, source, rowsOf, tolerance, what, explain) => {
  for (const y of Object.keys(rowsOf).sort()) {
    if (source.startsWith('eurostat') && covered.has([iso3, indicator, y].join('|'))) {
      continue;
    }
    const [mine, theirs] = rowsOf[y];
    const d = mine - theirs;
    const reason = Math.abs(d) > tolerance ? explain?.(y) : undefined;
    rows.push({
      iso3,
      indicator,
      category: '',
      year: y,
      check: 'second_source',
      second_source_id: source,
      second_value: ['gdp', 'employment'].includes(indicator)
        ? ''
        : Number((theirs / 100).toFixed(5)),
      difference_pct: d.toFixed(2),
      result: Math.abs(d) <= tolerance ? 'agrees' : reason ? 'differs_explained' : 'differs_open',
      checked_by: 'reviewer-1',
      checked_on: today,
      note:
        what +
        '. Ours ' +
        mine.toFixed(2) +
        ', second source ' +
        theirs.toFixed(2) +
        '. Difference in percentage points; ' +
        tolerance +
        ' or less counts as agreeing.' +
        (reason ? ' Reason, tested: ' + reason : '') +
        (Math.abs(d) > tolerance && !reason ? ' We found no reason for the gap.' : '') +
        (Math.abs(d) < 0.01
          ? ' Equal to the second decimal: both publishers pass on the same national figures, so this confirms that nothing was lost on the way, not the statistic itself.'
          : ''),
    });
  }
};

for (const c of ['USA', 'ESP', 'GRC']) {
  // GDP: our World Bank series (constant US dollars) as a yearly growth against the IMF's real growth.
  const gdp = ours(c, 'gdp');
  const growth = {};
  for (const y of Object.keys(gdp)) {
    const prev = gdp[Number(y) - 1];
    const w = weo['NGDP_RPCH|' + c + '|' + y];
    if (prev && w !== undefined) {
      growth[y] = [(gdp[y] / prev - 1) * 100, w];
    }
  }
  add(
    c,
    'gdp',
    'imf_weo',
    growth,
    0.7,
    'Real GDP growth, World Bank constant prices against IMF WEO NGDP_RPCH',
  );

  const un0 = ours(c, 'unemployment_rate');
  const ilo = Object.fromEntries(Object.entries(un0).map(([y, v]) => [y, v * 100]));
  const against = rec => {
    const o = {};
    for (const y of Object.keys(ilo)) {
      if (rec[y] !== undefined) {
        o[y] = [ilo[y], rec[y]];
      }
    }
    return o;
  };
  const imfLur = Object.fromEntries(
    YEARS.map(y => [y, weo['LUR|' + c + '|' + y]]).filter(([, v]) => v !== undefined),
  );
  if (c === 'USA') {
    add(
      c,
      'unemployment_rate',
      'fred_unrate',
      against(bls),
      1,
      'Unemployment rate, ILO modelled against the BLS Current Population Survey (annual average, age 16 and over)',
    );
  } else {
    const e = Object.fromEntries(
      YEARS.map(y => [y, eu.unemployment[c + '|' + y]]).filter(([, v]) => v !== undefined),
    );
    add(
      c,
      'unemployment_rate',
      'eurostat_une_rt',
      against(e),
      1,
      'Unemployment rate, ILO modelled against Eurostat une_rt_a (age 15 to 74)',
    );
  }
  add(
    c,
    'unemployment_rate',
    'imf_weo',
    against(imfLur),
    1.5,
    'Unemployment rate, ILO modelled against IMF WEO LUR',
  );

  {
    // Jobs: the yearly change in the number of people with work (the figure the model is given).
    const emp = ours(c, 'employment');
    const other =
      c === 'USA'
        ? usJobs
        : Object.fromEntries(
            YEARS.map(y => [y, eu.employed[c + '|' + y]]).filter(([, v]) => v !== undefined),
          );
    const o = {};
    for (const y of Object.keys(emp)) {
      const p = Number(y) - 1;
      if (emp[p] && other[y] !== undefined && other[p] !== undefined) {
        o[y] = [(emp[y] / emp[p] - 1) * 100, (other[y] / other[p] - 1) * 100];
      }
    }
    add(
      c,
      'employment',
      c === 'USA' ? 'fred_ce16ov' : 'eurostat_lfsa_egan',
      o,
      0.7,
      'Change in the number of people with work from one year to the next, ILO modelled against ' +
        (c === 'USA'
          ? 'the BLS household survey (civilian employment, age 16 and over)'
          : 'Eurostat lfsa_egan (age 15 to 74)'),
    );
  }
  if (c !== 'USA') {
    const lt = ours(c, 'long_term_unemployed_share');
    const o = {};
    for (const y of Object.keys(lt)) {
      const e = eu.longTerm[c + '|' + y];
      if (e !== undefined) {
        o[y] = [lt[y] * 100, e];
      }
    }
    add(
      c,
      'long_term_unemployed_share',
      'eurostat_ugad_review',
      o,
      3,
      'Long-term unemployed as a share of the unemployed, ILOSTAT against Eurostat lfsa_ugad (unemployed by duration, age 15 to 74)',
    );
    for (const [ind, key, tol, what] of [
      [
        'public_debt',
        'debt',
        3,
        'General government gross debt as % of GDP, IMF WEO against Eurostat gov_10dd_edpt1 (GD)',
      ],
      [
        'government_spending',
        'spending',
        3,
        'General government total expenditure as % of GDP, IMF WEO against Eurostat gov_10a_main (TE)',
      ],
      [
        'tax_revenue',
        'tax',
        2,
        'Taxes and social contributions as % of GDP, OECD Revenue Statistics against Eurostat gov_10a_taxag (D2+D5+D91+D61, without imputed contributions D612 and D614, minus D995; sector S13 and S212)',
      ],
      [
        'gini',
        'gini',
        1,
        'Gini of income, World Bank PIP (income year) against Eurostat ilc_di12 (disposable income, equivalised) of the following survey year, whose income is that of the year before',
      ],
    ]) {
      const f = ours(c, ind);
      const o = {};
      for (const y of Object.keys(f)) {
        const e = eu[key][c + '|' + (ind === 'gini' ? Number(y) + 1 : y)];
        if (e !== undefined) {
          o[y] = [f[y] * 100, e];
        }
      }
      add(
        c,
        ind,
        ind === 'gini'
          ? 'eurostat_ilc_di12_review'
          : ind === 'tax_revenue'
            ? 'eurostat_gov_10a_taxag'
            : 'eurostat_edp',
        o,
        tol,
        what,
        ind === 'government_spending'
          ? // One reason, tested for each year: Eurostat counts bank rescues as capital transfers (D.9) in total expenditure.
            y =>
              Math.abs(o[y][0] - (o[y][1] - (eu.capital[c + '|' + y] ?? 0))) <= tol
                ? 'Eurostat total expenditure includes capital transfers (D.9, for example the rescue of banks); without them the two are within the tolerance.'
                : undefined
          : undefined,
      );
    }
  }

  for (const [ind, name] of [
    [
      'household_consumption',
      'Household consumption expenditure (including Non-profit institutions serving households)',
    ],
    [
      'investment',
      'Gross fixed capital formation (including Acquisitions less disposals of valuables)',
    ],
  ]) {
    const f = ours(c, ind);
    const o = {};
    for (const y of Object.keys(f)) {
      const s = unShare(c, name, y);
      if (s !== undefined) {
        o[y] = [f[y] * 100, s * 100];
      }
    }
    add(
      c,
      ind,
      'un_sna_main_aggregates',
      o,
      2,
      ind.replace('_', ' ') + ' as a share of GDP, World Bank against the UN national accounts',
    );
  }
}
writeCsv(
  'data/episodes/checks/review.csv',
  [
    'iso3',
    'indicator',
    'category',
    'year',
    'check',
    'second_source_id',
    'second_value',
    'difference_pct',
    'result',
    'checked_by',
    'checked_on',
    'note',
  ],
  rows,
);
for (const r of rows) {
  process.stdout.write(
    [r.iso3, r.indicator, r.second_source_id, r.result, r.difference_pct].join(' ') + '\n',
  );
}
await save();
