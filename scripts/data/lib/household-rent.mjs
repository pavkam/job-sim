// Compare annual CP041 payments with consumption in the same year and money.
// Use the original price precision in the comparison between surveys and national accounts.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readTable } from './csv.mjs';
import { total, middle } from './review-edition.mjs';
const path = 'data/raw/rent_accounts/';
const fifth = 'actual_rent_share_by_income';
const aggregate = 'actual_rent_share';
const bands = 'consumption_share_by_band';
const rounded = v => +v.toFixed(4);
const indices = [0, 1, 2, 3, 4];
const GEO = {
  AL: 'ALB',
  AT: 'AUT',
  BA: 'BIH',
  BE: 'BEL',
  BG: 'BGR',
  CH: 'CHE',
  CY: 'CYP',
  CZ: 'CZE',
  DE: 'DEU',
  DK: 'DNK',
  EE: 'EST',
  EL: 'GRC',
  ES: 'ESP',
  FI: 'FIN',
  FR: 'FRA',
  HR: 'HRV',
  HU: 'HUN',
  IE: 'IRL',
  IS: 'ISL',
  IT: 'ITA',
  LT: 'LTU',
  LU: 'LUX',
  LV: 'LVA',
  ME: 'MNE',
  MK: 'MKD',
  MT: 'MLT',
  NL: 'NLD',
  NO: 'NOR',
  PL: 'POL',
  PT: 'PRT',
  RO: 'ROU',
  RS: 'SRB',
  SE: 'SWE',
  SI: 'SVN',
  SK: 'SVK',
  TR: 'TUR',
  UK: 'GBR',
  XK: 'XKX',
};

function accounts() {
  const oecd = file => {
    const found = new Map();
    for (const row of readTable(path + 'oecd_' + file + '.csv')) {
      if (
        !row.OBS_VALUE ||
        row.PRICE_BASE !== 'V' ||
        row.UNIT_MEASURE !== 'XDC' ||
        row.TRANSFORMATION !== 'N'
      ) {
        continue;
      }
      if (file === 'p3') {
        if (row.EXPENDITURE !== '_T' || row.SECTOR !== 'S1M' || row.TRANSACTION !== 'P3') {
          continue;
        }
      } else if (
        row.EXPENDITURE !== 'CP041' ||
        row.TRANSACTION !== 'P31DC' ||
        row.SECTOR !== 'S14'
      ) {
        continue;
      }
      const code = row.REF_AREA + row.TIME_PERIOD;
      found.set(code, {
        money: row.CURRENCY,
        value: Number(row.OBS_VALUE) * 10 ** Number(row.UNIT_MULT),
      });
    }
    return found;
  };
  const tsv = (file, category) => {
    const [header, ...lines] = readFileSync(path + 'eu_' + file + '.tsv', 'utf8')
      .trimEnd()
      .split(/\r?\n/);
    const years = header
      .split('\t')
      .slice(1)
      .map(s => s.trim());
    const found = new Map();
    for (const line of lines) {
      const [tag, ...values] = line.split('\t');
      const [freq, unit, kind, geo] = tag.split(',');
      if (category !== kind || !GEO[geo]) {
        continue;
      }
      assert(freq === 'A' && unit === 'CP_MNAC');
      for (const [k, v] of values.entries()) {
        if (Number.isFinite(parseFloat(v))) {
          found.set(GEO[geo] + years[k], parseFloat(v));
        }
      }
    }
    return found;
  };
  const [newRent, oldRent, spend] = ['t5a', 't5', 'p3'].map(oecd);
  const receipts = tsv('co3', 'CP041'),
    consumption = tsv('p31', 'P31_S14_S15');
  const years = Array.from({ length: 11 }, (_, n) => String(2025 - n));
  function lookup(iso) {
    const paired = years.find(y => receipts.has(iso + y) && consumption.get(iso + y) > 0);
    for (const series of [newRent, oldRent]) {
      const date = years.find(
        y =>
          series.has(iso + y) &&
          spend.get(iso + y)?.value > 0 &&
          spend.get(iso + y).money === series.get(iso + y).money,
      );
      if (!date) {
        continue;
      }
      if (paired && paired > date) {
        break;
      }
      return {
        year: date,
        p: series.get(iso + date).value / spend.get(iso + date).value,
        source: 'oecd_rents_paid',
      };
    }
    if (paired) {
      return {
        year: paired,
        p: receipts.get(iso + paired) / consumption.get(iso + paired),
        source: 'eurostat_rents_paid',
      };
    }
  }
  return lookup;
}

export function collapse(values, weights) {
  assert(values.length === 5 && weights.length === 10);
  assert([...weights, ...values].every(v => v >= 0 && v <= 1) && total(weights) > 0);
  return total(weights.map((w, k) => w * values[Math.floor(k / 2)])) / total(weights);
}

export function rentReview(r) {
  const reported = accounts();
  const typical = Array.from({ length: 10 }, (_, i) =>
    middle(
      r.facts
        .filter(f => f.indicator === bands && f.category === 'd' + (i + 1))
        .map(f => Number(f.value)),
    ),
  );
  for (let n = 1; n <= 10; n++) {
    assert(r.known('KIR', bands, 'd' + n));
  }
  assert(!r.known('KIR', aggregate));
  const survey = new Map(),
    controls = [];
  const selected = r.facts.filter(f => f.indicator === aggregate && f.iso3 !== 'WLD');
  for (const row of selected) {
    const iso = row.iso3;
    const entries = indices.map(k => r.known(iso, fifth, 'q' + (k + 1)));
    assert(entries.every(Boolean), iso);
    const amounts = entries.map(f => +f.value);
    const w = typical.map((_, k) => r.known(iso, bands, 'd' + (k + 1)));
    const all = collapse(amounts, w.some(Boolean) ? w.map(f => +f.value) : typical);
    survey.set(iso, all);
    const estimate = reported(iso);
    if (!estimate) {
      assert.equal(row.source_id, 'ours_fill', iso);
      continue;
    }
    assert.equal(estimate.source, row.source_id, iso);
    assert.equal(estimate.year, row.year, iso);
    r.add(
      row,
      rounded(estimate.p),
      'CP041 paid rent at current national prices over final consumption of households and their non-profits. Checked the year, unit multiplier and currency. No owner-imputed rent.',
    );
    if (entries.every(e => e.source_id !== 'ours_fill')) {
      controls.push(estimate.p / all);
    }
  }
  const multiple = middle(controls);
  for (const row of selected.filter(p => p.source_id === 'ours_fill')) {
    r.add(
      row,
      rounded(survey.get(row.iso3) * multiple),
      'Paired the ten consumption weights with five actual-rent shares. Corrected by the median accounts ratio for ' +
        controls.length +
        ' direct surveys.',
    );
  }
  const g = selected.map(f => [+f.value, +r.known(f.iso3, 'gdp')?.value]).filter(p => p[1] > 0);
  const world = total(g.map(([v, w]) => v * w)) / total(g.map(([, w]) => w));
  const w = r.known('WLD', aggregate);
  assert.equal(controls.length, 33);
  assert.equal(g.length, 181);
  const measured = selected.filter(p => p.quality === 'measured');
  const gdp = rows => total(rows.map(p => Number(r.known(p.iso3, 'gdp').value)));
  const coverage =
    gdp(selected) /
    total(r.facts.filter(p => p.iso3 !== 'WLD' && p.indicator === 'gdp').map(p => Number(p.value)));
  assert(coverage >= 0.6 && coverage <= 1.00001);
  const replacement = {
    value: Number(world.toPrecision(6)),
    locator:
      'Weighted by GDP across ' +
      g.length +
      ' countries covering ' +
      (coverage * 100).toFixed(2) +
      '% of the recorded country GDP. ' +
      measured.length +
      ' have national accounts, representing ' +
      ((gdp(measured) / gdp(selected)) * 100).toFixed(2) +
      '% of the included GDP.',
    note: 'Calculated from countries with all five rent shares. Includes estimates where a country has no paid-rent total in the national accounts.',
  };
  r.add(
    w,
    replacement.value,
    'Rebuilt the aggregate after withdrawing the 16 unsupported country totals. A second reader is still needed.',
    { replacement },
  );
  console.log('Rent controls', controls.length, multiple, replacement);
}
