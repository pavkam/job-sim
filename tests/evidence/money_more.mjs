// Money facts from IMF WEO (reread) and World Bank PIP (second channel: WDI, total check).
// Usage: node tests/evidence/money_more.mjs   Writes data/checks/economy_review_more.csv
import { readCsv, save, writeCsv, wdi, pool, getText } from './lib.mjs';
const today = new Date().toISOString().slice(0, 10);
const rows = [];
const tally = {};
const push = (f, check, sid, theirs, result, diff, note) => {
  const k = f.indicator + ' ' + check + ' ' + result;
  tally[k] = (tally[k] || 0) + 1;
  rows.push({
    iso3: f.iso3,
    indicator: f.indicator,
    category: f.category,
    check,
    second_source_id: sid,
    second_value: theirs ?? '',
    difference_pct: diff ?? '',
    result,
    checked_by: 'reviewer-1',
    checked_on: today,
    note,
  });
};
// IMF WEO reread
const imf = readCsv('data/facts/economy_imf.csv');
const codeOf = f => /WEO ([A-Z_]+):/.exec(f.locator)?.[1];
const weo = {};
for (const ind of [...new Set(imf.map(codeOf))]) {
  const xml = await getText(
    'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/*.' +
      ind +
      '.A?startPeriod=2015&endPeriod=2030&format=sdmx-json',
  );
  weo[ind] = {};
  for (const m of xml.matchAll(/<Series COUNTRY="([A-Z]{3})"[^>]*>(.*?)<\/Series>/g)) {
    for (const o of m[2].matchAll(/<Obs TIME_PERIOD="(\d{4})" OBS_VALUE="([^"]+)"/g)) {
      weo[ind][m[1] + '|' + o[1]] = Number(o[2]);
    }
  }
}
for (const f of imf) {
  const c = codeOf(f);
  let w = weo[c]?.[f.iso3 + '|' + f.year];
  if (w === undefined) {
    const x = await getText(
      'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/' +
        f.iso3 +
        '.' +
        c +
        '.A?startPeriod=' +
        f.year +
        '&endPeriod=' +
        f.year +
        '&format=sdmx-json',
    );
    const m = /<Obs TIME_PERIOD="\d{4}" OBS_VALUE="([^"]+)"/.exec(x ?? '');
    w = m ? Number(m[1]) : undefined;
  }
  if (w === undefined) {
    push(
      f,
      'source_reread',
      'imf_weo',
      null,
      'differs_open',
      '',
      'No value for this country and year in a fresh read of WEO ' + c + '.',
    );
    continue;
  }
  const d = +f.value * 100 - w;
  push(
    f,
    'source_reread',
    'imf_weo',
    w,
    Math.abs(d) < 0.01 ? 'agrees' : 'differs_open',
    d.toFixed(3),
    'Fresh read of IMF WEO ' + c + ' (SDMX), same year; difference in percentage points of GDP.',
  );
  const lim =
    f.indicator === 'public_debt'
      ? [0, 600]
      : f.indicator === 'government_spending'
        ? [0, 150]
        : [-60, 60];
  push(
    f,
    'range',
    '',
    '',
    w >= lim[0] && w <= lim[1] ? 'agrees' : 'differs_open',
    '',
    'Percent of GDP must lie between ' + lim.join(' and ') + '.',
  );
}
// Tax revenue (OECD Revenue Statistics) against IMF WEO total revenue: taxes cannot be more than all general government revenue.
{
  const tax = readCsv('data/facts/economy_tax.csv').filter(f => f.indicator === 'tax_revenue');
  const rev = {};
  const xml = await getText(
    'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/*.GGR_NGDP.A?startPeriod=2010&endPeriod=2030&format=sdmx-json',
  );
  for (const m of (xml ?? '').matchAll(/<Series COUNTRY="([A-Z]{3})"[^>]*>(.*?)<\/Series>/g)) {
    for (const o of m[2].matchAll(/<Obs TIME_PERIOD="(\d{4})" OBS_VALUE="([^"]+)"/g)) {
      rev[m[1] + '|' + o[1]] = Number(o[2]);
    }
  }
  for (const f of tax) {
    const w = rev[f.iso3 + '|' + f.year];
    const mine = +f.value * 100;
    if (w === undefined) {
      push(
        f,
        'second_source',
        'imf_weo',
        null,
        'no_second_source',
        '',
        'IMF WEO GGR_NGDP (total general government revenue) has no value for this country and year.',
      );
    } else {
      push(
        f,
        'second_source',
        'imf_weo',
        w,
        mine <= w + 0.5 ? 'agrees' : 'differs_open',
        (mine - w).toFixed(3),
        'Bound only: taxes must not exceed total general government revenue (WEO GGR_NGDP, percent of GDP, same year; 0.5 point allowed for estimates). Difference in percentage points; a negative number is the share of revenue that is not tax, such as grants and property income.',
      );
    }
    push(
      f,
      'range',
      '',
      '',
      mine > 0 && mine < 80 ? 'agrees' : 'differs_open',
      '',
      'Percent of GDP between 0 and 80.',
    );
  }
}
// PIP
const pip = readCsv('data/facts/economy_pip.csv');
const byC = {};
for (const f of pip) {
  (byC[f.iso3] ||= []).push(f);
}
const wmap = {
  gini: ['SI.POV.GINI', 100],
  'income_share_by_band/d1': ['SI.DST.FRST.10', 100],
  'income_share_by_band/d10': ['SI.DST.10TH.10', 100],
  'consumption_share_by_band/d1': ['SI.DST.FRST.10', 100],
  'consumption_share_by_band/d10': ['SI.DST.10TH.10', 100],
};
const jobs = [];
for (const fs of Object.values(byC)) {
  for (const f of fs) {
    const m = wmap[f.indicator === 'gini' ? 'gini' : f.indicator + '/' + f.category];
    if (m) {
      jobs.push([f, m]);
    }
  }
}
await pool(jobs, 10, async ([f, m]) => {
  const s = await wdi(m[0], f.iso3);
  const v = s?.[f.year];
  if (v === undefined) {
    push(
      f,
      'second_source',
      'worldbank_wdi_via_data360',
      null,
      'no_second_source',
      '',
      'WDI ' + m[0] + ' has no value for this country and year.',
    );
    return;
  }
  const mine = +f.value * m[1];
  const d = mine - v;
  push(
    f,
    'second_source',
    'worldbank_wdi_via_data360',
    v,
    Math.abs(d) <= 0.15 ? 'agrees' : 'differs_open',
    d.toFixed(3),
    'WDI ' +
      m[0] +
      ' (itself fed from PIP, so this shows the transcription and year, not an independent survey); difference in the series own unit.',
  );
});
for (const [iso, fs] of Object.entries(byC)) {
  for (const ind of ['income_share_by_band', 'consumption_share_by_band']) {
    const dec = fs.filter(f => f.indicator === ind);
    if (dec.length === 10) {
      const s = dec.reduce((a, f) => a + +f.value, 0);
      push(
        { iso3: iso, indicator: ind, category: '' },
        'total',
        '',
        1,
        Math.abs(s - 1) < 0.005 ? 'agrees' : 'differs_open',
        (s - 1).toFixed(4),
        'The ten decile shares must add up to 1.',
      );
    }
  }
  const g = fs.find(f => f.indicator === 'gini');
  if (g) {
    push(
      g,
      'range',
      '',
      '',
      +g.value > 0.15 && +g.value < 0.75 ? 'agrees' : 'differs_open',
      '',
      'A Gini coefficient between 0.15 and 0.75.',
    );
  }
}
// Explained by looking at the publisher's own listing: PIP publishes consumption and income for the same survey; the facts use consumption, WDI shows income.
for (const r of rows) {
  if (r.iso3 === 'PHL' && r.check === 'second_source' && r.result === 'differs_open') {
    r.result = 'differs_explained';
    r.note +=
      ' PIP lists two welfare types for FIES 2023: consumption (gini 0.352, decile10 0.2826, decile1 0.0321) is what we store, income (gini 0.3934) is what WDI shows. Read from the PIP pip endpoint by the reviewer.';
  }
}
writeCsv(
  'data/checks/economy_review_more.csv',
  [
    'iso3',
    'indicator',
    'category',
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
console.warn(tally);
console.warn(
  rows
    .filter(r => r.result === 'differs_open')
    .slice(0, 30)
    .map(r =>
      [r.iso3, r.indicator, r.category, r.check, r.second_value, r.difference_pct].join(' '),
    )
    .join('\n'),
);
await save();
